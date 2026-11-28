// The only script on the site: the cookie choice and the contact form. Every
// page works without it; it's built to /site.js by stripping the types.

const CONSENT_KEY = "sa_consent";
const CONSENT_VERSION = 2;
// Vercel Web Analytics loads only after a visitor accepts it.
const ANALYTICS = "/_vercel/insights/script.js";

interface Consent {
  v: number;
  analytics: boolean;
  at: string;
}

function readConsent(): Consent | null {
  try {
    const parsed = JSON.parse(localStorage.getItem(CONSENT_KEY) ?? "null") as Consent | null;
    return parsed?.v === CONSENT_VERSION ? parsed : null;
  } catch {
    return null;
  }
}

function loadAnalytics(): void {
  if (document.querySelector("script[data-analytics]")) return;
  const s = document.createElement("script");
  s.defer = true;
  s.src = ANALYTICS;
  s.dataset.analytics = "vercel";
  document.head.append(s);
}

let banner: HTMLElement | null = null;

function showConsent(): void {
  banner?.remove();
  const current = readConsent();
  banner = document.createElement("section");
  banner.className = "consent";
  banner.setAttribute("aria-label", "Cookie choice");
  banner.innerHTML = `<p><strong style="color:var(--i-ink)">Cookies.</strong> We store only what the site needs. With your permission we'd also count visits, anonymously. No ads. <a href="/cookies">Cookie policy</a></p>
    ${current ? `<p class="small muted">Your choice now: ${current.analytics ? "analytics accepted" : "essential only"}.</p>` : ""}
    <div class="actions"><button type="button" class="btn" data-choice="essential">Essential only</button><button type="button" class="btn" data-choice="all">Accept analytics</button></div>`;
  banner.addEventListener("click", (e) => {
    const choice = (e.target as HTMLElement).closest<HTMLButtonElement>("[data-choice]")?.dataset.choice;
    if (!choice) return;
    const analytics = choice === "all";
    const had = readConsent()?.analytics ?? false;
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({ v: CONSENT_VERSION, analytics, at: new Date().toISOString() }));
    } catch {
      // Blocked storage: the choice applies to this page only.
    }
    banner?.remove();
    banner = null;
    if (had && !analytics) location.reload();
    else if (analytics) loadAnalytics();
  });
  document.body.append(banner);
}

function initConsent(): void {
  const consent = readConsent();
  if (!consent) setTimeout(showConsent, 800);
  else if (consent.analytics) loadAnalytics();
  document.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("[data-cookie-settings]")) showConsent();
  });
}

// ---------- Contact form ----------

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const MESSAGES: Record<string, string> = {
  invalid_email: "Check the email address.",
  consent_required: "Tick the box so we can reply to you.",
  invalid_input: "Some details didn't come through right. Check the form and send it again.",
  rate_limited: "That's a lot of messages in a short time. Try again in 10 minutes, or email us.",
  storage_unavailable: "We couldn't save your message just now. Try again, or email us.",
};

function notice(kind: "clear" | "fault", title: string, text: string, retry = false): string {
  return `<div class="notice notice--${kind}" role="${kind === "fault" ? "alert" : "status"}"><span class="status status--${kind}">${title}</span><p>${text}</p>${retry ? `<div><button type="button" class="btn" data-retry>Try again</button></div>` : ""}</div>`;
}

function initContact(): void {
  const form = document.querySelector<HTMLFormElement>("form[data-contact]");
  if (!form) return;
  const status = form.querySelector<HTMLElement>("[data-status]")!;
  const button = form.querySelector<HTMLButtonElement>("button[type=submit]")!;
  const field = (name: string) => form.elements.namedItem(name) as HTMLInputElement;

  const topic = new URLSearchParams(location.search).get("topic");
  const select = field("topic") as unknown as HTMLSelectElement;
  if (topic && [...select.options].some((o) => o.value === topic)) select.value = topic;

  const setError = (name: string, message: string) => {
    const input = field(name);
    const error = document.getElementById(`${input.id}-error`);
    if (error) error.textContent = message;
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  };

  const validate = (): boolean => {
    const checks: [string, boolean, string][] = [
      ["name", field("name").value.trim() !== "", "Enter your name."],
      ["email", EMAIL.test(field("email").value.trim()), "Enter a work email we can reply to."],
      ["message", field("message").value.trim() !== "", "Tell us a little about what you need."],
      ["consent", field("consent").checked, "Tick the box so we can reply to you."],
    ];
    let first: HTMLInputElement | null = null;
    for (const [name, ok, message] of checks) {
      setError(name, ok ? "" : message);
      if (!ok && !first) first = field(name);
    }
    first?.focus();
    return first === null;
  };

  const send = async () => {
    if (!validate()) return;
    button.disabled = true;
    button.textContent = "Sending…";
    status.innerHTML = "";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: select.value,
          name: field("name").value,
          email: field("email").value,
          company: field("company").value,
          message: field("message").value,
          consent: field("consent").checked,
          website: field("website").value,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        form.reset();
        status.innerHTML = notice("clear", "Sent", "Thanks. We'll reply to the email you gave, usually the same day.");
      } else {
        status.innerHTML = notice("fault", "Not sent", MESSAGES[data.error ?? ""] ?? MESSAGES.storage_unavailable, res.status >= 500);
      }
    } catch {
      status.innerHTML = notice("fault", "Not sent", "We couldn't reach the server. Check your connection and try again.", true);
    } finally {
      button.disabled = false;
      button.textContent = "Send";
    }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    void send();
  });
  status.addEventListener("click", (e) => {
    if ((e.target as HTMLElement).closest("[data-retry]")) void send();
  });
  for (const name of ["name", "email", "message"]) field(name).addEventListener("input", () => setError(name, ""));
  field("consent").addEventListener("change", () => setError("consent", ""));
}

initConsent();
initContact();
