"use client";

import { useEffect, useState, useCallback } from "react";
import type { Listicle, ListicleStatus } from "@/types";
import dynamic from "next/dynamic";
import { useLanguage } from "./components/LanguageProvider";

// Lazy-load CodePreview to avoid SSR issues with PrismJS
const CodePreview = dynamic(() => import("./components/CodePreview"), {
  ssr: false,
  loading: () => (
    <div className="h-40 flex items-center justify-center bg-[#282c34] rounded-xl">
      <span className="text-[#5c6370] text-xs font-mono">Loading…</span>
    </div>
  ),
});

// ============================================================
// Status Badge Component
// ============================================================

const STATUS_STYLE: Record<
  ListicleStatus,
  { dotClass: string; bgClass: string; textClass: string }
> = {
  Completed: {
    dotClass: "bg-status-completed",
    bgClass: "bg-status-completed-bg",
    textClass: "text-status-completed",
  },
  "In-Progress": {
    dotClass: "bg-status-progress",
    bgClass: "bg-status-progress-bg",
    textClass: "text-status-progress",
  },
  Failed: {
    dotClass: "bg-status-failed",
    bgClass: "bg-status-failed-bg",
    textClass: "text-status-failed",
  },
  Pending: {
    dotClass: "bg-status-pending",
    bgClass: "bg-status-pending-bg",
    textClass: "text-status-pending",
  },
};

function StatusBadge({ status }: { status: ListicleStatus }) {
  const { t } = useLanguage();
  const style = STATUS_STYLE[status] ?? STATUS_STYLE.Pending;
  const label = t.dashboard.status[status] ?? status;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${style.bgClass} ${style.textClass}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${style.dotClass} ${
          status === "In-Progress" ? "animate-pulse-soft" : ""
        }`}
      />
      {label}
    </span>
  );
}

// ============================================================
// Empty State Component
// ============================================================

function EmptyState() {
  const { t } = useLanguage();
  const d = t.dashboard.empty;
  return (
    <div className="animate-fade-in flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-lighter bg-surface-elevated px-6 py-20 text-center">
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-cream">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-orange"
        >
          <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="12" y1="18" x2="12" y2="12" />
          <line x1="9" y1="15" x2="15" y2="15" />
        </svg>
      </div>
      <h3 className="mb-1 text-lg font-semibold text-black">{d.title}</h3>
      <p className="mb-6 max-w-sm text-sm text-gray">{d.description}</p>
      <a
        href="/create"
        className="inline-flex items-center gap-2 rounded-lg bg-orange px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-orange-light hover:shadow-md active:scale-[0.97]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        {d.cta}
      </a>
    </div>
  );
}

// ============================================================
// Loading Skeleton
// ============================================================

function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-gray-lighter bg-white p-5">
      <div className="h-10 w-10 animate-pulse rounded-lg bg-gray-lighter" />
      <div className="flex-1 space-y-2">
        <div className="h-4 w-40 animate-pulse rounded bg-gray-lighter" />
        <div className="h-3 w-60 animate-pulse rounded bg-gray-lighter" />
      </div>
      <div className="h-6 w-20 animate-pulse rounded-full bg-gray-lighter" />
    </div>
  );
}

// ============================================================
// Small helpers
// ============================================================

function CardPreviewLabel() {
  const { t } = useLanguage();
  return <>{t.dashboard.card.preview}</>;
}

// ============================================================
function ListicleCard({
  listicle,
  index,
  onClick,
  onDelete,
  isDeleting,
}: {
  listicle: Listicle;
  index: number;
  onClick: () => void;
  onDelete: (listicle: Listicle) => void;
  isDeleting: boolean;
}) {
  const { t, lang } = useLanguage();
  const locale = lang === "es" ? "es-ES" : "en-US";
  const formattedDate = new Date(listicle.createdAt).toLocaleDateString(
    locale,
    {
      day: "numeric",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  return (
    <div
      onClick={onClick}
      className={`group flex items-center gap-4 rounded-xl border border-gray-lighter bg-white p-5 cursor-pointer transition-all duration-300 hover:border-cream-dark hover:shadow-lg hover:shadow-navy/5 hover:scale-[1.005] active:scale-[0.995] ${
        isDeleting ? "opacity-40 scale-95 pointer-events-none border-status-failed/20 bg-status-failed-bg/5" : ""
      }`}
      style={{ animationDelay: `${index * 0.06}s` }}
    >
      {/* Icon */}
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cream text-orange font-bold text-sm transition-colors group-hover:bg-orange group-hover:text-white">
        {listicle.productName.charAt(0).toUpperCase()}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <h3 className="truncate text-sm font-semibold text-black">
          {listicle.productName}
        </h3>
        <p className="mt-0.5 flex items-center gap-2 truncate text-xs text-gray">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="shrink-0"
          >
            <circle cx="12" cy="12" r="10" />
            <polyline points="12 6 12 12 16 14" />
          </svg>
          {formattedDate}
        </p>
      </div>

      {/* Status Badge */}
      <StatusBadge status={listicle.status} />

      {/* Action Buttons */}
      <div className="flex items-center gap-2 shrink-0">
        {listicle.status === "Completed" && listicle.url ? (
          <a
            href={`/api/preview?id=${listicle.id}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-navy/20 bg-navy/5 px-3.5 py-2 text-xs font-semibold text-navy transition-all hover:bg-navy hover:text-white active:scale-[0.97]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
              <polyline points="15 3 21 3 21 9" />
              <line x1="10" y1="14" x2="21" y2="3" />
            </svg>
            <CardPreviewLabel />
          </a>
        ) : (
          <div className="w-[110px]" /> /* Spacer to maintain alignment */
        )}

        {/* Delete Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(listicle);
          }}
          disabled={isDeleting}
          className="rounded-lg p-2 text-gray hover:bg-status-failed-bg hover:text-status-failed transition-colors disabled:opacity-40"
          title={t.dashboard.card.delete}
        >
          {isDeleting ? (
            <svg className="animate-spin h-4 w-4 text-status-failed" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <line x1="10" y1="11" x2="10" y2="17" />
              <line x1="14" y1="11" x2="14" y2="17" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

// ============================================================
// Details Modal Component
// ============================================================

interface ListicleDetailsModalProps {
  listicle: Listicle | null;
  onClose: () => void;
  onDelete: (listicle: Listicle) => void;
  isDeleting: boolean;
}

function ListicleDetailsModal({ 
  listicle, 
  onClose,
  onDelete,
  isDeleting
}: ListicleDetailsModalProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const [showPreviewFrame, setShowPreviewFrame] = useState(true);
  const [previewTab, setPreviewTab] = useState<"iframe" | "source">("iframe");
  const [htmlSource, setHtmlSource] = useState<string | null>(null);
  const [loadingSource, setLoadingSource] = useState(false);
  const { t, lang } = useLanguage();
  const m = t.dashboard.modal;

  if (!listicle) return null;

  const locale = lang === "es" ? "es-ES" : "en-US";
  const formattedDate = new Date(listicle.createdAt).toLocaleDateString(
    locale,
    {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }
  );

  const handleCopyId = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(listicle.id);
      setCopiedId(true);
      setTimeout(() => setCopiedId(false), 2000);
    } catch (err) {
      console.error("Error al copiar ID:", err);
    }
  };

  const handleCopyUrl = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!listicle.url) return;
    try {
      await navigator.clipboard.writeText(listicle.url);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch (err) {
      console.error("Error al copiar URL:", err);
    }
  };

  // Fetch HTML source for syntax highlighting
  const fetchHtmlSource = async () => {
    if (!listicle?.url || htmlSource !== null) return;
    setLoadingSource(true);
    try {
      const res = await fetch(`/api/preview?id=${listicle.id}`);
      const text = await res.text();
      // Pretty-print: limit to first 300 lines to keep it manageable
      const lines = text.split("\n").slice(0, 300);
      setHtmlSource(lines.join("\n") + (text.split("\n").length > 300 ? "\n<!-- … truncado a 300 líneas -->" : ""));
    } catch {
      setHtmlSource("<!-- No se pudo cargar el HTML. Puede ser un error de CORS. -->");
    } finally {
      setLoadingSource(false);
    }
  };

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-navy/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-3xl max-h-[95vh] sm:max-h-[90vh] flex flex-col bg-white rounded-2xl border border-gray-lighter shadow-2xl overflow-hidden animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between border-b border-gray-lighter p-6 bg-surface-elevated">
          <div>
            <span className="text-xs font-semibold uppercase tracking-wider text-gray-light mb-1 block">
              {m.subtitle}
            </span>
            <h2 className="text-xl font-bold text-black flex items-center gap-2">
              {listicle.productName}
            </h2>
            <a 
              href={listicle.productUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-xs text-orange hover:text-orange-dark hover:underline flex items-center gap-1 mt-1 font-medium"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              {m.visitProduct}
            </a>
          </div>
          <button 
            onClick={onClose}
            className="rounded-lg p-1.5 text-gray hover:bg-gray-lighter hover:text-black transition-colors"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-surface-elevated rounded-xl p-4 border border-gray-lighter">
              <span className="text-xs font-semibold text-gray block mb-1">{m.status}</span>
              <StatusBadge status={listicle.status} />
            </div>
            <div className="bg-surface-elevated rounded-xl p-4 border border-gray-lighter">
              <span className="text-xs font-semibold text-gray block mb-1">{m.createdAt}</span>
              <span className="text-sm font-medium text-black">{formattedDate}</span>
            </div>
          </div>

          <div className="bg-surface-elevated rounded-xl p-4 border border-gray-lighter flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <span className="text-xs font-semibold text-gray block mb-1">{m.recordId}</span>
              <code className="text-xs text-navy font-mono break-all">{listicle.id}</code>
            </div>
            <button 
              onClick={handleCopyId}
              className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-navy/20 bg-white hover:bg-navy/5 text-navy transition-colors active:scale-[0.97]"
            >
              {copiedId ? (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-status-completed"><polyline points="20 6 9 17 4 12"/></svg>
                  <span>{m.copied}</span>
                </>
              ) : (
                <>
                  <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                  <span>{m.copyId}</span>
                </>
              )}
            </button>
          </div>

          {/* Details based on Status */}
          {listicle.status === "Completed" && listicle.url && (
            <div className="space-y-4">
              <div className="flex flex-col md:flex-row gap-3">
                <a
                  href={`/api/preview?id=${listicle.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-orange px-4 py-3 text-sm font-semibold text-white shadow-md shadow-orange/20 hover:bg-orange-light hover:shadow-lg transition-all active:scale-[0.97]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                  {m.openListicle}
                </a>
                <a
                  href={`/api/preview?id=${listicle.id}&download=true`}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-orange bg-white dark:bg-surface hover:bg-orange/5 dark:hover:bg-orange/10 px-4 py-3 text-sm font-semibold text-orange transition-all active:scale-[0.97]"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
                  {m.downloadListicle}
                </a>
                <button
                  onClick={handleCopyUrl}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-navy/20 dark:border-navy/40 bg-white dark:bg-surface px-4 py-3 text-sm font-semibold text-navy hover:bg-navy/5 dark:hover:bg-navy/10 transition-colors active:scale-[0.97]"
                >
                  {copiedUrl ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-status-completed"><polyline points="20 6 9 17 4 12"/></svg>
                      <span>{m.copied}!</span>
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2 2h9a2 2 0 0 1 2 2v1"/></svg>
                      <span>{m.copyLink}</span>
                    </>
                  )}
                </button>
              </div>

              {/* ── Previsualización Interactiva con Syntax Highlighter ── */}
              <div className="border border-gray-lighter rounded-xl overflow-hidden bg-white">
                {/* Tab Bar Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-surface-elevated border-b border-gray-lighter">
                  {/* Live indicator + title */}
                  <span className="text-xs font-semibold text-navy flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-status-completed opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-status-completed"></span>
                    </span>
                    {m.previewTitle}
                  </span>

                  {/* Tab switcher */}
                  <div className="flex items-center gap-1 bg-gray-lighter/60 rounded-lg p-0.5">
                    <button
                      onClick={() => { setShowPreviewFrame(true); setPreviewTab("iframe"); }}
                      className={`text-xs font-semibold px-3 py-1 rounded-md transition-all ${
                        previewTab === "iframe"
                          ? "bg-white text-navy shadow-sm"
                          : "text-gray hover:text-black"
                      }`}
                    >
                      {m.tabPreview}
                    </button>
                    <button
                      onClick={() => {
                        setPreviewTab("source");
                        setShowPreviewFrame(true);
                        fetchHtmlSource();
                      }}
                      className={`text-xs font-semibold px-3 py-1 rounded-md transition-all flex items-center gap-1 ${
                        previewTab === "source"
                          ? "bg-[#282c34] text-[#abb2bf] shadow-sm"
                          : "text-gray hover:text-black"
                      }`}
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
                      {m.tabSource}
                    </button>
                    <button
                      onClick={() => setShowPreviewFrame(!showPreviewFrame)}
                      className="text-xs text-gray hover:text-black px-2 py-1 rounded-md transition-colors"
                      title={showPreviewFrame ? "Ocultar" : "Mostrar"}
                    >
                      {showPreviewFrame ? (
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>
                      ) : (
                        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                      )}
                    </button>
                  </div>
                </div>

                {/* Panel content */}
                {showPreviewFrame && (
                  <div
                    className={`w-full transition-all duration-300 ${
                      previewTab === "source" ? "" : "h-[340px] sm:h-[380px]"
                    }`}
                  >
                    {previewTab === "iframe" ? (
                      <iframe
                        src={`/api/preview?id=${listicle.id}`}
                        className="w-full h-full border-none bg-white"
                        title={`Preview of listicle ${listicle.productName}`}
                        loading="lazy"
                      />
                    ) : (
                      <div className="max-h-[420px] overflow-auto">
                        {loadingSource ? (
                          <div className="h-40 flex items-center justify-center bg-[#282c34]">
                            <div className="flex items-center gap-2 text-[#5c6370]">
                              <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                              </svg>
                              <span className="text-xs font-mono">{m.loadingSource}</span>
                            </div>
                          </div>
                        ) : (
                          <CodePreview
                            code={htmlSource ?? "<!-- Sin código disponible -->"}
                            language="html"
                            label="HTML · OneDark"
                          />
                        )}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {listicle.status === "In-Progress" && (
            <div className="flex flex-col items-center justify-center p-8 bg-status-progress-bg/20 rounded-xl border border-status-progress/20 text-center space-y-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-status-progress-bg text-status-progress relative">
                <svg className="animate-spin h-6 w-6 text-status-progress" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              </div>
              <div>
                <h4 className="font-semibold text-black text-base">{m.inProgressTitle}</h4>
                <p className="text-xs text-gray mt-1 max-w-md">{m.inProgressDesc}</p>
              </div>
              <div className="w-full max-w-xs bg-gray-lighter h-1.5 rounded-full overflow-hidden">
                <div className="bg-status-progress h-full animate-pulse-soft w-2/3 rounded-full"></div>
              </div>
            </div>
          )}

          {listicle.status === "Failed" && (
            <div className="flex flex-col p-5 bg-status-failed-bg/20 rounded-xl border border-status-failed/20 space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-status-failed-bg text-status-failed">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                </div>
                <div>
                  <h4 className="font-semibold text-black text-sm">{m.failedTitle}</h4>
                  <p className="text-xs text-gray">{m.failedDesc}</p>
                </div>
              </div>
              <div className="text-xs text-status-failed bg-status-failed-bg/40 p-3 rounded-lg border border-status-failed/10 font-medium">
                {m.failedSuggestions}
                <ul className="list-disc pl-4 mt-1.5 space-y-1 text-gray">
                  <li>{m.failedTip1}</li>
                  <li>{m.failedTip2}</li>
                  <li>{m.failedTip3} <code className="font-mono text-black">listicles-bucket</code> {m.failedTip3b}</li>
                </ul>
              </div>
            </div>
          )}

          {listicle.status === "Pending" && (
            <div className="flex flex-col items-center justify-center p-8 bg-surface-elevated rounded-xl border border-gray-lighter text-center space-y-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-lighter text-gray">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div>
                <h4 className="font-semibold text-black text-sm">{m.pendingTitle}</h4>
                <p className="text-xs text-gray mt-1">{m.pendingDesc}</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-lighter p-4 bg-surface-elevated flex items-center justify-between">
          <button
            onClick={() => {
              if (listicle) {
                onDelete(listicle);
              }
            }}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-status-failed/20 bg-status-failed-bg/10 hover:bg-status-failed-bg text-status-failed transition-all active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none flex items-center gap-1.5"
          >
            {isDeleting ? (
              <>
                <svg className="animate-spin h-4 w-4 text-status-failed" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>{m.deleting}</span>
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                <span>{m.deleteListicle}</span>
              </>
            )}
          </button>
          
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 text-sm font-semibold rounded-xl border border-gray-lighter bg-white hover:bg-surface-elevated text-black transition-colors active:scale-[0.97]"
          >
            {m.close}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Delete Confirmation Modal Component
// ============================================================

interface DeleteConfirmationModalProps {
  listicle: Listicle | null;
  onClose: () => void;
  onConfirm: () => void;
  isDeleting: boolean;
}

function DeleteConfirmationModal({
  listicle,
  onClose,
  onConfirm,
  isDeleting,
}: DeleteConfirmationModalProps) {
  const [inputValue, setInputValue] = useState("");
  const { t } = useLanguage();
  const dm = t.dashboard.deleteModal;

  if (!listicle) return null;

  const isMatched = inputValue.trim() === listicle.productName.trim();

  return (
    <div 
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-navy/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-md bg-white rounded-2xl border border-gray-lighter shadow-2xl overflow-hidden animate-slide-up p-6 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Warning Icon & Title */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-status-failed-bg text-status-failed">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </div>
          <h3 className="text-lg font-bold text-black">{dm.title}</h3>
          <p className="text-xs text-gray">
            {dm.description.replace("<name>", listicle.productName)}
          </p>
        </div>

        {/* Input area */}
        <div className="space-y-2">
          <label className="block text-xs font-semibold text-black">
            {dm.label}
          </label>
          <div className="bg-surface-elevated text-xs font-mono py-1.5 px-3 rounded-lg border border-gray-lighter text-center text-gray select-none select-none">
            {listicle.productName}
          </div>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isDeleting}
            placeholder={dm.placeholder}
            className="w-full rounded-xl border border-gray-lighter bg-white px-4 py-2.5 text-sm text-black placeholder:text-gray-light outline-none transition-all focus:border-status-failed focus:ring-2 focus:ring-status-failed/10 disabled:opacity-50"
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl border border-gray-lighter bg-white hover:bg-surface-elevated text-black transition-colors"
          >
            {dm.cancel}
          </button>
          <button
            onClick={onConfirm}
            disabled={!isMatched || isDeleting}
            className="flex-1 px-4 py-2.5 text-sm font-semibold rounded-xl bg-status-failed text-white hover:bg-status-failed/95 shadow-md shadow-status-failed/10 transition-all active:scale-[0.97] disabled:opacity-40 disabled:pointer-events-none disabled:shadow-none"
          >
            {isDeleting ? dm.deleting : dm.confirm}
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Dashboard Page (Main)
// ============================================================

export default function DashboardPage() {
  const { t } = useLanguage();
  const d = t.dashboard;
  const [listicles, setListicles] = useState<Listicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedListicle, setSelectedListicle] = useState<Listicle | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [listicleToDelete, setListicleToDelete] = useState<Listicle | null>(null);

  const fetchListicles = useCallback(async () => {
    try {
      const res = await fetch("/api/listicles");
      if (!res.ok) throw new Error("Error al cargar los listicles.");
      const data: Listicle[] = await res.json();
      setListicles(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido.");
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load + polling every 8 seconds for status updates
  useEffect(() => {
    fetchListicles();
    const interval = setInterval(fetchListicles, 8000);
    return () => clearInterval(interval);
  }, [fetchListicles]);

  // Stats
  const completed = listicles.filter((l) => l.status === "Completed").length;
  const inProgress = listicles.filter((l) => l.status === "In-Progress").length;
  const failed = listicles.filter((l) => l.status === "Failed").length;

  // Track the currently open listicle dynamically if its data updates during polling
  const activeListicle = selectedListicle
    ? listicles.find((l) => l.id === selectedListicle.id) || selectedListicle
    : null;

  // Delete handler: Database + Storage
  const handleDeleteListicle = (listicle: Listicle) => {
    setListicleToDelete(listicle);
  };

  const executeDelete = async (id: string) => {
    setDeletingId(id);
    try {
      const res = await fetch(`/api/listicles?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? "Error al eliminar el listicle.");
      }

      // Remove from state on success
      setListicles((prev) => prev.filter((l) => l.id !== id));
      if (selectedListicle?.id === id) {
        setSelectedListicle(null);
      }
    } catch (err) {
      alert(err instanceof Error ? err.message : "Error inesperado al eliminar.");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 py-6 sm:py-10">
      {/* ---- Header ---- */}
      <div className="animate-fade-in mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-black">
            {d.title}
          </h1>
          <p className="mt-1 text-sm text-gray">{d.subtitle}</p>
        </div>
        <a
          href="/create"
          className="inline-flex items-center gap-2 self-start rounded-xl bg-orange px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange/20 transition-all hover:bg-orange-light hover:shadow-lg hover:shadow-orange/30 active:scale-[0.97]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          {d.generateBtn}
        </a>
      </div>

      {/* ---- Stats Cards ---- */}
      <div className="animate-fade-in mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-gray-lighter bg-white p-5 transition-shadow hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-completed-bg">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-status-completed"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-black">{completed}</p>
              <p className="text-xs font-medium text-gray">{d.stats.completed}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-lighter bg-white p-5 transition-shadow hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-progress-bg">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-status-progress animate-pulse-soft"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-black">{inProgress}</p>
              <p className="text-xs font-medium text-gray">{d.stats.inProgress}</p>
            </div>
          </div>
        </div>
        <div className="rounded-xl border border-gray-lighter bg-white p-5 transition-shadow hover:shadow-md">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-status-failed-bg">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-status-failed"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>
            </div>
            <div>
              <p className="text-2xl font-bold text-black">{failed}</p>
              <p className="text-xs font-medium text-gray">{d.stats.failed}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ---- Error Banner ---- */}
      {error && (
        <div className="animate-fade-in mb-6 flex items-center gap-3 rounded-xl border border-status-failed/20 bg-status-failed-bg px-5 py-4 text-sm text-status-failed">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
          <span className="font-medium">{error}</span>
          <button
            onClick={fetchListicles}
            className="ml-auto rounded-lg bg-status-failed/10 px-3 py-1 text-xs font-semibold transition-colors hover:bg-status-failed/20"
          >
            {d.retry}
          </button>
        </div>
      )}

      {/* ---- Listicle List ---- */}
      <div className="space-y-3">
        {loading ? (
          <>
            <SkeletonRow />
            <SkeletonRow />
            <SkeletonRow />
          </>
        ) : listicles.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="stagger-children space-y-3">
            {listicles.map((listicle, i) => (
              <ListicleCard 
                key={listicle.id} 
                listicle={listicle} 
                index={i} 
                onClick={() => setSelectedListicle(listicle)}
                onDelete={handleDeleteListicle}
                isDeleting={deletingId === listicle.id}
              />
            ))}
          </div>
        )}
      </div>

      {/* ---- Listicle Details Modal ---- */}
      <ListicleDetailsModal 
        listicle={activeListicle} 
        onClose={() => setSelectedListicle(null)} 
        onDelete={handleDeleteListicle}
        isDeleting={deletingId === activeListicle?.id}
      />

      {/* ---- Delete Confirmation Modal ---- */}
      <DeleteConfirmationModal
        listicle={listicleToDelete}
        onClose={() => setListicleToDelete(null)}
        onConfirm={async () => {
          if (listicleToDelete) {
            const id = listicleToDelete.id;
            setListicleToDelete(null);
            await executeDelete(id);
          }
        }}
        isDeleting={deletingId === listicleToDelete?.id}
      />
    </div>
  );
}
