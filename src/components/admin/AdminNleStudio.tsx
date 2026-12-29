"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Database,
  ExternalLink,
  Film,
  FolderPlus,
  Image as ImageIcon,
  Loader2,
  LogOut,
  Mail,
  Plus,
  AlertTriangle,
  Search,
  Trash2,
  Upload,
} from "lucide-react";
import type { ContactMessageItem, PortfolioMediaItem, PortfolioTopic } from "@/lib/types";
import { probeBrowserMediaFile, uploadMediaFile } from "./media-upload-client";
import { AdminMessagesPanel } from "./AdminMessagesPanel";
import { StudioMonitorPane } from "./StudioMonitorPane";
import {
  StudioInspectorPane,
  type ClipDraftState,
  type TopicDraftState,
} from "./StudioInspectorPane";

interface AdminNleStudioProps {
  storageMode: "postgres" | "local-dev";
  blobConfigured: boolean;
  onLogout: () => void;
}

export function AdminNleStudio({
  storageMode,
  blobConfigured,
  onLogout,
}: AdminNleStudioProps) {
  const [studioTab, setStudioTab] = useState<"editor" | "messages">("editor");
  const [topics, setTopics] = useState<PortfolioTopic[]>([]);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState("");

  const [topicSearch, setTopicSearch] = useState("");
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [selectedMediaId, setSelectedMediaId] = useState<string | null>(null);
  const [inspectorTab, setInspectorTab] = useState<"clip" | "topic">("clip");
  const [showNewTopicForm, setShowNewTopicForm] = useState(false);

  const [newTitle, setNewTitle] = useState("");
  const [newSector, setNewSector] = useState("");
  const [newDesc, setNewDesc] = useState("");

  const [topicDraft, setTopicDraft] = useState<TopicDraftState>({
    title: "",
    sector: "",
    description: "",
    websiteUrl: "",
    instagramUrl: "",
    youtubeUrl: "",
    linkedinUrl: "",
    otherSocialUrl: "",
    published: true,
    featured: false,
  });

  const [clipDraft, setClipDraft] = useState<ClipDraftState>({
    title: "",
    caption: "",
    qualityLabel: "1080p Full HD",
    aspectRatio: "9:16",
  });

  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadingRef = useRef(false);
  const uploadAbortRef = useRef<AbortController | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadLabel, setUploadLabel] = useState("");
  const [uploadStage, setUploadStage] = useState("");
  const [saving, setSaving] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<
    | { kind: "media"; item: PortfolioMediaItem }
    | { kind: "topic"; topic: PortfolioTopic }
    | null
  >(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    setTimeout(() => setToast((cur) => (cur === msg ? "" : cur)), 3200);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const [tRes, mRes] = await Promise.all([
        fetch("/api/admin/topics", { cache: "no-store" }),
        fetch("/api/admin/messages", { cache: "no-store" }),
      ]);
      if (tRes.status === 401 || mRes.status === 401) {
        onLogout();
        return;
      }
      const [tData, mData] = await Promise.all([tRes.json(), mRes.json()]);
      const list: PortfolioTopic[] = tData.topics ?? [];
      setTopics(list);
      setMessages(mData.messages ?? []);
      setSelectedTopicId((cur) => (cur && list.some((t) => t.id === cur) ? cur : list[0]?.id ?? null));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const activeTopic = useMemo(
    () => topics.find((t) => t.id === selectedTopicId) ?? null,
    [topics, selectedTopicId]
  );

  useEffect(() => {
    if (!activeTopic) return;
    setTopicDraft({
      title: activeTopic.title,
      sector: activeTopic.sector,
      description: activeTopic.description,
      websiteUrl: activeTopic.websiteUrl ?? "",
      instagramUrl: activeTopic.instagramUrl ?? "",
      youtubeUrl: activeTopic.youtubeUrl ?? "",
      linkedinUrl: activeTopic.linkedinUrl ?? "",
      otherSocialUrl: activeTopic.otherSocialUrl ?? "",
      published: activeTopic.published,
      featured: activeTopic.featured,
    });
    setSelectedMediaId((cur) =>
      cur && activeTopic.media.some((m) => m.id === cur)
        ? cur
        : activeTopic.media[0]?.id ?? null
    );
  }, [activeTopic]);

  const activeMedia: PortfolioMediaItem | null = useMemo(
    () => activeTopic?.media.find((m) => m.id === selectedMediaId) ?? null,
    [activeTopic, selectedMediaId]
  );

  useEffect(() => {
    if (!activeMedia) return;
    setClipDraft({
      title: activeMedia.title,
      caption: activeMedia.caption,
      qualityLabel: activeMedia.qualityLabel,
      aspectRatio: activeMedia.aspectRatio,
    });
  }, [activeMedia]);

  const filteredTopics = useMemo(() => {
    const q = topicSearch.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (t) => t.title.toLowerCase().includes(q) || t.sector.toLowerCase().includes(q)
    );
  }, [topics, topicSearch]);

  const unreadCount = useMemo(() => messages.filter((m) => !m.isRead).length, [messages]);

  async function handleCreateTopic(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setSaving(true);
    try {
      const res = await fetch("/api/admin/topics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle.trim(),
          sector: newSector.trim() || "Kreatif Prodüksiyon",
          description: newDesc.trim(),
          published: true,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error ?? "Konu oluşturulamadı");
        return;
      }
      setTopics((prev) => [...prev, data.topic]);
      setSelectedTopicId(data.topic.id);
      setInspectorTab("topic");
      setNewTitle("");
      setNewSector("");
      setNewDesc("");
      setShowNewTopicForm(false);
      notify(`"${data.topic.title}" konusu oluşturuldu`);
    } finally {
      setSaving(false);
    }
  }

  async function handleSaveTopic() {
    if (!activeTopic) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/topics/${activeTopic.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(topicDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error ?? "Konu güncellenemedi");
        return;
      }
      setTopics((prev) => prev.map((t) => (t.id === activeTopic.id ? data.topic : t)));
      notify("Konu ve firma bilgileri kaydedildi");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteTopic() {
    if (!activeTopic) return;
    setPendingDelete({ kind: "topic", topic: activeTopic });
  }

  async function handleSaveClip() {
    if (!activeMedia || !activeTopic) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/admin/media/${activeMedia.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(clipDraft),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error ?? "Klip kaydedilemedi");
        return;
      }
      setTopics((prev) =>
        prev.map((t) =>
          t.id === activeTopic.id
            ? { ...t, media: t.media.map((m) => (m.id === activeMedia.id ? data.item : m)) }
            : t
        )
      );
      notify("Klip başlığı ve özellikleri güncellendi");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteClip(mediaId: string) {
    if (!activeTopic) return;
    const found = activeTopic.media.find((m) => m.id === mediaId);
    if (found) setPendingDelete({ kind: "media", item: found });
  }

  async function executePendingDelete() {
    if (!pendingDelete) return;
    setSaving(true);
    try {
      if (pendingDelete.kind === "topic") {
        const target = pendingDelete.topic;
        const res = await fetch(`/api/admin/topics/${target.id}`, { method: "DELETE" });
        if (!res.ok) {
          notify("Konu silinemedi");
          return;
        }
        const data = await res.json();
        const remaining = topics.filter((t) => t.id !== target.id);
        setTopics(remaining);
        setSelectedTopicId(remaining[0]?.id ?? null);
        notify(
          data.blobDeletedCount > 0
            ? `"${target.title}" ve ${data.blobDeletedCount} dosya Vercel Blob'dan silindi`
            : `"${target.title}" konusu silindi`
        );
      } else {
        const clip = pendingDelete.item;
        const res = await fetch(`/api/admin/media/${clip.id}`, { method: "DELETE" });
        if (!res.ok) {
          notify("Medya silinemedi");
          return;
        }
        const data = await res.json();
        setTopics((prev) =>
          prev.map((t) => {
            if (t.id !== clip.topicId) return t;
            const rest = t.media.filter((m) => m.id !== clip.id);
            return {
              ...t,
              coverUrl: data.nextCoverUrl !== undefined ? data.nextCoverUrl : t.coverUrl,
              media: rest,
            };
          })
        );
        if (selectedMediaId === clip.id && activeTopic) {
          const rest = activeTopic.media.filter((m) => m.id !== clip.id);
          setSelectedMediaId(rest[0]?.id ?? null);
        }
        notify(
          data.blobDeletedCount > 0
            ? `"${clip.title}" veritabanından ve Vercel Blob'dan silindi`
            : `"${clip.title}" veritabanından silindi`
        );
      }
      setPendingDelete(null);
    } finally {
      setSaving(false);
    }
  }

  async function handleMoveClip(mediaId: string, dir: -1 | 1) {
    if (!activeTopic) return;
    const idx = activeTopic.media.findIndex((m) => m.id === mediaId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= activeTopic.media.length) return;
    const nextMedia = [...activeTopic.media];
    const [moved] = nextMedia.splice(idx, 1);
    nextMedia.splice(target, 0, moved);
    const orderedIds = nextMedia.map((m) => m.id);

    setTopics((prev) =>
      prev.map((t) =>
        t.id === activeTopic.id
          ? { ...t, media: nextMedia.map((m, i) => ({ ...m, sortOrder: i })) }
          : t
      )
    );
    await fetch("/api/admin/media", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topicId: activeTopic.id, orderedIds }),
    });
  }

  async function handleCapturePoster(posterBlob: Blob) {
    if (!activeMedia || !activeTopic) return;
    setSaving(true);
    try {
      const posterFile = new File([posterBlob], `poster-${activeMedia.id}.webp`, { type: "image/webp" });
      const posterUrl = await uploadMediaFile(posterFile, blobConfigured, () => {});
      const res = await fetch(`/api/admin/media/${activeMedia.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ posterUrl }),
      });
      if (res.ok) {
        const { item } = await res.json();
        setTopics((prev) =>
          prev.map((t) =>
            t.id === activeTopic.id
              ? { ...t, media: t.media.map((m) => (m.id === activeMedia.id ? item : m)) }
              : t
          )
        );
        notify("Aktif video karesi kapak görseli olarak ayarlandı");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleSetAsTopicCover() {
    if (!activeMedia || !activeTopic) return;
    const coverUrl = activeMedia.posterUrl ?? activeMedia.url;
    const res = await fetch(`/api/admin/topics/${activeTopic.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ coverUrl }),
    });
    if (res.ok) {
      const { topic } = await res.json();
      setTopics((prev) => prev.map((t) => (t.id === activeTopic.id ? topic : t)));
      notify("Konu vitrin kapağı güncellendi");
    }
  }

  async function handleUploadFiles(fileList: FileList | null) {
    if (!fileList || fileList.length === 0 || !activeTopic) return;
    if (uploadingRef.current) {
      notify("Mevcut yükleme tamamlanana kadar bekleyin");
      return;
    }

    const files = Array.from(fileList);
    const controller = new AbortController();
    uploadAbortRef.current = controller;
    uploadingRef.current = true;
    setUploading(true);

    let addedCount = 0;
    try {
      let lastAddedId: string | null = null;
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        setUploadLabel(`[${i + 1}/${files.length}] ${file.name} (${sizeMb} MB)`);
        setUploadStage("Medya analiz ediliyor...");
        setUploadProgress(4);

        const meta = await probeBrowserMediaFile(file);
        if (controller.signal.aborted) throw new Error("Yükleme iptal edildi");

        setUploadStage(blobConfigured ? "Vercel Blob’a yükleniyor..." : "Sunucuya yükleniyor...");
        const mediaUrl = await uploadMediaFile(
          file,
          blobConfigured,
          (pct) => setUploadProgress(Math.max(6, Math.min(92, pct))),
          controller.signal
        );

        let posterUrl: string | null = meta.mediaType === "image" ? mediaUrl : null;
        if (meta.posterBlob && !controller.signal.aborted) {
          setUploadStage("Kapak görseli hazırlanıyor...");
          setUploadProgress(94);
          try {
            const posterFile = new File([meta.posterBlob], `poster-${Date.now()}.webp`, {
              type: "image/webp",
            });
            posterUrl = await uploadMediaFile(posterFile, blobConfigured, () => {}, controller.signal);
          } catch (posterErr) {
            console.warn("[admin] Poster upload skipped (non-fatal):", posterErr);
          }
        }

        setUploadStage("Veritabanına kaydediliyor...");
        setUploadProgress(97);

        const baseTitle = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
        const res = await fetch("/api/admin/media", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            topicId: activeTopic.id,
            mediaType: meta.mediaType,
            title: baseTitle || `${activeTopic.title} Klip`,
            caption: `${meta.qualityLabel}${meta.width && meta.height ? ` · ${meta.width}×${meta.height}` : ""}`,
            url: mediaUrl,
            posterUrl,
            qualityLabel: meta.qualityLabel,
            aspectRatio: meta.aspectRatio,
            width: meta.width,
            height: meta.height,
            durationSec: meta.durationSec,
            fileSizeBytes: file.size,
          }),
        });

        if (res.status === 401) {
          onLogout();
          throw new Error("Oturum süresi doldu, lütfen yeniden giriş yapın");
        }

        const data = await res.json();
        if (!res.ok || !data.item) {
          throw new Error(data.error ?? "Medya veritabanına kaydedilemedi");
        }

        addedCount += 1;
        lastAddedId = data.item.id;
        setTopics((prev) =>
          prev.map((t) =>
            t.id === activeTopic.id
              ? { ...t, coverUrl: t.coverUrl ?? (posterUrl ?? mediaUrl), media: [...t.media, data.item] }
              : t
          )
        );
        setUploadProgress(100);
      }

      if (lastAddedId) {
        setSelectedMediaId(lastAddedId);
        setInspectorTab("clip");
      }
      if (addedCount > 0) {
        notify(`${addedCount} medya timeline’a eklendi`);
      }
    } catch (err) {
      notify((err as Error).message || "Yükleme hatası");
    } finally {
      uploadingRef.current = false;
      uploadAbortRef.current = null;
      setUploading(false);
      setUploadProgress(0);
      setUploadLabel("");
      setUploadStage("");
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }
  return (
    <div className="h-screen w-screen bg-[#09090c] text-[#f4f3ef] flex flex-col overflow-hidden select-none">
      <header className="h-13 shrink-0 border-b border-white/10 bg-[#0d0d11] px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#cc1d1d]" />
            <span className="font-display font-semibold text-sm tracking-tight">03AJANS STUDIO</span>
            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-[#a1a1aa]">
              NLE
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#070709] p-1 rounded-lg border border-white/8">
            <button
              type="button"
              onClick={() => setStudioTab("editor")}
              className={`h-7 px-3 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                studioTab === "editor" ? "bg-[#1d1d24] text-white" : "text-[#9898a0] hover:text-white"
              }`}
            >
              <Film className="w-3.5 h-3.5" />
              Portfolyo Stüdyosu
            </button>
            <button
              type="button"
              onClick={() => setStudioTab("messages")}
              className={`h-7 px-3 rounded-md text-xs font-medium flex items-center gap-1.5 cursor-pointer ${
                studioTab === "messages" ? "bg-[#1d1d24] text-white" : "text-[#9898a0] hover:text-white"
              }`}
            >
              <Mail className="w-3.5 h-3.5" />
              Mesajlar &amp; Güvenlik
              {unreadCount > 0 ? (
                <span className="px-1.5 rounded-full bg-[#cc1d1d] text-[10px] text-white">
                  {unreadCount}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden xl:flex items-center gap-2 font-mono text-[11px] text-[#9898a0]">
            <Database className="w-3.5 h-3.5" />
            <span>{storageMode === "postgres" ? "Neon Postgres" : "Yerel Dev DB"}</span>
            <span>·</span>
            <span>{blobConfigured ? "Vercel Blob 4K" : "Yerel Medya"}</span>
          </div>
          <Link
            href="/portfolyo"
            target="_blank"
            className="h-8 px-3 rounded-md border border-white/12 text-xs text-[#d4d4d8] hover:text-white inline-flex items-center gap-1.5"
          >
            <span>Canlı Portfolyo</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={onLogout}
            className="h-8 px-3 rounded-md border border-white/12 text-xs text-[#a1a1aa] hover:text-white inline-flex items-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Çıkış</span>
          </button>
        </div>
      </header>

      {uploading ? (
        <div className="shrink-0 bg-[#14141a] border-b border-[#cc1d1d]/40 px-4 py-2.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <Loader2 className="w-4 h-4 animate-spin text-[#cc1d1d] shrink-0" />
            <div className="min-w-0 flex-1 space-y-1">
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="font-medium text-[#f4f3ef] truncate">{uploadLabel}</span>
                <span className="font-mono text-[11px] text-[#a1a1aa] shrink-0">
                  {uploadStage} · %{uploadProgress}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full bg-[#cc1d1d] transition-[width] duration-200 ease-out"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => uploadAbortRef.current?.abort()}
            className="h-7 px-3 rounded border border-white/18 text-[11px] text-[#f4f3ef] hover:bg-white/10 shrink-0 cursor-pointer"
          >
            İptal
          </button>
        </div>
      ) : null}

      {toast ? (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-lg bg-[#f4f3ef] text-[#070709] text-xs font-medium shadow-xl">
          {toast}
        </div>
      ) : null}

      {studioTab === "messages" ? (
        <AdminMessagesPanel messages={messages} onRefresh={loadAll} />
      ) : loading ? (
        <div className="flex-1 flex items-center justify-center gap-2 text-xs font-mono text-[#9898a0]">
          <Loader2 className="w-4 h-4 animate-spin text-[#cc1d1d]" />
          <span>KONULAR VE MEDYA KÜTÜPHANESİ YÜKLENİYOR...</span>
        </div>
      ) : (
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 min-h-0 overflow-hidden">
            {/* LEFT PANE: PROJECT BIN (KONULAR / MARKALAR) */}
            <aside className="lg:col-span-3 border-r border-white/10 bg-[#0d0d11] flex flex-col min-h-0">
              <div className="p-3 border-b border-white/10 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-[#a1a1aa]">
                    KONULAR / MARKALAR ({topics.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowNewTopicForm((v) => !v)}
                    className="inline-flex items-center gap-1 h-7 px-2.5 rounded-md bg-[#f4f3ef] text-[#070709] text-[11px] font-medium hover:bg-white cursor-pointer"
                  >
                    <FolderPlus className="w-3.5 h-3.5" />
                    Yeni Konu
                  </button>
                </div>

                {showNewTopicForm ? (
                  <form
                    onSubmit={handleCreateTopic}
                    className="p-3 rounded-lg bg-[#14141a] border border-white/12 space-y-2"
                  >
                    <input
                      type="text"
                      required
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="Firma / Konu Başlığı (örn. X Firması)"
                      className="w-full h-8 px-2.5 rounded bg-[#09090c] border border-white/12 text-xs text-white"
                    />
                    <input
                      type="text"
                      value={newSector}
                      onChange={(e) => setNewSector(e.target.value)}
                      placeholder="Sektör (opsiyonel)"
                      className="w-full h-8 px-2.5 rounded bg-[#09090c] border border-white/12 text-xs text-white"
                    />
                    <textarea
                      rows={2}
                      value={newDesc}
                      onChange={(e) => setNewDesc(e.target.value)}
                      placeholder="Kısa konu açıklaması"
                      className="w-full p-2 rounded bg-[#09090c] border border-white/12 text-xs text-white resize-none"
                    />
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={saving}
                        className="flex-1 h-8 rounded bg-[#cc1d1d] text-white text-xs font-medium hover:bg-[#e02424] cursor-pointer"
                      >
                        Konu Aç
                      </button>
                      <button
                        type="button"
                        onClick={() => setShowNewTopicForm(false)}
                        className="h-8 px-3 rounded border border-white/12 text-xs text-[#a1a1aa] cursor-pointer"
                      >
                        İptal
                      </button>
                    </div>
                  </form>
                ) : null}

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#6c6c75] absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={topicSearch}
                    onChange={(e) => setTopicSearch(e.target.value)}
                    placeholder="Konu ara"
                    className="w-full h-8 pl-8 pr-2.5 rounded-md bg-[#09090c] border border-white/10 text-xs text-white placeholder:text-[#6c6c75]"
                  />
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {filteredTopics.map((topic) => {
                  const selected = topic.id === selectedTopicId;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopicId(topic.id)}
                      className={`w-full text-left p-2.5 rounded-lg border transition-colors flex items-center gap-3 cursor-pointer ${
                        selected
                          ? "bg-[#1a1a22] border-white/20"
                          : "bg-transparent border-transparent hover:bg-white/[0.04]"
                      }`}
                    >
                      <div className="w-11 h-11 rounded-md overflow-hidden bg-[#16161c] shrink-0 border border-white/10">
                        {topic.coverUrl ? (
                          <img src={topic.coverUrl} alt="" className="w-full h-full object-cover" />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#6c6c75]">
                            <Film className="w-4 h-4" />
                          </div>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                              topic.published ? "bg-emerald-400" : "bg-amber-400"
                            }`}
                          />
                          <p className="text-xs font-medium text-[#f4f3ef] truncate">{topic.title}</p>
                        </div>
                        <p className="text-[11px] text-[#9898a0] truncate mt-0.5">{topic.sector}</p>
                        <p className="font-mono text-[10px] text-[#6c6c75] mt-0.5">
                          {topic.media.length} medya
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            <StudioMonitorPane
              topic={activeTopic}
              media={activeMedia}
              qualityLabel={clipDraft.qualityLabel}
              saving={saving}
              uploading={uploading}
              onTriggerUpload={() => !uploadingRef.current && fileInputRef.current?.click()}
              onError={(msg) => notify(msg)}
              onCapturePoster={handleCapturePoster}
              onSetTopicCover={handleSetAsTopicCover}
              onRequestDeleteMedia={(item) => setPendingDelete({ kind: "media", item })}
            />

            <StudioInspectorPane
              tab={inspectorTab}
              onTabChange={setInspectorTab}
              activeTopic={activeTopic}
              activeMedia={activeMedia}
              topicDraft={topicDraft}
              setTopicDraft={setTopicDraft}
              clipDraft={clipDraft}
              setClipDraft={setClipDraft}
              saving={saving}
              onSaveClip={handleSaveClip}
              onDeleteClip={handleDeleteClip}
              onSetTopicCover={handleSetAsTopicCover}
              onSaveTopic={handleSaveTopic}
              onDeleteTopic={handleDeleteTopic}
            />
          </div>

          {/* BOTTOM CAPCUT / PREMIERE MULTI-CLIP TIMELINE TRACK */}
          <section
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault();
              handleUploadFiles(e.dataTransfer.files);
            }}
            className="h-44 shrink-0 border-t border-white/12 bg-[#0b0b0f] flex flex-col"
          >
            <div className="h-9 px-4 border-b border-white/8 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-[11px] font-mono text-[#9898a0]">
                <span className="text-[#f4f3ef]">TIMELINE TRACK</span>
                <span>·</span>
                <span>{activeTopic?.media.length ?? 0} KLİP</span>
                {uploading ? (
                  <span className="text-[#cc1d1d] flex items-center gap-2">
                    <Loader2 className="w-3 h-3 animate-spin" />
                    {uploadLabel} ({uploadProgress}%)
                  </span>
                ) : (
                  <span className="hidden sm:inline text-[#6c6c75]">
                    Sınırsız video/fotoğraf sürükleyip bırakabilirsiniz (4K yüksek kalite destekli)
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  accept="video/*,image/*"
                  onChange={(e) => handleUploadFiles(e.target.files)}
                  className="hidden"
                />
                <button
                  type="button"
                  disabled={!activeTopic || uploading}
                  onClick={() => fileInputRef.current?.click()}
                  className="h-7 px-3 rounded-md bg-[#cc1d1d] hover:bg-[#e02424] text-white text-[11px] font-medium inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Video / Görsel Ekle</span>
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-x-auto px-4 py-2.5 flex items-center gap-3">
              {activeTopic?.media.map((clip, idx) => {
                const isSelected = clip.id === selectedMediaId;
                return (
                  <div
                    key={clip.id}
                    onClick={() => {
                      setSelectedMediaId(clip.id);
                      setInspectorTab("clip");
                    }}
                    className={`group shrink-0 w-44 h-26 rounded-lg border overflow-hidden relative cursor-pointer transition-colors ${
                      isSelected
                        ? "border-[#cc1d1d] ring-1 ring-[#cc1d1d]/60 bg-[#17171f]"
                        : "border-white/12 bg-[#121218] hover:border-white/30"
                    }`}
                  >
                    {clip.posterUrl || clip.mediaType === "image" ? (
                      <img
                        src={clip.posterUrl ?? clip.url}
                        alt={clip.title}
                        className="w-full h-full object-cover opacity-80"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#16161e] flex items-center justify-center">
                        <Film className="w-5 h-5 text-[#6c6c75]" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

                    <div className="absolute top-1.5 left-1.5 right-1.5 flex items-center justify-between text-[10px] font-mono">
                      <span className="px-1.5 py-0.5 rounded bg-black/75 text-white flex items-center gap-1">
                        {clip.mediaType === "video" ? (
                          <Film className="w-2.5 h-2.5 text-[#cc1d1d]" />
                        ) : (
                          <ImageIcon className="w-2.5 h-2.5 text-[#a1a1aa]" />
                        )}
                        {String(idx + 1).padStart(2, "0")}
                      </span>

                      <div
                        className={`flex items-center gap-0.5 transition-opacity ${
                          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => handleMoveClip(clip.id, -1)}
                          aria-label="Sola taşı"
                          className="w-5 h-5 rounded bg-black/80 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
                        >
                          <ChevronLeft className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleMoveClip(clip.id, 1)}
                          aria-label="Sağa taşı"
                          className="w-5 h-5 rounded bg-black/80 text-white flex items-center justify-center hover:bg-white/20 cursor-pointer"
                        >
                          <ChevronRight className="w-3 h-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setPendingDelete({ kind: "media", item: clip })}
                          aria-label="Klibi sil"
                          title="Klibi sil"
                          className="w-5 h-5 rounded bg-[#cc1d1d]/90 text-white flex items-center justify-center hover:bg-[#e02424] cursor-pointer ml-0.5"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 p-2">
                      <p className="text-[11px] font-medium text-white truncate">{clip.title}</p>
                      <p className="font-mono text-[9px] text-[#a1a1aa] truncate">
                        {clip.qualityLabel}
                      </p>
                    </div>
                  </div>
                );
              })}

              {activeTopic ? (
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => !uploadingRef.current && fileInputRef.current?.click()}
                  className="shrink-0 w-36 h-26 disabled:opacity-40 rounded-lg border border-dashed border-white/18 hover:border-white/40 bg-white/[0.02] flex flex-col items-center justify-center gap-1.5 text-xs text-[#9898a0] hover:text-white cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Medya Ekle</span>
                </button>
              ) : null}
            </div>
          </section>
        </div>
      )}

      {pendingDelete ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Kalıcı silme onayı"
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => !saving && setPendingDelete(null)}
        >
          <div
            className="w-full max-w-md rounded-xl border border-white/15 bg-[#121217] p-6 space-y-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start gap-3.5">
              <span className="w-10 h-10 rounded-lg bg-red-500/15 border border-red-500/35 flex items-center justify-center shrink-0 text-[#f87171]">
                <AlertTriangle className="w-5 h-5" />
              </span>
              <div className="space-y-1 min-w-0">
                <h3 className="font-display text-base font-semibold text-[#f4f3ef]">
                  {pendingDelete.kind === "media"
                    ? pendingDelete.item.mediaType === "video"
                      ? "Videoyu kalıcı olarak sil"
                      : "Görseli kalıcı olarak sil"
                    : "Konuyu ve tüm medyalarını sil"}
                </h3>
                <p className="text-xs text-[#a1a1aa] leading-relaxed">
                  {pendingDelete.kind === "media" ? (
                    <>
                      <strong className="text-[#f4f3ef]">{pendingDelete.item.title}</strong> hem
                      Neon Postgres veritabanından hem Vercel Blob deposundan kalıcı olarak
                      kaldırılacak. Bu işlem geri alınamaz.
                    </>
                  ) : (
                    <>
                      <strong className="text-[#f4f3ef]">{pendingDelete.topic.title}</strong> konusu
                      ve içindeki tüm video/görseller veritabanından ve Vercel Blob deposundan kalıcı
                      olarak silinecek. Bu işlem geri alınamaz.
                    </>
                  )}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-white/10">
              <button
                type="button"
                disabled={saving}
                onClick={() => setPendingDelete(null)}
                className="h-9 px-4 rounded-md border border-white/14 text-xs text-[#d4d4d8] hover:bg-white/8 cursor-pointer"
              >
                İptal
              </button>
              <button
                type="button"
                disabled={saving}
                onClick={executePendingDelete}
                className="h-9 px-4 rounded-md bg-[#cc1d1d] hover:bg-[#e02424] text-white text-xs font-medium inline-flex items-center gap-1.5 disabled:opacity-60 cursor-pointer"
              >
                {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                <span>Kalıcı Olarak Sil</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}