"use client";

import { useEffect, useRef } from "react";

// Inline OneDark theme — no external CSS file needed
const ONE_DARK_STYLES = `
  .code-preview-block {
    background: #282c34;
    color: #abb2bf;
    font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', 'Consolas', monospace;
    font-size: 0.78rem;
    line-height: 1.7;
    padding: 1.25rem 1.5rem;
    overflow-x: auto;
    tab-size: 2;
    white-space: pre;
    border-radius: 0;
  }

  /* Tokens */
  .code-preview-block .token.comment,
  .code-preview-block .token.prolog,
  .code-preview-block .token.doctype,
  .code-preview-block .token.cdata { color: #5c6370; font-style: italic; }

  .code-preview-block .token.punctuation { color: #abb2bf; }

  .code-preview-block .token.property,
  .code-preview-block .token.tag,
  .code-preview-block .token.boolean,
  .code-preview-block .token.number,
  .code-preview-block .token.constant,
  .code-preview-block .token.symbol { color: #d19a66; }

  .code-preview-block .token.selector,
  .code-preview-block .token.attr-name,
  .code-preview-block .token.string,
  .code-preview-block .token.char,
  .code-preview-block .token.builtin { color: #98c379; }

  .code-preview-block .token.operator,
  .code-preview-block .token.entity,
  .code-preview-block .token.url,
  .code-preview-block .token.variable { color: #56b6c2; }

  .code-preview-block .token.atrule,
  .code-preview-block .token.attr-value,
  .code-preview-block .token.keyword { color: #c678dd; }

  .code-preview-block .token.function,
  .code-preview-block .token.class-name { color: #61afef; }

  .code-preview-block .token.regex,
  .code-preview-block .token.important { color: #e06c75; }

  .code-preview-block .token.important,
  .code-preview-block .token.bold { font-weight: bold; }
  .code-preview-block .token.italic { font-style: italic; }
  .code-preview-block .token.entity { cursor: help; }

  /* HTML-specific */
  .code-preview-block .token.doctype-tag { color: #e06c75; }
  .code-preview-block .token.script .token.keyword { color: #c678dd; }

  /* line numbers gutter */
  .code-preview-wrap {
    position: relative;
    background: #282c34;
  }
  .code-preview-header-bar {
    display: flex;
    align-items: center;
    gap: 6px;
    padding: 10px 16px;
    background: #21252b;
    border-bottom: 1px solid #1a1d23;
  }
  .code-preview-dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }
  .code-preview-dot-red    { background: #e06c75; }
  .code-preview-dot-yellow { background: #e5c07b; }
  .code-preview-dot-green  { background: #98c379; }
  .code-preview-lang-label {
    margin-left: auto;
    font-size: 0.65rem;
    font-family: monospace;
    color: #5c6370;
    text-transform: uppercase;
    letter-spacing: 0.08em;
  }
`;

interface CodePreviewProps {
  code: string;
  language?: string;
  label?: string;
}

export default function CodePreview({
  code,
  language = "html",
  label = "HTML",
}: CodePreviewProps) {
  const codeRef = useRef<HTMLElement>(null);
  const styleInjected = useRef(false);

  useEffect(() => {
    // Inject styles once
    if (!styleInjected.current) {
      const style = document.createElement("style");
      style.textContent = ONE_DARK_STYLES;
      document.head.appendChild(style);
      styleInjected.current = true;
    }

    // Dynamically import Prism to avoid SSR issues
    import("prismjs").then((Prism) => {
      // Load languages
      const loadLang = async () => {
        if (language === "html" || language === "markup") {
          await import("prismjs/components/prism-markup" as string);
        } else if (language === "css") {
          await import("prismjs/components/prism-css" as string);
        } else if (language === "javascript" || language === "js") {
          await import("prismjs/components/prism-javascript" as string);
        }

        if (codeRef.current) {
          Prism.default.highlightElement(codeRef.current);
        }
      };
      loadLang();
    });
  }, [code, language]);

  return (
    <div className="code-preview-wrap rounded-xl overflow-hidden border border-[#1a1d23]">
      {/* macOS-style header bar */}
      <div className="code-preview-header-bar">
        <span className="code-preview-dot code-preview-dot-red" />
        <span className="code-preview-dot code-preview-dot-yellow" />
        <span className="code-preview-dot code-preview-dot-green" />
        <span className="code-preview-lang-label">{label}</span>
      </div>

      {/* Code block */}
      <pre className="code-preview-block m-0" tabIndex={0}>
        <code ref={codeRef} className={`language-${language}`}>
          {code}
        </code>
      </pre>
    </div>
  );
}
