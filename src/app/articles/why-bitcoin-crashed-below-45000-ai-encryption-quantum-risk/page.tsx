'use client';

import React, { useState, useId } from 'react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';

// =============================================================================
// ACCESSIBLE HOVER + FOCUS + TAP GLOSSARY TOOLTIP
// =============================================================================

interface TermProps {
  children: React.ReactNode;
  definition: string;
}

function Term({ children, definition }: TermProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span
        tabIndex={0}
        role="button"
        aria-describedby={open ? tooltipId : undefined}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setOpen((prev) => !prev);
          }
        }}
        className="cursor-help border-b border-dashed border-[#A8672E] dark:border-[#D08F52] text-neutral-900 dark:text-neutral-100 font-medium focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A8672E] dark:focus-visible:ring-[#D08F52] rounded-xs"
      >
        {children}
      </span>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute z-30 left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 sm:w-72 rounded-lg bg-[#14171B] dark:bg-[#1E232B] text-white dark:text-neutral-100 text-xs font-sans font-normal leading-relaxed p-3 shadow-xl border border-neutral-700 dark:border-neutral-600 pointer-events-none text-left"
        >
          <span className="block font-mono text-[10px] uppercase tracking-wider text-[#D08F52] dark:text-[#D08F52] mb-1">
            Definition
          </span>
          {definition}
        </span>
      )}
    </span>
  );
}

// =============================================================================
// REUSABLE EDITORIAL BUILDING BLOCKS
// =============================================================================

function SectionHeading({ children, kicker }: { children: React.ReactNode; kicker?: string }) {
  return (
    <div className="mb-6 border-b border-neutral-200 dark:border-neutral-800 pb-3">
      {kicker && (
        <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-1.5">
          {kicker}
        </p>
      )}
      <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900 dark:text-neutral-100 leading-snug">
        {children}
      </h2>
    </div>
  );
}

function SubHeading({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="font-serif text-xl sm:text-2xl font-normal tracking-tight text-neutral-900 dark:text-neutral-100 mt-8 mb-4">
      {children}
    </h3>
  );
}

interface FormulaPanelProps {
  label: string;
  equation: string;
  workedTitle?: string;
  workedSteps?: string[];
  note?: string;
}

/** Dark monospace formula card — stays dark in both light and dark modes. */
function FormulaPanel({ label, equation, workedTitle, workedSteps, note }: FormulaPanelProps) {
  return (
    <div className="my-6 rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white dark:text-neutral-100 border border-neutral-800 dark:border-neutral-800 p-5 sm:p-6 shadow-sm">
      <p className="font-mono text-[11px] uppercase tracking-widest text-[#D08F52] dark:text-[#D08F52] mb-2">
        {label}
      </p>
      <div className="overflow-x-auto pb-1">
        <p className="font-mono tabular-nums text-sm sm:text-base text-white dark:text-neutral-50 font-semibold whitespace-nowrap">
          {equation}
        </p>
      </div>
      {workedSteps && workedSteps.length > 0 && (
        <div className="mt-4 pt-4 border-t border-neutral-800 dark:border-neutral-800 space-y-2">
          {workedTitle && (
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-400 dark:text-neutral-400">
              {workedTitle}
            </p>
          )}
          <ul className="space-y-1.5 font-mono tabular-nums text-xs sm:text-sm text-neutral-200 dark:text-neutral-300">
            {workedSteps.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-[#D08F52] dark:text-[#D08F52] select-none">&rsaquo;</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {note && (
        <p className="mt-3 text-xs font-sans text-neutral-400 dark:text-neutral-400 leading-relaxed">{note}</p>
      )}
    </div>
  );
}

type Tone = 'negative' | 'positive' | 'accent';

interface DichotomyCardProps {
  leftLabel: string;
  leftTitle: string;
  leftTone: Tone;
  leftItems: React.ReactNode[];
  rightLabel: string;
  rightTitle: string;
  rightTone: Tone;
  rightItems: React.ReactNode[];
}

const toneClasses: Record<Tone, { border: string; label: string; dot: string }> = {
  negative: {
    border: 'border-t-2 border-t-[#BC4128] dark:border-t-[#E2694A]',
    label: 'text-[#BC4128] dark:text-[#E2694A]',
    dot: 'bg-[#BC4128] dark:bg-[#E2694A]',
  },
  positive: {
    border: 'border-t-2 border-t-[#1D8A70] dark:border-t-[#3CBF9C]',
    label: 'text-[#1D8A70] dark:text-[#3CBF9C]',
    dot: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
  },
  accent: {
    border: 'border-t-2 border-t-[#A8672E] dark:border-t-[#D08F52]',
    label: 'text-[#A8672E] dark:text-[#D08F52]',
    dot: 'bg-[#A8672E] dark:bg-[#D08F52]',
  },
};

function DichotomySide({ label, title, tone, items }: { label: string; title: string; tone: Tone; items: React.ReactNode[] }) {
  const t = toneClasses[tone];
  return (
    <div className={`rounded-xl bg-white dark:bg-[#14181F] border border-neutral-200 dark:border-neutral-800 ${t.border} p-5`}>
      <p className={`font-mono text-[11px] uppercase tracking-wider font-semibold ${t.label}`}>{label}</p>
      <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-3">{title}</h4>
      <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5">
            <span className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${t.dot}`} />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function DichotomyCard(p: DichotomyCardProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-5">
      <DichotomySide label={p.leftLabel} title={p.leftTitle} tone={p.leftTone} items={p.leftItems} />
      <DichotomySide label={p.rightLabel} title={p.rightTitle} tone={p.rightTone} items={p.rightItems} />
    </div>
  );
}

// =============================================================================
// INTERACTIVE DATA VISUALIZATIONS
// =============================================================================

function QuantumGapVisualizer() {
  const [view, setView] = useState<'logical' | 'physical'>('logical');

  const logicalMilestones = [
    {
      label: 'Quantinuum Helios (Dec 2026)',
      detail: 'Universal fault-tolerant logical qubits (1.17 ms NVIDIA decoding)',
      display: '8',
      pct: 1.4,
      tone: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
    },
    {
      label: 'Microsoft / Quantinuum Benchmark',
      detail: 'Verified logical qubit milestone',
      display: '12',
      pct: 2.0,
      tone: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
    },
    {
      label: 'IBM / Univ. of Chicago Run',
      detail: 'Error-detected logical qubits (under 100 ceiling in 2026)',
      display: '70',
      pct: 5.5,
      tone: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
    },
    {
      label: 'IBM Starling Target (2029)',
      detail: '12 cryo chambers, 2nm decoders — still short of Bitcoin floor',
      display: '200',
      pct: 14.5,
      tone: 'bg-[#A8672E] dark:bg-[#D08F52]',
    },
    {
      label: 'Theoretical secp256k1 Break Floor',
      detail: 'Requires 835–1,450 high-fidelity logical qubits (39M–90M Toffoli gates)',
      display: '835–1,450',
      pct: 100,
      tone: 'bg-[#BC4128] dark:bg-[#E2694A]',
    },
  ];

  const physicalBlueprints = [
    {
      label: 'IonQ (Trapped-Ion Blueprint)',
      qubits: '~19,397 physical qubits',
      runtime: '~26 days per attempt',
      note: '2026 vendor/academic preprint; idealized scale',
    },
    {
      label: 'Oratomic / Caltech (Neutral Atoms)',
      qubits: '~26,000 physical qubits',
      runtime: '~10 days',
      note: 'Requires dense long-range links across tens of thousands of atoms',
    },
    {
      label: 'Alice & Bob (Cat Qubits)',
      qubits: '<30,000 physical qubits',
      runtime: '~1 hour',
      note: 'Relies on maintaining near-zero bit-flips at scale (unbuilt)',
    },
    {
      label: 'Google Quantum AI (Superconducting, Mar 2026)',
      qubits: '<500,000 physical qubits',
      runtime: 'Minutes',
      note: 'Nearly 20× reduction from prior 13M+ physical-qubit estimate',
    },
  ];

  const btn = (active: boolean) =>
    `px-3 py-1.5 rounded-md font-mono text-xs transition-colors cursor-pointer ${
      active
        ? 'bg-[#14171B] dark:bg-[#D08F52] text-white dark:text-[#0D1014] font-semibold'
        : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100'
    }`;

  return (
    <div className="my-6 rounded-xl bg-white dark:bg-[#14181F] border border-neutral-200 dark:border-neutral-800 p-5 sm:p-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52]">
            Yardstick Comparison
          </p>
          <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100">
            Verified Quantum Hardware vs. Theoretical Attack Blueprints
          </h4>
        </div>
        <div className="inline-flex rounded-lg border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-[#0D1014] p-1 self-start">
          <button type="button" onClick={() => setView('logical')} className={btn(view === 'logical')}>
            Logical Qubits Gap
          </button>
          <button type="button" onClick={() => setView('physical')} className={btn(view === 'physical')}>
            Physical Blueprints
          </button>
        </div>
      </div>

      {view === 'logical' ? (
        <div className="space-y-4">
          {logicalMilestones.map((item) => (
            <div key={item.label}>
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{item.label}</span>
                <span className="font-mono tabular-nums text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {item.display} logical qubits
                </span>
              </div>
              <div className="w-full h-3 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${item.tone}`}
                  style={{ width: `${item.pct}%` }}
                />
              </div>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">{item.detail}</p>
            </div>
          ))}
          <p className="text-xs text-neutral-600 dark:text-neutral-400 pt-2 border-t border-neutral-200 dark:border-neutral-800">
            Note: Sept 2026 human-AI optimization (<span className="font-mono">ECDSA.Fail</span>) reached{' '}
            <span className="font-mono tabular-nums font-semibold text-neutral-800 dark:text-neutral-200">1,151</span>{' '}
            logical qubits for elliptic-curve point addition only&mdash;not a full end-to-end key-recovery attack.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {physicalBlueprints.map((bp) => (
            <div
              key={bp.label}
              className="rounded-lg bg-neutral-50 dark:bg-[#0D1014] border border-neutral-200 dark:border-neutral-800 p-4"
            >
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{bp.label}</p>
              <p className="font-mono tabular-nums text-base font-semibold text-[#A8672E] dark:text-[#D08F52] mt-1">
                {bp.qubits}
              </p>
              <p className="font-mono tabular-nums text-xs text-neutral-700 dark:text-neutral-300 mt-0.5">
                Modeled runtime: {bp.runtime}
              </p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-2 leading-relaxed">{bp.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SignatureTaxVisualizer() {
  const rows = [
    {
      scheme: 'Current Bitcoin Schnorr',
      size: '64 bytes',
      capacity: '~4,200 typical tx / block',
      widthPct: 6,
      tone: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
      textTone: 'text-[#1D8A70] dark:text-[#3CBF9C]',
    },
    {
      scheme: 'Blockstream SHRINCS (Liquid, Mar 2026)',
      size: '324 bytes (3–8 KB stateless fallback)',
      capacity: '~1,750 typical tx / block (>7× smaller than ML-DSA-44)',
      widthPct: 24,
      tone: 'bg-[#A8672E] dark:bg-[#D08F52]',
      textTone: 'text-[#A8672E] dark:text-[#D08F52]',
    },
    {
      scheme: 'NIST Post-Quantum Standards',
      size: '10× to >120× larger than Schnorr',
      capacity: 'Sharply reduces transactions per block due to permanent relay & archival overhead',
      widthPct: 100,
      tone: 'bg-[#BC4128] dark:bg-[#E2694A]',
      textTone: 'text-[#BC4128] dark:text-[#E2694A]',
    },
  ];

  return (
    <div className="my-5 rounded-xl bg-white dark:bg-[#14181F] border border-neutral-200 dark:border-neutral-800 p-5 space-y-4">
      <p className="font-mono text-[11px] uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52]">
        Block Space Footprint Comparison
      </p>
      {rows.map((row) => (
        <div key={row.scheme}>
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
            <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{row.scheme}</span>
            <span className={`font-mono tabular-nums text-xs sm:text-sm font-semibold ${row.textTone}`}>{row.size}</span>
          </div>
          <div className="w-full h-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
            <div className={`h-full rounded-full ${row.tone}`} style={{ width: `${row.widthPct}%` }} />
          </div>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">{row.capacity}</p>
        </div>
      ))}
    </div>
  );
}

const num = 'font-mono tabular-nums';
const neg = 'font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A] font-semibold';
const pos = 'font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C] font-semibold';
const strong = 'text-neutral-900 dark:text-neutral-100';
const para = 'text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed';
const card = 'rounded-xl bg-white dark:bg-[#14181F] border border-neutral-200 dark:border-neutral-800';

// =============================================================================
// PAGE
// =============================================================================

export default function ArticlePage() {
  return (
    <ArticleFrame
      slug="why-bitcoin-crashed-below-45000-ai-encryption-quantum-risk"
      additionalDisclaimer="Cryptocurrency prices are extremely volatile. Market figures, security assessments, and quantum-computing timelines discussed here reflect third-party sources as of early December 2026 and are for educational purposes only — not investment, security, or custody advice."
    >
      <div className="space-y-14">
        {/* ===================== EXECUTIVE OVERVIEW ===================== */}
        <section className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className={`${card} p-4`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Dec 4 BTC Price</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#BC4128] dark:text-[#E2694A] mt-1">$44k–$45k</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Low near <span className={num}>$42,000</span> (<span className={num}>−15%</span> to <span className={num}>−16%</span> in 24h; <span className={num}>~65%</span> off Oct 2025 <span className={num}>$126,200</span> peak)
              </p>
            </div>
            <div className={`${card} p-4`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Nov Spot ETF Outflows</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#BC4128] dark:text-[#E2694A] mt-1">$6.2B</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Monthly record (+<span className={num}>$715.6M</span> pulled on Dec 3 alone)
              </p>
            </div>
            <div className={`${card} p-4`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">At-Rest Exposed BTC</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#A8672E] dark:text-[#D08F52] mt-1">30%–35%</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                <span className={num}>~6M–7M</span> coins with public keys visible on-chain
              </p>
            </div>
            <div className={`${card} p-4`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">Quantum Hardware Gap</p>
              <p className="font-mono tabular-nums text-2xl font-bold text-[#1D8A70] dark:text-[#3CBF9C] mt-1">&lt;100 vs. 835+</p>
              <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1">
                Verified 2026 logical qubits vs. <span className={num}>835–1,450</span> floor to crack <span className="font-mono">secp256k1</span>
              </p>
            </div>
          </div>

          <div className={`${card} border-l-4 border-l-[#A8672E] dark:border-l-[#D08F52] p-5 sm:p-6`}>
            <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-3">Key Findings</p>
            <ul className="space-y-2.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A] mt-2.5 shrink-0" />
                <span>
                  <strong className={strong}>Four converging shocks triggered the crash:</strong> Nov 30&ndash;Dec 3 AI/encryption advisories (Anthropic, NSA, Google Chrome), a record <span className={num}>$6.2B</span> November ETF exodus, stagflationary jobs/Fed-hike pressure, and lingering stress from October&apos;s <span className={num}>$6.3B</span> Binance hack plus nearly <span className={num}>$4B</span> in derivative liquidations.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] mt-2.5 shrink-0" />
                <span>
                  <strong className={strong}>No immediate wallet break exists:</strong> A joint White House, NSA, and CISA assessment explicitly stated this week&apos;s undisclosed AI advances <em>&ldquo;do not present an immediate and widespread threat.&rdquo;</em>
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] mt-2.5 shrink-0" />
                <span>
                  <strong className={strong}>AI and quantum now act as a tag team:</strong> AI hunts classical math shortcuts, decodes quantum hardware errors faster, and designs leaner quantum attack blueprints&mdash;compressing multi-year timelines.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] mt-2.5 shrink-0" />
                <span>
                  <strong className={strong}>Physics and ledger math still protect Bitcoin today:</strong> Verified quantum machines sit under <span className={num}>100</span> logical qubits versus the <span className={num}>835–1,450</span> floor, and Bitcoin&apos;s <span className="font-mono">SHA-256</span> mining and ledger engine remains resilient. The true race is upgrading wallet locks without choking block space.
                </span>
              </li>
            </ul>
            <p className="mt-4 pt-3 border-t border-neutral-200 dark:border-neutral-800 text-xs text-neutral-500 dark:text-neutral-400">
              Tip: Hover, focus, or tap any <span className="border-b border-dashed border-[#A8672E] dark:border-[#D08F52]">dashed term</span> to view its definition from the report.
            </p>
          </div>
        </section>

        {/* ===================== WHY BITCOIN DROPPED ===================== */}
        <section>
          <SectionHeading kicker="Market Breakdown">Why Bitcoin Dropped Today and Recently</SectionHeading>

          <p className={`${para} mb-6`}>
            Bitcoin&apos;s slide to its lowest level since February 2024 resulted from four stacked pressure waves: institutional selling and macro tightening left the market dry as tinder, encryption headlines provided the match, and automated leverage liquidations turned a sharp drop into a flash crash.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] font-semibold">Nov 30 &ndash; Dec 3 Spark</p>
              <h3 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-3">The Cryptographic Scare</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  <strong className={strong}>Nov 30 (Anthropic):</strong> Published four papers using an internal Claude model showing a theoretical quantum attack on next-generation lattice encryption&mdash;swiftly confirmed completely impractical and unrelated to Bitcoin.
                </li>
                <li>
                  <strong className={strong}>Dec 2 (NSA &amp; NYT):</strong> NSA urged immediate post-quantum acceleration, revealing frontier AI labs privately disclosed <em>different</em> breakthroughs weakening some in-use encryption; NYT reported NSA asked OpenAI and Anthropic to restrict broad cryptography work to a small coordinating team.
                </li>
                <li>
                  <strong className={strong}>Tech Industry Pivot:</strong> Eight giants (Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle) endorsed U.S. guidance; Cloudflare moved its full post-quantum deadline from <span className={num}>2029</span> to <span className={num}>2027</span>.
                </li>
                <li>
                  <strong className={strong}>Dec 3 (Google Chrome):</strong> Announced Chrome will distrust Certificate Authority keys using <span className="font-mono">ECDSA P-256</span> starting March 15, 2027. Because Bitcoin also uses a 256-bit curve (<span className="font-mono">secp256k1</span>), investors sold first and sorted details later.
                </li>
              </ul>
            </div>

            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] font-semibold">Institutional Liquidity Drain</p>
              <h3 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-3">Record Spot ETF Redemptions</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  <strong className={strong}>November Record:</strong> U.S. spot Bitcoin ETFs lost <span className={neg}>$6.2B</span> net (SoSoValue)&mdash;<span className={num}>~38%</span> above June&apos;s <span className={num}>$4.51B</span> peak&mdash;with BlackRock&apos;s IBIT accounting for <span className={num}>$5.24B</span> (<span className={num}>~84%</span>).
                </li>
                <li>
                  <strong className={strong}>Dec 3 Escalation:</strong> Another <span className={neg}>$715.6M</span> exited (BlackRock <span className={num}>$420.4M</span>, Fidelity <span className={num}>$203.6M</span>)&mdash;more than double Bitfinex&apos;s <span className={num}>$300M</span> bearish trigger.
                </li>
                <li>
                  <strong className={strong}>Broader Capital Exit:</strong> Spot ETFs are on pace for their first negative calendar year since launching in Jan 2024; total stablecoin supply shrank over <span className={num}>$20B</span> in two months.
                </li>
                <li>
                  <strong className={strong}>Who Sold:</strong> Glassnode estimated up to <span className={num}>40%</span> of recent ETF outflows were hedge funds unwinding; Santiment tracked <span className={num}>$13.7B</span> in realized net Bitcoin losses in November.
                </li>
              </ul>
            </div>

            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] font-semibold">Macroeconomic &amp; Political Squeeze</p>
              <h3 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-3">Stagflation &amp; Fed Rate-Hike Lock-In</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  <strong className={strong}>Sticky Inflation:</strong> Oct PCE stood at <span className={num}>3.8%</span> and 3-month annualized core CPI near <span className={num}>3.7%</span>, driven by tariffs, AI data-center power/chip demand, and Iran conflict / Strait of Hormuz oil shocks (<span className={num}>&gt;$100</span>/bbl earlier in autumn).
                </li>
                <li>
                  <strong className={strong}>Hawkish Fed:</strong> Under Chair Kevin Warsh, rates rose in Sept 2026 to <span className={num}>3.75%–4.00%</span> (first hike since July 2023); futures priced a <span className={num}>92%–95%</span> hike probability for Dec 8&ndash;9, with Waller floating a half-point move.
                </li>
                <li>
                  <strong className={strong}>Dec 4 BLS Jobs Shock:</strong> Nonfarm payrolls <em>fell</em> <span className={neg}>−6,000</span> vs. <span className={num}>+86,000 to +90,000</span> forecast, with <span className={num}>−78,000</span> Sept/Oct revisions&mdash;yet unemployment edged down to <span className={num}>4.0%</span> on a shrinking labor force, keeping the Fed hike locked in.
                </li>
                <li>
                  <strong className={strong}>Policy &amp; Market Jitters:</strong> OECD warned of rising AI-stock crash risk, while Democrats&apos; November congressional sweep clouded 2027 pro-crypto legislation.
                </li>
              </ul>
            </div>

            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] font-semibold">Leverage &amp; Contagion</p>
              <h3 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-3">Binance Hack Hangover &amp; Liquidations</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  <strong className={strong}>Oct 29 Binance Breach:</strong> North Korea&apos;s &ldquo;TraderTraitor&rdquo; drained <span className={num}>$6.3B–$6.36B</span> across 10 chains in ~20 minutes. Authorities froze <span className={num}>$2.7B–$3B</span> (recovering <span className={num}>$27.8M</span> USD1 on Dec 1), but <span className={num}>11,997 ETH</span> (<span className={num}>$19.2M–$20.5M</span>) moved through hacker-linked wallets on Dec 3.
                </li>
                <li>
                  <strong className={strong}>Forced Liquidation Cascade:</strong> Cracking below Bitcoin&apos;s <span className={num}>$53,000</span>{' '}
                  <Term definition="The average price at which all coins last moved on-chain, meaning holders collectively slip into unrealized loss below this level.">
                    realized price
                  </Term>{' '}
                  and <span className={num}>$50,000</span> drove 24-hour CoinGlass liquidations from <span className={num}>$1.9B–$2B</span> (Dec 3) to nearly <span className={neg}>$4B</span> at <span className={num}>$42,000</span>.
                </li>
                <li>
                  <strong className={strong}>Public Equity Stress:</strong> Strategy (<span className={num}>852,500 BTC</span>, ~<span className={num}>4%</span> supply) fell ~<span className={num}>20%</span> on the week to <span className={num}>$64.40</span> (<span className={num}>−88%</span> from ATH; unrealized losses near <span className={num}>$23B</span>), Coinbase dropped <span className={num}>9.9%</span> Thursday, and Reuters (citing an unconfirmed source) reported Trump Media transferred <span className={num}>$25M</span> on a <span className={num}>$200M</span> Blockchain.com loan margin call.
                </li>
              </ul>
            </div>
          </div>

          <FormulaPanel
            label="ETF Paper-Loss Calibration (Bianco Research Baseline)"
            equation="Implied BTC Held = Dec 3 Paper Loss / (Avg Entry − Dec 3 Price)   |   Drawdown = (Spot − Avg Entry) / Avg Entry"
            workedTitle="Worked Numeric Example From Report"
            workedSteps={[
              'Average U.S. spot ETF entry price: $84,049',
              'Dec 3 baseline ($53,675 spot): $84,049 − $53,675 = $30,374 gap → $28.22B paper loss (−36.1% underwater)',
              'Implied ETF holdings: $28.22B / $30,374 ≈ 929,000 BTC',
              'Dec 4 drop (~$44,000 spot): $84,049 − $44,000 = $40,049 gap → ~47.6% underwater (~$37B illustrative paper loss before Dec 4 flows)',
            ]}
          />
        </section>

        {/* ===================== TECH RISK ===================== */}
        <section>
          <SectionHeading kicker="Risk Taxonomy & Governance">
            What the Tech Risk Actually Is&mdash;and How It Impacts Bitcoin
          </SectionHeading>

          <p className={`${para} mb-5`}>
            Evaluating whether this crash is a temporary scare or a structural flaw requires separating three distinct technology threats that headlines routinely conflate.
          </p>

          <div className="my-6">
            <InfographicSlot alt="Why Bitcoin crashed below $45,000: AI encryption shock, quantum computing, and what is actually at risk" />
          </div>

          <div className={`overflow-x-auto ${card} my-5`}>
            <table className="w-full min-w-[680px] text-left text-sm border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-[#0D1014] border-b border-neutral-200 dark:border-neutral-800 font-mono text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="p-3.5">Tech Risk Category</th>
                  <th className="p-3.5">What It Targets</th>
                  <th className="p-3.5">Current Status (Dec 2026)</th>
                  <th className="p-3.5">Impact on Bitcoin Today</th>
                  <th className="p-3.5">Long-Term Severity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 text-neutral-700 dark:text-neutral-300">
                <tr>
                  <td className="p-3.5 font-medium text-neutral-900 dark:text-neutral-100">
                    Classical AI Cryptanalysis <span className="block text-xs text-neutral-500 dark:text-neutral-400">(Dec 2&ndash;4 Spark)</span>
                  </td>
                  <td className="p-3.5">
                    Undisclosed in-use algorithms; NSA &amp; Chrome clues point toward 256-bit curves (<span className="font-mono">P-256</span>, <span className="font-mono">Curve25519</span>).
                  </td>
                  <td className="p-3.5">
                    <strong className="text-[#A8672E] dark:text-[#D08F52]">Classified &amp; Contested.</strong> No public break of <span className="font-mono">P-256</span> or <span className="font-mono">secp256k1</span>; U.S. sees no immediate widespread threat.
                  </td>
                  <td className="p-3.5">
                    Panic selling &amp; upgrade-urgency repricing; <span className={pos}>0</span> coins stolen via broken math.
                  </td>
                  <td className="p-3.5">
                    <strong className="text-[#BC4128] dark:text-[#E2694A]">High if it extends to <span className="font-mono">secp256k1</span></strong> (shrinks runway from years to months).
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-neutral-900 dark:text-neutral-100">
                    Quantum Computing <span className="block text-xs text-neutral-500 dark:text-neutral-400">(<span className="font-mono">Shor&apos;s</span> &amp; <span className="font-mono">Grover&apos;s</span>)</span>
                  </td>
                  <td className="p-3.5">
                    Wallet signatures (<span className="font-mono">secp256k1</span> ECDSA &amp; Schnorr) via Shor&apos;s; mining (<span className="font-mono">SHA-256</span>) faces minimal threat from Grover&apos;s.
                  </td>
                  <td className="p-3.5">
                    <strong className="text-[#1D8A70] dark:text-[#3CBF9C]">Blueprints Shrinking, Hardware Lagging.</strong> Floor at <span className={num}>835–1,450</span> logical qubits; verified 2026 hardware <span className={num}>&lt;100</span>.
                  </td>
                  <td className="p-3.5">Zero wallets breakable today; pushed Bitcoin devs to fast-track upgrade drafts.</td>
                  <td className="p-3.5">
                    <strong className="text-[#A8672E] dark:text-[#D08F52]">Severe if ignored, manageable if upgraded.</strong> Threatens <span className={num}>~30%–35%</span> exposed supply if unmigrated.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-neutral-900 dark:text-neutral-100">AI-Accelerated Cyber &amp; Infrastructure Exploits</td>
                  <td className="p-3.5">Exchanges, DeFi smart contracts, developer tools, signing workflows, and human staff.</td>
                  <td className="p-3.5">
                    <strong className="text-[#BC4128] dark:text-[#E2694A]">Active &amp; Proven Today.</strong> Record <span className={num}>207</span> H1 2026 hacks (TRM Labs); <span className={num}>$8.8B</span> YTD (DefiLlama), led by <span className={num}>$6.3B</span> Binance heist.
                  </td>
                  <td className="p-3.5">
                    <strong className="text-[#BC4128] dark:text-[#E2694A]">Largest real-world loss driver now.</strong> Erodes exchange trust and liquidity.
                  </td>
                  <td className="p-3.5">
                    <strong className="text-[#BC4128] dark:text-[#E2694A]">Persistent &amp; Escalating.</strong> Demands hardened custody &amp; formal verification.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <SubHeading>The Debate Over P-256 vs. Bitcoin&apos;s secp256k1</SubHeading>

          <p className={`${para} mb-4`}>
            Neither the NSA, the White House, nor Google named the weakened algorithm or mentioned Bitcoin&mdash;yet the NSA&apos;s Dec 2 checklist dropped curves below <span className="font-mono">P-384</span>/<span className="font-mono">P-521</span> (keeping <span className="font-mono">RSA-3072</span>/<span className="font-mono">P-384</span> as stopgaps), and Chrome moved to distrust <span className="font-mono">ECDSA P-256</span> (<span className={num}>43.05%</span> of <span className={num}>100M</span> certificates in an Apr&ndash;May 2026 Bitsight audit).
          </p>

          <DichotomyCard
            leftLabel="Alarmed Interpretation"
            leftTitle="Possible Classical Crack in 256-Bit Curves"
            leftTone="negative"
            leftItems={[
              <>
                <strong>Filippo Valsorda</strong> (ex-Google Go security lead) inferred from the NSA exclusion list that <em>&ldquo;256-bit elliptic curves (P-256 and Curve25519/X25519/Ed25519) are likely broken or significantly weaker than we thought&rdquo;</em> via an AI-assisted classical advance, even if still expensive.
              </>,
              <>
                <strong>Bruce Schneier</strong> reported hearing <span className="font-mono">P-256</span> was &ldquo;broken&rdquo; in the technical sense&mdash;below its intended <span className={num}>128</span>-bit security margin, though not instantaneously crackable.
              </>,
              <>
                <strong>Cloudflare CEO Matthew Prince</strong> urged assuming <em>&ldquo;anything that uses RSA or Elliptic Curve cryptography&rdquo;</em> needs urgent migration; markets feared spillover to Bitcoin&apos;s Koblitz curve (<span className="font-mono">secp256k1</span>).
              </>,
            ]}
            rightLabel="Reassuring Interpretation"
            rightTitle="Strategic Call to Arms, Not an Active Break"
            rightTone="positive"
            rightItems={[
              <>
                <strong>Adam Back</strong> (Blockstream CEO) called the panic a &ldquo;reading comprehension mistake,&rdquo; noting NSA CNSA 1.0 guidance has favored <span className="font-mono">P-384</span> over 256-bit curves since October 2016.
              </>,
              <>
                <strong>Rob Joyce</strong> (ex-NSA Cybersecurity Director): <em>&ldquo;There is no break of RSA. Elliptic curve crypt is still solid&rdquo;</em>&mdash;calling advisories <em>&ldquo;a strategic call to arms, not a tactical emergency.&rdquo;</em>
              </>,
              <>
                <strong>Bitcoin Security Consortium</strong> (formed July 2026 by BlackRock, Coinbase, Fidelity, Strategy, Block, Blockstream, Galaxy, ARK, Anchorage) stressed no public finding implicates <span className="font-mono">secp256k1</span> or <span className="font-mono">SHA-256</span>, while requesting responsible disclosure.
              </>,
              <>
                <strong>UK NCSC CTO Ollie Whitehouse</strong> confirmed via classified U.S. briefings a valid new discovery on in-use algorithms (separate from Anthropic&apos;s papers), but stressed &ldquo;no immediate threat&rdquo; and strictly national-security scope.
              </>,
            ]}
          />

          <SubHeading>How Much Bitcoin Is Actually Exposed?</SubHeading>

          <p className={`${para} mb-4`}>
            A future cryptographic break would not endanger all coins equally&mdash;exposure depends entirely on whether a wallet&apos;s public key is already visible on the public blockchain.
          </p>

          <div className={`${card} p-5 my-4`}>
            <div className="flex flex-wrap justify-between gap-2 text-xs font-mono mb-2">
              <span className="text-[#BC4128] dark:text-[#E2694A] font-semibold">At-Rest Exposed: ~30%–35% (~6M–7M BTC)</span>
              <span className="text-[#1D8A70] dark:text-[#3CBF9C] font-semibold">Hash-Shielded At Rest: ~65%</span>
            </div>
            <div className="w-full h-4 rounded-full overflow-hidden flex bg-neutral-100 dark:bg-neutral-800">
              <div className="h-full bg-[#BC4128] dark:bg-[#E2694A]" style={{ width: '35%' }} aria-label="At-rest exposed Bitcoin: 30 to 35 percent" />
              <div className="h-full bg-[#1D8A70] dark:bg-[#3CBF9C]" style={{ width: '65%' }} aria-label="Shielded Bitcoin: 65 percent" />
            </div>
          </div>

          <DichotomyCard
            leftLabel="Long-Range Exposure (~30%–35%)"
            leftTitle="At-Rest Public Keys Visible On-Chain"
            leftTone="negative"
            leftItems={[
              <>
                <strong>Early <Term definition="Pay-to-Public-Key: Bitcoin's earliest address format, which placed raw public keys directly on the blockchain.">P2PK</Term> outputs:</strong> <span className={num}>~1.7M BTC</span> (Ark Invest &amp; Unchained, Mar 2026), mostly presumed lost&mdash;including <span className={num}>~1.1M BTC</span> linked to Satoshi across <span className={num}>~22,000</span> separate <span className={num}>~50 BTC</span> addresses (each key must be cracked individually).
              </>,
              <>
                <strong><Term definition="Pay-to-Taproot (bc1p): Bitcoin's newest address standard, which records a tweaked public key directly on-chain upon receipt.">P2TR (Taproot)</Term> &amp; Reused Addresses:</strong> Expose public keys directly on-chain while sitting idle, giving a future attacker unlimited time.
              </>,
              <>
                <strong>Google Quantum AI (Mar 2026):</strong> Roughly <span className={num}>2.3M BTC</span> sits in the top <span className={num}>100,000</span> at-rest vulnerable addresses unmoved for at least five years.
              </>,
            ]}
            rightLabel="Short-Range Exposure (~65%)"
            rightTitle="Hash-Shielded Until Spent"
            rightTone="positive"
            rightItems={[
              <>
                <strong>Protected Formats:</strong> Unused native SegWit (<span className="font-mono">bc1q</span>), <span className="font-mono">P2PKH</span>, and <span className="font-mono">P2SH</span> addresses hide the public key behind a cryptographic hash while idle.
              </>,
              <>
                <strong>Brief Spend Window:</strong> The public key appears only for roughly <span className={num}>10</span> minutes while a spending transaction waits in the{' '}
                <Term definition="The public waiting room where a broadcast Bitcoin transaction sits for roughly 10 minutes before a miner seals it into a block.">mempool</Term>{' '}
                to be mined.
              </>,
              <>
                <strong>Much Harder Attack Bar:</strong> Hijacking coins mid-flight requires a far faster future quantum machine able to derive a private key in minutes and outbid the transaction fee.
              </>,
            ]}
          />

          <SubHeading>Market, Institutional, and Governance Impact</SubHeading>

          <DichotomyCard
            leftLabel="Market Rotation"
            leftTitle="Crypto Equities Sold vs. Quantum-Readiness Winners"
            leftTone="accent"
            leftItems={[
              <>
                Thursday erased <span className={num}>~$200B</span> in crypto market value, dragging total crypto capitalization below <span className={num}>$2T</span>; Strategy fell nearly <span className={num}>20%</span> for the week and Coinbase slid <span className={num}>9.9%</span>.
              </>,
              <>
                Quantum-readiness stocks rallied on an enterprise security spending cycle (Citi): Cloudflare jumped <span className={pos}>+13.2%</span> and IBM gained <span className={pos}>+8.7%</span>.
              </>,
              <>
                <strong>Prominent Split:</strong> Elon Musk reiterated confidence in Bitcoin&apos;s <span className={num}>21M</span> cap (&ldquo;safe for now&rdquo;), while Mark Cuban questioned trading platform resilience and miner capitulation prices.
              </>,
            ]}
            rightLabel="Decentralized Governance Dilemma"
            rightTitle="What Happens to ~1.7M Dormant Legacy Coins?"
            rightTone="negative"
            rightItems={[
              <>
                Unlike centralized browsers or Ethereum (public post-quantum roadmap targeting mid-2028), Bitcoin has no central leader and requires broad developer, miner, node, and holder consensus.
              </>,
              <>
                <strong>Do Nothing:</strong> Leaves Satoshi-era and lost coins vulnerable to eventual theft and dumping by a future quantum attacker.
              </>,
              <>
                <strong>Freeze / Burn Deadline:</strong> Clashes with unconfiscatable property rights. As Michael Saylor wrote: <em>&ldquo;Dormancy is not proof of loss... A post-quantum upgrade should let keyholders carry those rights forward, not turn lost keys into a windfall for thieves.&rdquo;</em>
              </>,
            ]}
          />
        </section>

        {/* ===================== PLAIN-ENGLISH MECHANICS ===================== */}
        <section>
          <SectionHeading kicker="Plain-English Mechanics">
            AI-Driven Encryption, Quantum Computing, and Bitcoin: The Easy Explanation
          </SectionHeading>

          <p className={`${para} mb-4`}>
            Strip away the math jargon and digital security is an ongoing contest between <strong>vault builders</strong> and <strong>locksmiths</strong>.
          </p>

          <SubHeading>What &ldquo;AI-Driven Encryption&rdquo; Actually Means</SubHeading>

          <DichotomyCard
            leftLabel="Offense (Locksmiths)"
            leftTitle="Mathematical Shortcuts & Side-Channel Listening"
            leftTone="negative"
            leftItems={[
              <>
                <strong>Not Brute Force:</strong> Even the fastest supercomputers need millions of years to guess a key. Instead, reasoning AI hunts hidden mathematical shortcuts&mdash;like OpenAI&apos;s Oct 2026 release of <span className={num}>719</span> computer-verified (not yet peer-reviewed) math results across <span className={num}>17</span> subfields (none targeting cryptography) and Anthropic&apos;s Nov Claude lattice paper.
              </>,
              <>
                <strong>Physical Listening:</strong>{' '}
                <Term definition="Attacks where specialized neural networks act like a stethoscope on a vault, listening to tiny electrical or electromagnetic leaks while an unshielded hardware wallet signs a transaction to deduce the secret key.">
                  Deep-learning side-channel attacks
                </Term>{' '}
                extract keys from unshielded chips&mdash;though they require physical access or proximity and are blocked by modern shielding and masking.
              </>,
            ]}
            rightLabel="Defense (Vault Builders)"
            rightTitle="Stress-Testing, Automated Audits & Formal Proofs"
            rightTone="positive"
            rightItems={[
              <>
                <strong>Pre-Deployment Stress Tests:</strong> Anthropic&apos;s Nov 30 Lean 4-verified proofs gave cryptographers sharper maps of where post-quantum standards are strongest.
              </>,
              <>
                <strong>Automated Network Inventories:</strong> Enterprises use AI to compile{' '}
                <Term definition="Cryptographic Bills of Materials: automated inventories locating outdated encryption across thousands of servers so organizations can swap weak locks quickly.">
                  Cryptographic Bills of Materials (CBOMs)
                </Term>{' '}
                to build{' '}
                <Term definition="The organizational ability to rapidly detect and swap out weak cryptographic locks across sprawling server infrastructure.">
                  cryptographic agility
                </Term>
                .
              </>,
              <>
                <strong>Formal Verification:</strong> AI helps crypto developers mathematically prove smart contracts cannot behave in unintended ways.
              </>,
            ]}
          />

          <SubHeading>How AI and Quantum Computing Work Together</SubHeading>

          <p className={`${para} mb-4`}>
            Unlike standard <span className="font-mono">0</span>/<span className="font-mono">1</span> light-switch bits,{' '}
            <Term definition="Quantum bits that exploit superposition (existing in a blend of 0 and 1 simultaneously) and entanglement (linking intimately with neighboring qubits) so wrong answers cancel out and right answers reinforce.">
              qubits
            </Term>{' '}
            allow{' '}
            <Term definition="A quantum algorithm that solves specific puzzles—factoring giant numbers or reversing elliptic curves—exponentially faster than any classical computer.">
              Shor&apos;s algorithm
            </Term>{' '}
            to reverse elliptic curves exponentially faster&mdash;but physical qubits are notoriously fragile, requiring{' '}
            <Term definition="Bundling dozens or hundreds of noisy physical qubits together into one ultra-reliable logical qubit while constantly detecting and repairing glitches before they spread.">
              quantum error correction
            </Term>
            . AI breaks this bottleneck in three ways:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] font-semibold">Hardware Stabilization</p>
              <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-2">Noise-Canceling Headphones</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  DeepMind&apos;s <strong>AlphaQubit</strong> Transformer decodes quantum errors with <span className={num}>30%</span> fewer mistakes than scalable classical decoders.
                </li>
                <li>
                  July 2026 Google RL agent steered <span className={num}>&gt;1,000</span> control parameters live, boosting logical stability <span className={num}>3.5×</span>.
                </li>
                <li>
                  Dec 2, 2026: Quantinuum Helios + NVIDIA Grace Hopper decoded fault-tolerant logic in <span className={num}>1.17 ms</span> median latency.
                </li>
              </ul>
            </div>

            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] font-semibold">Circuit Optimization</p>
              <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-2">Shrinking Attack Blueprints</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  Late 2026: Over <span className={num}>100</span> human-AI contributors (<span className="font-mono">ECDSA.Fail</span>) cut a core Shor arithmetic step&apos;s resource score by <span className={num}>&gt;50%</span> vs. Google&apos;s March 2026 paper.
                </li>
                <li>
                  Google DeepMind reported AI agent teams cutting required quantum algorithm computing costs by <span className={num}>11.8×</span>.
                </li>
              </ul>
            </div>

            <div className={`${card} p-5`}>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A] font-semibold">Dual-Sided Compression</p>
              <h4 className="font-serif text-lg text-neutral-900 dark:text-neutral-100 mt-1 mb-2">&ldquo;Post-AI&rdquo; Standards</h4>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>Even before giant quantum machines arrive, AI could uncover classical mathematical weaknesses in legacy encryption.</li>
                <li>
                  That dual squeeze led Cloudflare CEO Matthew Prince to suggest &ldquo;post-quantum&rdquo; standards might more accurately be called <strong>&ldquo;post-AI&rdquo; standards</strong>.
                </li>
              </ul>
            </div>
          </div>

          <SubHeading>Why This Directly Connects to Bitcoin</SubHeading>

          <DichotomyCard
            leftLabel="Lock One — Ownership Signatures"
            leftTitle="The Wallet Padlock (secp256k1)"
            leftTone="negative"
            leftItems={[
              <>
                <strong>How It Works:</strong> Creating a public key and signing a transaction from a secret private key takes fractions of a millisecond; moving backward is practically impossible for ordinary computers.
              </>,
              <>
                <strong>Vulnerability:</strong> Reversing an exposed public key is the exact lock a future quantum computer running Shor&apos;s algorithm&mdash;or an unexpected classical AI math shortcut&mdash;could pick to forge spending signatures.
              </>,
            ]}
            rightLabel="Lock Two — Ledger & Mining"
            rightTitle="The Smoothie Blender (SHA-256)"
            rightTone="positive"
            rightItems={[
              <>
                <strong>How It Works:</strong> Like blending fruit into a smoothie, hashing is effortless and changing one seed alters the entire result, with no reverse button to reconstruct the original input.
              </>,
              <>
                <strong>Resilience:</strong> Neither AI pattern-finding nor quantum computers can cleanly invert <span className="font-mono">SHA-256</span>.
              </>,
            ]}
          />

          <DichotomyCard
            leftLabel="Traditional Banking"
            leftTitle="Reversible Custody & Encrypted Traffic"
            leftTone="accent"
            leftItems={[
              <>Banks can freeze accounts, reverse fraudulent wires, and rotate credentials overnight.</>,
              <>
                Subject to the NSA&apos;s{' '}
                <Term definition="An adversary tactic of intercepting encrypted government or banking communications today in order to decrypt them years later with a quantum computer.">
                  &ldquo;harvest now, decrypt later&rdquo;
                </Term>{' '}
                threat against secret encrypted traffic.
              </>,
            ]}
            rightLabel="Bitcoin Network"
            rightTitle="Public, Irreversible “Honey Pot”"
            rightTone="negative"
            rightItems={[
              <>Wealthy addresses are visible globally and confirmed transactions cannot be undone.</>,
              <>
                <strong>Clarification:</strong> As the Bitcoin Security Consortium noted on Dec 4, Bitcoin does <em>not</em> store secret encrypted messages on-chain&mdash;future attackers wait to derive private keys only from whichever public keys remain exposed then.
              </>,
            ]}
          />
        </section>

        {/* ===================== POSSIBILITIES & LIMITATIONS ===================== */}
        <section>
          <SectionHeading kicker="Timelines vs. Physics">
            Possibilities and Limitations: What Could Happen vs. What Physics Still Blocks
          </SectionHeading>

          <p className={`${para} mb-4`}>
            Separating realistic timelines from sci-fi panic comes down to placing theoretical blueprints right next to verified working hardware on the same yardstick: error-corrected{' '}
            <Term definition="A single ultra-reliable error-corrected quantum unit constructed by bundling dozens or hundreds of fragile physical qubits together.">
              logical qubits
            </Term>
            .
          </p>

          <QuantumGapVisualizer />

          <DichotomyCard
            leftLabel="What Is Realistically Possible"
            leftTitle="Near-Term Cybercrime & Shrinking Multi-Year Horizons"
            leftTone="negative"
            leftItems={[
              <>
                <strong>Immediate (2026&ndash;2027) &mdash; AI Cybercrime:</strong> Anthropic showed existing AI agents autonomously execute <span className={num}>&gt;50%</span> of 2025 blockchain exploits; TRM Labs logged a record <span className={num}>207</span> H1 2026 hacks (<span className={num}>$972M</span>; <span className={num}>76%</span> infra/credentials); DefiLlama tracked <span className={num}>$8.8B</span> YTD through Dec 2 (led by Binance&apos;s <span className={num}>$6.3B</span> fake-interview / tampered-dev-tool / internal-AI-tool breach). Agents drop the cost of probing even <span className={num}>$20,000</span> wallets near zero.
              </>,
              <>
                <strong>Medium-Term (2027&ndash;2030) &mdash; Forced Legacy Retirement:</strong> Chrome (<span className="font-mono">P-256</span> distrust Mar 2027), Cloudflare (2027), Cisco (mid-2027 core quantum-safe), and NIST deprecation make post-quantum migration baseline financial hygiene.
              </>,
              <>
                <strong>Longer-Term (Late 2020s&ndash;2030s) &mdash; Compressing Blueprints:</strong> Quantum LDPC codes, magic state cultivation (verified Oct 2026 on Google&apos;s <span className={num}>105</span>-qubit Willow chip: <span className={num}>~40×</span> error cut, <span className={num}>99.99%</span> logical fidelity), and AI circuit optimization slashed Google&apos;s physical qubit estimate nearly <span className={num}>20×</span> (from <span className={num}>13M+</span> to <span className={num}>&lt;500,000</span>). Aggressive roadmaps target hundreds to <span className={num}>&gt;1,000</span> logical qubits by 2027&ndash;2029, though none are independently verified.
              </>,
            ]}
            rightLabel="Hard Scientific & Engineering Limitations"
            rightTitle="Four Stubborn Walls Protecting Bitcoin Today"
            rightTone="positive"
            rightItems={[
              <>
                <strong>
                  The{' '}
                  <Term definition="The cryptographic property of hashes (SHA-256) and symmetric ciphers (AES-256) where flipping one input bit randomly scrambles roughly half of the output bits, eliminating statistical gradients for neural networks.">
                    Avalanche Wall
                  </Term>
                  :
                </strong>{' '}
                Flipping one input bit in <span className="font-mono">SHA-256</span> or <span className="font-mono">AES-256</span> scrambles roughly half the output bits, leaving neural networks zero statistical gradients to exploit.
              </>,
              <>
                <strong>Anthropic&apos;s &ldquo;Galactic&rdquo; Bound:</strong> Confirmed by CIRG, NIST, Cisco, and Anthropic itself&mdash;requires an unbuilt massive quantum machine, fails to break fixed-<span className="font-mono">n=256</span> NIST standards, and companion papers actually strengthened unstructured lattice evidence.
              </>,
              <>
                <strong>Quantum Hardware Scaling Wall:</strong> Verified 2026 machines (<span className={num}>8</span>, <span className={num}>12</span>, <span className={num}>70</span> logical qubits) sit 1&ndash;2 orders of magnitude below <span className={num}>835–1,450</span>; even IBM&apos;s 2029 Starling (<span className={num}>12</span> cryo chambers, miles of cryo flex wiring, custom <span className={num}>2nm</span> decoders, <span className={num}>&gt;100</span> couplers/module) targets just <span className={num}>200</span> logical qubits.
              </>,
              <>
                <strong>Sequential Mining Bottleneck:</strong>{' '}
                <Term definition="A quantum search algorithm that theoretically reduces an unstructured search of size N to roughly √N steps, but must execute sequentially.">
                  Grover&apos;s algorithm
                </Term>{' '}
                cannot parallelize cleanly inside Bitcoin&apos;s ~10-minute block window, leaving <span className="font-mono">SHA-256</span> ASIC mining safe.
              </>,
            ]}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <FormulaPanel
              label="Anthropic Nov 30 Lattice Attack Complexity"
              equation="Quantum Ops ≫ 2¹⁰⁰⁰   (for ML-KEM-512 & ML-DSA-44, fixed n = 256)"
              workedTitle="Why It Is Unusable In Practice"
              workedSteps={[
                '2¹⁰⁰⁰ operations is unimaginably larger than the atoms in the observable universe.',
                'Theoretical speedup only triggers if ring degree n scales upward; NIST standards permanently fix n = 256.',
              ]}
            />
            <FormulaPanel
              label="Grover's Algorithm Mining Scaling Limit"
              equation="Sequential Steps ≈ √N   |   k× Speedup Requires k² Quantum Machines"
              workedTitle="Worked Numeric Example (10-Minute Block Window)"
              workedSteps={[
                'To find a SHA-256 block hash 2× faster: 2² = 4× as many quantum machines.',
                'Combined with error-correction overhead and slower quantum clocks vs. classical ASICs, quantum mining takeover has no practical path.',
              ]}
            />
          </div>
        </section>

        {/* ===================== UPGRADE PATH ===================== */}
        <section>
          <SectionHeading kicker="Engineering Roadmap">
            Bitcoin&apos;s Upgrade Path and the &ldquo;Post-Quantum Tax&rdquo;
          </SectionHeading>

          <p className={`${para} mb-4`}>
            As BlackRock noted in its quantum whitepaper, long-term advantage belongs to the defense: upgrading blockchain signatures is far easier than building a cryptographically relevant quantum computer. On December 3, nine prominent Bitcoin Core and protocol developers (Antoine Poinsot, Cory Fields, Greg Sanders, Jonas Nick, Matt Corallo, Michael Ford, Murch, Pieter Wuille, and Tim Ruffing) made post-quantum signatures their top priority, pledging concrete draft proposals by <strong>late January 2027</strong>.
          </p>

          <SignatureTaxVisualizer />

          <FormulaPanel
            label="The Post-Quantum Tax on Block Space"
            equation="Block Capacity ∝ Block Space / Signature Bytes   (64 B Schnorr → 324 B SHRINCS → 10×–120×+ NIST PQ)"
            workedTitle="Blockstream Liquid Benchmark (March 2026)"
            workedSteps={[
              'Current Schnorr signature: 64 bytes → ~4,200 typical transactions per block.',
              'SHRINCS (Mikhail Kudinov & Jonas Nick): 324-byte stateful hash-based signature (>7× smaller than ML-DSA-44; 3–8 KB stateless fallback) → ~1,750 typical transactions per block.',
              'Hash-based design relies strictly on SHA-256—avoiding new algebraic assumptions vulnerable to future AI math breakthroughs.',
            ]}
          />

          <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed mb-3">
            Developers are leaning toward compact{' '}
            <Term definition="A stateful hash-based signature scheme (authored by Mikhail Kudinov and Jonas Nick) tested live on Blockstream's Liquid sidechain in March 2026, compressing signatures to 324 bytes with a 3–8 KB stateless fallback.">
              SHRINCS
            </Term>{' '}
            hash-based signatures to avoid the heavy{' '}
            <Term definition="The engineering trade-off where NIST post-quantum signatures are 10 to more than 120 times larger than Bitcoin's 64-byte Schnorr signature, sharply shrinking block throughput.">
              post-quantum tax
            </Term>
            , alongside two draft Bitcoin Improvement Proposals mapping an opt-in soft-fork migration:
          </p>

          <DichotomyCard
            leftLabel="Immediate At-Rest Protection"
            leftTitle="BIP-360 (Pay-to-Merkle-Root / P2MR)"
            leftTone="positive"
            leftItems={[
              <>
                <Term definition="Pay-to-Merkle-Root (P2MR): a draft Bitcoin Improvement Proposal that removes Taproot's exposed key-path spend so outputs never show a public key on-chain until spent.">
                  BIP-360
                </Term>{' '}
                removes Taproot&apos;s exposed key-path spend so outputs keep public keys hidden until spent.
              </>,
              <>Closes the at-rest exposure gap immediately while creating script space for future post-quantum signatures.</>,
            ]}
            rightLabel="Phased Migration & Rescue"
            rightTitle="BIP-361 (Legacy Signature Sunset)"
            rightTone="accent"
            rightItems={[
              <>
                <Term definition="Post-Quantum Migration and Legacy Signature Sunset: a draft proposal halting new sends to quantum-vulnerable addresses after quantum-safe outputs activate, followed by a five-year flag day for rescue migration.">
                  BIP-361
                </Term>{' '}
                first halts new sends to quantum-vulnerable addresses once quantum-safe output types activate.
              </>,
              <>
                Sets a <span className={num}>5</span>-year flag day after which legacy coins move via a quantum-safe rescue protocol (researchers are exploring zero-knowledge proofs so rightful seed-phrase owners can reclaim funds without exposing vulnerable keys).
              </>,
            ]}
          />

          <SubHeading>Practical Takeaways for Holders and Investors</SubHeading>

          <div className={`${card} p-5 sm:p-6`}>
            <ul className="space-y-3.5 text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] mt-2 shrink-0" />
                <span>
                  <strong className={strong}>Separate immediate reality from multi-year risk:</strong> No Bitcoin wallet has been breached by AI or quantum computers; the slide toward <span className={num}>$42,000–$45,000</span> reflects Fed rate-hike pressure, record ETF redemptions, leveraged liquidations, and anxiety over upgrade speed.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52] mt-2 shrink-0" />
                <span>
                  <strong className={strong}>Adopt &ldquo;bunker-mode&rdquo; wallet hygiene now:</strong> Never reuse a Bitcoin address after spending, and favor unused native SegWit (<span className="font-mono">bc1q</span>) over legacy <span className="font-mono">P2PK</span> or Taproot (<span className="font-mono">bc1p</span>) for long-term storage so public keys stay hidden behind a hash.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#BC4128] dark:bg-[#E2694A] mt-2 shrink-0" />
                <span>
                  <strong className={strong}>Defend against the threat active today:</strong> In 2026&ndash;2027, losses are overwhelmingly more likely from AI-assisted phishing, malicious approvals, exchange breaches, or tampered software&mdash;prioritize hardware-isolated custody, 2FA, passkeys, and strict operational discipline.
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52] mt-2 shrink-0" />
                <span>
                  <strong className={strong}>Watch four concrete signposts ahead:</strong> (a) the Federal Reserve&apos;s <span className="font-mono">Dec 8&ndash;9</span> rate decision, (b) whether spot Bitcoin ETF flows stabilize after November&apos;s <span className={num}>$6.2B</span> exodus and Dec 3&apos;s <span className={num}>$715.6M</span> outflow, (c) late-January 2027 Bitcoin developer post-quantum BIP drafts, and (d) any responsible-disclosure updates clarifying whether the NSA&apos;s private AI findings extend beyond <span className="font-mono">P-256</span> to <span className="font-mono">secp256k1</span>.
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
