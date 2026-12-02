"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { inr, inrWords } from "@/lib/format";

const RATES = { man: 0.07, woman: 0.05, joint: 0.06 } as const;
const LABEL = { man: "Man (sole owner)", woman: "Woman (sole owner)", joint: "Joint (man & woman)" } as const;
type Buyer = keyof typeof RATES;
const pct = (b: Buyer) => `${Math.round(RATES[b] * 1000) / 10}%`;

export default function StampDutyCalculator() {
  const [price, setPrice] = useState(25000000);
  const [circle, setCircle] = useState(0);
  const [buyer, setBuyer] = useState<Buyer>("joint");
  const [regFee, setRegFee] = useState(50000);

  const r = useMemo(() => {
    const base = Math.max(price, circle || 0);
    const duty = base * RATES[buyer];
    const all = (Object.keys(RATES) as Buyer[]).map((b) => ({ b, duty: base * RATES[b] }));
    return { base, duty, total: duty + regFee, all, max: base * RATES.man, tds: price >= 5000000 ? price * 0.01 : 0 };
  }, [price, circle, buyer, regFee]);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="card space-y-6 p-6 sm:p-8">
        <Money label="Agreed property price" value={price} onChange={setPrice} min={1000000} max={100000000} step={500000} />
        <Money label="Circle (collector) value, if known" hint="Duty is charged on the higher of this and the price. Leave 0 if unknown." value={circle} onChange={setCircle} min={0} max={100000000} step={500000} optional />
        <fieldset>
          <legend className="mb-3 text-sm font-medium text-ink">Registered in the name of</legend>
          <div className="grid gap-2 sm:grid-cols-3">
            {(Object.keys(RATES) as Buyer[]).map((b) => (
              <label key={b} className="flex cursor-pointer flex-col rounded-xl border border-line p-3 text-sm transition has-[:checked]:border-copper has-[:checked]:bg-copper/10">
                <input type="radio" name="buyer" value={b} checked={buyer === b} onChange={() => setBuyer(b)} className="sr-only" />
                <span className="font-medium text-ink">{LABEL[b]}</span>
                <span className="text-muted">about {pct(b)}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <Money label="Registration fee (estimate, editable)" hint="Slab-based; confirm the current slab on the Haryana revenue portal." value={regFee} onChange={setRegFee} min={0} max={100000} step={5000} />
      </div>

      <div className="space-y-5">
        <div className="rounded-2xl bg-night p-7 text-white sm:p-8" aria-live="polite">
          <p className="text-xs uppercase tracking-wider text-copper-light">Estimated total at registration</p>
          <p className="mt-2 font-serif text-5xl">{inr(r.total)}</p>
          <p className="mt-1 text-sm text-white/60">{inrWords(r.total)} on a dutiable value of {inrWords(r.base)}</p>
          <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 text-sm">
            <div><dt className="text-white/55">Stamp duty ({pct(buyer)})</dt><dd className="mt-1 text-lg text-white">{inr(r.duty)}</dd></div>
            <div><dt className="text-white/55">Registration fee</dt><dd className="mt-1 text-lg text-white">{inr(regFee)}</dd></div>
          </dl>
        </div>

        <div className="card p-6">
          <p className="text-sm font-semibold text-ink">Stamp duty by ownership type</p>
          <ul className="mt-4 space-y-3">
            {r.all.map(({ b, duty }) => (
              <li key={b}>
                <div className="flex justify-between text-sm"><span className={b === buyer ? "font-semibold text-ink" : "text-ink-soft"}>{LABEL[b]}</span><span className="tabular-nums text-ink">{inr(duty)}</span></div>
                <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-sand">
                  <div className={`h-full rounded-full transition-[width] duration-700 ease-out ${b === buyer ? "bg-copper" : "bg-copper/35"}`} style={{ width: `${(duty / Math.max(1, r.max)) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
          {buyer !== "woman" && (
            <p className="mt-4 text-sm text-ink-soft">Registering solely in a woman&apos;s name would save about <strong className="text-ink">{inr(r.base * (RATES[buyer] - RATES.woman))}</strong> in stamp duty.</p>
          )}
          {r.tds > 0 && (
            <p className="mt-3 rounded-xl bg-sand p-3 text-xs leading-relaxed text-ink-soft">
              Above ₹50 lakh the buyer generally deducts 1% TDS (about {inr(r.tds)}) from the payment to a resident seller. It is not an extra cost, but it must be deposited and reported. Different rules apply for NRI sellers; check with a CA.
            </p>
          )}
        </div>
        <p className="text-xs leading-relaxed text-muted">
          Indicative only, using urban Gurugram rates. Verify current stamp duty, registration fee and circle rate on the Haryana revenue department portal before registering. <Link href="/contact/" className="underline">Ask House Affair</Link> to check your exact figures.
        </p>
      </div>
    </div>
  );
}

export function Money({ label, hint, value, onChange, min, max, step, optional = false }: { label: string; hint?: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; optional?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm font-medium text-ink">{label}</label>
        <span className="text-sm tabular-nums text-copper-dark">{optional && value === 0 ? "not set" : inrWords(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={Math.min(value, max)} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 w-full accent-copper" aria-label={label} />
      <input type="number" inputMode="numeric" min={0} value={value} onChange={(e) => onChange(Math.max(0, Number(e.target.value) || 0))} className="field mt-2" aria-label={`${label} in rupees`} />
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}
