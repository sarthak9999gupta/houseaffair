"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE } from "@/lib/site";
import { CheckIcon } from "./Icons";

/*
 * No backend: the browser posts straight to an email-forwarding service.
 * - If NEXT_PUBLIC_WEB3FORMS_KEY is set, submissions go to Web3Forms (https://web3forms.com),
 *   which emails the address the key was created with.
 * - Otherwise they go to FormSubmit (https://formsubmit.co) for SITE.email. The very first submission
 *   triggers a one-time activation email to that inbox; click the link and it works from then on.
 */
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const FORMSUBMIT_TO = process.env.NEXT_PUBLIC_FORM_EMAIL || SITE.email;

const SERVICES = [
  { value: "Buy", label: "Buy a property" },
  { value: "Sell", label: "Sell a property" },
  { value: "Build", label: "Construction / collaboration" },
  { value: "Consult", label: "Valuation / consulting" },
  { value: "Rent", label: "Rent / lease" },
];
const METHODS = ["Phone call", "WhatsApp", "Email", "In-person meeting"];

type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm({
  compact = false,
  defaultService = "",
  defaultLocation = "",
  heading,
}: {
  compact?: boolean;
  defaultService?: string;
  defaultLocation?: string;
  heading?: string;
}) {
  const pathname = usePathname();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    if (fd.get("botcheck")) return; // honeypot filled: silently drop

    const phone = String(fd.get("phone") || "").replace(/\D/g, "");
    if (phone.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      setStatus("error");
      return;
    }

    const name = [fd.get("first_name"), fd.get("last_name")].filter(Boolean).join(" ");
    const payload: Record<string, string> = {
      Name: name,
      Phone: String(fd.get("phone") || ""),
      Email: String(fd.get("email") || ""),
      Service: String(fd.get("service") || ""),
      "Preferred location": String(fd.get("location") || ""),
      "Preferred contact method": String(fd.get("contact_method") || ""),
      Message: String(fd.get("message") || ""),
      "Submitted from": `${SITE.url}${pathname}`,
    };
    const subject = `New enquiry from ${name || "website"} (${payload.Service || "General"}) - houseaffair.in`;

    setStatus("sending");
    setError("");
    try {
      let ok = false;
      if (WEB3FORMS_KEY) {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ access_key: WEB3FORMS_KEY, subject, from_name: "House Affair Website", replyto: payload.Email || undefined, ...payload }),
        });
        ok = (await res.json().catch(() => ({})))?.success === true;
      } else {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(FORMSUBMIT_TO)}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...(payload.Email ? { _replyto: payload.Email } : {}), ...payload }),
        });
        const json = await res.json().catch(() => ({}));
        ok = res.ok && String(json?.success) === "true";
      }
      if (!ok) throw new Error("send failed");
      form.reset();
      setStatus("sent");
    } catch {
      setError("We couldn't send your message just now. Please call or WhatsApp us on " + SITE.phone + ".");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div role="status" className="card flex flex-col items-start gap-4 p-8">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-copper/15 text-copper-dark"><CheckIcon className="h-6 w-6" /></span>
        <h3 className="font-serif text-2xl font-medium text-ink">Thank you. We have your request.</h3>
        <p className="text-ink-soft">A House Affair consultant will contact you within 24 hours, usually much sooner. For anything urgent, call or WhatsApp {SITE.phone}.</p>
        <button type="button" onClick={() => setStatus("idle")} className="btn-ghost">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className={`card ${compact ? "p-6" : "p-6 sm:p-10"}`} noValidate={false}>
      {heading && <h3 className="mb-6 font-serif text-2xl font-medium text-ink">{heading}</h3>}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
        <Field label="First name" required>
          <input name="first_name" required autoComplete="given-name" className="field" />
        </Field>
        {!compact && (
          <Field label="Last name">
            <input name="last_name" autoComplete="family-name" className="field" />
          </Field>
        )}
        <Field label="Phone number" required>
          <input name="phone" type="tel" required inputMode="tel" autoComplete="tel" placeholder="10-digit mobile" className="field" />
        </Field>
        <Field label="Email (optional)">
          <input name="email" type="email" autoComplete="email" className="field" />
        </Field>
        <Field label="I'm interested in" required>
          <select name="service" required defaultValue={defaultService} className="field">
            <option value="" disabled>Select a service</option>
            {SERVICES.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </Field>
        <Field label="Preferred location">
          <input name="location" defaultValue={defaultLocation} placeholder="e.g. Palam Vihar, Sector 22" className="field" />
        </Field>
      </div>

      {!compact && (
        <fieldset className="mt-6">
          <legend className="mb-3 text-sm font-medium text-ink">Preferred contact method</legend>
          <div className="flex flex-wrap gap-3">
            {METHODS.map((m, i) => (
              <label key={m} className="flex cursor-pointer items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-ink-soft has-[:checked]:border-copper has-[:checked]:bg-copper/10 has-[:checked]:text-ink">
                <input type="radio" name="contact_method" value={m} defaultChecked={i === 0} className="accent-copper" />
                {m}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <Field label="Tell us a little more" className="mt-6">
        <textarea name="message" rows={compact ? 3 : 4} placeholder="Budget, size, timeline or anything else that helps" className="field resize-y" />
      </Field>

      <label className="mt-6 flex items-start gap-3 text-xs leading-relaxed text-muted">
        <input type="checkbox" required className="mt-0.5 accent-copper" />
        <span>
          I agree to House Affair&apos;s <Link href="/privacy-policy/" className="underline">privacy policy</Link> and consent to be contacted about my enquiry. My details stay confidential.
        </span>
      </label>

      {status === "error" && <p role="alert" className="mt-4 text-sm text-red-700">{error}</p>}

      <button type="submit" disabled={status === "sending"} className="btn-primary mt-6 w-full disabled:opacity-60 sm:w-auto">
        {status === "sending" ? "Sending…" : "Request consultation"}
      </button>
      <p className="mt-3 text-xs text-muted">We respond within 24 hours.</p>
    </form>
  );
}

function Field({ label, required, children, className = "" }: { label: string; required?: boolean; children: React.ReactNode; className?: string }) {
  return (
    <label className={`block ${className}`}>
      <span className="mb-1.5 block text-sm font-medium text-ink">
        {label}
        {required && <span className="text-copper-dark"> *</span>}
      </span>
      {children}
    </label>
  );
}
