package main

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"flag"
	"fmt"
	"image"
	_ "image/jpeg"
	_ "image/png"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"sort"
	"strconv"
	"strings"
	"sync"
	"time"
)

type ImageAsset struct {
	ID             string  `json:"id"`
	Group          string  `json:"group"`
	OriginalName   string  `json:"originalName"`
	PublicPath     string  `json:"publicPath"`
	Width          int     `json:"width"`
	Height         int     `json:"height"`
	OriginalBytes  int64   `json:"originalBytes"`
	OptimizedBytes int64   `json:"optimizedBytes"`
	SavedPercent   float64 `json:"savedPercent"`
	Lossless       bool    `json:"lossless"`
	BlurDataURL    string  `json:"blurDataURL"`
}

type VideoAsset struct {
	ID             string  `json:"id"`
	Group          string  `json:"group"`
	OriginalName   string  `json:"originalName"`
	LocalFile      string  `json:"localFile"`
	PosterPath     string  `json:"posterPath"`
	Width          int     `json:"width"`
	Height         int     `json:"height"`
	DurationSec    float64 `json:"durationSec"`
	BitrateBps     int64   `json:"bitrateBps"`
	AspectRatio    string  `json:"aspectRatio"`
	QualityLabel   string  `json:"qualityLabel"`
	OriginalBytes  int64   `json:"originalBytes"`
	OptimizedBytes int64   `json:"optimizedBytes"`
	Mode           string  `json:"mode"`
}

type MediaManifest struct {
	GeneratedAt       string       `json:"generatedAt"`
	Engine            string       `json:"engine"`
	Workers           int          `json:"workers"`
	Images            []ImageAsset `json:"images"`
	Videos            []VideoAsset `json:"videos"`
	TotalOriginalMB   float64      `json:"totalOriginalMB"`
	TotalOptimizedMB  float64      `json:"totalOptimizedMB"`
	ImageSavedPercent float64      `json:"imageSavedPercent"`
}

type ffprobeStream struct {
	Width    int    `json:"width"`
	Height   int    `json:"height"`
	Codec    string `json:"codec_name"`
	Duration string `json:"duration"`
	BitRate  string `json:"bit_rate"`
}

type ffprobeFormat struct {
	Duration string `json:"duration"`
	BitRate  string `json:"bit_rate"`
}

type ffprobeOutput struct {
	Streams []ffprobeStream `json:"streams"`
	Format  ffprobeFormat   `json:"format"`
}

var skipImageExact = map[string]bool{
	"0fd3416c.jpeg":        true,
	"68f64b9d.jpeg":        true,
	"8ad73f3c.jpeg":        true,
	"152356.png":           true,
	"152356-29958f45.png":  true,
	"2065064.png":          true,
	"2065064-a070ab0e.png": true,
	"5303979.png":          true,
	"5303979-a4224690.png": true,
	"5486264.png":          true,
	"5486264-cb3ad50b.png": true,
	"841487.png":           true,
	"841487-bc1bf9b7.png":  true,
}

var losslessNames = map[string]bool{
	"03ajanslogo-02.png": true,
	"weblogo.png":        true,
}

func slugify(name string) string {
	ext := filepath.Ext(name)
	base := strings.TrimSuffix(name, ext)
	base = strings.ToLower(base)
	var b strings.Builder
	lastDash := false
	for _, r := range base {
		if (r >= 'a' && r <= 'z') || (r >= '0' && r <= '9') {
			b.WriteRune(r)
			lastDash = false
		} else if !lastDash {
			b.WriteByte('-')
			lastDash = true
		}
	}
	return strings.Trim(b.String(), "-")
}

func detectGroup(name string) string {
	lower := strings.ToLower(name)
	switch {
	case strings.HasPrefix(lower, "ana"):
		return "hero"
	case strings.HasPrefix(lower, "nuvera"):
		return "nuvera-concept"
	case strings.HasPrefix(lower, "emin"):
		return "emin-psikoloji"
	case strings.HasPrefix(lower, "karat"):
		return "karat-flowers"
	case strings.HasPrefix(lower, "nida"):
		return "psikolog-nida-bakar"
	case strings.HasPrefix(lower, "anadolukesici"):
		return "anadolu-kesici-takimlar"
	case strings.HasPrefix(lower, "ankaaluminyum"):
		return "anka-aluminyum"
	case strings.HasPrefix(lower, "bozbaydokum"):
		return "bozbay-dokum"
	case strings.HasPrefix(lower, "daysoftag"):
		return "daysoft"
	case strings.HasPrefix(lower, "demakhavacilik"):
		return "demak-havacilik"
	case strings.HasPrefix(lower, "diktassogutma"):
		return "diktas"
	case strings.HasPrefix(lower, "metalsan"):
		return "metalsan"
	case strings.HasPrefix(lower, "miahillbodrum"):
		return "mia-hill-hotel"
	case strings.HasPrefix(lower, "thelaperla"):
		return "the-la-perla"
	case strings.HasPrefix(lower, "trediumbatarya"):
		return "tredium"
	case strings.HasPrefix(lower, "03ajans_tasarim"):
		return "03ajans-showreel"
	case strings.HasPrefix(lower, "ajans-") || strings.Contains(lower, "logo") || lower == "webgorsel.png":
		return "brand"
	case strings.HasPrefix(lower, "aa"):
		return "lotus-dental"
	default:
		return "misc"
	}
}

func decodeDimensions(path string) (int, int) {
	f, err := os.Open(path)
	if err != nil {
		return 0, 0
	}
	defer f.Close()
	cfg, _, err := image.DecodeConfig(f)
	if err != nil {
		return 0, 0
	}
	return cfg.Width, cfg.Height
}

func makeBlurDataURL(srcPath string) string {
	cmd := exec.Command("ffmpeg", "-hide_banner", "-loglevel", "error",
		"-i", srcPath,
		"-vf", "scale=16:-1",
		"-c:v", "libwebp",
		"-quality", "35",
		"-f", "webp",
		"pipe:1",
	)
	var out bytes.Buffer
	cmd.Stdout = &out
	if err := cmd.Run(); err != nil || out.Len() == 0 {
		return ""
	}
	return "data:image/webp;base64," + base64.StdEncoding.EncodeToString(out.Bytes())
}

func optimizeImage(srcPath, outDir string) (ImageAsset, error) {
	info, err := os.Stat(srcPath)
	if err != nil {
		return ImageAsset{}, err
	}
	name := filepath.Base(srcPath)
	id := slugify(name)
	group := detectGroup(name)
	outFile := filepath.Join(outDir, "public", "media", "images", id+".webp")

	w, h := decodeDimensions(srcPath)
	isLossless := losslessNames[strings.ToLower(name)]

	// Keep 100% original resolution (never downscale); strip EXIF metadata.
	args := []string{"-y", "-hide_banner", "-loglevel", "error", "-i", srcPath, "-map_metadata", "-1", "-c:v", "libwebp", "-compression_level", "6"}
	if isLossless {
		args = append(args, "-lossless", "1")
	} else {
		args = append(args, "-quality", "90", "-preset", "photo")
	}
	args = append(args, outFile)

	cmd := exec.Command("ffmpeg", args...)
	var stderr bytes.Buffer
	cmd.Stderr = &stderr
	if err := cmd.Run(); err != nil {
		return ImageAsset{}, fmt.Errorf("ffmpeg image %s: %v (%s)", name, err, stderr.String())
	}

	optInfo, err := os.Stat(outFile)
	if err != nil {
		return ImageAsset{}, err
	}

	saved := 0.0
	if info.Size() > 0 {
		saved = (1.0 - float64(optInfo.Size())/float64(info.Size())) * 100.0
	}

	blur := ""
	if !isLossless {
		blur = makeBlurDataURL(outFile)
	}

	return ImageAsset{
		ID:             id,
		Group:          group,
		OriginalName:   name,
		PublicPath:     "/media/images/" + id + ".webp",
		Width:          w,
		Height:         h,
		OriginalBytes:  info.Size(),
		OptimizedBytes: optInfo.Size(),
		SavedPercent:   mathRound(saved),
		Lossless:       isLossless,
		BlurDataURL:    blur,
	}, nil
}

func probeVideo(srcPath string) (ffprobeOutput, error) {
	cmd := exec.Command("ffprobe", "-v", "error",
		"-select_streams", "v:0",
		"-show_entries", "stream=width,height,codec_name,duration,bit_rate:format=duration,bit_rate",
		"-of", "json",
		srcPath,
	)
	out, err := cmd.Output()
	if err != nil {
		return ffprobeOutput{}, err
	}
	var parsed ffprobeOutput
	if err := json.Unmarshal(out, &parsed); err != nil {
		return ffprobeOutput{}, err
	}
	return parsed, nil
}

func classifyAspect(w, h int) string {
	if w == 0 || h == 0 {
		return "16:9"
	}
	r := float64(w) / float64(h)
	switch {
	case r < 0.7:
		return "9:16"
	case r < 0.95:
		return "4:5"
	case r <= 1.15:
		return "1:1"
	default:
		return "16:9"
	}
}

func classifyQuality(w, h int) string {
	maxDim := w
	if h > maxDim {
		maxDim = h
	}
	switch {
	case maxDim >= 3840:
		return "4K Master"
	case maxDim >= 2560:
		return "2K QHD"
	case maxDim >= 1920:
		return "1080p Full HD"
	case maxDim >= 1280:
		return "720p HD"
	default:
		return "Web HD"
	}
}

func optimizeVideo(srcPath, outDir string) (VideoAsset, error) {
	info, err := os.Stat(srcPath)
	if err != nil {
		return VideoAsset{}, err
	}
	name := filepath.Base(srcPath)
	id := slugify(name)
	group := detectGroup(name)

	probe, err := probeVideo(srcPath)
	if err != nil {
		return VideoAsset{}, fmt.Errorf("ffprobe %s: %v", name, err)
	}

	w, h := 0, 0
	codec := ""
	dur := 0.0
	var bps int64
	if len(probe.Streams) > 0 {
		s := probe.Streams[0]
		w = s.Width
		h = s.Height
		codec = s.Codec
		if s.Duration != "" {
			dur, _ = strconv.ParseFloat(s.Duration, 64)
		}
		if s.BitRate != "" {
			bps, _ = strconv.ParseInt(s.BitRate, 10, 64)
		}
	}
	if dur == 0 && probe.Format.Duration != "" {
		dur, _ = strconv.ParseFloat(probe.Format.Duration, 64)
	}
	if bps == 0 && probe.Format.BitRate != "" {
		bps, _ = strconv.ParseInt(probe.Format.BitRate, 10, 64)
	}

	posterFile := filepath.Join(outDir, "public", "media", "posters", id+".webp")
	seekSec := 0.8
	if dur > 0 && dur < 1.5 {
		seekSec = dur * 0.25
	}
	posterCmd := exec.Command("ffmpeg", "-y", "-hide_banner", "-loglevel", "error",
		"-ss", fmt.Sprintf("%.2f", seekSec),
		"-i", srcPath,
		"-frames:v", "1",
		"-c:v", "libwebp",
		"-quality", "88",
		"-compression_level", "5",
		posterFile,
	)
	_ = posterCmd.Run()

	outVideoFile := filepath.Join(outDir, "optimized-videos", id+".mp4")
	mode := "remux-faststart"
	var args []string
	// Preserve 100% original resolution. Remux lossless +faststart when already efficient H.264.
	if codec == "h264" && bps <= 5_500_000 {
		args = []string{
			"-y", "-hide_banner", "-loglevel", "error",
			"-i", srcPath,
			"-c", "copy",
			"-movflags", "+faststart",
			outVideoFile,
		}
	} else {
		mode = "visually-lossless-crf19-faststart"
		args = []string{
			"-y", "-hide_banner", "-loglevel", "error",
			"-i", srcPath,
			"-c:v", "libx264", "-crf", "19", "-preset", "medium", "-pix_fmt", "yuv420p",
			"-c:a", "aac", "-b:a", "192k",
			"-movflags", "+faststart",
			outVideoFile,
		}
	}

	vidCmd := exec.Command("ffmpeg", args...)
	var stderr bytes.Buffer
	vidCmd.Stderr = &stderr
	if err := vidCmd.Run(); err != nil {
		return VideoAsset{}, fmt.Errorf("ffmpeg video %s: %v (%s)", name, err, stderr.String())
	}

	optInfo, err := os.Stat(outVideoFile)
	if err != nil {
		return VideoAsset{}, err
	}

	return VideoAsset{
		ID:             id,
		Group:          group,
		OriginalName:   name,
		LocalFile:      "optimized-videos/" + id + ".mp4",
		PosterPath:     "/media/posters/" + id + ".webp",
		Width:          w,
		Height:         h,
		DurationSec:    mathRound(dur),
		BitrateBps:     bps,
		AspectRatio:    classifyAspect(w, h),
		QualityLabel:   classifyQuality(w, h),
		OriginalBytes:  info.Size(),
		OptimizedBytes: optInfo.Size(),
		Mode:           mode,
	}, nil
}

func mathRound(v float64) float64 {
	return float64(int(v*100+0.5)) / 100
}

func main() {
	mode := flag.String("mode", "all", "all | images | videos")
	imagesSrc := flag.String("images-src", "", "Source images directory")
	videosSrc := flag.String("videos-src", "", "Source videos directory")
	extraVideo := flag.String("extra-video", "", "Optional extra showcase mp4")
	outDir := flag.String("out-dir", ".", "Project root directory")
	workers := flag.Int("workers", runtime.NumCPU(), "Number of concurrent Go workers")
	flag.Parse()

	if *workers < 1 {
		*workers = 2
	}
	started := time.Now()

	_ = os.MkdirAll(filepath.Join(*outDir, "public", "media", "images"), 0o755)
	_ = os.MkdirAll(filepath.Join(*outDir, "public", "media", "posters"), 0o755)
	_ = os.MkdirAll(filepath.Join(*outDir, "optimized-videos"), 0o755)
	_ = os.MkdirAll(filepath.Join(*outDir, "src", "data"), 0o755)

	manifestPath := filepath.Join(*outDir, "src", "data", "media-manifest.json")
	var manifest MediaManifest
	if existing, err := os.ReadFile(manifestPath); err == nil {
		_ = json.Unmarshal(existing, &manifest)
	}

	if (*mode == "all" || *mode == "images") && *imagesSrc != "" {
		entries, err := os.ReadDir(*imagesSrc)
		if err != nil {
			fmt.Fprintf(os.Stderr, "read images dir: %v\n", err)
			os.Exit(1)
		}
		var paths []string
		for _, e := range entries {
			if e.IsDir() {
				continue
			}
			n := e.Name()
			if strings.HasPrefix(n, "._") || strings.HasPrefix(n, ".") || skipImageExact[strings.ToLower(n)] {
				continue
			}
			ext := strings.ToLower(filepath.Ext(n))
			if ext == ".jpg" || ext == ".jpeg" || ext == ".png" {
				paths = append(paths, filepath.Join(*imagesSrc, n))
			}
		}

		fmt.Printf("[Go Media Engine] Optimizing %d images across %d goroutines (preserving 100%% native resolution)...\n", len(paths), *workers)
		jobs := make(chan string, len(paths))
		results := make(chan ImageAsset, len(paths))
		var wg sync.WaitGroup
		for i := 0; i < *workers; i++ {
			wg.Add(1)
			go func() {
				defer wg.Done()
				for p := range jobs {
					asset, err := optimizeImage(p, *outDir)
					if err != nil {
						fmt.Fprintf(os.Stderr, "ERR %v\n", err)
						continue
					}
					results <- asset
				}
			}()
		}
		for _, p := range paths {
			jobs <- p
		}
		close(jobs)
		wg.Wait()
		close(results)

		var imgs []ImageAsset
		for r := range results {
			imgs = append(imgs, r)
		}
		sort.Slice(imgs, func(i, j int) bool { return imgs[i].ID < imgs[j].ID })
		manifest.Images = imgs
	}

	if (*mode == "all" || *mode == "videos") && *videosSrc != "" {
		entries, err := os.ReadDir(*videosSrc)
		if err != nil {
			fmt.Fprintf(os.Stderr, "read videos dir: %v\n", err)
			os.Exit(1)
		}
		var paths []string
		for _, e := range entries {
			if e.IsDir() {
				continue
			}
			n := e.Name()
			if strings.HasPrefix(n, "._") || strings.HasPrefix(n, ".") {
				continue
			}
			if strings.ToLower(filepath.Ext(n)) == ".mp4" {
				paths = append(paths, filepath.Join(*videosSrc, n))
			}
		}
		if *extraVideo != "" {
			if _, err := os.Stat(*extraVideo); err == nil {
				paths = append(paths, *extraVideo)
			}
		}

		fmt.Printf("[Go Media Engine] Optimizing %d videos + extracting posters across %d goroutines...\n", len(paths), *workers)
		jobs := make(chan string, len(paths))
		results := make(chan VideoAsset, len(paths))
		var wg sync.WaitGroup
		for i := 0; i < *workers; i++ {
			wg.Add(1)
			go func() {
				defer wg.Done()
				for p := range jobs {
					asset, err := optimizeVideo(p, *outDir)
					if err != nil {
						fmt.Fprintf(os.Stderr, "ERR %v\n", err)
						continue
					}
					results <- asset
				}
			}()
		}
		for _, p := range paths {
			jobs <- p
		}
		close(jobs)
		wg.Wait()
		close(results)

		var vids []VideoAsset
		for r := range results {
			vids = append(vids, r)
		}
		sort.Slice(vids, func(i, j int) bool { return vids[i].ID < vids[j].ID })
		manifest.Videos = vids
	}

	var origImg, optImg, origTotal, optTotal int64
	for _, im := range manifest.Images {
		origImg += im.OriginalBytes
		optImg += im.OptimizedBytes
		origTotal += im.OriginalBytes
		optTotal += im.OptimizedBytes
	}
	for _, vi := range manifest.Videos {
		origTotal += vi.OriginalBytes
		optTotal += vi.OptimizedBytes
	}

	manifest.GeneratedAt = time.Now().UTC().Format(time.RFC3339)
	manifest.Engine = "Go " + runtime.Version() + " + FFmpeg libwebp/faststart"
	manifest.Workers = *workers
	manifest.TotalOriginalMB = mathRound(float64(origTotal) / (1024 * 1024))
	manifest.TotalOptimizedMB = mathRound(float64(optTotal) / (1024 * 1024))
	if origImg > 0 {
		manifest.ImageSavedPercent = mathRound((1.0 - float64(optImg)/float64(origImg)) * 100.0)
	}

	raw, _ := json.MarshalIndent(manifest, "", "  ")
	if err := os.WriteFile(manifestPath, raw, 0o644); err != nil {
		fmt.Fprintf(os.Stderr, "write manifest: %v\n", err)
		os.Exit(1)
	}

	fmt.Printf("[Go Media Engine] Done in %v | Images: %d (%.2f MB -> %.2f MB, -%.1f%%) | Videos: %d | Manifest: %s\n",
		time.Since(started).Round(time.Millisecond),
		len(manifest.Images),
		float64(origImg)/(1024*1024),
		float64(optImg)/(1024*1024),
		manifest.ImageSavedPercent,
		len(manifest.Videos),
		manifestPath,
	)
}