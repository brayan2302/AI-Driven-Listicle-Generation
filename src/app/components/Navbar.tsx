"use client";

import { useState, useEffect, useRef } from "react";
import { useLanguage } from "./LanguageProvider";

export default function Navbar() {
  const { t, lang, setLang, theme, toggleTheme } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Detect scroll to add shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const selectLanguage = (selectedLang: "en" | "es") => {
    setLang(selectedLang);
    setLangDropdownOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-gray-lighter bg-white/90 dark:bg-surface/90 backdrop-blur-md transition-all duration-300 ${
        scrolled ? "shadow-sm shadow-navy/5" : ""
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 py-4">
        {/* Logo / Brand */}
        <a href="/" className="flex items-center gap-3 group" onClick={closeMenu}>
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy text-white font-bold text-sm transition-transform group-hover:scale-105">
            EG
          </div>
          <span className="text-lg font-bold tracking-tight text-black dark:text-foreground">
            Listicle<span className="text-orange">Admin</span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden sm:flex items-center gap-4">
          <a
            href="/"
            className="rounded-lg px-3 py-2 text-sm font-medium text-gray hover:bg-cream dark:hover:bg-surface hover:text-black dark:hover:text-foreground transition-colors"
          >
            {t.nav.dashboard}
          </a>
          <a
            href="/create"
            className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-light hover:shadow-md active:scale-[0.97]"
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
            {t.nav.generateNew}
          </a>

          <div className="h-6 w-px bg-gray-lighter" />

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg hover:bg-cream dark:hover:bg-surface text-gray hover:text-navy dark:hover:text-navy transition-all duration-300 hover:rotate-12"
          >
            {theme === "light" ? (
              // Moon Icon
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            ) : (
              // Sun Icon
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            )}
          </button>

          {/* Premium Language Dropdown Menu */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-lighter bg-surface-elevated dark:bg-surface px-3 py-2 text-xs font-bold text-gray hover:border-navy/30 dark:hover:border-navy/50 hover:text-navy dark:hover:text-navy active:scale-[0.97] transition-all"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              <span>{lang === "en" ? "EN" : "ES"}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${langDropdownOpen ? "rotate-180" : ""}`}><polyline points="6 9 12 15 18 9"/></svg>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 origin-top-right rounded-xl border border-gray-lighter bg-white dark:bg-surface shadow-lg focus:outline-none overflow-hidden animate-fade-in z-50">
                <div className="py-1">
                  <button
                    onClick={() => selectLanguage("en")}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-left transition-colors ${
                      lang === "en" ? "bg-cream dark:bg-cream-dark text-navy font-bold" : "text-gray hover:bg-surface-elevated dark:hover:bg-surface hover:text-black dark:hover:text-foreground"
                    }`}
                  >
                    🇺🇸 English
                  </button>
                  <button
                    onClick={() => selectLanguage("es")}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-left transition-colors ${
                      lang === "es" ? "bg-cream dark:bg-cream-dark text-navy font-bold" : "text-gray hover:bg-surface-elevated dark:hover:bg-surface hover:text-black dark:hover:text-foreground"
                    }`}
                  >
                    🇪🇸 Español
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Navbar Controls */}
        <div className="sm:hidden flex items-center gap-1">
          {/* Theme Toggle — Mobile */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-2 rounded-lg hover:bg-cream dark:hover:bg-surface text-gray hover:text-navy transition-all duration-300"
          >
            {theme === "light" ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>
            )}
          </button>

          {/* Premium Language Dropdown — Mobile */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setLangDropdownOpen((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-lg border border-gray-lighter bg-surface-elevated dark:bg-surface px-2.5 py-1.5 text-xs font-bold text-gray hover:border-navy/30 hover:text-navy active:scale-[0.97] transition-all"
            >
              <span>{lang === "en" ? "EN" : "ES"}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`transition-transform duration-200 ${langDropdownOpen ? "rotate-180" : ""}`}><polyline points="6 9 12 15 18 9"/></svg>
            </button>

            {langDropdownOpen && (
              <div className="absolute right-0 mt-2 w-32 origin-top-right rounded-xl border border-gray-lighter bg-white dark:bg-surface shadow-lg focus:outline-none overflow-hidden animate-fade-in z-50">
                <div className="py-1">
                  <button
                    onClick={() => selectLanguage("en")}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-left transition-colors ${
                      lang === "en" ? "bg-cream dark:bg-cream-dark text-navy font-bold" : "text-gray hover:bg-surface-elevated dark:hover:bg-surface hover:text-black dark:hover:text-foreground"
                    }`}
                  >
                    🇺🇸 English
                  </button>
                  <button
                    onClick={() => selectLanguage("es")}
                    className={`flex w-full items-center gap-2 px-4 py-2 text-xs font-medium text-left transition-colors ${
                      lang === "es" ? "bg-cream dark:bg-cream-dark text-navy font-bold" : "text-gray hover:bg-surface-elevated dark:hover:bg-surface hover:text-black dark:hover:text-foreground"
                    }`}
                  >
                    🇪🇸 Español
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Hamburger Menu Toggle */}
          <button
            id="hamburger-btn"
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex flex-col items-center justify-center w-10 h-10 rounded-lg hover:bg-cream dark:hover:bg-surface transition-colors focus:outline-none"
          >
            <span
              className={`block h-0.5 w-6 bg-black dark:bg-foreground rounded transition-all duration-300 ${
                menuOpen ? "rotate-45 translate-y-[7px]" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-black dark:bg-foreground rounded transition-all duration-300 mt-1.5 ${
                menuOpen ? "opacity-0 scale-x-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-black dark:bg-foreground rounded transition-all duration-300 mt-1.5 ${
                menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-label="Navigation menu"
        className={`sm:hidden absolute top-full left-0 right-0 bg-white dark:bg-surface border-b border-gray-lighter shadow-xl transition-all duration-300 ease-in-out overflow-hidden ${
          menuOpen
            ? "max-h-64 opacity-100"
            : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="px-4 py-4 space-y-2">
          <a
            href="/"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-black dark:text-foreground hover:bg-cream dark:hover:bg-surface-elevated transition-colors"
          >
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
              className="text-gray"
            >
              <rect x="3" y="3" width="7" height="7" />
              <rect x="14" y="3" width="7" height="7" />
              <rect x="14" y="14" width="7" height="7" />
              <rect x="3" y="14" width="7" height="7" />
            </svg>
            {t.nav.dashboard}
          </a>
          <a
            href="/create"
            onClick={closeMenu}
            className="flex items-center gap-3 rounded-xl bg-navy px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-navy-light active:scale-[0.97]"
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
            {t.nav.generateNew}
          </a>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      {menuOpen && (
        <div
          className="sm:hidden fixed inset-0 top-[57px] bg-navy/20 backdrop-blur-[1px] z-[-1]"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}
