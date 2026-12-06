import posthog from "posthog-js";

// PostHog analytics. Silent no-op when VITE_POSTHOG_KEY is not set (e.g. local dev).
// Privacy: no autocapture, no session replay, and never send typed text
// (RTI queries, names, phones, emails, addresses) as event properties.
let ready = false;

export function initAnalytics() {
  const key = import.meta.env.VITE_POSTHOG_KEY;
  if (!key || ready) return;
  try {
    posthog.init(key, {
      api_host: import.meta.env.VITE_POSTHOG_HOST || "https://us.i.posthog.com",
      capture_pageview: false, // sent manually on route change (SPA)
      autocapture: false,
      disable_session_recording: true,
      person_profiles: "identified_only",
    });
    ready = true;
  } catch (err) {
    console.warn("Analytics init failed:", err);
  }
}

export function track(event, props) {
  if (!ready) return;
  try { posthog.capture(event, props); } catch { /* never break the app */ }
}

export function trackPageview(path) {
  if (!ready) return;
  try { posthog.capture("$pageview", { $current_url: window.location.href, path }); } catch { /* ignore */ }
}

// Supabase user id only — never email or name.
export function identifyUser(id) {
  if (!ready || !id) return;
  try { posthog.identify(id); } catch { /* ignore */ }
}

export function resetAnalytics() {
  if (!ready) return;
  try { posthog.reset(); } catch { /* ignore */ }
}
