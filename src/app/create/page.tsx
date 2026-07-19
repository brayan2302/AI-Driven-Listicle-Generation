"use client";

import { useState, useRef, type FormEvent, type ChangeEvent } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "../components/LanguageProvider";

// ============================================================
// Create Listicle Page — Generation Form
// ============================================================

export default function CreatePage() {
  const router = useRouter();
  const { t } = useLanguage();
  const c = t.create;
  const f = c.form;

  const [productName, setProductName] = useState("");
  const [productUrl, setProductUrl] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submissionStep, setSubmissionStep] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // ---- File Handler ----
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0] ?? null;
    if (selected) {
      if (!selected.name.endsWith(".json")) {
        setError(f.errorJson);
        setFile(null);
        setFileName(null);
        return;
      }
      setFile(selected);
      setFileName(selected.name);
      setError(null);
    }
  };

  // ---- Drop Handler ----
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const dropped = e.dataTransfer.files?.[0] ?? null;
    if (dropped) {
      if (!dropped.name.endsWith(".json")) {
        setError(f.errorJson);
        return;
      }
      setFile(dropped);
      setFileName(dropped.name);
      setError(null);
    }
  };

  // ---- Submit Handler ----
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!productName.trim() || !productUrl.trim() || !file) {
      setError(f.errorRequired);
      return;
    }

    setSubmitting(true);
    setSubmissionStep(0);
    const interval = setInterval(() => {
      setSubmissionStep((prev) => (prev + 1) % 3);
    }, 1500);

    try {
      const formData = new FormData();
      formData.append("productName", productName.trim());
      formData.append("productUrl", productUrl.trim());
      formData.append("researchFile", file);

      const res = await fetch("/api/generate", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        throw new Error(data?.error ?? f.errorApi);
      }

      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : f.errorGeneric);
    } finally {
      clearInterval(interval);
      setSubmitting(false);
    }
  };

  const loadingSteps = [f.step0, f.step1, f.step2];

  return (
    <div className="mx-auto max-w-2xl px-4 sm:px-6 py-6 sm:py-10">
      {/* ---- Breadcrumb ---- */}
      <nav className="animate-fade-in mb-8 flex items-center gap-2 text-sm text-gray">
        <a href="/" className="transition-colors hover:text-navy">
          {t.nav.dashboard}
        </a>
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
          <polyline points="9 18 15 12 9 6" />
        </svg>
        <span className="font-medium text-black">{c.breadcrumb}</span>
      </nav>

      {/* ---- Header ---- */}
      <div className="animate-fade-in mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-black">
          {c.title}
        </h1>
        <p className="mt-1 text-sm text-gray">{c.subtitle}</p>
      </div>

      {/* ---- Form Card ---- */}
      <form
        onSubmit={handleSubmit}
        className="relative animate-slide-up space-y-6 rounded-2xl border border-gray-lighter bg-white p-6 sm:p-8 shadow-sm overflow-hidden"
      >
        {/* Loading Overlay */}
        {submitting && (
          <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-white/80 backdrop-blur-md p-6 text-center animate-fade-in">
            <div className="relative mb-6 flex h-20 w-20 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-orange/10 opacity-75"></span>
              <div className="absolute inset-0 animate-spin rounded-full border-4 border-gray-lighter border-t-orange"></div>
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange animate-pulse">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/>
                <line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
            </div>
            <h3 className="text-lg font-bold text-black animate-pulse-soft">
              {loadingSteps[submissionStep]}
            </h3>
            <p className="mt-2 text-xs text-gray max-w-xs">{f.loadingNote}</p>
          </div>
        )}

        {/* Product Name */}
        <div className="space-y-2">
          <label htmlFor="productName" className="block text-sm font-semibold text-black">
            {f.productName}
          </label>
          <input
            id="productName"
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            placeholder={f.productNamePlaceholder}
            disabled={submitting}
            className="w-full rounded-xl border border-gray-lighter bg-surface-elevated px-4 py-3 text-sm text-black placeholder:text-gray-light outline-none transition-all focus:border-navy focus:ring-2 focus:ring-navy/10 disabled:opacity-50"
          />
        </div>

        {/* Product URL */}
        <div className="space-y-2">
          <label htmlFor="productUrl" className="block text-sm font-semibold text-black">
            {f.productUrl}
          </label>
          <input
            id="productUrl"
            type="url"
            value={productUrl}
            onChange={(e) => setProductUrl(e.target.value)}
            placeholder={f.productUrlPlaceholder}
            disabled={submitting}
            className="w-full rounded-xl border border-gray-lighter bg-surface-elevated px-4 py-3 text-sm text-black placeholder:text-gray-light outline-none transition-all focus:border-navy focus:ring-2 focus:ring-navy/10 disabled:opacity-50"
          />
        </div>

        {/* Research File Upload */}
        <div className="space-y-2">
          <label className="block text-sm font-semibold text-black">
            {f.researchFile}
          </label>
          <div
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            className={`group cursor-pointer rounded-xl border-2 border-dashed transition-all ${
              fileName
                ? "border-navy/30 bg-navy/5"
                : "border-gray-lighter bg-surface-elevated hover:border-orange/40 hover:bg-orange/5"
            } px-6 py-8 text-center ${submitting ? "pointer-events-none opacity-50" : ""}`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              onChange={handleFileChange}
              className="hidden"
              disabled={submitting}
            />

            {fileName ? (
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-navy"
                  >
                    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <p className="text-sm font-semibold text-navy">{fileName}</p>
                <p className="text-xs text-gray">{f.clickToChange}</p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cream transition-colors group-hover:bg-orange/10">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-orange"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="17 8 12 3 7 8" />
                    <line x1="12" y1="3" x2="12" y2="15" />
                  </svg>
                </div>
                <p className="text-sm font-medium text-black">
                  {f.dragOrClick}{" "}
                  <span className="font-semibold text-orange">{f.clickToSelect}</span>
                </p>
                <p className="text-xs text-gray">{f.onlyJson}</p>
              </div>
            )}
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-status-failed-bg px-4 py-3 text-sm font-medium text-status-failed">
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
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
            {error}
          </div>
        )}

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="relative inline-flex items-center gap-2 rounded-xl bg-orange px-6 py-3 text-sm font-semibold text-white shadow-md shadow-orange/20 transition-all hover:bg-orange-light hover:shadow-lg hover:shadow-orange/30 active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none"
          >
            {submitting ? (
              <>
                <svg
                  className="h-4 w-4 animate-spin"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                {f.submitting}
              </>
            ) : (
              <>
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
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
                {f.submit}
              </>
            )}
          </button>
          <a
            href="/"
            className="rounded-xl px-5 py-3 text-sm font-medium text-gray transition-colors hover:bg-cream hover:text-black"
          >
            {f.cancel}
          </a>
        </div>
      </form>

      {/* ---- Info Card ---- */}
      <div className="animate-fade-in mt-8 rounded-xl border border-cream-dark bg-cream p-5">
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange/10">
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
              className="text-orange"
            >
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div>
            <p className="text-sm font-semibold text-black">{c.info.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-gray">
              {c.info.description1}{" "}
              <span className="font-semibold text-status-progress">
                {c.info.inProgress}
              </span>
              {c.info.description2}{" "}
              <span className="font-semibold text-status-completed">
                {c.info.completed}
              </span>
              {c.info.description3}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
