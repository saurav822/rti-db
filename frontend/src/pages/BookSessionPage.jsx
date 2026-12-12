import React from "react";
import { useLanguage } from "../contexts/LanguageContext.jsx";
import { useT } from "../lib/i18n.js";
import { track } from "../lib/analytics.js";

const POINTS = ["book_point_1", "book_point_2", "book_point_3", "book_point_4"];
const BOOKING_URL = (import.meta.env.VITE_BOOKING_URL || "").trim();

export default function BookSessionPage() {
  const { lang } = useLanguage();
  const t = useT(lang);
  const hasLink = BOOKING_URL.startsWith("https://");

  return (
    <div className="relative overflow-hidden px-4 py-8 sm:py-10" style={{ background: "var(--canvas)" }}>
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse 60% 40% at 50% 0%, var(--accent-glow) 0%, transparent 70%)" }}
      />
      <div className="relative max-w-3xl mx-auto text-center">
        <span
          className="mono-text uppercase inline-block mb-2"
          style={{ color: "var(--accent)", fontSize: "0.6875rem", letterSpacing: "0.1em" }}
        >
          {t("book_eyebrow")}
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold mb-3 hindi-text" style={{ color: "var(--ink)", lineHeight: 1.15 }}>
          {t("book_title")}
        </h1>
        <p className="text-base leading-relaxed mx-auto hindi-text" style={{ color: "var(--ink-2)", maxWidth: "38rem" }}>
          {t("book_desc")}
        </p>

        {hasLink && (
          <div className="mt-5">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => track("book_session_click", { lang })}
              className="inline-flex items-center gap-2 px-8 py-3 text-base font-semibold rounded-[var(--r-sm)] hindi-text"
              style={{ background: "var(--accent)", color: "#fff" }}
            >
              <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
              </svg>
              {t("book_btn")}
            </a>
            <p className="mt-2 text-sm hindi-text" style={{ color: "var(--ink-3)" }}>{t("book_note")}</p>
          </div>
        )}

        <div className="glass rounded-[var(--r-xl)] p-5 mt-5 text-left max-w-xl mx-auto">
          <ul className="space-y-2.5">
            {POINTS.map((k) => (
              <li key={k} className="flex items-start gap-3 text-sm hindi-text" style={{ color: "var(--ink-2)" }}>
                <span
                  className="mt-0.5 flex items-center justify-center w-5 h-5 rounded-full shrink-0"
                  style={{ background: "var(--accent-glass)", color: "var(--accent)" }}
                >
                  <svg width="12" height="12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>{t(k)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
