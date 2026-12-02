"use client";

import { useMemo, useState } from "react";
import { inr, inrWords } from "@/lib/format";
import { Money } from "./StampDutyCalculator";

export default function EmiCalculator() {
  const [price, setPrice] = useState(25000000);
  const [downPct, setDownPct] = useState(25);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);

  const r = useMemo(() => {
    const loan = price * (1 - downPct / 100);
    const m = rate / 12 / 100;
    const n = years * 12;
    const emi = m === 0 ? loan / n : (loan * m * Math.pow(1 + m, n)) / (Math.pow(1 + m, n) - 1);
    const total = emi * n;
    const interest = total - loan;
    // Outstanding balance at the end of each year (for the bar chart)
    const bal: number[] = [];
    let b = loan;
    for (let y = 1; y <= years; y++) {
      for (let k = 0; k < 12; k++) b = b * (1 + m) - emi;
      bal.push(Math.max(0, b));
    }
    return { loan, emi, total, interest, bal };
  }, [price, downPct, rate, years]);

  const C = 2 * Math.PI * 70;
  const share = r.total > 0 ? r.loan / r.total : 1;

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div className="card space-y-6 p-6 sm:p-8">
        <Money label="Property price" value={price} onChange={setPrice} min={2000000} max={100000000} step={500000} />
        <Slider label="Down payment" value={downPct} onChange={setDownPct} min={10} max={80} step={1} fmt={(v) => `${v}% · ${inrWords((price * v) / 100)}`} hint="Banks usually finance up to 75–80% of value on homes of this size." />
        <Slider label="Interest rate (p.a.)" value={rate} onChange={setRate} min={6} max={14} step={0.05} fmt={(v) => `${v.toFixed(2)}%`} />
        <Slider label="Tenure" value={years} onChange={setYears} min={5} max={30} step={1} fmt={(v) => `${v} years`} />
      </div>

      <div className="space-y-5" aria-live="polite">
        <div className="rounded-2xl bg-night p-7 text-white sm:p-8">
          <div className="grid items-center gap-6 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs uppercase tracking-wider text-copper-light">Monthly EMI</p>
              <p className="mt-2 font-serif text-5xl">{inr(r.emi)}</p>
              <dl className="mt-6 space-y-2 text-sm">
                <Row k="Loan amount" v={inr(r.loan)} dot="bg-copper" />
                <Row k="Total interest" v={inr(r.interest)} dot="bg-white/30" />
                <Row k="Total payable" v={inr(r.total)} />
              </dl>
            </div>
            <div className="relative mx-auto h-40 w-40">
              <svg viewBox="0 0 180 180" className="h-full w-full -rotate-90" role="img" aria-label={`Principal ${Math.round(share * 100)}% and interest ${Math.round((1 - share) * 100)}% of total payments`}>
                <circle cx="90" cy="90" r="70" fill="none" stroke="rgba(255,255,255,.18)" strokeWidth="20" />
                <circle cx="90" cy="90" r="70" fill="none" stroke="#b9773d" strokeWidth="20" strokeLinecap="round" strokeDasharray={`${C * share} ${C}`} style={{ transition: "stroke-dasharray .8s cubic-bezier(.2,.7,.2,1)" }} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-serif text-3xl">{Math.round(share * 100)}%</span>
                <span className="text-xs text-white/60">principal</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card p-6">
          <p className="text-sm font-semibold text-ink">Outstanding loan, year by year</p>
          <div className="mt-4 flex h-36 items-end gap-[3px]" role="img" aria-label="Bar chart of outstanding loan balance falling to zero over the tenure">
            {r.bal.map((b, i) => (
              <div key={i} title={`Year ${i + 1}: ${inrWords(b)}`} className="flex-1 rounded-t bg-copper/70 transition-[height] duration-700 ease-out hover:bg-copper" style={{ height: `${Math.max(2, (b / Math.max(1, r.loan)) * 100)}%` }} />
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-muted"><span>Year 1</span><span>Year {years}</span></div>
          <p className="mt-4 text-sm text-ink-soft">
            Interest is front-loaded: in the first five years most of each EMI goes to interest. Even small prepayments early on cut the total interest noticeably.
          </p>
        </div>
        <p className="text-xs leading-relaxed text-muted">Illustrative calculation with a fixed rate. Your bank&apos;s rate, fees and eligibility will differ. Remember to budget separately for stamp duty, registration and interiors.</p>
      </div>
    </div>
  );
}

function Slider({ label, value, onChange, min, max, step, fmt, hint }: { label: string; value: number; onChange: (n: number) => void; min: number; max: number; step: number; fmt: (v: number) => string; hint?: string }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label className="text-sm font-medium text-ink">{label}</label>
        <span className="text-sm tabular-nums text-copper-dark">{fmt(value)}</span>
      </div>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-3 w-full accent-copper" aria-label={label} />
      {hint && <p className="mt-1.5 text-xs text-muted">{hint}</p>}
    </div>
  );
}

function Row({ k, v, dot }: { k: string; v: string; dot?: string }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <dt className="flex items-center gap-2 text-white/60">{dot && <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />}{k}</dt>
      <dd className="tabular-nums text-white">{v}</dd>
    </div>
  );
}
