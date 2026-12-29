"use client";

import { Save, Sliders, Trash2 } from "lucide-react";
import type { PortfolioMediaItem, PortfolioTopic } from "@/lib/types";

const QUALITY_OPTIONS = [
  "4K Master",
  "2K QHD",
  "1080p Full HD",
  "720p HD",
  "Original Video",
  "Original Bitrate",
  "4K Ultra High Res",
  "Full HD+ Image",
  "High Res Image",
  "High Res WebP",
];

const ASPECT_OPTIONS = ["9:16", "16:9", "4:5", "1:1"];

export interface TopicDraftState {
  title: string;
  sector: string;
  description: string;
  websiteUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  otherSocialUrl: string;
  published: boolean;
  featured: boolean;
}

export interface ClipDraftState {
  title: string;
  caption: string;
  qualityLabel: string;
  aspectRatio: string;
}

interface StudioInspectorPaneProps {
  tab: "clip" | "topic";
  onTabChange: (tab: "clip" | "topic") => void;
  activeTopic: PortfolioTopic | null;
  activeMedia: PortfolioMediaItem | null;
  topicDraft: TopicDraftState;
  setTopicDraft: (v: TopicDraftState) => void;
  clipDraft: ClipDraftState;
  setClipDraft: (v: ClipDraftState) => void;
  saving: boolean;
  onSaveClip: () => Promise<void>;
  onDeleteClip: (id: string) => Promise<void>;
  onSetTopicCover: () => Promise<void>;
  onSaveTopic: () => Promise<void>;
  onDeleteTopic: () => Promise<void>;
}

export function StudioInspectorPane({
  tab,
  onTabChange,
  activeTopic,
  activeMedia,
  topicDraft,
  setTopicDraft,
  clipDraft,
  setClipDraft,
  saving,
  onSaveClip,
  onDeleteClip,
  onSetTopicCover,
  onSaveTopic,
  onDeleteTopic,
}: StudioInspectorPaneProps) {
  return (
    <aside className="lg:col-span-3 border-l border-white/10 bg-[#0d0d11] flex flex-col min-h-0">
      <div className="grid grid-cols-2 border-b border-white/10 text-xs font-medium">
        <button
          type="button"
          onClick={() => onTabChange("clip")}
          className={`h-10 flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
            tab === "clip"
              ? "border-[#cc1d1d] text-white bg-white/[0.03]"
              : "border-transparent text-[#9898a0]"
          }`}
        >
          <Sliders className="w-3.5 h-3.5" />
          Klip Ayarları
        </button>
        <button
          type="button"
          onClick={() => onTabChange("topic")}
          className={`h-10 flex items-center justify-center gap-1.5 border-b-2 cursor-pointer ${
            tab === "topic"
              ? "border-[#cc1d1d] text-white bg-white/[0.03]"
              : "border-transparent text-[#9898a0]"
          }`}
        >
          Konu &amp; Firma
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {tab === "clip" ? (
          activeMedia ? (
            <>
              <div className="space-y-1.5">
                <label className="block text-[11px] text-[#9898a0]">Video / Medya Adı (Başlık)</label>
                <input
                  type="text"
                  value={clipDraft.title}
                  onChange={(e) => setClipDraft({ ...clipDraft, title: e.target.value })}
                  className="w-full h-9 px-3 rounded-md bg-[#070709] border border-white/12 text-xs text-white"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11px] text-[#9898a0]">Alt Başlık / Açıklama</label>
                <textarea
                  rows={3}
                  value={clipDraft.caption}
                  onChange={(e) => setClipDraft({ ...clipDraft, caption: e.target.value })}
                  className="w-full p-2.5 rounded-md bg-[#070709] border border-white/12 text-xs text-white resize-y"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="space-y-1.5">
                  <label className="block text-[11px] text-[#9898a0]">Kalite Etiketi</label>
                  <select
                    value={clipDraft.qualityLabel}
                    onChange={(e) => setClipDraft({ ...clipDraft, qualityLabel: e.target.value })}
                    className="w-full h-9 px-2 rounded-md bg-[#070709] border border-white/12 text-xs text-white"
                  >
                    {(QUALITY_OPTIONS.includes(clipDraft.qualityLabel) ? QUALITY_OPTIONS : [clipDraft.qualityLabel, ...QUALITY_OPTIONS]).map((q) => (
                      <option key={q} value={q}>
                        {q}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="block text-[11px] text-[#9898a0]">En-Boy Oranı</label>
                  <select
                    value={clipDraft.aspectRatio}
                    onChange={(e) => setClipDraft({ ...clipDraft, aspectRatio: e.target.value })}
                    className="w-full h-9 px-2 rounded-md bg-[#070709] border border-white/12 text-xs text-white"
                  >
                    {ASPECT_OPTIONS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pt-2 space-y-2">
                <button
                  type="button"
                  onClick={onSaveClip}
                  disabled={saving}
                  className="w-full h-9 rounded-md bg-[#f4f3ef] text-[#070709] text-xs font-medium hover:bg-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  Klip Değişikliklerini Kaydet
                </button>
                <button
                  type="button"
                  onClick={onSetTopicCover}
                  className="w-full h-8 rounded-md border border-white/12 text-xs text-[#d4d4d8] hover:bg-white/8 cursor-pointer"
                >
                  Bu Klibi Konu Kapağı Yap
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteClip(activeMedia.id)}
                  className="w-full h-8 rounded-md border border-red-500/30 text-xs text-[#f87171] hover:bg-red-500/10 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Klibi Sil
                </button>
              </div>
            </>
          ) : (
            <p className="text-xs text-[#9898a0]">
              Düzenlemek için alttaki timeline’dan bir video veya görsel seçin.
            </p>
          )
        ) : activeTopic ? (
          <>
            <div className="space-y-1.5">
              <label className="block text-[11px] text-[#9898a0]">Konu / Firma Adı</label>
              <input
                type="text"
                value={topicDraft.title}
                onChange={(e) => setTopicDraft({ ...topicDraft, title: e.target.value })}
                className="w-full h-9 px-3 rounded-md bg-[#070709] border border-white/12 text-xs text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] text-[#9898a0]">Sektör / Kategori</label>
              <input
                type="text"
                value={topicDraft.sector}
                onChange={(e) => setTopicDraft({ ...topicDraft, sector: e.target.value })}
                className="w-full h-9 px-3 rounded-md bg-[#070709] border border-white/12 text-xs text-white"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-[11px] text-[#9898a0]">Konu Açıklaması</label>
              <textarea
                rows={3}
                value={topicDraft.description}
                onChange={(e) => setTopicDraft({ ...topicDraft, description: e.target.value })}
                className="w-full p-2.5 rounded-md bg-[#070709] border border-white/12 text-xs text-white resize-y"
              />
            </div>

            <div className="pt-2 border-t border-white/10 space-y-2.5">
              <p className="font-mono text-[10px] text-[#9898a0]">
                FİRMA BAĞLANTILARI (OPSİYONEL — BOŞ BIRAKILABİLİR)
              </p>
              <input
                type="url"
                value={topicDraft.websiteUrl}
                onChange={(e) => setTopicDraft({ ...topicDraft, websiteUrl: e.target.value })}
                placeholder="Web Sitesi (https://...)"
                className="w-full h-8 px-2.5 rounded bg-[#070709] border border-white/12 text-xs text-white"
              />
              <input
                type="url"
                value={topicDraft.instagramUrl}
                onChange={(e) => setTopicDraft({ ...topicDraft, instagramUrl: e.target.value })}
                placeholder="Instagram URL (opsiyonel)"
                className="w-full h-8 px-2.5 rounded bg-[#070709] border border-white/12 text-xs text-white"
              />
              <input
                type="url"
                value={topicDraft.youtubeUrl}
                onChange={(e) => setTopicDraft({ ...topicDraft, youtubeUrl: e.target.value })}
                placeholder="YouTube URL (opsiyonel)"
                className="w-full h-8 px-2.5 rounded bg-[#070709] border border-white/12 text-xs text-white"
              />
              <input
                type="url"
                value={topicDraft.linkedinUrl}
                onChange={(e) => setTopicDraft({ ...topicDraft, linkedinUrl: e.target.value })}
                placeholder="LinkedIn URL (opsiyonel)"
                className="w-full h-8 px-2.5 rounded bg-[#070709] border border-white/12 text-xs text-white"
              />
              <input
                type="url"
                value={topicDraft.otherSocialUrl}
                onChange={(e) => setTopicDraft({ ...topicDraft, otherSocialUrl: e.target.value })}
                placeholder="Diğer Sosyal Medya / Link (opsiyonel)"
                className="w-full h-8 px-2.5 rounded bg-[#070709] border border-white/12 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-white/10 text-xs">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={topicDraft.published}
                  onChange={(e) => setTopicDraft({ ...topicDraft, published: e.target.checked })}
                  className="accent-[#cc1d1d]"
                />
                <span>Yayında</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={topicDraft.featured}
                  onChange={(e) => setTopicDraft({ ...topicDraft, featured: e.target.checked })}
                  className="accent-[#cc1d1d]"
                />
                <span>Öne Çıkar</span>
              </label>
            </div>

            <div className="space-y-2 pt-2">
              <button
                type="button"
                onClick={onSaveTopic}
                disabled={saving}
                className="w-full h-9 rounded-md bg-[#f4f3ef] text-[#070709] text-xs font-medium hover:bg-white inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                Konu Bilgilerini Kaydet
              </button>
              <button
                type="button"
                onClick={onDeleteTopic}
                className="w-full h-8 rounded-md border border-red-500/30 text-xs text-[#f87171] hover:bg-red-500/10 inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Konuyu Sil
              </button>
            </div>
          </>
        ) : null}
      </div>
    </aside>
  );
}