"use client";

import { useLanguage } from "./LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-gray-lighter bg-surface-elevated">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-5">
        <p className="text-center text-xs text-gray">
          © {new Date().getFullYear()} Elevate Group — Listicle Admin Tool.{" "}
          {t.footer.rights}
        </p>
      </div>
    </footer>
  );
}
