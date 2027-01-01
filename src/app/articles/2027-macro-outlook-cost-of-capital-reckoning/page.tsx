'use client';

import React, { useState, useId } from 'react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock } from '@/components/articles/math';

/* ============================================================================
 * REUSABLE EDITORIAL PRIMITIVES
 * - Serif headings (plain text, no numbered markers)
 * - Monospace tabular-nums for figures & formulas
 * - Bronze accent: text-[#A8672E] dark:text-[#D08F52]
 * - Positive/stabilizing: text-[#1D8A70] dark:text-[#3CBF9C]
 * - Negative/volatile: text-[#BC4128] dark:text-[#E2694A]
 * - Dark formula panels even in light mode: bg-[#14171B] dark:bg-[#05070A]
 * ========================================================================== */

interface TermProps {
  children: React.ReactNode;
  definition: string;
}

/** Accessible inline jargon tooltip with dashed underline (hover, focus, tap). */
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
        className="cursor-help border-b border-dashed border-[#A8672E]/75 dark:border-[#D08F52]/75 text-neutral-900 dark:text-neutral-100 hover:text-[#A8672E] dark:hover:text-[#D08F52] focus:outline-none focus:ring-1 focus:ring-[#A8672E] dark:focus:ring-[#D08F52] rounded-xs transition-colors"
      >
        {children}
      </span>
      {open && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 sm:w-72 max-w-[80vw] p-3 rounded-lg bg-[#14171B] dark:bg-[#05070A] text-white dark:text-neutral-100 border border-neutral-700 dark:border-neutral-800 shadow-xl text-xs font-sans font-normal leading-relaxed pointer-events-none"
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

interface SectionHeadingProps {
  kicker: string;
  title: string;
}

/** Restrained serif section heading with bronze kicker. */
function SectionHeading({ kicker, title }: SectionHeadingProps) {
  return (
    <div className="mb-6 pt-10 border-t border-neutral-200 dark:border-neutral-800">
      <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-2">
        {kicker}
      </p>
      <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900 dark:text-neutral-100">
        {title}
      </h2>
    </div>
  );
}

type Tone = 'neutral' | 'positive' | 'negative' | 'accent';

interface CalcRow {
  label: string;
  op?: string;
  value: string;
}

interface WorkedExample {
  caption: string;
  rows: CalcRow[];
  result: { label: string; value: string };
  followUp?: string;
  tone?: Tone;
}

interface FormulaPanelProps {
  label: string;
  equations: React.ReactNode[];
  legend?: string;
  workedExamples: WorkedExample[];
  note?: string;
}

const toneClass = (tone?: Tone) => {
  switch (tone) {
    case 'positive':
      return 'text-[#3CBF9C] dark:text-[#3CBF9C]';
    case 'negative':
      return 'text-[#E2694A] dark:text-[#E2694A]';
    case 'accent':
      return 'text-[#D08F52] dark:text-[#D08F52]';
    default:
      return 'text-white dark:text-neutral-100';
  }
};

/** One worked calculation: aligned label | operator | value rows, then a distinct result row. */
function WorkedCalc({ ex }: { ex: WorkedExample }) {
  return (
    <div className="p-3 rounded-lg bg-white/[0.03] dark:bg-white/[0.03] border border-white/10 dark:border-white/10">
      <div className="font-sans text-xs text-neutral-400 dark:text-neutral-400 mb-2">{ex.caption}</div>
      <div className="grid grid-cols-[minmax(0,1fr)_1.25rem_auto] gap-x-2 gap-y-1 font-mono text-xs tabular-nums text-neutral-300 dark:text-neutral-300">
        {ex.rows.map((row, idx) => (
          <React.Fragment key={idx}>
            <span className="font-sans">{row.label}</span>
            <span className="text-center text-neutral-500 dark:text-neutral-500">{row.op ?? '='}</span>
            <span className="text-right">{row.value}</span>
          </React.Fragment>
        ))}
        <span className="col-span-3 border-t border-white/10 dark:border-white/10 mt-1" aria-hidden="true" />
        <span className="font-sans font-medium text-white dark:text-neutral-100 text-sm">{ex.result.label}</span>
        <span className="text-center text-neutral-500 dark:text-neutral-500">=</span>
        <span className={`text-right text-sm sm:text-base font-semibold ${toneClass(ex.tone)}`}>{ex.result.value}</span>
      </div>
      {ex.followUp && (
        <p className="mt-2 pt-2 border-t border-white/10 dark:border-white/10 font-sans text-xs text-neutral-400 dark:text-neutral-400 leading-relaxed">
          &rarr; {ex.followUp}
        </p>
      )}
    </div>
  );
}

/** Dark formula card paired with worked numeric examples from the report. */
function FormulaPanel({ label, equations, legend, workedExamples, note }: FormulaPanelProps) {
  return (
    <div className="my-6 rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white dark:text-neutral-100 border border-neutral-800 dark:border-neutral-800 overflow-hidden shadow-sm">
      <div className="px-4 sm:px-5 py-3 border-b border-neutral-800 dark:border-neutral-800 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-widest text-[#D08F52] dark:text-[#D08F52]">
          {label}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
          Quantitative Mechanics
        </span>
      </div>
      <div className="p-4 sm:p-5 space-y-4">
        <div className="space-y-1.5 text-sm text-neutral-200 dark:text-neutral-200">
          {equations.map((eq, idx) => (
            <div
              key={idx}
              className="px-3 py-2 rounded-md bg-white/5 dark:bg-white/5 border border-white/10 dark:border-white/10 overflow-x-auto"
            >
              {eq}
            </div>
          ))}
          {legend && (
            <p className="pt-1 font-sans text-xs text-neutral-400 dark:text-neutral-400 leading-relaxed">{legend}</p>
          )}
        </div>

        <div className="pt-3 border-t border-neutral-800 dark:border-neutral-800">
          <p className="font-mono text-[10px] uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-2.5">
            Worked Figures (Late-2026 / 2027E)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {workedExamples.map((ex, idx) => (
              <WorkedCalc key={idx} ex={ex} />
            ))}
          </div>
          {note && (
            <p className="mt-3 font-sans text-xs text-neutral-400 dark:text-neutral-400 leading-relaxed">{note}</p>
          )}
        </div>
      </div>
    </div>
  );
}

/** A labelled data path (a → b → c) for figures that are trajectories, not formulas. */
function PathRow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[13rem_1fr] gap-1 sm:gap-3 font-mono text-xs sm:text-sm tabular-nums">
      <span className="font-sans text-neutral-400 dark:text-neutral-400">{label}</span>
      <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {steps.map((s, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && <span className="text-[#D08F52] dark:text-[#D08F52]">&rarr;</span>}
            <span className={idx === steps.length - 1 ? 'text-white dark:text-neutral-100 font-medium' : ''}>{s}</span>
          </React.Fragment>
        ))}
      </span>
    </div>
  );
}

interface ComparisonColumn {
  badge: string;
  title: string;
  tone: 'positive' | 'negative' | 'accent';
  items: React.ReactNode[];
}

/** Two-column comparison card; each side carries a semantic color AND a shape marker. */
function ComparisonCard({ left, right }: { left: ComparisonColumn; right: ComparisonColumn }) {
  const renderCol = (col: ComparisonColumn) => {
    const toneStyles = {
      positive: {
        border: 'border-[#1D8A70]/30 dark:border-[#3CBF9C]/30',
        bg: 'bg-[#1D8A70]/[0.04] dark:bg-[#3CBF9C]/[0.06]',
        badge: 'text-[#1D8A70] dark:text-[#3CBF9C]',
        dot: 'bg-[#1D8A70] dark:bg-[#3CBF9C]',
        shape: '▲',
      },
      negative: {
        border: 'border-[#BC4128]/30 dark:border-[#E2694A]/30',
        bg: 'bg-[#BC4128]/[0.04] dark:bg-[#E2694A]/[0.06]',
        badge: 'text-[#BC4128] dark:text-[#E2694A]',
        dot: 'bg-[#BC4128] dark:bg-[#E2694A]',
        shape: '▼',
      },
      accent: {
        border: 'border-[#A8672E]/30 dark:border-[#D08F52]/30',
        bg: 'bg-[#A8672E]/[0.04] dark:bg-[#D08F52]/[0.06]',
        badge: 'text-[#A8672E] dark:text-[#D08F52]',
        dot: 'bg-[#A8672E] dark:bg-[#D08F52]',
        shape: '◆',
      },
    }[col.tone];

    return (
      <div className={`rounded-xl border p-4 sm:p-5 ${toneStyles.border} ${toneStyles.bg}`}>
        <p className={`flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest mb-1.5 ${toneStyles.badge}`}>
          <span aria-hidden="true" className="text-[10px] leading-none">
            {toneStyles.shape}
          </span>
          {col.badge}
        </p>
        <h3 className="font-serif text-lg sm:text-xl font-normal text-neutral-900 dark:text-neutral-100 mb-3">
          {col.title}
        </h3>
        <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
          {col.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${toneStyles.dot}`} aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  };

  return (
    <div className="my-6 grid grid-cols-1 md:grid-cols-2 gap-4">
      {renderCol(left)}
      {renderCol(right)}
    </div>
  );
}

/* ============================================================================
 * STRUCTURED REPORT DATA
 * ========================================================================== */

type ScenarioFilter = 'all' | 'constructive' | 'downside';

interface ScenarioRow {
  id: string;
  category: 'constructive' | 'downside';
  scenario: string;
  likelihood: string;
  triggers: string;
  sp500Range: string;
  sp500Pct: string;
  sp500Tone: 'positive' | 'negative';
  yield10Y: string;
  leaders: string;
  laggards: string;
}

const SCENARIO_ROWS: ScenarioRow[] = [
  {
    id: 'base',
    category: 'constructive',
    scenario: 'Base Case: Higher-for-Longer Bumpy Expansion',
    likelihood: 'Primary Consensus (RSM 55% solid-growth baseline; J.P. Morgan 75% odds inflation stays elevated)',
    triggers: 'Fed hikes 1–2× to 4.50%–4.75% then pauses; U.S. GDP cools to 2.0%–2.5%; Brent eases to $78–$88; AI capex grows selectively.',
    sp500Range: '7,800–8,500',
    sp500Pct: '+6% to +16%',
    sp500Tone: 'positive',
    yield10Y: '4.6%–5.1%',
    leaders: 'S&P 493, AI power/grid bottlenecks, quality value, IG credit, Japan/select EM.',
    laggards: 'Leveraged neoclouds, office CRE, CCC credit.',
  },
  {
    id: 'optimistic',
    category: 'constructive',
    scenario: 'Optimistic View: Productivity & Disinflation Pivot',
    likelihood: 'Upside Case (RSM 15% upside acceleration; J.P. Morgan 25% odds core CPI/PCE drops below 2.5%)',
    triggers: 'Iran de-escalation pulls Brent toward $70–$75; core PCE drops to ~2.4%; Fed stops after Jan hike and cuts in Nov 2027; AI productivity broadens.',
    sp500Range: '8,700–9,000+',
    sp500Pct: '+19% to +23%',
    sp500Tone: 'positive',
    yield10Y: '4.3%–4.6%',
    leaders: 'Broad equities, quality cyclicals, gold ($4,500+), long duration, OpenAI/Databricks IPO wave.',
    laggards: 'Energy windfalls, defensive cash drag.',
  },
  {
    id: 'stagflation',
    category: 'downside',
    scenario: 'Stagflation Lite: Oil/Tariff Shock & Policy Squeeze',
    likelihood: 'Material Downside Risk (RSM 10% another oil shock; Stifel bear thesis)',
    triggers: 'Fresh Iran strikes lift Brent toward $120–$132; copper & Sec. 301 tariffs keep core PCE ≥3.0%; Fed hikes ≥3× to ≥5.0%; ECB outhawks Fed.',
    sp500Range: '6,800–7,200',
    sp500Pct: '-7% to -2%',
    sp500Tone: 'negative',
    yield10Y: '5.25%–5.75%',
    leaders: 'Energy, defense, copper/commodities, T-bills, TIPS.',
    laggards: 'Long-duration tech, European bonds, lower-income retail.',
  },
  {
    id: 'ai-downturn',
    category: 'downside',
    scenario: 'AI Capex Air Pocket & Market Downturn',
    likelihood: 'Material Downside Risk (RSM 20% AI-slowdown risk; Goldman 20% / Kalshi 30% recession odds)',
    triggers: 'PJM power curtailment, regulatory clampdown, or lab/neocloud funding freeze cracks AI capex; circular financing unwinds; mild recession hits.',
    sp500Range: '6,000–6,500',
    sp500Pct: '-18% to -11%',
    sp500Tone: 'negative',
    yield10Y: '3.75%–4.25%',
    leaders: 'U.S. Treasuries (re-emerged hedge), defensive staples/healthcare, cash.',
    laggards: 'Semis, hyperscalers, private credit, high yield.',
  },
  {
    id: 'sovereign-wall',
    category: 'downside',
    scenario: 'Sovereign & Refinancing Wall Accident',
    likelihood: 'Low-Probability Tail Risk (OMFIF 15%–18% destabilizing French spread crisis)',
    triggers: 'U.S. debt-ceiling brinkmanship + French OAT crisis (spreads >300–400 bps) collide with $1.26T CRE & $376B HY refinancing walls.',
    sp500Range: '5,500–6,200',
    sp500Pct: '-25% to -15%',
    sp500Tone: 'negative',
    yield10Y: 'Volatile Spike, Then Drop',
    leaders: 'Gold (safe-haven breakout), Swiss franc, short Treasuries, volatility hedges.',
    laggards: 'European banks/sovereigns, regional CRE lenders.',
  },
];

interface TargetItem {
  firm: string;
  target: number;
  note: string;
  prior?: string;
}

const WALL_STREET_TARGETS: TargetItem[] = [
  { firm: 'Deutsche Bank', target: 9000, note: 'Street-high bull target' },
  { firm: 'Morgan Stanley', target: 8700, note: 'Mike Wilson; earnings broadening' },
  { firm: 'Goldman Sachs', target: 8700, note: 'Disinflation pivot & profit growth' },
  { firm: 'Yardeni Research', target: 8500, note: '70% odds earnings-driven bull market' },
  { firm: 'Citigroup', target: 8300, note: '$415 EPS; models cuts by June' },
  { firm: 'Jefferies', target: 8200, note: '$415 EPS', prior: 'Cut from 9,000' },
  { firm: 'Bank of America', target: 7800, note: 'Index concentration caution' },
  { firm: 'J.P. Morgan', target: 7700, note: '$415 EPS; 20% pullback risk', prior: 'Cut from 8,200' },
  { firm: 'UBS Global WM', target: 7700, note: 'Fed & AI financing risks', prior: 'Cut from 8,200' },
  { firm: 'Stifel', target: 7000, note: '$415 EPS; multiple squeeze' },
  { firm: 'Capital Economics', target: 6500, note: 'Mid-year 6,000 trough on 2028 AI dip' },
];

type WatchlistFilter = 'all' | 'jan' | 'feb-oct';

interface WatchlistItem {
  window: 'jan' | 'feb-oct';
  date: string;
  catalyst: string;
  bullConfirm: string;
  bearAlert: string;
}

const WATCHLIST_ITEMS: WatchlistItem[] = [
  {
    window: 'jan',
    date: 'Jan 1 & Jan 25',
    catalyst: '15% U.S. Refined Copper Tariff Takes Effect; USTR Section 301 Overcapacity Tariff Hearings (14 partners)',
    bullConfirm: 'Copper gives back its tariff spike below ~$5.86/lb support; Section 301 duties remain narrow and non-stacking without foreign retaliation.',
    bearAlert: 'Broad retaliatory tariffs from EU/China; copper breaks past its $6.96 record high, feeding directly into industrial PPI.',
  },
  {
    window: 'jan',
    date: 'Jan 3',
    catalyst: '120th U.S. Congress Sworn In (Democratic House & Senate Majorities)',
    bullConfirm: 'Early bipartisan signals on funding extensions; measured oversight of AI and data-center buildouts.',
    bearAlert: 'Immediate funding impasse over Iran/Cuba military authorizations or aggressive moratorium bills targeting data centers.',
  },
  {
    window: 'jan',
    date: 'Jan 8 & Jan 13',
    catalyst: 'Dec 2026 U.S. Jobs Report & Dec 2026 CPI',
    bullConfirm: 'Payrolls rebound modestly (+50K–120K), unemployment holds 4.0%–4.1%, and core CPI prints ≤0.2% MoM.',
    bearAlert: 'Core CPI ≥0.3%–0.4% MoM (sealing Jan + Mar Fed hikes) OR payrolls contract sharply alongside rising layoffs.',
  },
  {
    window: 'jan',
    date: 'Jan 26–27',
    catalyst: 'First 2027 FOMC Rate Decision & Warsh Press Conference (Task Force #1 briefing)',
    bullConfirm: 'Widely priced 25 bps hike to 4.25%–4.50% paired with data-dependent tone acknowledging tighter financial conditions (or surprise hold).',
    bearAlert: 'Explicit signal of back-to-back March/April hikes, >25 bps talk, or aggressive QT recommendations from Warsh’s task force.',
  },
  {
    window: 'jan',
    date: 'Jan 28 & Late Jan / Early Feb',
    catalyst: 'Q4 2026 Advance GDP & Dec PCE; Microsoft, Alphabet, Amazon, Meta 2027 Capex Guides',
    bullConfirm: 'Q4 GDP holds ≥1.5%; monthly core PCE stays ≤0.2% (easing off 3.4% YoY); hyperscalers pair disciplined capex with accelerating cloud/ad revenue (Azure ≥49%).',
    bearAlert: 'Core PCE accelerates to ≥3.5% YoY AND hyperscalers either slash capex abruptly (hitting semis) or expand debt-funded capex without revenue acceleration.',
  },
  {
    window: 'feb-oct',
    date: 'Feb 7 & Mar 16–18',
    catalyst: 'Lagarde Exits ECB (De Cos Takes Over); March FOMC SEP, ECB, & BoJ Decisions',
    bullConfirm: 'Smooth ECB transition; March FOMC dot plot holds or lowers 2027 median as oil base effects kick in; BoJ hike to 1.75% stabilizes yen.',
    bearAlert: 'FOMC median flips to 3 hikes (4.875%); ECB outhawks markets amid European gas crunch; USD/JPY breaks higher forcing FX intervention.',
  },
  {
    window: 'feb-oct',
    date: 'Apr 11 & Apr 25 / Spring–Oct',
    catalyst: 'French Presidential Election (Rounds 1 & 2) & U.S. Debt-Ceiling Bind',
    bullConfirm: 'French OAT–Bund spreads stay contained (<200–250 bps); Congress reaches timely debt-limit compromise.',
    bearAlert: 'French spreads surge past 300 bps testing ECB TPI credibility, or U.S. Treasury cash depletion rattles global sovereign markets.',
  },
];

const CROSS_ASSET_ROWS = [
  {
    asset: 'U.S. Equities',
    stance: 'Selective Neutral / Broaden Out',
    preferred: 'AI Bottlenecks (power, grid gear, optical networking); S&P 493 AI Adopters (healthcare, financials, quality industrials); U.S. Value.',
    avoid: 'Unprofitable/leveraged neoclouds; extreme-multiple AI IPOs; passive over-concentration in capex spenders facing FCF compression.',
    hedge: 'Earnings growth & productivity upside.',
  },
  {
    asset: 'International Equities',
    stance: 'Overweight (Selective)',
    preferred: 'Japan (buybacks, ROE reforms, reflation); Select EM (India domestic growth, copper exporters, AI supply chain on dips); UK/Europe quality value on dips.',
    avoid: 'Broad passive China beta (property/deflation drag outside selective AI/chips); fiscally exposed French domestic beta pre-April.',
    hedge: 'Valuation cushion & non-U.S. diversification.',
  },
  {
    asset: 'Sovereign Fixed Income',
    stance: 'Overweight Short-to-Belly (2Y–7Y)',
    preferred: 'Short & intermediate U.S. Treasuries (4.8%–5.1% yield, 2.89% 10Y TIPS); UK Gilts & Bunds selectively (caution on Bunds until ECB peaks).',
    avoid: 'Unhedged long-duration French OATs ahead of April vote; ultra-long 30Y Treasuries vulnerable to debt-ceiling term premia.',
    hedge: 'Restored negative stock–bond correlation hedges AI bust / recession.',
  },
  {
    asset: 'Corporate & Private Credit',
    stance: 'Up-in-Quality / Contract-Backed',
    preferred: 'Investment-grade credit (6%+ U.S. IG yields, incl. 50×-covered hyperscaler IG debt); asset-backed finance & contract-backed infra; senior floating loans over HY.',
    avoid: 'Lower-tier CCC high yield; unhedged B3-and-below leveraged loans facing 2027–28 wall; PIK-heavy middle-market BDCs and office CMBS.',
    hedge: 'High real carry income with capital seniority.',
  },
  {
    asset: 'Commodities, Gold & Real Assets',
    stance: 'Barbell Real-Asset Hedge',
    preferred: 'Gold (scale in on H1 rate-hike dips targeting H2 $4,100–$4,500); infrastructure (power grids, water, defense); tactical energy/copper.',
    avoid: 'Chasing oil spikes above $100 absent verified physical infrastructure destruction (given 2–4 mb/d 2027 surplus).',
    hedge: 'Protects against Iran oil shock, tariffs, and fiscal debasement.',
  },
  {
    asset: 'Digital Assets & Cash',
    stance: 'Disciplined Liquidity / Patience',
    preferred: 'Liquid Treasury bills / money markets (~4.1%–4.5% real-positive dry powder for H1 volatility); selective spot Bitcoin only on macro/post-quantum clarity.',
    avoid: 'Leveraged crypto derivatives (vulnerable to 30%+ flash drawdowns like early Dec 2026) and speculative altcoins.',
    hedge: 'Optionality to deploy into H1 equity/credit dislocations.',
  },
];

const filterButtonClass = (active: boolean) =>
  `px-3 py-1.5 rounded-lg font-mono text-xs transition-colors border ${
    active
      ? 'bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-[#0D1014] border-[#A8672E] dark:border-[#D08F52]'
      : 'bg-white dark:bg-[#13171D] text-neutral-700 dark:text-neutral-300 border-neutral-200 dark:border-neutral-800 hover:border-[#A8672E]/50 dark:hover:border-[#D08F52]/50'
  }`;

const Num = ({ children, tone }: { children: React.ReactNode; tone?: 'positive' | 'negative' | 'accent' }) => {
  const color =
    tone === 'positive'
      ? ' text-[#1D8A70] dark:text-[#3CBF9C]'
      : tone === 'negative'
        ? ' text-[#BC4128] dark:text-[#E2694A]'
        : tone === 'accent'
          ? ' text-[#A8672E] dark:text-[#D08F52]'
          : '';
  return <span className={`font-mono tabular-nums${color}`}>{children}</span>;
};

/* ============================================================================
 * PAGE
 * ========================================================================== */

export default function ArticlePage() {
  const [scenarioFilter, setScenarioFilter] = useState<ScenarioFilter>('all');
  const [watchlistFilter, setWatchlistFilter] = useState<WatchlistFilter>('all');

  const filteredScenarios = SCENARIO_ROWS.filter((row) =>
    scenarioFilter === 'all' ? true : row.category === scenarioFilter
  );

  const filteredWatchlist = WATCHLIST_ITEMS.filter((item) =>
    watchlistFilter === 'all' ? true : item.window === watchlistFilter
  );

  // Reference scale for the Wall Street target bars (6,000 to 9,200)
  const spBaseline = 7331.44;
  const chartMin = 6000;
  const chartMax = 9200;
  const pctPos = (val: number) => ((val - chartMin) / (chartMax - chartMin)) * 100;
  const baselineLeft = pctPos(spBaseline);

  return (
    <ArticleFrame
      slug="2027-macro-outlook-cost-of-capital-reckoning"
      additionalDisclaimer="Scenario ranges, probabilities, and index targets are third-party forecasts compiled as of late December 2026; they are not predictions or recommendations, and actual 2027 outcomes may differ materially."
    >
      <div className="text-neutral-900 dark:text-neutral-100">
        {/* Opening thesis */}
        <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-3">
          2027 Macro &amp; Investment Cycle Outlook
        </p>
        <p className="text-base sm:text-lg text-neutral-700 dark:text-neutral-300 leading-relaxed mb-8">
          Global markets enter 2027 facing a volatile, two-halves{' '}
          <strong className="font-medium text-neutral-900 dark:text-neutral-100">&ldquo;Bumpy Expansion&rdquo;</strong>
          &mdash;a turbulent first half shaped by synchronized central bank tightening and an AI earnings-proof shakeout, followed by a broadening recovery if energy disinflation takes hold. Following autumn 2026&rsquo;s valuation reset, markets begin the year with less speculative froth but far narrower margins for policy or geopolitical error.
        </p>

        {/* Baseline stat row */}
        <section aria-label="Baseline Market Anchors" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-8">
          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">
              S&amp;P 500 Close (Dec 30)
            </p>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-neutral-100">7,331.44</p>
            <p className="text-xs text-[#BC4128] dark:text-[#E2694A] font-mono tabular-nums mt-1">-11.8% Oct&ndash;Dec reset</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">Fed Funds Target</p>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#A8672E] dark:text-[#D08F52]">4.00%&ndash;4.25%</p>
            <p className="text-xs text-neutral-600 dark:text-neutral-400 font-mono tabular-nums mt-1">17/18 FOMC see 2&ndash;3 hikes</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">10Y U.S. Treasury</p>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-neutral-900 dark:text-neutral-100">5.06%</p>
            <p className="text-xs text-[#A8672E] dark:text-[#D08F52] font-mono tabular-nums mt-1">2.89% 10Y TIPS real yield</p>
          </div>
          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400 mb-1">2027E S&amp;P 500 EPS</p>
            <p className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">+16.4%</p>
            <p className="text-xs text-[#1D8A70] dark:text-[#3CBF9C] font-mono tabular-nums mt-1">S&amp;P 493 +17.3% vs Mag 7 +14.0%</p>
          </div>
        </section>

        {/* Key takeaways */}
        <section className="mb-10 rounded-xl bg-white dark:bg-[#13171D] border border-[#A8672E]/35 dark:border-[#D08F52]/35 p-5 sm:p-6 shadow-xs">
          <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-2">Five-Scenario Verdict</p>
          <h2 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mb-4">Key Takeaways Entering 2027</h2>
          <ul className="space-y-3 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
              <span>
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Rate Hikes (Early-2027 Baseline):</strong>{' '}
                After raising rates twice in late 2026 to <Num>4.00%&ndash;4.25%</Num>, <Num>17 of 18</Num> submitting FOMC officials project two or three more quarter-point hikes in 2027 alongside tightening at the ECB and BoJ.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A] shrink-0" />
              <span>
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">AI Bubble (Selective Deflation, Not Collapse):</strong>{' '}
                The Philadelphia Semiconductor Index fell <Num tone="negative">-42.5%</Num> peak-to-trough and GPU{' '}
                <Term definition="Specialized GPU-cloud infrastructure providers (such as CoreWeave and Nebius) spending roughly $3 in capex for every $1 of revenue.">
                  neoclouds
                </Term>{' '}
                CoreWeave and Nebius dropped <Num tone="negative">&gt;71%</Num>, even as Big Five hyperscaler capex climbs toward <Num>$870B&ndash;$1.2T</Num> in 2027.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
              <span>
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Stagflation (&ldquo;Stagflation Lite&rdquo; Risk):</strong>{' '}
                Confirmed <Num tone="positive">+4.3%</Num> Q3 U.S. GDP, <Num>4.0%</Num> unemployment, and <Num tone="positive">+4.9%</Num> productivity argue against a 1970s replay&mdash;yet{' '}
                <Term definition="Sticky inflation near 3.0%–3.5% paired with slower growth and negative real wage gains, especially acute in Europe and among lower-income households.">
                  Stagflation Lite
                </Term>{' '}
                remains live if U.S.&ndash;Iran hostilities spike oil alongside January 2027 tariffs.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A] shrink-0" />
              <span>
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Market Downturn (Elevated H1 Drawdown Hazard):</strong>{' '}
                Formal U.S. recession odds stay modest to moderate (NY Fed <Num>15.7%</Num>, RSM <Num>15%</Num>, Goldman <Num>20%</Num>, Kalshi <Num>30%</Num>), but a <Num tone="negative">15%&ndash;20%</Num> first-half drawdown is live if the Fed hikes 3&times; or hyperscaler guidance disappoints.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] shrink-0" />
              <span>
                <strong className="font-semibold text-neutral-900 dark:text-neutral-100">Optimistic View (Earnings Breadth, Not Cheap Money):</strong>{' '}
                FactSet consensus models <Num tone="positive">+16.4%</Num> 2027 EPS growth on a record <Num>16.4%</Num> net margin, led by the{' '}
                <Term definition="The 493 S&P 500 companies outside the Magnificent Seven mega-caps, projected to outgrow the Mag 7 (+17.3% vs. +14.0% EPS) for the first time since 2022.">
                  S&amp;P 493
                </Term>{' '}
                (<Num tone="positive">+17.3%</Num>) as a global oil surplus pulls Brent toward <Num>$75&ndash;$85</Num>.
              </span>
            </li>
          </ul>
        </section>

        {/* Five-scenario matrix */}
        <section className="mb-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52]">Institutional Regime Map</p>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100">2027 Macro &amp; Asset Scenarios</h3>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter scenarios">
              {(
                [
                  ['all', 'All Regimes'],
                  ['constructive', 'Base & Upside'],
                  ['downside', 'Downside & Tail'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={scenarioFilter === key}
                  onClick={() => setScenarioFilter(key)}
                  className={filterButtonClass(scenarioFilter === key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#13171D]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[780px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="py-3 px-4">Scenario &amp; Likelihood</th>
                  <th className="py-3 px-4">Core Macro &amp; Policy Triggers</th>
                  <th className="py-3 px-4 text-right">S&amp;P 500 (vs. 7,331)</th>
                  <th className="py-3 px-4 text-right">10Y Yield</th>
                  <th className="py-3 px-4">Leaders / Casualties</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800">
                {filteredScenarios.map((row) => (
                  <tr key={row.id} className="hover:bg-neutral-50/80 dark:hover:bg-neutral-800/30 transition-colors align-top">
                    <td className="py-3.5 px-4 w-1/4">
                      <div className="font-serif font-medium text-neutral-900 dark:text-neutral-100 text-sm sm:text-[15px] mb-1">{row.scenario}</div>
                      <div className="text-xs text-neutral-600 dark:text-neutral-400 leading-snug">{row.likelihood}</div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed w-1/4">{row.triggers}</td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums whitespace-nowrap">
                      <div className="font-semibold text-neutral-900 dark:text-neutral-100">{row.sp500Range}</div>
                      <div
                        className={`text-xs ${
                          row.sp500Tone === 'positive' ? 'text-[#1D8A70] dark:text-[#3CBF9C]' : 'text-[#BC4128] dark:text-[#E2694A]'
                        }`}
                      >
                        {row.sp500Pct}
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-right font-mono tabular-nums text-neutral-800 dark:text-neutral-200 whitespace-nowrap">{row.yield10Y}</td>
                    <td className="py-3.5 px-4 text-xs leading-relaxed">
                      <div className="mb-1">
                        <span className="font-mono uppercase text-[10px] text-[#1D8A70] dark:text-[#3CBF9C] mr-1">Leaders:</span>
                        <span className="text-neutral-700 dark:text-neutral-300">{row.leaders}</span>
                      </div>
                      <div>
                        <span className="font-mono uppercase text-[10px] text-[#BC4128] dark:text-[#E2694A] mr-1">Laggards:</span>
                        <span className="text-neutral-600 dark:text-neutral-400">{row.laggards}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-2 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
            Calibrated to Dec 2026 institutional forecasts: Federal Reserve SEP, Goldman Sachs, Morgan Stanley, J.P. Morgan, Stifel, Capital Economics, RSM, OMFIF, and Kalshi.
          </p>

          <div className="mt-8">
            <InfographicSlot alt="2027 Macro Outlook infographic: synchronized rate hikes, Stagflation Lite risk, the AI capex shakeout, Wall Street's S&P 500 target split, refinancing walls, and the cross-asset playbook" />
          </div>
        </section>

        {/* ============================ RATE HIKES ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Monetary Policy Regime"
            title="The Rate-Hike Reality: Synchronized Tightening Meets a Two-Halves Year"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            Global monetary policy reversed course in 2026 after the February 28 U.S.&ndash;Israeli war with Iran briefly sent Brent crude to <Num tone="negative">$126&ndash;$138/bbl</Num>, colliding with tariffs and AI hardware inflation to push <Num>17 of 37</Num> major central banks into hiking mode.
          </p>

          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-5 mb-6">
            <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 mb-3">
              The Warsh Fed&rsquo;s Structural Tightening Posture
            </h3>
            <ul className="space-y-2.5 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Inflation Persistence:</strong>{' '}
                  November core PCE hit a 3-year high of <Num tone="negative">3.4%</Num> YoY (core PPI <Num>4.9%</Num>), with <Num>52%</Num> of <Num>199</Num> PCE components rising <Num>&ge;3%</Num> versus a <Num>32%</Num> pre-pandemic average.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Firm 2.0% Anchor &amp; Calendar Overhaul:</strong>{' '}
                  Chair Kevin Warsh stepped away from explicit forward guidance, treated the <Num>2.0%</Num> PCE target as &ldquo;written in stone,&rdquo; and reduced the 2027 schedule to <Num>7</Num> rate-decision meetings (dropping December; Oct 26&ndash;27 becomes a no-vote strategy session).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">
                    Razor-Thin December 9{' '}
                    <Term definition="Summary of Economic Projections—the Federal Reserve’s quarterly forecast including officials’ interest-rate dot plot. The 2027 median jumped 50 bps to 4.625% in Dec 2026.">
                      SEP
                    </Term>
                    :
                  </strong>{' '}
                  Following a unanimous <Num>12&ndash;0</Num> hike to <Num>4.00%&ndash;4.25%</Num>, the 2027 median dot jumped <Num>+50 bps</Num> to <Num>4.625%</Num> (<Num>+150 bps</Num> above March 2026): <Num>9</Num> officials project 2 hikes, <Num>8</Num> project 3 hikes (<Num>4.75%&ndash;5.00%</Num>), <Num>0</Num> project a hold or single hike, and <Num>1</Num> is a dovish outlier (Warsh did not submit a dot).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Market Pricing:</strong>{' '}
                  Dec 30 minutes showed some officials even discussed <Num>&gt;25 bps</Num> moves; CME FedWatch prices <Num>83%&ndash;85%</Num> odds of a Jan 27 hike, <Num>86%</Num> for <Num>&ge;50 bps</Num> by September, and <Num>49%</Num> for <Num>75 bps</Num>.
                </span>
              </li>
            </ul>
          </div>

          <ComparisonCard
            left={{
              badge: 'Tightening Hawks',
              title: 'Extended Squeeze Through Spring',
              tone: 'negative',
              items: [
                <>
                  <strong>Morgan Stanley, Mizuho &amp; BlackRock Tactical Macro:</strong> Entrenched services inflation and large fiscal deficits keep policy tight well into spring.
                </>,
                <>
                  <strong>Balance-Sheet Drag:</strong> Contractionary recommendations from Warsh&rsquo;s five external task forces reinforce financial-conditions tightening.
                </>,
                <>
                  <strong>Wealth-Effect Tolerance:</strong> Desks warn the Fed is prepared to tolerate softer equity prices to cool aggregate demand.
                </>,
              ],
            }}
            right={{
              badge: 'Disinflation Doves',
              title: 'Single Final Hike & Late-2027 Pivot',
              tone: 'positive',
              items: [
                <>
                  <strong>Goldman Sachs (David Mericle):</strong> Expects core PCE to drop to <Num>2.4%</Num> by year-end 2027 (below the Fed&rsquo;s <Num>2.7%</Num> median) as memory-chip inflation slows from <Num>300%</Num> to <Num>10%&ndash;15%</Num> and tariffs/oil fade.
                </>,
                <>
                  <strong>Goldman Rate Path:</strong> One final January hike (peak <Num>4.25%&ndash;4.50%</Num>), followed by a pivot to rate cuts in <strong>November 2027</strong>.
                </>,
                <>
                  <strong>Citigroup View:</strong> Sees bond markets overpricing hawkishness, modeling rate cuts beginning as early as <strong>June 2027</strong>.
                </>,
              ],
            }}
          />

          <ComparisonCard
            left={{
              badge: 'Developed-Market Tightening',
              title: 'ECB, BoJ, BoE & Commodity Central Banks',
              tone: 'accent',
              items: [
                <>
                  <strong>Eurozone (ECB at <Num>2.75%</Num>):</strong> Hiked <Num>75 bps</Num> in 2026 as headline hit <Num>3.7%</Num> (energy <Num>+17.9%</Num>); <Num>~60%</Num> odds of March hike to <Num>3.0%</Num> amid weak euro (<Num>1.06</Num>), 13-yr-low gas stocks, and Lagarde&rsquo;s Feb 7 exit (Pablo Hern&aacute;ndez de Cos succeeds alongside Schnabel &amp; Lane exits).
                </>,
                <>
                  <strong>Japan (BoJ at <Num>1.50%</Num>):</strong> 31-year high after 3 hikes as trimmed-mean inflation hit <Num>2.88%</Num>; USD/JPY near <Num>162.4</Num> leaves TONA futures pricing <Num>+49 bps</Num> toward <Num>2.00%</Num> (<Num>57%</Num> odds in March).
                </>,
                <>
                  <strong>UK, Australia &amp; Canada:</strong> BoE surprised with a <Num>5&ndash;4</Num> hold at <Num>4.00%</Num> (<Num>3.7%</Num> services CPI); RBA holds restrictive <Num>4.85%</Num>; BoC delivered a dovish hike (<Num>2.4%</Num> CPI).
                </>,
              ],
            }}
            right={{
              badge: 'China Divergence',
              title: 'Deflationary Drag & Cautious Easing',
              tone: 'negative',
              items: [
                <>
                  <strong>Persistent Price Weakness:</strong> Nov CPI at <Num>+0.6%</Num> YoY (food <Num>-3.7%</Num>, core <Num>0.8%</Num>), with housing prices falling across <Num>&gt;70%</Num> of surveyed cities.
                </>,
                <>
                  <strong>Constrained PBoC:</strong> 1Y/5Y LPR held at record lows (<Num>3.00%</Num> / <Num>3.50%</Num>) for 19 months as commercial bank net interest margins hit a record low of <Num>1.40%</Num>; analysts expect <Num>10&ndash;20 bps</Num> rate &amp; RRR cuts around Q2 2027.
                </>,
                <>
                  <strong>Growth Discrepancy:</strong> Mainstream forecasts see GDP easing from <Num>4.5%&ndash;4.6%</Num> to <Num>4.2%&ndash;4.3%</Num> (BBVA, OECD), whereas Rhodium Group proxies estimate <Num>&lt;1%</Num> in 2026 and <Num>-0.5% to +0.5%</Num> in 2027 absent forceful fiscal demand support.
                </>,
              ],
            }}
          />
        </section>

        {/* ============================ STAGFLATION ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Historical Regime Benchmark"
            title="Stagflation Test: Why 2027 Risks “Stagflation Lite,” Not a 1970s Replay"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            Benchmarking late-2026 data against historical shock regimes shows the U.S. economy entering 2027 as a collision between a supply-side energy/tariff drag and an AI-driven productivity expansion&mdash;not entrenched 1970s stagnation.
          </p>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#13171D] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[720px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="py-3 px-4">Indicator</th>
                  <th className="py-3 px-4">1973&ndash;1974 Stagflation</th>
                  <th className="py-3 px-4">2000 Dot-Com Peak</th>
                  <th className="py-3 px-4">2022 Rate Shock</th>
                  <th className="py-3 px-4 text-[#A8672E] dark:text-[#D08F52]">Late 2026 / Entering 2027</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 font-mono tabular-nums text-xs">
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Headline Inflation</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">12.2%&ndash;12.3% peak</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">Non-inflationary</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">June 2022 peak (highest since 1981)</td>
                  <td className="py-3 px-4 text-neutral-900 dark:text-neutral-100 font-medium">3.7% CPI / 3.8% PCE (Core 3.4%)</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Real Output / Capex</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">-3.1% GDP (1973&ndash;75)</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">Telecom capex -32%</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">2 neg. quarters H1 (no NBER)</td>
                  <td className="py-3 px-4 text-[#1D8A70] dark:text-[#3CBF9C] font-medium">+4.3% Q3 SAAR (Q4 Kalshi 1.1%&ndash;1.5%)</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Unemployment</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">4.9% (&rsquo;73) &rarr; 8.5% (&rsquo;75)</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">4.0% (&rsquo;00) &rarr; 6.0% (&rsquo;03)</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">3.6% avg (2022&ndash;23)</td>
                  <td className="py-3 px-4 text-[#1D8A70] dark:text-[#3CBF9C] font-medium">4.0% (Nov; down from 4.5% YoY)</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Tech Capex (% GDP)</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">Industrial-led</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">1.2%&ndash;1.4% (2000 peak)</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">0.6% (2023 DC base)</td>
                  <td className="py-3 px-4 text-[#A8672E] dark:text-[#D08F52] font-medium">~2.4% (2026) &rarr; ~3.1%E (2027)</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Shiller CAPE</td>
                  <td className="py-3 px-4 font-sans text-neutral-500 dark:text-neutral-500">N/A in baseline</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">44.2&times; (ECY -1.09%)</td>
                  <td className="py-3 px-4 text-neutral-700 dark:text-neutral-300">38.6&times; (2021 peak)</td>
                  <td className="py-3 px-4 text-neutral-900 dark:text-neutral-100 font-medium">38.3&times; (ECY +0.96%; Fwd 16.9&times;)</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">Rate / Bond Regime</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">Oil-shock escalation</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">Fed tightened into bust</td>
                  <td className="py-3 px-4 font-sans text-neutral-600 dark:text-neutral-400">7 hikes; worst 60/40 since 1937</td>
                  <td className="py-3 px-4 text-neutral-900 dark:text-neutral-100 font-medium">2 hikes (4.00&ndash;4.25%); 10Y 5.06%</td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3 px-4 font-sans font-medium text-neutral-900 dark:text-neutral-100">S&amp;P 500 Drawdown</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">-48.2% (7.5 yr rec.)</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">-49.1% (2.5 yrs to low)</td>
                  <td className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">-25.4% (-19.4% cal. yr)</td>
                  <td className="py-3 px-4 text-neutral-900 dark:text-neutral-100 font-medium">-11.8% (Oct&ndash;Dec; +7.1% YTD)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <FormulaPanel
            label="Labor & Productivity Cushion"
            equations={[
              <MathBlock key="real-wage" math={String.raw`\text{Real AHE}_{\text{YoY}} \approx \text{Nominal AHE}_{\text{YoY}} - \text{CPI}_{\text{YoY}}`} />,
              <MathBlock key="ulc" math={String.raw`\text{ULC pressure} = g_{\text{compensation}} - g_{\text{productivity}}`} />,
            ]}
            legend="AHE = average hourly earnings; ULC = unit labor costs; g = year-over-year growth rate. When productivity grows faster than pay, labor costs per unit of output stay contained."
            workedExamples={[
              {
                caption: 'Household Real Wage Squeeze (Nov 2026)',
                rows: [
                  { label: 'Nominal AHE ($38.10)', value: '3.0%' },
                  { label: 'Headline CPI', op: '−', value: '3.7%' },
                ],
                result: { label: 'Real AHE', value: '-0.7% YoY' },
                tone: 'negative',
              },
              {
                caption: 'Productivity Cushion vs. Wage-Price Spiral (Q3 2026)',
                rows: [
                  { label: 'Nonfarm productivity (ann.)', value: '+4.9%' },
                  { label: 'Nonfinancial corp. ULC', value: '-0.8%' },
                ],
                result: { label: '4Q unit labor costs', value: '+1.8%' },
                followUp: 'Productivity is absorbing pay growth, so no wage-price spiral.',
                tone: 'positive',
              },
            ]}
            note="10-year Treasury inflation breakevens remain anchored at 2.17%; J.P. Morgan calculates ~40% of U.S. nominal GDP growth now stems from real output versus only 15% during the 2022 inflation spike."
          />

          <ComparisonCard
            left={{
              badge: 'Anti-Stagflation Buffers',
              title: 'Productivity & Looming 2027 Oil Surplus',
              tone: 'positive',
              items: [
                <>
                  <strong>No Wage-Price Spiral:</strong> Nominal hourly earnings cooled to <Num>3.0%</Num> while Q3 productivity jumped <Num tone="positive">+4.9%</Num> annualized, capping unit labor costs.
                </>,
                <>
                  <strong>Physical Oil Adaptation:</strong> Tanker rerouting and bypass pipelines adapted swiftly; Goldman sees another <Num>+3.8 mb/d</Num> of Hormuz-bypass capacity coming online over the next year.
                </>,
                <>
                  <strong>Historic 2027 Oil Surplus:</strong> IEA/EIA project a <Num>3.8&ndash;4.05 mb/d</Num> global surplus (Goldman <Num>2.0 mb/d</Num>), pulling Brent from ~$90 toward <Num tone="positive">$78</Num> by Dec 2027 (avg <Num>$88</Num>; EIA <Num>$85</Num>; J.P. Morgan <Num>$72</Num>; Morgan Stanley <Num>$75</Num> Q4).
                </>,
                <>
                  <strong>Durable U.S. &amp; India Growth:</strong> 2027 real GDP forecasts hold at <Num>2.3%&ndash;2.5%</Num> in the U.S. and <Num>6.9%</Num> in India (OECD, after <Num>8.1%</Num> avg Q1&ndash;Q3 2026).
                </>,
              ],
            }}
            right={{
              badge: 'Stagflation Lite Fault Lines',
              title: 'Tariffs, Gulf Escalation, K-Shaped Strain & Europe',
              tone: 'negative',
              items: [
                <>
                  <strong>Iran Tail Shock:</strong> Brent jumped <Num>&gt;6%</Num> toward <Num>$90</Num> on Dec 31 on fresh strike reports; Gulf infrastructure damage could push crude to <Num tone="negative">$132/bbl</Num> (<Num>+0.9 pp</Num> headline, <Num>+0.2 pp</Num> core).
                </>,
                <>
                  <strong>Tariff &amp; Food Friction:</strong> Post-IEEPA Sec. 301/232 duties (<Num>10%&ndash;12.5%</Num> on 60 partners, Jan 25 overcapacity hearings on 14 nations), a <Num>15%</Num> refined copper tariff eff. Jan 1 (<Num>30%</Num> in 2028; copper jumped <Num>9%&ndash;14%</Num> Dec 31), and World Bank food prices forecast <Num>+7%</Num> in 2027 (after <Num>+10%</Num> in 2026).
                </>,
                <>
                  <strong>K-Shaped Household Strain:</strong> Saving rate dropped from <Num>5.6%</Num> to <Num>4.2%</Num>; debt rose <Num>+$334B</Num> to <Num>$19.11T</Num> (<Num>5.0%</Num> delinquent; <Num>10.9%</Num> student loans 90+ days). Top 2 quintiles drive <Num>~70%</Num> of consumption while Consumer Confidence fell <Num>10.2</Num> pts to <Num>92.2</Num>.
                </>,
                <>
                  <strong>Europe Closest to Stagflation:</strong> IMF/OECD project Eurozone GDP of just <Num>1.1%&ndash;1.2%</Num> (France <Num>0.7%</Num>, Italy <Num>0.6%</Num>) alongside <Num>~3%</Num> inflation and a hawkish ECB.
                </>,
              ],
            }}
          />
        </section>

        {/* ============================ AI CYCLE ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Capital Intensity & Infrastructure"
            title="The AI Cycle: Separating a Healthy Financing Shakeout From a Systemic Bubble Burst"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            AI infrastructure outlays have dwarfed historical precedents&mdash;reaching <Num>2.4%</Num> of U.S. GDP in 2026 and projected at <Num tone="accent">3.1%</Num> in 2027 (Apollo), double the 2000 telecom peak. Combined 2026 capex across Amazon (<Num>~$220B</Num>), Alphabet (<Num>$195B&ndash;$205B</Num>), Microsoft (<Num>~$170B</Num>), Meta (<Num>$135B&ndash;$145B</Num>), and Oracle (<Num>$90B&ndash;$95B</Num> FY27) centers near <Num>$820B</Num>&mdash;climbing to <Num>$870B&ndash;$1.2T</Num> in 2027 (<Num>$1.6T&ndash;$1.8T</Num> incl. leases, SpaceX, Chinese clouds, and neoclouds).
          </p>

          <FormulaPanel
            label="Hyperscaler Capital Intensity & Depreciation Cliff"
            equations={[
              <PathRow key="capex-ocf" label="Capex / operating cash flow" steps={['40% (2023)', '94% (2026, PIMCO)']} />,
              <PathRow key="roic" label="Aggregate hyperscaler ROIC" steps={['38% (2021)', '17% (2026, Apollo)']} />,
              <PathRow key="dep" label="Depreciation charge" steps={['$153B (TTM Sep 2026)', '$282B (2027E)', '$754B (2031E)']} />,
            ]}
            workedExamples={[
              {
                caption: 'Free Cash Flow Squeeze (2026 Estimates)',
                rows: [
                  { label: 'Alphabet FCF (prior)', value: '$73.3B' },
                  { label: 'Alphabet FCF (2026E)', value: '~$8.2B' },
                ],
                result: { label: 'Change', value: '-90%' },
                followUp: 'Microsoft FCF of ~$33.7B barely covers ~$29B of dividends.',
                tone: 'negative',
              },
              {
                caption: 'Useful-Life Accounting Counterfactual (FootnoteBrief)',
                rows: [{ label: 'Cum. 2026–28 EBIT hit at 5-yr life', value: '-$80B to -$100B' }],
                result: { label: 'At 4-yr life', value: '-$176B to -$230B' },
                tone: 'accent',
              },
            ]}
            note="Both Alphabet and Meta halted buybacks to sell equity (Meta issued $37.5B in equity/convertibles in Oct and flagged up to $60B more in 2027). Oracle and Meta carry the sharpest depreciation margin exposure."
          />

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#13171D] mb-6">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[720px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="py-3 px-4 w-1/4">Ecosystem Layer / 2027 Gate</th>
                  <th className="py-3 px-4 w-1/3">Structural Mechanism</th>
                  <th className="py-3 px-4">Verified Late-2026 Evidence &amp; 2027 Pressure Points</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 align-top">
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3.5 px-4 font-serif font-medium text-neutral-900 dark:text-neutral-100">
                    <Term definition="Inter-firm capital loop where hyperscalers and chipmakers invest equity and guarantees into AI labs and neoclouds, which commit to purchase cloud compute and GPUs back from those backers.">
                      Circular Capital Flywheel
                    </Term>
                  </td>
                  <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                    Hyperscalers &amp; chipmakers fund AI labs and neoclouds, which commit to buy compute and GPUs back.
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    OECD tallies <Num>$2.4T</Num> in inter-firm AI links (from <Num>&lt;$100B</Num> in 2022), with <Num>$414B</Num> pledged into developers matched by <Num>$407B</Num> in compute commitments back; Nvidia holds <Num>$114B</Num> in stakes and <Num>$118B</Num> in guarantees (<Num>$165B</Num> broader off-balance-sheet, J.P. Morgan).
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3.5 px-4 font-serif font-medium text-neutral-900 dark:text-neutral-100">Gate: Physical Power &amp; Grid Limits</td>
                  <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                    Binding constraint shifts from silicon to substations, transformers, turbines, and local politics.
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    PJM warns of a <Num tone="negative">6.5 GW</Num> capacity shortfall for 2027&ndash;28 (<Num>6.8 GW</Num> for 2028&ndash;29) as capacity prices rose <Num>11&times;</Num> to <Num>$329&ndash;$333/MW-day</Num>; gas turbines booked to <Num>2031</Num> (<Num>220 GW</Num>), transformers wait <Num>144 weeks</Num>, and <Num>50 of 51</Num> ballot initiatives restricted data centers.
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3.5 px-4 font-serif font-medium text-neutral-900 dark:text-neutral-100">Gate: Credit &amp; Depreciation Discipline</td>
                  <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                    Debt markets reprice external funding while hardware capex converts into recurring depreciation.
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Hyperscalers issued <Num>$136B</Num> in index-eligible bonds YTD (<Num>~8&times;</Num> 2023, BIS) alongside <Num>$822B</Num> in unrecognized lease commitments. CoreWeave 2031 yields topped <Num tone="negative">17%</Num> (5Y CDS <Num>&gt;1,200 bps</Num>) and its Meta-backed loan widened <Num>75 bps</Num> (<Num>SOFR+2.25%</Num> &rarr; <Num>SOFR+3.00%</Num>).
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                  <td className="py-3.5 px-4 font-serif font-medium text-neutral-900 dark:text-neutral-100">Gate: Enterprise ROI Proof</td>
                  <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                    End-user workflow monetization must close the gap before hardware obsolescence.
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    Bain estimates a <Num tone="negative">$4.2T</Num> annual revenue gap by 2031 (<Num>$6T</Num> needed vs. <Num>$1.2T&ndash;$1.8T</Num> visible); IoT Analytics sees returns below a <Num>15%</Num> hurdle from 2028. McKinsey (Aug 2026) found EBIT impact split (<Num>36%</Num> gains vs. <Num>36%</Num> none); Deloitte cites <Num>2&ndash;4 yr</Num> payback.
                  </td>
                </tr>
                <tr className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30 bg-[#1D8A70]/[0.03] dark:bg-[#3CBF9C]/[0.04]">
                  <td className="py-3.5 px-4 font-serif font-medium text-[#1D8A70] dark:text-[#3CBF9C]">Filtered Output: Durable Adopters &amp; Bottlenecks</td>
                  <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400">
                    Capital rotates toward physical scarcity owners and margin-expanding enterprise adopters.
                  </td>
                  <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    <Num tone="positive">44%</Num> of S&amp;P 500 companies now cite a quantifiable AI benefit (up from <Num>32%</Num> a year prior, Morgan Stanley), and Atlanta Fed data show AI spend per employee jumped <Num tone="positive">+52%</Num> to <Num>$2,068</Num>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ComparisonCard
            left={{
              badge: 'Where Speculative Froth Cracked',
              title: 'Autumn 2026 Purge & Valuation Bifurcation',
              tone: 'negative',
              items: [
                <>
                  <strong>Severe Equity Resets:</strong> Peak-to-trough declines hit <Num tone="negative">-42.5%</Num> in SOX, <Num tone="negative">-50.2%</Num> in Nvidia (aggravated by Jensen Huang&rsquo;s 11-day ouster/reinstatement and Google TPU competition: UBS sees <Num>9.0M</Num> TPUs vs. <Num>8.8M</Num> Nvidia AI GPUs in 2027), <Num>-51.0%</Num> Micron, <Num>-61.8%</Num> Oracle, and <Num>-71.4%</Num> CoreWeave.
                </>,
                <>
                  <strong>Extreme Frontier-Lab Multiples:</strong> Newly public Anthropic (record <Num>$93.5B</Num> Nov IPO, topping SpaceX&rsquo;s <Num>$75B</Num> June IPO) trades near <Num>$2T</Num> (<Num>&gt;6,000&times;</Num> fwd earnings) with <Num>$901B</Num> in compute commitments against <Num>~$81B</Num> run-rate revenue.
                </>,
                <>
                  <strong>Tighter Private Funding:</strong> OpenAI (last valued at <Num>$1.25T</Num> pre-money) delayed its IPO into 2027; neoclouds spending <Num>~$3</Num> capex per <Num>$1</Num> revenue face refinancing friction.
                </>,
              ],
            }}
            right={{
              badge: 'Why Not a 2000-Style Systemic Collapse',
              title: 'Contracted Backlogs & Fortress Balance Sheets',
              tone: 'positive',
              items: [
                <>
                  <strong>BIS Endorsed the Reset:</strong> The Bank for International Settlements explicitly called autumn&rsquo;s multi-trillion-dollar selloff a <em>&ldquo;healthy development&rdquo;</em> restoring discipline without market disorder.
                </>,
                <>
                  <strong>Value Emerged in Core Silicon:</strong> Nvidia trades near <Num tone="positive">8&times;</Num> forward P/E despite Q3 revenue doubling (<Num>+103%</Num> YoY to <Num>$115.8B</Num>) and net income hitting <Num>$77.5B</Num>.
                </>,
                <>
                  <strong>
                    Contracted{' '}
                    <Term definition="Remaining Performance Obligations—contracted future cloud revenue backlogs. Reached $2.5T combined across Microsoft, Alphabet, Amazon, and Oracle.">
                      RPO
                    </Term>{' '}
                    vs. 2000 Dark Fiber:
                  </strong>{' '}
                  Combined cloud RPO reached <Num tone="positive">$2.5T</Num> (Microsoft <Num>$677B</Num> [~45% OpenAI as of Dec 2025], Alphabet <Num>$561B</Num>, Amazon, Oracle), with Q3 cloud growth of <Num>103%</Num> (GCP), <Num>48%</Num> (Azure), and <Num>39.3%</Num> (AWS).
                </>,
                <>
                  <strong>Parent Credit Cushions:</strong> <Num>78%</Num> of <Num>$278.8B</Num> in 2026 GPU/data-center debt backed named customer contracts; IG hyperscalers maintain <Num tone="positive">&gt;50&times;</Num> interest coverage versus <Num>~9&times;</Num> for the median IG borrower.
                </>,
              ],
            }}
          />
        </section>

        {/* ============================ DOWNTURN VS OPTIMISTIC ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Equity Valuation & Strategy Split"
            title="Market Downturn vs. the Optimistic Case: Decoding Wall Street’s 2,500-Point Split"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            Entering 2027, U.S. equities face a sharp tension between a <Num>97.8th</Num>-percentile long-cycle{' '}
            <Term definition="10-year cyclically adjusted price-to-earnings ratio. Provisional Dec 2026 level is 38.3× (GuruFocus 37.94× Dec 1), trailing only Dec 1999’s 44.2×.">
              Shiller CAPE
            </Term>{' '}
            (<Num>38.3&times;</Num>) and a below-average <Num tone="positive">16.9&times;</Num> forward P/E (vs. 5Y <Num>19.7&times;</Num>, 10Y <Num>19.1&times;</Num>) powered by <Num>+34.3%</Num> CY 2026 EPS growth and <Num>+16.4%</Num> projected for 2027.
          </p>

          <FormulaPanel
            label="Equity Risk Premium & the “$415 EPS Tell”"
            equations={[
              <MathBlock key="trailing" math={String.raw`\text{Trailing spread} = \frac{1}{P/E_{\text{trailing}}} - y_{10Y}`} />,
              <MathBlock key="cape" math={String.raw`\text{Real CAPE spread} = \frac{1}{\text{CAPE}} - r_{10Y}^{\text{TIPS}}`} />,
              <MathBlock key="fwd" math={String.raw`\text{Forward ERP} = \frac{1}{P/E_{\text{fwd}}} - y_{10Y}`} />,
              <MathBlock key="target" math={String.raw`\text{Implied S\&P 500 target} = \text{EPS}_{2027} \times P/E \qquad (\text{EPS}_{2027} = \$415)`} />,
            ]}
            legend="y = 10-year nominal Treasury yield; r = 10-year TIPS real yield; 1 / (P/E) is the earnings yield. A negative spread means stocks earn less per dollar than risk-free bonds."
            workedExamples={[
              {
                caption: 'Trailing Earnings Yield vs. 10Y Nominal Treasury',
                rows: [
                  { label: 'Earnings yield (1 / 25.02)', value: '4.00%' },
                  { label: '10Y nominal Treasury', op: '−', value: '5.06%' },
                ],
                result: { label: 'Trailing spread', value: '-106 bps' },
                tone: 'negative',
              },
              {
                caption: 'CAPE Earnings Yield vs. 10Y TIPS Real Yield',
                rows: [
                  { label: 'CAPE yield (1 / 38.3)', value: '2.61%' },
                  { label: '10Y TIPS real yield', op: '−', value: '2.89%' },
                ],
                result: { label: 'Real CAPE spread', value: '-28 bps' },
                followUp: 'Shiller’s own ECY, which uses trailing 10-year CPI instead, is still +0.96%.',
                tone: 'negative',
              },
              {
                caption: 'Forward 12M Equity Risk Premium (FactSet)',
                rows: [
                  { label: 'Forward yield (1 / 16.9)', value: '5.92%' },
                  { label: '10Y nominal Treasury', op: '−', value: '5.06%' },
                ],
                result: { label: 'Forward ERP', value: '+86 bps' },
                followUp: 'A slim cushion: the only measure still paying a premium over bonds.',
                tone: 'accent',
              },
              {
                caption: 'Same $415 EPS, Different Multiples',
                rows: [
                  { label: 'Citi ($415 × 20.0×)', value: '8,300' },
                  { label: 'Jefferies ($415 × 19.8×)', value: '8,200' },
                  { label: 'J.P. Morgan ($415 × 18.6×)', value: '7,700' },
                  { label: 'Stifel ($415 × 16.9×)', value: '7,000' },
                ],
                result: { label: 'Multiple-only split', value: '1,300 pts' },
                tone: 'accent',
              },
            ]}
            note="Shiller’s Excess CAPE Yield (ECY) adjusts nominal yields using trailing 10-year CPI rather than live TIPS yields, remaining positive at +0.96% versus -1.09% at the December 1999 peak."
          />

          {/* Wall Street 2027 target distribution */}
          <div className="my-6 rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-4 sm:p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52]">
                  2,500-Point (38.5%) Strategist Dispersion
                </p>
                <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100">
                  2027 Year-End S&amp;P 500 Targets vs. Dec 30 Close (7,331)
                </h3>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]" />
                  Above 7,331
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#BC4128] dark:bg-[#E2694A]" />
                  Below 7,331
                </span>
              </div>
            </div>

            <div className="space-y-2.5">
              {WALL_STREET_TARGETS.map((item) => {
                const isUp = item.target >= spBaseline;
                const diffPct = (((item.target - spBaseline) / spBaseline) * 100).toFixed(1);
                const start = Math.min(baselineLeft, pctPos(item.target));
                const width = Math.max(1.5, Math.abs(pctPos(item.target) - baselineLeft));

                return (
                  <div key={item.firm} className="grid grid-cols-12 items-center gap-2 text-xs" title={item.note}>
                    <div className="col-span-5 sm:col-span-3 truncate">
                      <span className="font-medium text-neutral-900 dark:text-neutral-100">{item.firm}</span>
                      {item.prior && (
                        <span className="hidden sm:inline-block ml-1.5 font-mono text-[10px] text-[#BC4128] dark:text-[#E2694A]">
                          ({item.prior})
                        </span>
                      )}
                    </div>
                    <div className="col-span-4 sm:col-span-6 relative h-5 flex items-center">
                      <div className="w-full h-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 relative">
                        <div
                          className="absolute top-1/2 -translate-y-1/2 h-4 w-px bg-neutral-400 dark:bg-neutral-500 z-10"
                          style={{ left: `${baselineLeft}%` }}
                          aria-hidden="true"
                        />
                        <div
                          className={`absolute top-0 h-1.5 rounded-full ${isUp ? 'bg-[#1D8A70] dark:bg-[#3CBF9C]' : 'bg-[#BC4128] dark:bg-[#E2694A]'}`}
                          style={{ left: `${start}%`, width: `${width}%` }}
                        />
                      </div>
                    </div>
                    <div className="col-span-3 sm:col-span-3 text-right font-mono tabular-nums">
                      <span className="font-semibold text-neutral-900 dark:text-neutral-100">{item.target.toLocaleString()}</span>
                      <span className={`ml-1.5 text-[11px] ${isUp ? 'text-[#1D8A70] dark:text-[#3CBF9C]' : 'text-[#BC4128] dark:text-[#E2694A]'}`}>
                        {isUp ? `+${diffPct}%` : `${diffPct}%`}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 pt-2.5 border-t border-neutral-200 dark:border-neutral-800 font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              Between Dec 14 and Dec 18, Jefferies (9,000&rarr;8,200), J.P. Morgan (8,200&rarr;7,700), and UBS GWM (8,200&rarr;7,700) all lowered targets on Fed tightening, AI financing risks, and 2028 earnings doubts.
            </p>
          </div>

          <ComparisonCard
            left={{
              badge: 'Bear & Concentration Case',
              title: 'Narrow AI Dependence & Multiple Squeeze',
              tone: 'negative',
              items: [
                <>
                  <strong>Extreme Index Concentration:</strong> AI-linked stocks represent <Num>44%</Num> of S&amp;P 500 market cap and <Num>92%</Num> of its volatility; the top 10 companies account for <Num>40.6%</Num> of the index.
                </>,
                <>
                  <strong>Two-Stock Earnings Risk:</strong> Nvidia and Micron supply nearly half of 2027E <Num>16.4%</Num> S&amp;P 500 EPS growth&mdash;excluding them drops index EPS growth to <Num>9.5%</Num> (FactSet).
                </>,
                <>
                  <strong>Pullback Warnings:</strong> J.P. Morgan&rsquo;s Dubravko Lakos-Bujas warns a 2018-style <Num>20%</Num> pullback cannot be ruled out (even after JPM&rsquo;s Market Leverage Index fell below the 40th percentile). BofA (<Num>7,800</Num>) notes: <em>&ldquo;I like stocks, I just don&rsquo;t like the index.&rdquo;</em>
                </>,
                <>
                  <strong>Capital Economics (<Num>6,500</Num>):</strong> Expects a <Num>10%</Num> 2028 AI capex contraction to be priced in early during 2027, risking a mid-year trough near <Num>6,000</Num>.
                </>,
              ],
            }}
            right={{
              badge: 'Optimistic Broadening Case',
              title: 'S&P 493 Profit Leadership & Style Rotation',
              tone: 'positive',
              items: [
                <>
                  <strong>Earnings Hand-Off:</strong> The S&amp;P 493 is projected to expand earnings <Num tone="positive">+17.3%</Num> in 2027, overtaking the Magnificent Seven (<Num>+14.0%</Num>) for the first time since 2022.
                </>,
                <>
                  <strong>Broad Sector &amp; Margin Strength:</strong> <Num>8 of 11</Num> sectors grow profits (led by IT and Health Care; only Energy declines as crude normalizes) on a record <Num tone="positive">16.4%</Num> net margin (highest since FactSet tracking began in 2008; 10Y avg <Num>11.3%</Num>).
                </>,
                <>
                  <strong>Value &amp; Small-Cap Rotation:</strong> Value beat Growth in 2026 for the first time since 2022 (<Num tone="positive">+19.2%</Num> vs. <Num>+2.9%</Num>), while Russell 2000 small caps trade near <Num>13&times;</Num> forward P/E with <Num>~53%</Num> 2027E EPS recovery (though floating debt costs require selectivity).
                </>,
              ],
            }}
          />

          <ComparisonCard
            left={{
              badge: 'International Conviction',
              title: 'Japan Reflation & Select Emerging Markets',
              tone: 'positive',
              items: [
                <>
                  <strong>2026 Non-U.S. Outperformance:</strong> Taiwan TWSE <Num tone="positive">+34.1%</Num>, Japan Nikkei 225 <Num tone="positive">+21.3%</Num>, MSCI EM <Num tone="positive">+13.8%</Num> (thru Nov), STOXX 600 logged a 4th straight annual advance.
                </>,
                <>
                  <strong>Japan Consensus Favorite:</strong> Independent domestic catalysts&mdash;<Num>&gt;&yen;14T</Num> in 2026 share buybacks, <Num>10.4%</Num> MSCI Japan ROE, governance reforms, and durable reflation.
                </>,
                <>
                  <strong>Valuation &amp; AI Supply-Chain Upside:</strong> J.P. Morgan forecasts <Num>12%&ndash;20%</Num> upside across EM (MSCI EM target <Num>1,800</Num>) and Europe (Euro Stoxx 50 <Num>6,800</Num>).
                </>,
              ],
            }}
            right={{
              badge: 'Regional Caution',
              title: 'European Tech Deficit & Macro Drag',
              tone: 'accent',
              items: [
                <>
                  <strong>Structural AI Gap:</strong> State Street and BlackRock remain cautious on European equities&mdash;technology makes up <Num>&lt;10%</Num> of MSCI Europe and Europe hosts just <Num>5%</Num> of global AI compute (versus <Num>~78%</Num> in the U.S.).
                </>,
                <>
                  <strong>Political &amp; Rate Vulnerability:</strong> Continental equities face sluggish <Num>1.1%&ndash;1.2%</Num> growth, hawkish ECB risk, and French electoral fragmentation ahead of April.
                </>,
              ],
            }}
          />
        </section>

        {/* ============================ CREDIT & SOVEREIGN ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Balance-Sheet Stress & Fiscal Risk"
            title="Credit Cracks, the Refinancing Wall, and Sovereign Fault Lines"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            While headline corporate{' '}
            <Term definition="Option-Adjusted Spread—corporate bond yield spread over Treasuries. Ended mid-to-late Dec 2026 at a calm 86 bps for U.S. IG and 345 bps for High Yield.">
              OAS
            </Term>{' '}
            ended late December serene (U.S. IG <Num>86 bps</Num>, HY <Num>345 bps</Num>), higher risk-free rates are colliding with four acute refinancing channels.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#BC4128] dark:text-[#E2694A] mb-1">Channel: Leveraged &amp; Private Credit</p>
              <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 mb-3">$376B Maturity Wall &amp; Rising BDC Stress</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  &bull; <Num>&gt;60%</Num> of 2027&ndash;29 global HY was issued in 2019&ndash;21; <Num>$376B</Num> matures over the next 2 years (<Num>+43%</Num> YoY), with <Num tone="negative">43%</Num> rated B3 or lower (<Num>+143%</Num>).
                </li>
                <li>
                  &bull; U.S. HY yields average <Num>8.7%</Num> (94th pct) and BB rollovers jump <Num>+175 bps</Num>; S&amp;P sees global spec-grade defaults rising to <Num>3.4%</Num> (U.S. credit-est. <Num>4.75%</Num>) and PitchBook sees leveraged loan defaults at <Num>4.5%&ndash;5.0%</Num>.
                </li>
                <li>
                  &bull; BDC non-accruals hit a post-COVID high of <Num tone="negative">4.5%</Num> with{' '}
                  <Term definition="Payment-in-Kind—loan provision allowing stressed borrowers to pay interest with additional debt instead of cash. Held at 7.7% of BDC income entering 2027.">
                    PIK
                  </Term>{' '}
                  income at <Num>7.7%</Num>; borrower-level default risk (<Num>4.5%&ndash;6.5%</Num>) diverges from BDC entity ratings (<Num>&lt;0.5%</Num>), though direct bank exposure stays contained (<Num>~1%</Num> of loan books; FSB <Num>$200B&ndash;$400B</Num> senior lending).
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#BC4128] dark:text-[#E2694A] mb-1">Channel: Commercial Real Estate</p>
              <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 mb-3">Peak $1.26T Refinancing Cycle</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  &bull; S&amp;P Global MI projects <Num>$1.26T</Num> in U.S. CRE mortgages maturing in 2027 (vs. MBA&rsquo;s <Num>$652B</Num> pre-extension schedule) as <Num>3%&ndash;4.5%</Num> loans refinance at <Num>6%&ndash;7.5%</Num>; <Num>25%</Num> of pre-2028 securitized debt carries debt yields <Num>&le;7%</Num>.
                </li>
                <li>
                  &bull; Trepp CMBS delinquency hit <Num tone="negative">8.02%</Num> (Sept 2026, highest since Nov 2020), led by Office (<Num>12.16%</Num>, <Num>57.9%</Num> loss severity) and Multifamily (<Num>8.04%</Num>); including matured performing balloons lifted July distress to <Num>9.62%</Num>.
                </li>
                <li>
                  &bull; Aggregate U.S. bank books remain resilient (<Num tone="positive">1.60%</Num> CRE delinquency, <Num>1.28%</Num> ROA, <Num>+7.5%</Num> loan growth), concentrating losses in specific regional/community lenders.
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-1">Channel: Sovereign Debt Markets</p>
              <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 mb-3">Bond Vigilantes in Washington &amp; Paris</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  &bull; <strong>Global Rollover:</strong> Advanced economies refinance <Num>10%&ndash;40%</Num> of GDP across 2026&ndash;27 (BIS); interest accounts for half of Moody&rsquo;s projected <Num>+$39T</Num> govt debt jump (2025&ndash;2030).
                </li>
                <li>
                  &bull; <strong>United States:</strong> FY26 deficit hit <Num>$1.992T</Num> (<Num>6.2%</Num> GDP), total debt <Num>&gt;$40.2T</Num> (<Num>125%</Num> GDP; <Num>$32.4T</Num> public), and Oct&ndash;Nov FY27 deficit jumped <Num>+28%</Num> to <Num>$587B&ndash;$588B</Num>. Divided government (Democratic Congress sworn in Jan 3) raises spring&ndash;Oct debt-ceiling risk.
                </li>
                <li>
                  &bull; <strong>France (Apr 11 &amp; 25 Vote):</strong> Debt near <Num>119%</Num> GDP, 10Y OAT at <Num>4.72%&ndash;4.82%</Num> (<Num>89 bps</Num> Q3 Bund spread, wider than Italy/Greece). OMFIF odds: <Num>40%</Num> contained, <Num>30%</Num> spreads <Num>&gt;300 bps</Num> triggering ECB{' '}
                  <Term definition="Transmission Protection Instrument—the ECB’s sovereign bond-buying backstop that could be tested if French OAT–Bund spreads surge past 300 bps.">
                    TPI
                  </Term>
                  , <Num>18%</Num> tail crisis toward <Num>400 bps</Num>.
                </li>
              </ul>
            </div>

            <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 p-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-1">Channel: Capital Markets &amp; Dealmaking</p>
              <h3 className="font-serif text-lg font-normal text-neutral-900 dark:text-neutral-100 mb-3">Price Discovery Under 11%&ndash;15% WACC</h3>
              <ul className="space-y-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                <li>
                  &bull; Nearly <Num>1,000</Num> unicorns remain queued behind Anthropic (<Num>$93.5B</Num>) and SpaceX (<Num>$75B</Num>), led by <strong>OpenAI</strong> (<Num>$1.25T</Num> pre-money), <strong>Databricks</strong> (<Num>$236B</Num>), Canva, and Anduril.
                </li>
                <li>
                  &bull; Private equity carries an <Num>8.7-year</Num> backlog of unsold portfolio companies while middle-market{' '}
                  <Term definition="Weighted Average Cost of Capital—blended cost of debt and equity financing, sitting at 11%–15% for the middle market entering 2027 (RSM).">
                    WACC
                  </Term>{' '}
                  sits at <Num>11%&ndash;15%</Num> (RSM).
                </li>
                <li>
                  &bull; PwC and Goldman Sachs expect 2027 deals to favor cash-rich strategic &ldquo;scope acquisitions,&rdquo; spin-offs/carve-outs, and continuation vehicles over leveraged buyouts.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ============================ PLAYBOOK & WATCHLIST ============================ */}
        <section className="mb-12">
          <SectionHeading
            kicker="Portfolio Architecture & Tripwires"
            title="Cross-Asset Playbook and 2027 Regime-Shift Watchlist"
          />

          <p className="text-sm sm:text-base text-neutral-700 dark:text-neutral-300 leading-relaxed mb-5">
            Capital once again carries a real price: with short-to-intermediate Treasuries yielding <Num>4.8%&ndash;5.1%</Num> nominal (<Num>~2.9%</Num> real) and negative stock&ndash;bond correlation restored during autumn 2026&rsquo;s selloffs (BIS, Lord Abbett), every risky asset must clear a steeper hurdle.
          </p>

          <ComparisonCard
            left={{
              badge: 'Alternative Hedge Reset',
              title: 'Gold & Silver: Contrarian H2 Setup',
              tone: 'accent',
              items: [
                <>
                  <strong>2026 Reversal:</strong> After surging <Num>+64.4%</Num> in 2025 to a Jan 2026 record (<Num>$5,595/oz</Num> spot; <Num>$5,318</Num> futures), gold fell <Num tone="negative">34%&ndash;37%</Num> to <Num>~$3,522&ndash;$3,572</Num> (<Num>-18%</Num> YTD; worst year since 2013) as TIPS real yields rose <Num>+99 bps</Num> to <Num>2.89%</Num> and DXY reached <Num>107</Num>. Silver fell <Num>40%&ndash;43%</Num> to <Num>~$40&ndash;$41</Num>.
                </>,
                <>
                  <strong>2027 Recovery Targets:</strong> Morgan Stanley names gold its top commodity pick; J.P. Morgan and Deutsche Bank project gold rebounding to <Num tone="positive">$4,500/oz</Num> by Q4 2027 (JPM avg <Num>$4,100</Num>; silver <Num>$56</Num>).
                </>,
              ],
            }}
            right={{
              badge: 'Digital Asset Reset',
              title: 'Bitcoin: Base-Building & Post-Quantum Hurdle',
              tone: 'negative',
              items: [
                <>
                  <strong>2026 Drawdown:</strong> Dropped <Num tone="negative">42%&ndash;48%</Num> to <Num>~$48,300&ndash;$51,100</Num> (nearly <Num>60%</Num> below Oct 2025&rsquo;s <Num>$126,198</Num> high) amid hikes, <Num>$8.2B</Num> in ETF outflows (late Oct&ndash;early Dec), and a Dec 3 NSA post-quantum push.
                </>,
                <>
                  <strong>Reset 2027 Targets:</strong> Standard Chartered halved its target to <Num>$100,000</Num> (flagging <Num>2M&ndash;6.5M</Num> exposed wallets); TD Cowen trimmed to <Num>$104,038</Num>; CryptoQuant (<Num>$84,000</Num> base; <Num>$74K&ndash;$99K</Num>) and CoinShares (<Num>$60K&ndash;$90K</Num>) expect H1 base-building.
                </>,
              ],
            }}
          />

          <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100 mt-8 mb-3">
            Cross-Asset Positioning Matrix
          </h3>
          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#13171D] mb-8">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[780px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="py-3 px-4">Asset Class &amp; Stance</th>
                  <th className="py-3 px-4">Preferred Exposures (&ldquo;Clear the Hurdle&rdquo;)</th>
                  <th className="py-3 px-4">Underweight / Avoid</th>
                  <th className="py-3 px-4">Primary Hedge Function</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 align-top">
                {CROSS_ASSET_ROWS.map((row) => (
                  <tr key={row.asset} className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                    <td className="py-3.5 px-4 w-1/5">
                      <div className="font-serif font-medium text-neutral-900 dark:text-neutral-100">{row.asset}</div>
                      <div className="font-mono text-[11px] text-[#A8672E] dark:text-[#D08F52] mt-0.5">{row.stance}</div>
                    </td>
                    <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">{row.preferred}</td>
                    <td className="py-3.5 px-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">{row.avoid}</td>
                    <td className="py-3.5 px-4 text-[#1D8A70] dark:text-[#3CBF9C] font-medium leading-relaxed">{row.hedge}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52]">Decision Tripwires</p>
              <h3 className="font-serif text-xl sm:text-2xl font-normal text-neutral-900 dark:text-neutral-100">Early-2027 Regime-Shift Watchlist</h3>
            </div>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter watchlist window">
              {(
                [
                  ['all', 'All Catalysts'],
                  ['jan', 'January 2027'],
                  ['feb-oct', 'Feb–Oct 2027'],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={watchlistFilter === key}
                  onClick={() => setWatchlistFilter(key)}
                  className={filterButtonClass(watchlistFilter === key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#13171D] mb-8">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[760px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/70 font-mono text-[11px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                  <th className="py-3 px-4 w-36">Date (2027)</th>
                  <th className="py-3 px-4 w-1/4">Catalyst Event</th>
                  <th className="py-3 px-4 text-[#1D8A70] dark:text-[#3CBF9C]">▲ Confirms Base / Optimistic</th>
                  <th className="py-3 px-4 text-[#BC4128] dark:text-[#E2694A]">▼ Triggers Stagflation / Downturn Alert</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-800 align-top">
                {filteredWatchlist.map((item) => (
                  <tr key={item.date} className="hover:bg-neutral-50/70 dark:hover:bg-neutral-800/30">
                    <td className="py-3.5 px-4 font-mono tabular-nums font-medium text-[#A8672E] dark:text-[#D08F52]">{item.date}</td>
                    <td className="py-3.5 px-4 font-medium text-neutral-900 dark:text-neutral-100 leading-snug">{item.catalyst}</td>
                    <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">{item.bullConfirm}</td>
                    <td className="py-3.5 px-4 text-neutral-700 dark:text-neutral-300 leading-relaxed">{item.bearAlert}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#13171D] border border-neutral-200 dark:border-neutral-800 border-l-4 border-l-[#A8672E] dark:border-l-[#D08F52] p-5 sm:p-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-2">2027 Portfolio Discipline</p>
            <ul className="space-y-2 text-sm sm:text-[15px] text-neutral-700 dark:text-neutral-300 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#A8672E] dark:bg-[#D08F52] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Reject Binary Dogma:</strong> The global economy enters 2027 neither collapsing into 1970s stagflation nor gliding on cheap liquidity.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Anchor for H1 Volatility:</strong> Lean on <Num>5%</Num>-yielding short-to-intermediate Treasuries and real-asset hedges while respecting front-loaded rate hikes and credit differentiation.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C] shrink-0" />
                <span>
                  <strong className="font-medium text-neutral-900 dark:text-neutral-100">Rotate for H2 Breadth:</strong> Shift equity exposure from crowded, financing-stretched AI builders toward physical bottlenecks, S&amp;P 493 adopters, and reasonably valued international markets to capture a second-half policy reprieve.
                </span>
              </li>
            </ul>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
