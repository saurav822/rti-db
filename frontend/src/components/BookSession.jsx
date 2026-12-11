import React from "react";
import { NavLink } from "react-router-dom";

// Nav button -> /book-session page (which links to the Google Calendar booking page).
// Hidden when no booking link is configured.
const BOOKING_URL = (import.meta.env.VITE_BOOKING_URL || "").trim();

export default function BookSession({ t, compact = false }) {
  if (!BOOKING_URL.startsWith("https://")) return null;

  const cls = compact
    ? "flex-1 flex items-center justify-center gap-1 px-2 py-1.5 rounded-[var(--r-sm)] text-xs font-semibold whitespace-nowrap"
    : "hidden sm:flex items-center gap-1.5 py-1.5 px-3.5 text-sm font-semibold rounded-[var(--r-sm)] transition-all";

  return (
    <NavLink
      to="/book-session"
      className={cls}
      style={{ background: "transparent", border: "1px solid var(--rule-strong)", color: "var(--ink-2)" }}
    >
      <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3M4 11h16M5 5h14a1 1 0 011 1v14a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z" />
      </svg>
      {t("nav_book_session")}
    </NavLink>
  );
}
