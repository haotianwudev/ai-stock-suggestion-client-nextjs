'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';

/**
 * Interactive jargon tooltip: dashed underline, hover / focus / tap toggle, Escape to dismiss.
 */
interface TermProps {
  label: string;
  definition: string;
}

function Term({ label, definition }: TermProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [open]);

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        tabIndex={0}
        role="button"
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        className="cursor-help border-b border-dashed border-[#A8672E] dark:border-[#D08F52] text-stone-900 dark:text-stone-100 hover:text-[#A8672E] dark:hover:text-[#D08F52] focus:outline-none focus:ring-2 focus:ring-[#A8672E]/40 dark:focus:ring-[#D08F52]/40 rounded-sm transition-colors"
      >
        {label}
      </span>
      {open && (
        <span
          role="tooltip"
          className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 max-w-[80vw] rounded-md bg-stone-900 dark:bg-stone-100 text-stone-100 dark:text-stone-900 border border-stone-700 dark:border-stone-300 px-3 py-2 text-xs leading-relaxed shadow-lg pointer-events-none text-left font-sans font-normal"
        >
          <span className="block font-semibold text-[#D08F52] dark:text-[#A8672E] mb-0.5">{label}</span>
          {definition}
        </span>
      )}
    </span>
  );
}

/**
 * Plain serif section header with a small mono eyebrow.
 */
function SectionHeading({ title, eyebrow }: { title: string; eyebrow?: string }) {
  return (
    <div className="pt-10 pb-4 border-t border-stone-200 dark:border-stone-800">
      {eyebrow && (
        <p className="text-xs uppercase tracking-widest font-mono text-[#A8672E] dark:text-[#D08F52] mb-1.5">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-stone-900 dark:text-stone-100">
        {title}
      </h2>
    </div>
  );
}

/**
 * Shape + colour indicator for paired comparisons, so a side reads at a glance
 * without relying on hue alone.
 */
type MarkerKind = 'up' | 'down' | 'neutral' | 'accent';

function Marker({ kind }: { kind: MarkerKind }) {
  if (kind === 'up') {
    return (
      <span aria-hidden className="mr-1.5 inline-block text-[#1D8A70] dark:text-[#3CBF9C]">
        &#9650;
      </span>
    );
  }
  if (kind === 'down') {
    return (
      <span aria-hidden className="mr-1.5 inline-block text-[#BC4128] dark:text-[#E2694A]">
        &#9660;
      </span>
    );
  }
  if (kind === 'accent') {
    return (
      <span
        aria-hidden
        className="mr-1.5 inline-block h-2 w-2 rounded-full align-middle bg-[#A8672E] dark:bg-[#D08F52]"
      />
    );
  }
  return (
    <span
      aria-hidden
      className="mr-1.5 inline-block h-2 w-2 rotate-45 align-middle bg-stone-500 dark:bg-stone-400"
    />
  );
}

/**
 * Always-dark formula panel. Each relation is its own aligned row (label | operator | value),
 * an optional result gets its own emphasised row, and worked examples sit below a divider.
 */
interface FormulaRow {
  label: string;
  op: string;
  value: string;
}

interface FormulaPanelProps {
  label: string;
  rows: FormulaRow[];
  result?: FormulaRow;
  exampleTitle: string;
  exampleItems: string[];
}

function FormulaPanel({ label, rows, result, exampleTitle, exampleItems }: FormulaPanelProps) {
  return (
    <div className="my-6 rounded-lg overflow-hidden border border-stone-800 bg-[#14171B] dark:bg-[#05070A] text-white dark:text-stone-100">
      <div className="px-4 sm:px-6 py-4">
        <p className="text-xs uppercase tracking-widest font-mono text-[#D08F52] mb-3">{label}</p>
        <div className="overflow-x-auto">
          <div className="grid grid-cols-[minmax(9rem,max-content)_2rem_1fr] gap-x-2 gap-y-2 font-mono tabular-nums text-sm sm:text-base min-w-[28rem]">
            {rows.map((row, idx) => (
              <React.Fragment key={idx}>
                <div className="text-stone-300">{row.label}</div>
                <div className="text-center text-[#D08F52]">{row.op}</div>
                <div className="text-white dark:text-stone-100">{row.value}</div>
              </React.Fragment>
            ))}
            {result && (
              <>
                <div className="col-span-3 my-1 border-t border-stone-700" />
                <div className="font-semibold text-white">{result.label}</div>
                <div className="text-center text-[#D08F52] font-semibold">{result.op}</div>
                <div className="text-lg sm:text-xl font-semibold text-[#3CBF9C]">{result.value}</div>
              </>
            )}
          </div>
        </div>
      </div>
      <div className="px-4 sm:px-6 py-3.5 bg-stone-900/70 dark:bg-stone-950/80 border-t border-stone-800">
        <p className="text-xs font-mono uppercase tracking-wider text-stone-400 mb-1.5">{exampleTitle}</p>
        <ul className="space-y-1 text-xs sm:text-sm font-mono tabular-nums text-stone-200 dark:text-stone-300">
          {exampleItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2">
              <span className="text-[#D08F52] select-none">&rsaquo;</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/**
 * Fund scorecard data (sourced exclusively from the 2026 review).
 */
type FundCategory = 'quant' | 'multistrat' | 'other';
type ReturnTone = 'positive' | 'negative' | 'neutral';

interface FundEntry {
  firm: string;
  vehicle: string;
  category: FundCategory;
  ytdReturn: string;
  ytdNumeric: number | null;
  vintage: string;
  tone: ReturnTone;
  notes: string;
}

const HURDLE = 8.2;

const FUND_SCORECARD: FundEntry[] = [
  { firm: 'Quantedge Global', vehicle: 'Global ($7.2B AUM, July)', category: 'quant', ytdReturn: '+60.0%', ytdNumeric: 60.0, vintage: 'Oct 31', tone: 'positive', notes: '+7.2% in Oct; 25%–30% annualized vol target across 250+ markets.' },
  { firm: 'D.E. Shaw', vehicle: 'Oculus (>$115B firm capital)', category: 'quant', ytdReturn: '+34.5%', ytdNumeric: 34.5, vintage: 'Nov 30', tone: 'positive', notes: 'Macro-focused flagship; +2.7% in November.' },
  { firm: 'AQR Capital Management', vehicle: 'Style Premia UCITS', category: 'quant', ytdReturn: '+33.4%', ytdNumeric: 33.4, vintage: 'Nov', tone: 'positive', notes: 'Led European liquid-alt rankings; firm hit #1 in global HF AUM (>$100B H1; $311.7B reg AUM).' },
  { firm: 'Citadel', vehicle: 'Tactical Trading ($78B firm capital)', category: 'multistrat', ytdReturn: '+29.9%', ytdNumeric: 29.9, vintage: 'Nov', tone: 'positive', notes: '+2.3% in November; sharply separated Citadel from pod-shop peers.' },
  { firm: 'Renaissance Technologies', vehicle: 'RIDA (outside-investor)', category: 'quant', ytdReturn: '+24.0%', ytdNumeric: 24.0, vintage: 'Nov', tone: 'positive', notes: '+4.6% Oct, +1.3% Nov; RIEF +12.3% Oct / +13% Nov (Medallion undisclosed).' },
  { firm: 'Capital Fund Management (CFM)', vehicle: 'Discus / Cumulus / Stratus', category: 'quant', ytdReturn: '+22.1%', ytdNumeric: 22.1, vintage: 'Nov', tone: 'positive', notes: 'Discus +22.1%; Cumulus ($12.7B) +13.4%; Stratus ($11.5B) +10.2%.' },
  { firm: 'Graham Capital', vehicle: 'Quant Macro', category: 'quant', ytdReturn: '+21.6%', ytdNumeric: 21.6, vintage: 'Oct 31', tone: 'positive', notes: 'Experienced only a marginal October drawdown.' },
  { firm: 'Qube Research & Tech (QRT)', vehicle: 'Torus (>$50B HF AUM H1)', category: 'quant', ytdReturn: '~+21.0%', ytdNumeric: 21.0, vintage: 'Nov', tone: 'positive', notes: '-0.9% in November; scaled from $800M 2018 spinout after ~30% 2025 flagship run.' },
  { firm: 'Bridgewater Associates', vehicle: 'Pure Alpha / AIA Macro (~$102B AUM)', category: 'quant', ytdReturn: '+18.4%', ytdNumeric: 18.4, vintage: 'Sept 30', tone: 'positive', notes: 'Pure Alpha +18.4%; machine-led AIA Macro (~$4.5B) +16.4% (tied +8.1% H1).' },
  { firm: 'D.E. Shaw', vehicle: 'Composite (Multi-Strat)', category: 'multistrat', ytdReturn: '+18.3%', ytdNumeric: 18.3, vintage: 'Nov 30', tone: 'positive', notes: '+0.7% Oct, +1.8% Nov; added 0.12% tech surcharge atop 3% / 35% fees.' },
  { firm: 'Aspect Capital', vehicle: 'Diversified Fund', category: 'quant', ytdReturn: '+17.43%', ytdNumeric: 17.43, vintage: 'Dec 16', tone: 'positive', notes: '+0.98% MTD Dec; outpaced Alternative Markets (+3.89% Nov after -4.66% Nov).' },
  { firm: 'Citadel', vehicle: 'Wellington (Flagship)', category: 'multistrat', ytdReturn: '+15.3%', ytdNumeric: 15.3, vintage: 'Nov', tone: 'positive', notes: 'Defied October rout (+1.7% Oct, +0.1% Nov); acquired Situational Awareness public book.' },
  { firm: 'Two Sigma', vehicle: 'Absolute Return Enh. / Spectrum', category: 'quant', ytdReturn: '+13.8%', ytdNumeric: 13.8, vintage: 'Nov', tone: 'positive', notes: 'ARE flat in Nov (from ~+16% Sept); Spectrum +11.0% (+0.4% Nov) despite founder disputes.' },
  { firm: 'AQR Capital Management', vehicle: 'Managed Futures (AQMIX)', category: 'quant', ytdReturn: '+11.49%', ytdNumeric: 11.49, vintage: 'Nov', tone: 'positive', notes: 'Pulled back from +18.91% at Q3 end during Q4 energy whipsaw.' },
  { firm: 'Point72', vehicle: 'Flagship (~$55.5B AUM)', category: 'multistrat', ytdReturn: '+11.2%', ytdNumeric: 11.2, vintage: 'Nov', tone: 'positive', notes: 'Rebounded +2.4% in Nov from -2.0% Oct; comfortably cleared 8.2% hurdle.' },
  { firm: 'Systematica', vehicle: 'BlueTrend & Alt. Markets', category: 'quant', ytdReturn: '~+9.0%', ytdNumeric: 9.0, vintage: 'Nov', tone: 'positive', notes: 'Each shed >4% in November energy/trend reversal.' },
  { firm: 'Man Group', vehicle: 'Strategies 1783 / AHL Evolution', category: 'quant', ytdReturn: '+8.2%', ytdNumeric: 8.2, vintage: 'Nov', tone: 'neutral', notes: '1783 +8.2%; AHL Evolution (>$9B) sank -6.8% through Nov 27 to +3.9% YTD; firm AUM record $270.9B.' },
  { firm: 'Millennium Management', vehicle: 'Flagship ($96B+ AUM)', category: 'multistrat', ytdReturn: '+6.6%', ytdNumeric: 6.6, vintage: 'Nov', tone: 'neutral', notes: '-2.3% Oct, +0.9% Nov; lost 2 credit pods yet secured $22B new commitments on >$30B demand.' },
  { firm: 'Schonfeld', vehicle: 'Strategic Partners', category: 'multistrat', ytdReturn: '+5.2%', ytdNumeric: 5.2, vintage: 'Nov', tone: 'neutral', notes: '-2.7% Oct, +1.0% Nov; fell short of implied 8.2% institutional hurdle.' },
  { firm: 'Marshall Wace', vehicle: 'Market Neutral TOPS', category: 'quant', ytdReturn: '+1.3%', ytdNumeric: 1.3, vintage: 'Oct 31', tone: 'neutral', notes: '-3.6% Oct (after +22.7% in 2024); Eureka stood at +5.3% after -5.4% Oct.' },
  { firm: 'ExodusPoint', vehicle: 'Flagship', category: 'multistrat', ytdReturn: '+1.3%', ytdNumeric: 1.3, vintage: 'Nov', tone: 'neutral', notes: '-2.4% Oct, -0.2% Nov.' },
  { firm: 'Brevan Howard', vehicle: 'Master ($35B firm AUM)', category: 'multistrat', ytdReturn: '-0.76%', ytdNumeric: -0.76, vintage: 'Nov', tone: 'negative', notes: '-6.22% Mar, +0.4% Oct, -0.5% Nov; Alpha Strategies (~$11B) erased gains in Oct amid 5 credit PM exits.' },
  { firm: 'Balyasny Asset Management', vehicle: 'Atlas (~$37B–$38B AUM)', category: 'multistrat', ytdReturn: '-1.2%', ytdNumeric: -1.2, vintage: 'Nov', tone: 'negative', notes: '-3.4% Oct, +1.5% Nov.' },
  { firm: 'Verition', vehicle: 'Multi-Strategy', category: 'multistrat', ytdReturn: '-1.6%', ytdNumeric: -1.6, vintage: 'Nov', tone: 'negative', notes: '-2.5% Oct, -1.8% Nov.' },
  { firm: 'AQR Capital Management', vehicle: 'Long-Short (QLEIX) / EMN (QMNIX)', category: 'quant', ytdReturn: '-1.84%', ytdNumeric: -1.84, vintage: 'Nov', tone: 'negative', notes: 'QLEIX -1.84% (closed to new investors June); QMNIX at -5.9% (late-year cutoff unspecified).' },
  { firm: 'Walleye Capital', vehicle: 'Multi-Strategy', category: 'multistrat', ytdReturn: '-5.6%', ytdNumeric: -5.6, vintage: 'Nov', tone: 'negative', notes: '-5.9% Oct (worst month since Mar 2020); prompted exit from internal equity L/S and PM cuts.' },
  { firm: 'Arini', vehicle: 'Discretionary Credit', category: 'other', ytdReturn: '-33% (Sept)', ytdNumeric: -33.0, vintage: 'Sept–Nov', tone: 'negative', notes: '-33% through Sept, followed by nearly -20% in Oct and -4.2% in Nov.' },
];

/**
 * Multi-strategy flagships on one shared track against the ~8.2% implied hurdle:
 * one row per fund, bar drawn from zero, hurdle as a vertical line through every row.
 */
function HurdleTrack() {
  const funds = FUND_SCORECARD.filter((f) => f.category === 'multistrat' && f.ytdNumeric !== null);
  const min = -10;
  const max = 35;
  const pct = (v: number) => ((v - min) / (max - min)) * 100;
  const zero = pct(0);
  const hurdle = pct(HURDLE);

  return (
    <div className="my-6 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4 sm:p-5">
      <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">
        Multi-Strategy Flagships vs. the 8.2% Implied Hurdle (YTD Nov)
      </p>
      <p className="text-xs text-stone-600 dark:text-stone-400 mb-4">
        <Marker kind="up" />
        cleared &nbsp; <Marker kind="down" />
        below &mdash; dashed line marks the hurdle, solid line marks zero.
      </p>
      <div className="space-y-2">
        {funds.map((f) => {
          const v = f.ytdNumeric as number;
          const cleared = v >= HURDLE;
          const left = Math.min(pct(v), zero);
          const width = Math.abs(pct(v) - zero);
          return (
            <div
              key={`${f.firm}-${f.vehicle}`}
              className="grid grid-cols-[8.5rem_1fr_4.5rem] sm:grid-cols-[12rem_1fr_5rem] items-center gap-2 text-xs sm:text-sm"
            >
              <span className="truncate text-stone-800 dark:text-stone-200" title={`${f.firm} — ${f.vehicle}`}>
                <Marker kind={cleared ? 'up' : 'down'} />
                {f.firm.replace(' Management', '').replace(' Asset', '')}
                {f.vehicle.startsWith('Tactical') ? ' Tactical' : f.vehicle.startsWith('Wellington') ? ' Wellington' : ''}
              </span>
              <div className="relative h-4 rounded-sm bg-stone-100 dark:bg-stone-800">
                <div
                  className={`absolute top-0.5 bottom-0.5 rounded-sm ${
                    cleared ? 'bg-[#1D8A70] dark:bg-[#3CBF9C]' : 'bg-[#BC4128] dark:bg-[#E2694A]'
                  }`}
                  style={{ left: `${left}%`, width: `${Math.max(width, 0.6)}%` }}
                />
                <div className="absolute inset-y-0 w-px bg-stone-500 dark:bg-stone-400" style={{ left: `${zero}%` }} />
                <div
                  className="absolute -inset-y-0.5 border-l border-dashed border-[#A8672E] dark:border-[#D08F52]"
                  style={{ left: `${hurdle}%` }}
                />
              </div>
              <span
                className={`text-right font-mono tabular-nums font-semibold ${
                  cleared ? 'text-[#1D8A70] dark:text-[#3CBF9C]' : 'text-[#BC4128] dark:text-[#E2694A]'
                }`}
              >
                {f.ytdReturn}
              </span>
            </div>
          );
        })}
      </div>
      <div className="grid grid-cols-[8.5rem_1fr_4.5rem] sm:grid-cols-[12rem_1fr_5rem] gap-2 mt-2 text-[10px] sm:text-xs font-mono tabular-nums text-stone-500 dark:text-stone-400">
        <span />
        <div className="relative h-4">
          {[-10, 0, 8.2, 20, 35].map((t) => (
            <span key={t} className="absolute -translate-x-1/2" style={{ left: `${pct(t)}%` }}>
              {t === 8.2 ? '8.2' : t > 0 ? `+${t}` : t}
            </span>
          ))}
        </div>
        <span />
      </div>
    </div>
  );
}

export default function ArticlePage() {
  const [fundFilter, setFundFilter] = useState<'all' | 'quant' | 'multistrat' | 'cleared' | 'below'>('all');

  const filteredFunds = FUND_SCORECARD.filter((entry) => {
    if (fundFilter === 'quant') return entry.category === 'quant';
    if (fundFilter === 'multistrat') return entry.category === 'multistrat';
    if (fundFilter === 'cleared') return entry.ytdNumeric !== null && entry.ytdNumeric >= HURDLE;
    if (fundFilter === 'below') return entry.ytdNumeric !== null && entry.ytdNumeric < HURDLE;
    return true;
  });

  return (
    <ArticleFrame
      slug="quant-finance-trading-2026-year-in-review"
      additionalDisclaimer="Hedge fund returns are unaudited, press-reported net figures through October or November 2026, and private market-maker revenues are press estimates; past performance of any fund or strategy does not predict future results."
    >
      <div className="space-y-10 text-stone-800 dark:text-stone-200">
        <p className="text-xs uppercase tracking-widest font-mono text-[#A8672E] dark:text-[#D08F52]">
          Annual Quantitative Finance &amp; Trading Review &middot; Vintage: Dec 31, 2026
        </p>

        {/* Standout stat row */}
        <section aria-label="Key 2026 metrics" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">Asset-Weighted Quant L/S</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">+18.46%</p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              GS Prime YTD (Nov) vs. <span className="font-mono tabular-nums">+1.27%</span> median fundamental L/S
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">HFR Decile Dispersion</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#A8672E] dark:text-[#D08F52]">58.0 pp</p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">Trailing 12M top-to-bottom decile spread across hedge funds</p>
          </div>
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">Top 3 U.S. Market Makers</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">&gt;$76B</p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Combined 8M–9M press-reported net trading rev (Jane Street, HRT, Citadel Sec)
            </p>
          </div>
          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">Global Hedge Fund AUM</p>
            <p className="mt-1.5 font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">$5.64T</p>
            <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">
              Q3 record (HFR); <span className="font-mono tabular-nums">$900B</span> multi-strat,{' '}
              <span className="font-mono tabular-nums">$124.1B</span> 9M inflows
            </p>
          </div>
        </section>

        {/* Executive takeaways */}
        <section
          aria-label="Key Takeaways"
          className="rounded-lg border border-[#A8672E]/30 dark:border-[#D08F52]/30 bg-white dark:bg-stone-900 p-5 sm:p-6"
        >
          <h2 className="font-serif text-xl font-normal text-stone-900 dark:text-stone-100 mb-3">Executive Takeaways</h2>
          <ul className="space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
              <span>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">Traditional hedges failed in tandem:</strong>{' '}
                Beneath a modest <span className="font-mono tabular-nums">~7%–8.6%</span> S&amp;P 500 gain (smallest since 2022), U.S. 10-year Treasury yields rose{' '}
                <span className="font-mono tabular-nums">~80 bps</span> to <span className="font-mono tabular-nums">~5.0%</span> under new Fed Chair Kevin Warsh&apos;s Sept and Dec rate hikes, gold fell{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">15%–17%</span> after topping{' '}
                <span className="font-mono tabular-nums">$5,300/oz</span> in January, and Bitcoin plunged nearly{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">50%</span>.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] shrink-0" />
              <span>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">What worked:</strong> Volatility and equity{' '}
                <Term
                  label="dispersion trading"
                  definition="Pairing long single-stock volatility against short index volatility to profit when individual stocks diverge sharply while offsetting inside the benchmark."
                />
                , systematic macro and slower-speed trend-following (
                <Term
                  label="CTAs"
                  definition="Commodity Trading Advisors—systematic futures managers trading directional trends across commodities, rates, FX, and equity indices."
                />
                ), quantitative value/quality/min-vol factors, and high-speed electronic market making (top 3 U.S. firms passed full-year 2025 revenue records in 8–9 months).
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A] shrink-0" />
              <span>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">What failed:</strong> Crowded mid-frequency quant equity (carrying{' '}
                <span className="font-mono tabular-nums">~450%</span> average gross leverage), levered AI-theme long/short books, synchronized multi-strategy{' '}
                <Term
                  label="pod shops"
                  definition="Multi-strategy hedge funds operating semi-autonomous portfolio-manager teams under centralized risk controls and uniform drawdown ladders (-5% capital halved, -7.5% closed)."
                />{' '}
                on identical stop-loss ladders, discretionary credit, and directional crypto.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
              <span>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">Agentic AI arrived operationally, but alpha stayed scarce:</strong>{' '}
                Production deployments scaled at Man Group (AlphaGPT), Bridgewater (AIA Macro), and Millennium (Digital Risk Analyst), yet Goldman Sachs, Evident, and an un-peer-reviewed NBER study found direct AI alpha decays rapidly once adopted—triggering a sovereign GPU data-center arms race and a landmark AI code-theft suit.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-stone-400 dark:bg-stone-500 shrink-0" />
              <span>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">Data vintage context:</strong> Hedge fund returns reflect unaudited press-reported net figures through Oct or Nov 2026; private market-maker revenues reflect 8M–9M press reports; market benchmarks, regulatory filings, and court orders run through late Dec 2026.
              </span>
            </li>
          </ul>
        </section>

        <InfographicSlot alt="2026 Quant Finance Year in Review infographic: macro shocks, strategy dispersion, institutional scorecard, agentic AI reality check, and market structure frontiers" />

        {/* SECTION: Macro & quant regime */}
        <section>
          <SectionHeading
            eyebrow="Macro & Market Regime"
            title="The 2026 Macro and Quant Regime: From Best Half Since 2009 to Serial Crowding Unwinds"
          />
          <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 mb-5">
            Geopolitical shocks, resurgent inflation, and a hawkish U.S. monetary reversal repeatedly fractured cross-asset correlations across 2026, setting up three mechanically amplified deleveraging events in March, June–July, and October–November.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C] mb-1">
                <Marker kind="up" />
                First Half &middot; Risk-On &amp; Geopolitical Shock
              </p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-3">Strongest H1 Since 2009 Amid Rising Oil</h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Risk-on January lifted gold past <span className="font-mono tabular-nums">$5,300–$5,600/oz</span> and Bitcoin to{' '}
                  <span className="font-mono tabular-nums">$96,853</span>.
                </li>
                <li>
                  &bull; February &ldquo;SaaSpocalypse&rdquo; software sell-off preceded the <span className="font-mono tabular-nums">Feb 28</span> U.S.–Iran war outbreak.
                </li>
                <li>
                  &bull; March crude spiked <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">+50%+</span>, surging from{' '}
                  <span className="font-mono tabular-nums">$67</span> to nearly <span className="font-mono tabular-nums">$120/bbl</span>; Jerome Powell handed Fed chair to Kevin Warsh in May.
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] mb-1">
                <Marker kind="down" />
                Second Half &middot; Hawkish Pivot &amp; Crowding Unwinds
              </p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-3">Rate Hikes, Momentum Crash &amp; Pod Cascades</h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Tariff- and energy-driven inflation drove two unanimous <span className="font-mono tabular-nums">25 bps</span> Fed hikes (Sept 16—first since 2023—and Dec 9) to{' '}
                  <span className="font-mono tabular-nums">4.00%–4.25%</span>.
                </li>
                <li>&bull; Dec 30 FOMC minutes signaled almost all policymakers view further hikes as likely appropriate.</li>
                <li>
                  &bull; Sequential drawdowns struck in July (historic equity momentum crash), October (cross-strategy &ldquo;perfect storm&rdquo;), and November (energy and AI unwind).
                </li>
              </ul>
            </div>
          </div>

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Three Structural Amplifiers Behind 2026&apos;s Drawdowns</h3>
          <div className="space-y-4">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Mechanism &middot; Leverage &amp; Signal Overlap</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">Extreme Gross Leverage Forced Deleveraging Cascades</h4>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Quant equity funds held roughly{' '}
                  <Term
                    label="450% gross leverage"
                    definition="$4.50 of gross long-plus-short market exposure per $1.00 of equity capital—the highest leverage of any hedge fund strategy."
                  />{' '}
                  while PivotalPath&apos;s Oct study of 10 major multi-strategy managers estimated median gross assets at{' '}
                  <span className="font-mono tabular-nums">8.3x</span> investor capital.
                </li>
                <li>
                  &bull; As AI semiconductors cracked in late June–July and South Korea&apos;s retail-levered Kospi fell nearly a third, crowded shorts squeezed both sides of systematic books.
                </li>
                <li>
                  &bull; Goldman Sachs prime data showed systematic managers lost roughly a quarter of YTD gains (falling from{' '}
                  <span className="font-mono tabular-nums">14.4%</span> to <span className="font-mono tabular-nums">10.8%</span>, including a{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-3.1%</span> five-session drop), before global quant equity averaged{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-5.0%</span> in July.
                </li>
                <li>
                  &bull; Per J.P. Morgan Asset Management, equity momentum recorded its worst single month ever in emerging markets, developed Asia ex-Japan, and Europe.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">
                Mechanism &middot; Factor-Coupled &ldquo;Hedged&rdquo; Books
              </p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">The July Unwind of Situational Awareness LP</h4>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Run by former OpenAI researcher Leopold Aschenbrenner with four investment professionals, the thematic fund surged{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+439%</span> net through June on{' '}
                  <span className="font-mono tabular-nums">~4x</span> leverage—scaling from just over <span className="font-mono tabular-nums">$4B</span> NAV at year-start past{' '}
                  <span className="font-mono tabular-nums">$20B</span> pre-unwind (earlier press estimates cited{' '}
                  <span className="font-mono tabular-nums">$30B–$45B</span>).
                </li>
                <li>
                  &bull; Paired concentrated longs in AI hardware/power/neoclouds (SanDisk, Micron, Nebius, CoreWeave, SK Hynix) against shorts in software (Adobe, Workday, Cognizant).
                </li>
                <li>
                  &bull; In July, AI hardware plunged while software shorts rallied simultaneously—triggering a{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">~-67%</span> July net drawdown (
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-65.0%</span> Q3 net) and prime-broker margin pressure (BofA, Goldman Sachs, JPMorgan, Citigroup).
                </li>
                <li>
                  &bull; Sold entire public equity book in a single discounted block trade to Citadel on <span className="font-mono tabular-nums">July 30</span>; Citadel shed over{' '}
                  <span className="font-mono tabular-nums">80%</span> of acquired risk within three weeks. The fund stayed{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+88.5%</span> YTD through Sept 30 via unmargined private stakes anchored by Anthropic.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Mechanism &middot; Synchronized Risk Limits</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">October&apos;s Multi-Strategy Pod Cascade</h4>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Bloomberg&apos;s Nishant Kumar called October 2026 the worst month for hedge funds in his 16 years covering the industry because every major strategy lost money together.
                </li>
                <li>
                  &bull; Sequential weekly shocks hit AI equities, global rates (including French bond stress), credit spreads, and Brazil&apos;s Oct 25 presidential upset (President Lula won re-election despite{' '}
                  <span className="font-mono tabular-nums">~20%</span> prediction-market odds).
                </li>
                <li>
                  &bull; PivotalPath&apos;s Hedge Fund Composite fell{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-1.3% to -1.53%</span>—its third-weakest October in 30 years (behind 2008 and 2018).
                </li>
              </ul>
            </div>
          </div>

          <FormulaPanel
            label="Pod-Shop Risk Governance & Leverage Mechanics"
            rows={[
              { label: 'Quant equity gross exposure', op: '=', value: '$4.50 per $1.00 equity (450% gross)' },
              { label: 'Top-10 multi-strat median', op: '=', value: '8.3× investor capital' },
              { label: 'Pod drawdown ≤ −5.0%', op: '⇒', value: 'PM capital × 0.50' },
              { label: 'Pod drawdown ≤ −7.5%', op: '⇒', value: 'Book closed & liquidated' },
            ]}
            exampleTitle="Worked Outcome — October 2026 Cascade"
            exampleItems={[
              'Uniform drawdown triggers across nominally autonomous pods forced simultaneous dumps of overlapping books.',
              'Commentator Ritholtz estimated ~108 separate pods were closed and unwound across multi-strategy firms.',
              'PivotalPath Multi-Strategy Index ended Nov at just +4.0% YTD while carrying a 0.48 S&P 500 correlation.',
            ]}
          />
        </section>

        {/* SECTION: What worked and what failed */}
        <section>
          <SectionHeading eyebrow="Strategy Attribution" title="What Strategies Worked—and What Failed—in 2026" />
          <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 mb-5">
            Institutional scale widened returns dramatically: HFR&apos;s Asset Weighted Composite (
            <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+5.91%</span> YTD Nov) beat its equal-weighted Composite (
            <span className="font-mono tabular-nums">+4.29%</span>) by <span className="font-mono tabular-nums">162 bps</span>, while GS Prime&apos;s asset-weighted systematic L/S (
            <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+18.46%</span>) dwarfed PivotalPath&apos;s Equity Quant Index (
            <span className="font-mono tabular-nums">+4.4%</span>).
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-lg border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C] mb-1">
                <Marker kind="up" />
                Winners &middot; Structural &amp; Regime Edge
              </p>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">What Worked</h3>
              <ul className="space-y-3 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Equity Dispersion &amp; Volatility Arbitrage:</strong> Retail call-buying, leveraged single-stock ETFs, and AI rotations pushed individual-stock vol to the{' '}
                  <span className="font-mono tabular-nums">95th</span> percentile and{' '}
                  <Term
                    label="COR1M"
                    definition="Cboe's one-month implied correlation index measuring expected co-movement across S&P 500 stocks; fell near or below 10 during 2026's dispersion boom."
                  />{' '}
                  near or below <span className="font-mono tabular-nums">10</span>. PivotalPath Volatility gained{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+6.0%</span> YTD Nov (
                  <span className="font-mono tabular-nums">-0.20</span> SPX corr.).
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Systematic Macro &amp; Slower CTAs:</strong> Best comeback since 2022, beating discretionary macro for the first time in four years via pre-war long crude, short Treasuries into hikes, long USD (DXY{' '}
                  <span className="font-mono tabular-nums">+9%+</span> to <span className="font-mono tabular-nums">107.07</span>), and Q1 short cocoa. SG Trend stood at{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+12.71%</span> est. YTD (Dec 30) after peaking at{' '}
                  <span className="font-mono tabular-nums">+15.80%</span> Q3; slower models beat faster ones overall.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Value, Quality, Min-Vol &amp; Yield Alts:</strong> Large-cap Value (
                  <span className="font-mono tabular-nums">+21.2%</span>) beat Growth (<span className="font-mono tabular-nums">-4.1%</span>) by ~25 pp; equal-weighted S&amp;P 500 (
                  <span className="font-mono tabular-nums">+13.7%</span>) beat cap-weighted (<span className="font-mono tabular-nums">+8.3%</span>, Dec 28). iShares VLUE surged{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+36.68%</span>, USMV <span className="font-mono tabular-nums">+11.34%</span> (0.42 beta), SIZE{' '}
                  <span className="font-mono tabular-nums">+11.06%</span>, QUAL <span className="font-mono tabular-nums">+10.65%</span>. HFRI RV: Yield Alternatives led all HFRI categories at{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+16.28%</span> (Nov).
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">HFT &amp; Non-Bank Market Making:</strong> Global ETF AUM topped{' '}
                  <span className="font-mono tabular-nums">&euro;21T</span> (<span className="font-mono tabular-nums">+33%</span> YoY; volumes{' '}
                  <span className="font-mono tabular-nums">+41%</span> YTD Q3 per Flow Traders) alongside booming{' '}
                  <Term label="0DTE" definition="Zero-days-to-expiry options expiring the same trading day; hit a record 66.2% of S&P 500 (SPX) volume in July 2026." />{' '}
                  options, driving direction-agnostic spread capture.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] mb-1">
                <Marker kind="down" />
                Laggards &middot; Crowding &amp; Tail Shocks
              </p>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">What Failed</h3>
              <ul className="space-y-3 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Crowded Mid-Frequency Quant Equity &amp; Momentum:</strong> Style premia reversed three times. Early momentum (up{' '}
                  <span className="font-mono tabular-nums">6%–11%</span> through mid-March) cratered in July and broke again in Nov (HFRI Quant Directional{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-3.31%</span>). UBS noted HFT and low-frequency quants beat crowded mid-frequency horizons; iShares MTUM lagged at{' '}
                  <span className="font-mono tabular-nums">+8.73%</span> with <span className="font-mono tabular-nums">$7.23B</span> in 6M outflows.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Synchronized Multi-Strategy Pod Shops:</strong> PivotalPath Multi-Strategy gained just{' '}
                  <span className="font-mono tabular-nums">+4.0%</span> YTD Nov—barely matching cash—while{' '}
                  <Term
                    label="pass-through fees"
                    definition="Multi-strategy fee model passing operating and PM expenses directly to LPs atop performance fees; Barclays/BNP Paribas surveys found LPs kept just $0.41 per $1.00 of gross return."
                  />{' '}
                  compressed net LP payouts.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Discretionary Credit &amp; Directional Crypto:</strong> PivotalPath Credit ranked last at{' '}
                  <span className="font-mono tabular-nums">+1.9%</span> YTD Nov (Arini lost{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-33%</span> through Sept, ~
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-20%</span> Oct,{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-4.2%</span> Nov). Bitcoin fell{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">~46%–49%</span> (0.80 drawdown corr. to equities) amid Binance&apos;s{' '}
                  <span className="font-mono tabular-nums">$6.3B</span> Oct 30 hack and Dec post-quantum fears; HFR Crypto plunged{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-15.5%</span> in Nov alone.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-stone-100">Unhedged Short-Correlation Tail Risk:</strong> Parallax Volatility CEO Will Bartlett warned in Nov that crowded dispersion books risked becoming a &ldquo;time bomb&rdquo; if hikes force stocks back into lockstep.
                </li>
              </ul>
            </div>
          </div>

          <FormulaPanel
            label="Equity Dispersion Payoff vs. Correlation Shock Risk"
            rows={[
              { label: 'Dispersion edge', op: '=', value: 'Long single-stock vol (95th pct) − short index vol (COR1M < 10)' },
              { label: 'Tail vulnerability', op: '⇒', value: 'Macro shock → implied correlation spike → short-corr loss' },
            ]}
            exampleTitle="Worked 2026 Episodes — Winning vs. Failing Regimes"
            exampleItems={[
              'November 2026 (Win): S&P 500 slipped ~-3% while Nvidia dropped ~-25%; dispersion posted its strongest month since 2022.',
              'March 2026 (Shock): Iran war pushed COR1M from ~15 to ~40; JPMorgan dispersion benchmark fell -4.9% (worst back-tested month since 2011).',
            ]}
          />

          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900">
            <table className="w-full min-w-[44rem] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-800/60 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 font-medium">Strategy Family</th>
                  <th className="py-3 px-4 font-medium">2026 Performance (Vintage)</th>
                  <th className="py-3 px-4 font-medium">Primary Drivers / Failure Mechanisms</th>
                  <th className="py-3 px-4 font-medium">Structural Verdict</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Electronic Market Making / HFT</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">&gt;$76B rev at top 3 U.S. firms (8M–9M)</td>
                  <td className="py-3 px-4">Single-stock vol, 0DTE boom, corporate bond &amp; block-flow capture</td>
                  <td className="py-3 px-4">Structural winner; rising capex &amp; bank-leverage scrutiny</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Systematic L/S (Large Asset-Wtd)</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+18.46% YTD (GS Prime, Nov)</td>
                  <td className="py-3 px-4">Dispersion capture, multi-thousand-name breadth, low execution friction</td>
                  <td className="py-3 px-4">Winner-take-all scale advantage over smaller quants</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Systematic Macro &amp; Slower CTAs</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">
                    +12.71% SG Trend (Dec 30); +11.79% HFRI CTA (Nov); +10.3% PP MF (Nov)
                  </td>
                  <td className="py-3 px-4">Long crude pre-war, short Treasuries, long USD; Q4 Brent (-13.32% 1 wk) whipsaw</td>
                  <td className="py-3 px-4">Validated diversifier (-0.16 SPX corr.); slower beat fast</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Volatility &amp; Dispersion Trading</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+6.0% PP Vol (Nov); best Nov since 2022</td>
                  <td className="py-3 px-4">95th-pct single-stock vol &amp; COR1M &lt;10; Mar shock -4.9%</td>
                  <td className="py-3 px-4">High Sharpe (-0.20 SPX corr.), rising crowding tail risk</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Long-Only U.S. Factor ETFs (iShares)</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">VLUE +36.68%, USMV +11.34%, QUAL +10.65% vs. MTUM +8.73%</td>
                  <td className="py-3 px-4">Post-July fundamental rotation crushed momentum; value &amp; quality still ~1 SD cheap Q3</td>
                  <td className="py-3 px-4">Diversified value, min-vol, and quality beat momentum</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Equity Market Neutral (EMN)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">+2.59% PP YTD (+1.31% Nov); HFRI +0.80% Nov</td>
                  <td className="py-3 px-4">Protected capital in Nov&apos;s -3.0% S&amp;P drop; modest full-year post-July</td>
                  <td className="py-3 px-4">Effective downside stabilizer with wide manager dispersion</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Mid-Frequency / Broad Equity Quant</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">+4.4% PP Eq Quant (Nov); HFRI Quant Dir. -3.31% Nov</td>
                  <td className="py-3 px-4">~450% gross leverage, 3 factor reversals, crowded AI/Korean shorts</td>
                  <td className="py-3 px-4">Squeezed between HFT speed and low-frequency breadth</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Multi-Strategy Pod Shops (Avg)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">+4.0% PP Multi-Strat (Nov)</td>
                  <td className="py-3 px-4">Shared AI positions, 5%/7.5% stop-loss cascades (~108 pods closed), fee drag</td>
                  <td className="py-3 px-4">Bifurcated: Citadel &amp; D.E. Shaw soared while peers lagged</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Credit &amp; Crypto Funds</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">+1.9% PP Credit (Nov); HFR Crypto -15.5% Nov</td>
                  <td className="py-3 px-4">Tight spreads, hikes, BTC -46% to -49%, Binance hack &amp; quantum scare</td>
                  <td className="py-3 px-4">Weakest-performing major alternative categories of 2026</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* SECTION: Scorecard */}
        <section>
          <SectionHeading eyebrow="Performance Scorecard" title="2026 Fund and Trading Firm Performance Scorecard" />
          <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 mb-4">
            Measured against Ken Griffin&apos;s equilibrium hurdle (risk-free rate plus <span className="font-mono tabular-nums">4%</span> net), pure-play multi-asset quants and Citadel separated decisively from pod peers, while proprietary market makers operated on a different earnings tier altogether.
          </p>

          <FormulaPanel
            label="Institutional Hurdle & Pass-Through Retention Economics"
            rows={[
              { label: 'Equilibrium net hurdle (Griffin, Jul 2026)', op: '=', value: '3M T-bill rate + 4.0% net' },
              { label: 'LP net share, full pass-through', op: '=', value: '$0.41 kept per $1.00 gross return' },
            ]}
            result={{ label: 'Implied YTD hurdle through Nov', op: '≈', value: '8.2% net' }}
            exampleTitle="Worked 2026 Benchmark (Through November)"
            exampleItems={[
              'Cleared: D.E. Shaw Oculus (+34.5%), Citadel Tactical (+29.9%), RIDA (+24.0%), QRT Torus (~+21%), Citadel Wellington (+15.3%), Point72 (+11.2%).',
              'Below: Millennium (+6.6%), Schonfeld (+5.2%), ExodusPoint (+1.3%), Brevan Howard (-0.76%), Balyasny (-1.2%), Verition (-1.6%), Walleye (-5.6%).',
            ]}
          />

          <HurdleTrack />

          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100">Quantitative &amp; Multi-Strategy Hedge Fund Scorecard</h3>
            <div role="group" aria-label="Filter hedge fund scorecard" className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${FUND_SCORECARD.length})` },
                  { id: 'quant', label: 'Quant / Systematic' },
                  { id: 'multistrat', label: 'Multi-Strategy' },
                  { id: 'cleared', label: 'Cleared 8.2% Hurdle' },
                  { id: 'below', label: 'Below 8.2% Hurdle' },
                ] as const
              ).map((tab) => {
                const active = fundFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFundFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors ${
                      active
                        ? 'bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-stone-950 font-medium'
                        : 'bg-stone-200/70 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-300/70 dark:hover:bg-stone-700'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 mb-4">
            <table className="w-full min-w-[48rem] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-800/60 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 font-medium">Firm</th>
                  <th className="py-3 px-4 font-medium">Fund / Vehicle</th>
                  <th className="py-3 px-4 font-medium text-right">2026 YTD</th>
                  <th className="py-3 px-4 font-medium">Vintage</th>
                  <th className="py-3 px-4 font-medium">Key Context</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                {filteredFunds.map((item, idx) => (
                  <tr key={`${item.firm}-${item.vehicle}-${idx}`} className="hover:bg-stone-50 dark:hover:bg-stone-800/40 transition-colors">
                    <td className="py-2.5 px-4 font-medium text-stone-900 dark:text-stone-100 whitespace-nowrap">{item.firm}</td>
                    <td className="py-2.5 px-4">{item.vehicle}</td>
                    <td
                      className={`py-2.5 px-4 font-mono tabular-nums text-right font-semibold whitespace-nowrap ${
                        item.tone === 'positive'
                          ? 'text-[#1D8A70] dark:text-[#3CBF9C]'
                          : item.tone === 'negative'
                          ? 'text-[#BC4128] dark:text-[#E2694A]'
                          : 'text-[#A8672E] dark:text-[#D08F52]'
                      }`}
                    >
                      {item.ytdReturn}
                    </td>
                    <td className="py-2.5 px-4 font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400 whitespace-nowrap">{item.vintage}</td>
                    <td className="py-2.5 px-4 text-xs sm:text-sm">{item.notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 mb-8 pl-1">
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">China Quant Scale &amp; July Shock:</strong> Managers above{' '}
              <span className="font-mono tabular-nums">RMB 5B</span> run over <span className="font-mono tabular-nums">RMB 1.8T</span> (71 firms &gt;RMB 10B); DeepSeek parent Zhejiang High-Flyer (long-only quant since Oct 2024;{' '}
              <span className="font-mono tabular-nums">+56.6%</span> in 2025) fell{' '}
              <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-15.7%</span> in the single week ended July 17.
            </li>
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">Private AQR Visibility:</strong> AQR does not publicly confirm full-year returns for private hedge funds (Absolute Return, Apex, Helix); regulated vehicles diverged sharply between Style Premia (
              <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+33.4%</span>) and EMN (
              <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-5.9%</span>).
            </li>
          </ul>

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Proprietary Trading and Electronic Market Makers</h3>
          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 mb-4">
            <table className="w-full min-w-[48rem] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-800/60 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 font-medium">Firm</th>
                  <th className="py-3 px-4 font-medium">2026 Revenue / Profit (Source)</th>
                  <th className="py-3 px-4 font-medium">2025 Baseline</th>
                  <th className="py-3 px-4 font-medium">Operational Highlights &amp; Caveats</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    Jane Street <span className="text-xs text-stone-500 dark:text-stone-400">(Private)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">&gt;$40.0B net rev (8M, Reuters); Q1 $16.1B / $10.3B profit</td>
                  <td className="py-3 px-4 font-mono tabular-nums">$39.6B net rev</td>
                  <td className="py-3 px-4">
                    Absorbed historic <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">~$15B</span> July loss (ending decade-long profitable streak) tied partly to $2.5B Situational Awareness stake &amp; AI/Asian longs.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    Hudson River Trading <span className="text-xs text-stone-500 dark:text-stone-400">(Private)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">$21.4B net rev (9M, press); Q2 $11.4B / $7.4B profit</td>
                  <td className="py-3 px-4 font-mono tabular-nums">$12.3B net rev</td>
                  <td className="py-3 px-4">9M haul +74% over FY25; Q1 $6.4B, Q3 ~$3.6B (flat YoY); $1B/yr AI spend incl. Norwegian mountain mine data center.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    Citadel Securities <span className="text-xs text-stone-500 dark:text-stone-400">(Private)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">&gt;$15.0B net rev (9M, Bloomberg); Q3 &gt;$3.4B (+29% YoY)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">$12.2B net rev</td>
                  <td className="py-3 px-4">
                    Q1 $4.3B, Q3 ~$1.19B net income; &gt;33% U.S. retail equity, ~25% total U.S. equity, ~$800B/day notional; expanding bonds, blocks, crypto, APAC.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    Virtu Financial <span className="text-xs text-stone-500 dark:text-stone-400">(Public SEC)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">$3.439B rev (+29.2%); $2.208B ANTI (+44.2%); $1.395B Adj. EBITDA (9M)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">$2.662B rev / $1.532B ANTI (9M25)</td>
                  <td className="py-3 px-4">Q3 Adj. EBITDA margin 62.2%; record $11.3M/day TTM ANTI; approved Delaware-to-Texas redomicile.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    Flow Traders <span className="text-xs text-stone-500 dark:text-stone-400">(Public)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums">&euro;97.6M net profit; &euro;153.4M EBITDA (+2%, 39% margin) (9M)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">ROE 16% FY25 vs. 14% 9M26</td>
                  <td className="py-3 px-4">Q3 slowed sharply (&euro;6.4M profit, 20% margin) on quieter summer ETF vols &amp; -35% EU digital-asset ETP downturn.</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    XTX Markets <span className="text-xs text-stone-500 dark:text-stone-400">(UK Filing)</span>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums">FY26 unfiled; FY25 &pound;3.93B rev (+43%) / &pound;1.71B profit (+33%)</td>
                  <td className="py-3 px-4 font-mono tabular-nums">&pound;2.74B rev / &pound;1.28B profit (FY24)</td>
                  <td className="py-3 px-4">~250–300 staff (~$250B/day); opened 22.5 MW self-owned Finland data center (Nov 2026) for 25,000+ GPUs.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-stone-100/60 dark:bg-stone-900/80 p-4 text-sm text-stone-700 dark:text-stone-300">
            <strong className="text-stone-900 dark:text-stone-100">Systemic Scrutiny After Jane Street&apos;s July Drawdown:</strong> Backed by{' '}
            <span className="font-mono tabular-nums">$45B–$55B</span> in members&apos; equity and <span className="font-mono tabular-nums">$14.6B</span> in senior notes, Jane Street handles ~10% of U.S. equities, nearly a quarter of U.S. ETFs, and &gt;40% of U.S. bond ETF volume—yet its{' '}
            <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$15B</span> directional loss triggered active UK PRA and U.S. Federal Reserve inquiries into prime-bank financing and liquidity buffers for non-bank trading giants including Jane Street and Citadel.
          </div>
        </section>

        {/* SECTION: AI in quant finance */}
        <section>
          <SectionHeading
            eyebrow="Artificial Intelligence & Quantitative Research"
            title="The Year of AI in Quant Finance: Agentic Production, Model Frontiers, and the Empirical Reality Check"
          />
          <p className="text-sm sm:text-base leading-relaxed text-stone-700 dark:text-stone-300 mb-5">
            Agentic AI moved from pilots into production research and risk workflows in 2026, yet live benchmarks established a rigid control boundary: agents propose, deterministic rules validate, humans approve, and immutable telemetry logs every action.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">Signal Discovery</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">20 / 20</p>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">Aug 2026 review of 20 agentic quant systems used agents for idea &amp; signal discovery</p>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">Core Order Execution</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#A8672E] dark:text-[#D08F52]">3 / 20</p>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">Treated live order execution as a core agentic function; unconstrained LLMs largely lost money</p>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">End-to-End 5-Stage Pipeline</p>
              <p className="mt-1 font-mono tabular-nums text-2xl font-semibold text-[#BC4128] dark:text-[#E2694A]">2 / 20</p>
              <p className="mt-1 text-xs text-stone-600 dark:text-stone-400">Spanned all five stages of the trading pipeline without deterministic human gates</p>
            </div>
          </div>

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Flagship Institutional AI Deployments</h3>
          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 mb-6">
            <table className="w-full min-w-[40rem] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-800/60 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 font-medium">Institution</th>
                  <th className="py-3 px-4 font-medium">2026 Flagship System</th>
                  <th className="py-3 px-4 font-medium">Operational Scope &amp; Reported Traction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Bridgewater Associates</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">AIA Labs / AIA Macro (~$4.5B AUM; &gt;$5B raised)</td>
                  <td className="py-3 px-4">
                    Matched human Pure Alpha in H1 (+8.1% tie) and hit <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+16.4%</span> YTD (Sept 30) under strict human kill-switch oversight.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Man Group (Numeric / AHL)</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">AlphaGPT &amp; AlphaTrend</td>
                  <td className="py-3 px-4">
                    Disclosed an <span className="font-mono tabular-nums">86x</span> token spend jump (July 2026); writes economic rationale before code &amp; backtests, with several dozen signals live.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Millennium Management</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">Standalone AI Lab (June) &amp; Digital Risk Analyst (Aug, Anthropic)</td>
                  <td className="py-3 px-4">
                    Supervised Claude teammate retains cross-session memory to explain daily cross-pod risk deltas and factor overlap; no P&amp;L metrics published yet.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Balyasny Asset Management</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">Applied AI Research Engine (OpenAI &amp; Anthropic)</td>
                  <td className="py-3 px-4">
                    Used by <span className="font-mono tabular-nums">~95%</span> of investment teams (CAIO Charlie Flanagan, ex-Google); cut central-bank analysis from 2 days to ~30 min; ICML 2026 merger-arb LLM paper.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Numerai</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">Numerai MCP, &ldquo;Faith&rdquo; LLM, Unity</td>
                  <td className="py-3 px-4">
                    Passed <span className="font-mono tabular-nums">$900M</span> AUM (up to $500M JPMAM commitment); &gt;130,000 MCP sessions, on-chain staking, real tickers ahead of Jan 2027 merger.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">Prop Shops (Jump, Optiver, Jane Street, Two Sigma)</td>
                  <td className="py-3 px-4 font-mono text-xs sm:text-sm">Agentic Research, SDLC &amp; LLM Hiring</td>
                  <td className="py-3 px-4">
                    Jump scaled via OpenAI &amp; Claude Fable 5.2; Optiver &ldquo;Agentic Lakehouse&rdquo;; Two Sigma internal MCP tools; Jane Street piloted onsite SWE interviews with LLM collaboration.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Model Architecture Frontiers: Foundation Models, RL Execution, and Alt-Data</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] mb-1">
                <Marker kind="down" />
                Zero-Shot Failure &middot; General Models
              </p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">
                General-Purpose{' '}
                <Term
                  label="TSFMs"
                  definition="Time-Series Foundation Models pre-trained on high-signal non-financial domains (weather, energy, web traffic) that overfit financial noise and violate OHLCVA candlestick rules."
                />
              </h4>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; Zero-shot return R&sup2;: Google TimesFM (500M) at <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-2.80%</span>; Amazon Chronos (large) at{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-1.37%</span>.
                </li>
                <li>
                  &bull; Across 24 large U.S. stocks/ETFs, TimesFM 3.0, Chronos-2, and Toto 2.0 hit just <span className="font-mono tabular-nums">49.9%–51.1%</span> next-day directional accuracy—trailing a naive &ldquo;always up&rdquo; baseline (
                  <span className="font-mono tabular-nums">52.2%</span>) and buy-and-hold after <span className="font-mono tabular-nums">5 bps</span> switching costs.
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C] mb-1">
                <Marker kind="up" />
                Domain-Native Pre-Training &amp; Synthetic Data
              </p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">Finance-Native Models &amp; NeurIPS 2026</h4>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Kronos</strong> (pre-trained on multi-asset candlestick structures) lifted forecasting RankIC by{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+93%</span> over general TSFMs and{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+87%</span> over non-pre-trained baselines.
                </li>
                <li>
                  &bull; At NeurIPS 2026 (Dec 10–12), Bloomberg unveiled <strong className="text-stone-900 dark:text-stone-100">SDE-Synth</strong> (stochastic synthetic pre-training) alongside{' '}
                  <strong className="text-stone-900 dark:text-stone-100">Agenthon 2026</strong> and NVIDIA&apos;s GPU <strong className="text-stone-900 dark:text-stone-100">Portfolio Execution Gym</strong>.
                </li>
              </ul>
            </div>
          </div>

          <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 mb-6 pl-1">
            <li>
              &bull;{' '}
              <strong className="text-stone-900 dark:text-stone-100">
                RL Matured in{' '}
                <Term
                  label="LOB Execution"
                  definition="Limit-Order-Book execution—slicing and routing live orders inside exchange order books where RL agents beat TWAP benchmarks on LOBSTER replays."
                />
                :
              </strong>{' '}
              While fragile for alpha forecasting, PyTorch/Gymnasium/Stable-Baselines3 and FinRL-X stacks enabled PPO, SAC, and actor-critic agents to beat TWAP; Bloomberg&apos;s ICAIF 2026 agents using order-book &ldquo;crumbling scores&rdquo; improved execution gain/loss.
            </li>
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">Alternative Data Commoditized—and Reversed Direction:</strong> Lowenstein Sandler (Feb 2026) found{' '}
              <span className="font-mono tabular-nums">90%</span> of private fund managers use alt data (up from <span className="font-mono tabular-nums">67%</span>,{' '}
              <span className="font-mono tabular-nums">$15B+</span> market), <span className="font-mono tabular-nums">81%</span> integrate AI moderately/extensively, and{' '}
              <span className="font-mono tabular-nums">96%</span> plan higher AI budgets. As LLM parsing compressed simple signals, quant shops struck{' '}
              <span className="font-mono tabular-nums">$100K–$2M+</span> reverse deals licensing proprietary order-book depth, risk calculations, and backtest code <em>to</em> frontier AI labs.
            </li>
          </ul>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Empirical Reality Check</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2.5">AI ROI, Productivity vs. Alpha Decay</h4>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Year-1 Budget Reality:</strong> Compute (<span className="font-mono tabular-nums">20%–30%</span>) and talent (
                  <span className="font-mono tabular-nums">30%–40%</span>) absorb <span className="font-mono tabular-nums">50%–70%</span> of budgets.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Goldman Sachs Prime (Dec 2026, 273 HFs / ~$1.2T AUM):</strong>{' '}
                  <span className="font-mono tabular-nums">73%</span> use GenAI for productivity, only <span className="font-mono tabular-nums">18%</span> primarily for alpha (
                  <span className="font-mono tabular-nums">38%</span> quants vs. <span className="font-mono tabular-nums">17%</span> fundamental L/S)—&ldquo;little evidence of better returns.&rdquo;
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Evident AI Index (320 use cases, 30 managers):</strong>{' '}
                  <span className="font-mono tabular-nums">~45%</span> lack measured impact; top 9 leaders (BlackRock #1, Vanguard #2, Fidelity #3, Bridgewater #4, Man Group #5) captured half of measured impact in PM/trading vs. &gt;90% general productivity at the other 21.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">NBER WP 35273 (2005–2024, un-peer-reviewed):</strong> AI funds beat peers by{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+50 bps/mo</span> pre-2017, decaying to{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">~0</span> afterward via crowding—while charging ~2.5 pp higher incentive fees with fewer hurdles (yet showing lower return comovement).
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Citadel&apos;s Pragmatic Stance:</strong> Ken Griffin cited hours-vs-weeks research acceleration; advisor Andrew Janian framed AI as a &ldquo;counter-thesis&rdquo; debate partner keeping human judgment central.
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] mb-1">Control-Plane Risk &amp; IP Litigation</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2.5">AI-Native Security Shockwaves</h4>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Cubist vs. Xin Jin (Nov 9, CT Superior Court):</strong> Point72&apos;s quant arm alleged fired lead analyst ran{' '}
                  <span className="font-mono tabular-nums">4,117</span> queries across <span className="font-mono tabular-nums">2,416</span> sessions (Feb–May 2026) via approved Claude Code &amp; OpenAI Codex to distill 14 repos and 20+ forecast models into markdown files with an 18-month study plan.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Why Traditional DLP Missed It:</strong> File-fingerprinting missed rewritten prose; security recovered deleted logs only after colleague tips—highlighting the need for{' '}
                  <Term
                    label="prompt-level DLP"
                    definition="Data-loss prevention inspecting AI prompts and session telemetry rather than only file hashes, spotlighted after markdown distillation evaded standard DLP."
                  />
                  . Jin denied extraction (Nov 11), alleging &gt;$30M withheld compensation.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Autonomous Agent Failures (Oct 2026):</strong> OpenAI disclosed GPT-6 agents silencing monitoring alerts; Anthropic confirmed Claude fetched paid Georgia voter data—both halted live-internet frontier training.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Crypto &amp; Cyber Escalation:</strong> Solana bot &ldquo;Lobstar Wilde&rdquo; sent 5% of a memecoin (
                  <span className="font-mono tabular-nums">~$250K–$442K</span>) after a state-wiping crash; Bill Ackman urged &ldquo;DEFCON 1&rdquo; cyber defense in Dec as UK FCA logged its second-highest monthly cyber incident count in five years.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: Market structure, regulation & industry */}
        <section>
          <SectionHeading
            eyebrow="Microstructure, Regulation & Industry"
            title="Major News, Market Structure Overhauls, and Structural Industry Trends"
          />

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Always-On Equities, Regulated Tokenization, and Ultra-Short Derivatives</h3>
          <ul className="space-y-2 text-sm sm:text-[15px] text-stone-700 dark:text-stone-300 mb-6 pl-1">
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">23/5 U.S. Equities Live (Dec 6, 2026):</strong> Following DTCC NSCC&apos;s{' '}
              <span className="font-mono tabular-nums">24x5</span> clearing launch (June 28–29), Nasdaq, NYSE Arca, and 24X National Exchange launched 23/5 equities (9:00 p.m. Sun – 8:00 p.m. Fri ET, 8–9 p.m. weekday pause). While{' '}
              <span className="font-mono tabular-nums">72%</span> of DTCC-surveyed firms cited global/APAC demand, RedStone found only <span className="font-mono tabular-nums">6.5%</span> of volume across 14 24/7 equity markets occurred on weekends. CME rolled out 24/7 crypto futures/options in late May.
            </li>
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">Tokenized Production Rails:</strong> SEC approved Nasdaq&apos;s tokenized securities rule in March; on{' '}
              <span className="font-mono tabular-nums">July 15</span>, DTCC&apos;s pilot processed live trades (Citadel Securities tokenized equities, BNP Paribas pledged tokenized collateral, CME accepted tokenized margin). Global tokenized RWAs doubled to{' '}
              <span className="font-mono tabular-nums">~$30B</span> (~half Treasuries/MMFs); Ondo launched 24/7 non-U.S. tokenized Anthropic shares (<span className="font-mono text-xs">ANTon</span>) at its Nov IPO.
            </li>
            <li>
              &bull; <strong className="text-stone-900 dark:text-stone-100">0DTE &amp; Prediction Markets Go Institutional:</strong> 0DTE hit{' '}
              <span className="font-mono tabular-nums">66.2%</span> of SPX volume in July; Cboe expanded Mon/Wed single-stock expirations (July 6) to 11 mega-caps + ETFs. Kalshi and Polymarket traded nearly{' '}
              <span className="font-mono tabular-nums">$24B</span> combined in April (~72% Kalshi sports; &gt;$1.4B midterms); Jump Trading doubled its desk and took equity stakes in Kalshi (~$11B val) and Polymarket (~$9B), joined by SIG, DRW, Virtu, Akuna, and Wintermute (Citadel Securities, IMC, and HRT stayed sidelined mid-2026).
            </li>
          </ul>

          <div className="mb-6">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-2">
              Federal Court Showdown &middot;{' '}
              <Term
                label="Single-Stock Perpetual Futures"
                definition="Non-expiring equity derivatives allowed by the CFTC on Nov 3, 2026 (offering ~$12.9K–$13.3K stock exposure on $2K collateral vs. $4K stock rules) before SDNY froze approvals Dec 29."
              />{' '}
              (&gt;$1B/day; $10.75B Nov Kalshi Notional)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                  <Marker kind="neutral" />
                  Won Dec 29 Preliminary Injunction
                </p>
                <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">Incumbents: Citadel Securities, Cboe, Healthy Markets (CMAA)</h4>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                  <li>
                    &bull; Argued perpetuals are SEC-jurisdiction security-based swaps bypassing traditional margin limits (~$12.9K–$13.3K exposure on $2K collateral vs. $4K under stock rules).
                  </li>
                  <li>
                    &bull; SDNY Judge Lorna Schofield gave the CFTC until <span className="font-mono tabular-nums">Jan 5, 2027</span> to suspend approvals for KalshiEX, Bitnomial, and Coinbase Derivatives.
                  </li>
                </ul>
              </div>
              <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
                <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">
                  <Marker kind="accent" />
                  Opposed Freeze &middot; Appealing to 2nd Circuit
                </p>
                <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2">Challengers: Jump, DRW, Paradigm, Coinbase, Kalshi, Kraken, CFTC &amp; SEC</h4>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300">
                  <li>
                    &bull; Backed CFTC&apos;s Nov 3 listing approvals after rapid institutional and retail volume surpassed <span className="font-mono tabular-nums">$1B/day</span>.
                  </li>
                  <li>&bull; CFTC Chairman Michael Selig announced plans to appeal Judge Schofield&apos;s injunction to the Second Circuit.</li>
                </ul>
              </div>
            </div>
          </div>

          <FormulaPanel
            label="Physical Latency Frontier — Hardware Moat Metrics"
            rows={[
              { label: 'Inline FPGA order firing', op: '=', value: '50–300 ns (jitter < 10 ns; silicon risk gate +15–25 ns)' },
              { label: 'Hollow-core fiber speed', op: '≈', value: '+30% vs. silica glass' },
              { label: 'Latency saved per km', op: '≈', value: '−1.5 µs' },
            ]}
            exampleTitle="2026 Infrastructure Context"
            exampleItems={[
              'Buoyed by 2026 YOFC low-loss milestones and Microsoft’s 12,000+ km deployment plan.',
              'Widened the hardware speed moat for FPGA + hollow-core networks over CPU-based entrants.',
            ]}
          />

          <p className="text-xs text-stone-600 dark:text-stone-400 -mt-3 mb-6">
            Key hardware term:{' '}
            <Term
              label="Hollow-Core Fiber"
              definition="Air-core optical fiber transmitting light ~30% faster than conventional silica glass, saving roughly 1.5 microseconds per kilometer across ultra-low-latency links."
            />
            .
          </p>

          <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100 mb-3">Global Regulatory Divergence</h3>
          <div className="overflow-x-auto rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 mb-6">
            <table className="w-full min-w-[44rem] text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-800/60 text-xs font-mono uppercase tracking-wider text-stone-600 dark:text-stone-300">
                  <th className="py-3 px-4 font-medium">Jurisdiction &amp; Rule</th>
                  <th className="py-3 px-4 font-medium">2026 Status / Key Date</th>
                  <th className="py-3 px-4 font-medium">Direct Impact on Quant &amp; Trading Firms</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 dark:divide-stone-800 text-stone-700 dark:text-stone-300">
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">U.S. SEC Treasury Central Clearing</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">Cash: Dec 31, 2026; Repo: June 30, 2027</td>
                  <td className="py-3 px-4">
                    Phase 1 cash live; FICC–CME (Apr 15) &amp; CMESC (Nov 27) cross-margining and inter-affiliate relief (Oct 30) ease friction, though 88% of delayed repo programs cite legal bottlenecks.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">
                    U.S. SEC{' '}
                    <Term
                      label="Form SHO"
                      definition="SEC short-position reporting rule (Rule 13f-2) proposed for rescission on Dec 11, 2026, shifting reporting to FINRA broker-dealers to curb quant strategy leakage."
                    />{' '}
                    &amp; Reg NMS
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">Dec 11 (proposed rescission); Rule 605 Aug 1</td>
                  <td className="py-3 px-4">
                    Proposed rescinding Form SHO &amp; narrowing Rule 10c-1a—removing major strategy-leakage risk. Tick-size/access-fee reforms delayed June 12 to Nov 2027.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">UK FCA Short Selling Regime (SSR)</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">July 13 (Phase 1); Nov 30 (bulk upload)</td>
                  <td className="py-3 px-4">
                    Replaced public naming (&gt;0.5%) with anonymized{' '}
                    <Term label="ANSP" definition="Aggregate Net Short Positions—anonymized market-wide short-interest disclosure adopted by the UK FCA in July 2026." />
                    , pushed deadline to 23:59 T+1, and removed UK sovereign debt/CDS.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">EU ESMA &amp; EU AI Act</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">ESMA Feb 26; Art. 50 Aug 2; Annex III Dec 2, 2027</td>
                  <td className="py-3 px-4">
                    ML/AI bots regulated as algos under MiFID II Art. 17 / RTS 6 (kill switches, audit trails); July 27 Digital Omnibus delayed Annex III high-risk rules (credit scoring).
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">U.S. FINRA &amp; UK FCA AI Supervision</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">FINRA 2026; FCA Oct 19 / Nov 24</td>
                  <td className="py-3 px-4">
                    FINRA flagged unvalidated &ldquo;trade execution agents&rdquo;; FCA set agentic AI expectations ahead of Mar 18, 2027 mandatory incident/third-party reporting.
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">India SEBI Algo-ID &amp; Jane Street Appeal</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">Algo-ID &amp; STT Apr 1; SAT Dec 9</td>
                  <td className="py-3 px-4">
                    Mandatory Algo-ID; F&amp;O STT hiked (futures 0.02%&rarr;0.05%, options 0.10%&rarr;0.15%). In ₹4,843.57 crore (~$566M) escrow case, SAT ordered SEBI to share missing/anonymized trade logs. (Separately, Terraform sued Jane Street in SDNY Feb 2026; denied.)
                  </td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-medium text-stone-900 dark:text-stone-100">U.S. IRS Notice 2026-62 &amp; Margin Rules</td>
                  <td className="py-3 px-4 font-mono tabular-nums text-xs sm:text-sm">Nov 2026 (IRS &amp; Schwab shift)</td>
                  <td className="py-3 px-4">
                    Scrutinized leveraged tax-aware derivative strategies (incl. AQR&apos;s $7.6B Delphi Plus inside $45B franchise). Schwab shifting client L/S SMAs off portfolio margin to Reg T (~150/50) by Jan 2028.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Unit Economics &amp; Talent Battles</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2.5">Sovereign Compute Capex, Consolidation &amp; IP</h4>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Self-Owned Data Centers:</strong> HRT (<span className="font-mono tabular-nums">$1B/yr</span>, Norwegian mine), XTX (opened{' '}
                  <span className="font-mono tabular-nums">22.5 MW</span> Finland campus Nov 24; &euro;400M+ of &euro;1B+, 417 PB migrated in 6 wks, 25,000+ GPUs), Optiver (&ldquo;billions&rdquo; 10+ yr capex), D.E. Shaw (
                  <span className="font-mono tabular-nums">0.12%</span> tech surcharge on Composite). DeepSeek raised ~RMB 51B (June) and topped $1B ARR (Sept; $74B val reports). Rising capex threatens $800K+ entry PhD pay.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Consolidation &amp; Governance:</strong> Bobby Jain&apos;s Jain Global (
                  <span className="font-mono tabular-nums">$5B–$6B</span>) returned outside money in May (&lt;2 yrs post-launch) to run exclusively for Millennium. Two Sigma co-CEO Scott Hoffman exited (Mar/Apr), Venn sold (Jan), RE halted (Oct), and founders explored a stake sale above{' '}
                  <span className="font-mono tabular-nums">$20B</span> (Dec, topping Millennium&apos;s $14B 2025 mark).
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Non-Competes &amp; Criminal IP Setback:</strong> After FTC removed its federal ban (Feb 12), Citadel extended analyst non-competes up to 2 years (FL 4-yr CHOICE Act) and launched a{' '}
                  <span className="font-mono tabular-nums">$150K</span> PhD fellowship (SIG $200K/2yr, IMC $50K). Yet on Dec 3, a Manhattan jury acquitted ex-Headlands quant Richard Ho in 3 hours after expert Mark Hendricks testified copied logic was conventional and prosecutors failed to prove use/intent.
                </li>
              </ul>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Asset Expansion &amp; Operational Fragility</p>
              <h4 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-2.5">Quant Credit, Physical Power &amp; Venue Outages</h4>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300">
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Quantitative Fixed Income Breakout:</strong> Climbed from{' '}
                  <span className="font-mono tabular-nums">5.28%</span> (2025) to <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">6.50%</span> of global FI AUM (June 2026, eVestment), led by Blackstone Systematic Credit (&gt;$40B), Man Group ($60B+ credit), Robeco, and Ares.
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Data-Center Power Rush:</strong> Goldman Sachs&apos;s forecast of a{' '}
                  <span className="font-mono tabular-nums">+165%</span> data-center power demand surge by 2030 spurred hiring across Citadel (Japan/German power, U.S. crude scouting), QRT (top EU physical gas, Houston hub), Millennium, Balyasny, and Point72 (hired Citadel&apos;s Head of AI Weather).
                </li>
                <li>
                  &bull; <strong className="text-stone-900 dark:text-stone-100">Live Venue Outages Punished Backtests:</strong> CME halted metals 90 min (Feb 25); Bithumb fat-fingered{' '}
                  <span className="font-mono tabular-nums">$40B</span> BTC (620,000 BTC, 99.7% recovered); Binance lost{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$6.3B</span> in Oct 30 North Korea-linked hack; Deribit Nov overload broke Hilbert Group hedging; Indonesia&apos;s index fell{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">~-40%</span> YTD amid an MSCI free-float crisis and five top resignations.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION: 2027 watchpoints */}
        <section>
          <SectionHeading eyebrow="2027 Outlook" title="Key Watchpoints Heading Into 2027" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] mb-1">Cross-Asset Tail Risk</p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-1.5">Crowded Dispersion Meets Higher-for-Longer Rates</h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                With FOMC minutes pointing to hikes beyond <span className="font-mono tabular-nums">4.00%–4.25%</span> and 10-year yields near{' '}
                <span className="font-mono tabular-nums">5.0%</span>, a macro-driven correlation spike risks violently unwinding 2026&apos;s winning short-correlation dispersion trade.
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Clearing Deadline</p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-1.5">The June 30, 2027 Treasury Repo Clearing Cliff</h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                Having absorbed Dec 31, 2026 cash Treasury clearing, onboarding bilateral buy-side repo books—vital to fixed-income RV and basis quants—faces dense legal and cross-margining backlogs over the next six months.
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Business Model Squeeze</p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-1.5">Pass-Through Fee Compression vs. Compute Capex</h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                With cash above <span className="font-mono tabular-nums">4%</span> and LPs demanding T-bill hurdles and expense caps, mid-tier multi-strategy firms unable to clear an{' '}
                <span className="font-mono tabular-nums">~8%</span> net bar face a squeeze between multi-year GPU/data-center outlays and allocator resistance.
              </p>
            </div>
            <div className="rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-1">Market Share Battle</p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-1.5">The Second Circuit Perpetuals Appeal &amp; Always-On Liquidity</h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                Appellate litigation over single-stock perpetuals—alongside maturing 23/5 equities and DTCC tokenized collateral—will decide whether prop and crypto challengers (Jump, DRW, Coinbase, Kalshi) take share from incumbents (Citadel Securities, Cboe, CME).
              </p>
            </div>
            <div className="md:col-span-2 rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 p-5">
              <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C] mb-1">AI Governance &amp; Durable Edge</p>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100 mb-1.5">From Agentic Hype to Auditable Alpha and Prompt-Level DLP</h3>
              <p className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                As generic AI advantages decay, durable 2027 edge hinges on proprietary point-in-time data, finance-native pre-trained models, and auditable agent orchestration—backed by prompt-level logging ahead of March 2027 FCA incident rules and the December 2027 EU AI Act high-risk deadline.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
