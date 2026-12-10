// Opt-in analytics consent (GDPR Art. 6(1)(a) & Italian Garante Privacy
// Guidelines of 10 June 2021): zero third-party requests are made until the
// visitor explicitly accepts analytics. Choice is persisted in localStorage
// for 180 days (6 months) without setting any HTTP cookies.

/** `localStorage` key storing the visitor's analytics consent choice. */
export const CONSENT_KEY = "oxide-analytics-consent";

/** Consent validity period: 180 days (6 months), per Garante Guidelines 2021. */
export const CONSENT_TTL_MS = 180 * 24 * 60 * 60 * 1000;

export type ConsentChoice = "granted" | "denied";

export type ConsentRecord = {
  v: ConsentChoice;
  t: number;
};

/** Parses a stored consent value, returning null when missing, invalid, or expired. */
export function parseConsent(
  raw: string | null,
  now = Date.now(),
): ConsentChoice | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentRecord> | null;
    if (
      !parsed ||
      (parsed.v !== "granted" && parsed.v !== "denied") ||
      typeof parsed.t !== "number" ||
      !Number.isFinite(parsed.t)
    ) {
      return null;
    }
    if (now - parsed.t >= CONSENT_TTL_MS || parsed.t > now + 60_000) {
      return null;
    }
    return parsed.v;
  } catch {
    return null;
  }
}

/** Serializes a consent choice with the current timestamp. */
export function serializeConsent(
  choice: ConsentChoice,
  now = Date.now(),
): string {
  return JSON.stringify({ v: choice, t: now } satisfies ConsentRecord);
}

/**
 * Plain-ES5 inline controller for the consent banner and opt-in GoatCounter
 * loader. Runs on both showcase and reading pages without React hydration:
 * - Never contacts any external origin until explicit "granted" consent.
 * - Refuses to send hits to the unconfigured placeholder code on production
 *   `getoxide.dev`.
 * - Treats close ("×") and Escape identically to "Reject" (Garante 2021).
 * - Lets visitors reopen preferences anytime via `[data-consent-open]`.
 */
export const CONSENT_SCRIPT = `(function(){var K=${JSON.stringify(CONSENT_KEY)},TTL=${CONSENT_TTL_MS};function read(){try{var r=localStorage.getItem(K);if(!r)return null;var o=JSON.parse(r);if(!o||(o.v!=="granted"&&o.v!=="denied")||typeof o.t!=="number")return null;if(Date.now()-o.t>=TTL)return null;return o.v}catch(e){return null}}function write(v){try{localStorage.setItem(K,JSON.stringify({v:v,t:Date.now()}))}catch(e){}}function run(){var b=document.querySelector("[data-consent-banner]");if(!b)return;var trigger=null;function loadGc(){if(document.querySelector("script[data-gc-loaded]"))return;var ph=b.getAttribute("data-gc-placeholder")==="true",h=location.hostname;if(ph&&(h==="getoxide.dev"||h.slice(-13)===".getoxide.dev"))return;var src=b.getAttribute("data-gc-script"),ep=b.getAttribute("data-gc-endpoint");if(!src||!ep)return;var s=document.createElement("script");s.async=true;s.src=src;s.setAttribute("data-goatcounter",ep);s.setAttribute("data-gc-loaded","1");document.body.appendChild(s)}function revokeGc(){var s=document.querySelector("script[data-gc-loaded]");if(s&&s.parentNode)s.parentNode.removeChild(s);if(window.goatcounter){window.goatcounter.count=function(){};window.goatcounter.bind_events=function(){}}}function close(){b.hidden=true;if(trigger&&typeof trigger.focus==="function"){trigger.focus();trigger=null}}function open(el){trigger=el||null;b.hidden=false;b.focus()}function choose(v){write(v);if(v==="granted")loadGc();else revokeGc();close()}var c=read();if(c==="granted")loadGc();else if(c===null)b.hidden=false;var acc=b.querySelector("[data-consent-accept]"),rej=b.querySelector("[data-consent-reject]"),cls=b.querySelector("[data-consent-close]");if(acc)acc.addEventListener("click",function(){choose("granted")});if(rej)rej.addEventListener("click",function(){choose("denied")});if(cls)cls.addEventListener("click",function(){choose("denied")});b.addEventListener("keydown",function(e){if(e.key==="Escape"&&!b.hidden)choose("denied")});document.addEventListener("click",function(e){var t=e.target&&e.target.closest?e.target.closest("[data-consent-open]"):null;if(t){e.preventDefault();open(t)}})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",run);else run()})();`;
