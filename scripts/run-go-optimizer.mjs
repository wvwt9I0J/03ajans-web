import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(__dirname, "..");
const workspaceRoot = path.resolve(projectRoot, "..");

const modeArg = process.argv.find((a) => a.startsWith("--mode=")) ?? "--mode=all";
const imagesSrc = path.join(workspaceRoot, "03ajans-eski web side", "03ajans-website", "images");
const videosSrc = path.join(workspaceRoot, "03ajans-eski web side", "03ajans-website", "files");
const extraVideo = path.join(workspaceRoot, "video", "03ajans_tasarim_algi_reels_v2.mp4");

const goDir = path.join(projectRoot, "go-optimizer");
const res = spawnSync(
  "go",
  [
    "run",
    ".",
    modeArg,
    `--images-src=${imagesSrc}`,
    `--videos-src=${videosSrc}`,
    `--extra-video=${extraVideo}`,
    `--out-dir=${projectRoot}`,
  ],
  { cwd: goDir, stdio: "inherit" }
);

if (res.status !== 0) {
  process.exit(res.status ?? 1);
}