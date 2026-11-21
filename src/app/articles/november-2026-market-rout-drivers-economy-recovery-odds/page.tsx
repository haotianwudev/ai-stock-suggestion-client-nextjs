'use client';

import React, { useState, useRef, useEffect } from 'react';
import {
  TrendingDown,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ShieldAlert,
  Activity,
  Scale,
  Layers,
} from 'lucide-react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock } from '@/components/articles/math';

/**
 * Accessible inline tooltip for jargon and technical terms defined in the report.
 * Supports hover, keyboard focus (tabIndex={0}), click/tap toggle, and Escape dismissal.
 */
interface TermTooltipProps {
  term: string;
  definition: string;
}

function TermTooltip({ term, definition }: TermTooltipProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('keydown', handleKeyDown);
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  return (
    <span
      ref={containerRef}
      tabIndex={0}
      role="button"
      aria-expanded={open}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onClick={() => setOpen((prev) => !prev)}
      className="relative inline cursor-help border-b border-dashed border-[#A8672E] dark:border-[#D08F52] text-zinc-900 dark:text-zinc-100 font-medium focus:outline-none focus:ring-2 focus:ring-[#A8672E]/40 dark:focus:ring-[#D08F52]/40 rounded-sm"
    >
      {term}
      {open && (
        <span
          role="tooltip"
          className="absolute z-30 left-1/2 -translate-x-1/2 bottom-full mb-2 w-64 sm:w-72 max-w-[85vw] p-3 rounded-lg shadow-lg bg-[#14171B] dark:bg-[#05070A] text-white dark:text-zinc-100 border border-zinc-700 dark:border-zinc-800 text-xs font-sans font-normal leading-relaxed pointer-events-none"
        >
          <span className="block font-semibold text-[#D08F52] dark:text-[#D08F52] mb-1">
            {term}
          </span>
          {definition}
        </span>
      )}
    </span>
  );
}

/**
 * Dark monospace formula panel (remains dark in both light and dark modes)
 * paired with KaTeX equations and worked numeric figures directly from the report.
 */
interface FormulaPanelProps {
  label: string;
  math: string;
  workedExampleTitle: string;
  workedLines: { metric: string; value: string; tone?: 'positive' | 'negative' | 'accent' | 'neutral' }[];
  footnote?: string;
}

function FormulaPanel({
  label,
  math,
  workedExampleTitle,
  workedLines,
  footnote,
}: FormulaPanelProps) {
  const getToneClass = (tone?: 'positive' | 'negative' | 'accent' | 'neutral') => {
    switch (tone) {
      case 'positive':
        return 'text-[#3CBF9C] dark:text-[#3CBF9C]';
      case 'negative':
        return 'text-[#E2694A] dark:text-[#E2694A]';
      case 'accent':
        return 'text-[#D08F52] dark:text-[#D08F52]';
      default:
        return 'text-white dark:text-white';
    }
  };

  return (
    <div className="rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white dark:text-white border border-zinc-800 dark:border-zinc-800 p-4 sm:p-5 font-mono">
      <div className="text-xs uppercase tracking-wider text-[#D08F52] dark:text-[#D08F52] mb-2">
        {label}
      </div>
      <div className="pb-4 border-b border-zinc-800 dark:border-zinc-800 text-zinc-100 dark:text-zinc-100 text-sm">
        <MathBlock math={math} className="text-zinc-100" />
      </div>
      <div className="pt-4">
        <div className="text-xs uppercase tracking-wider text-zinc-400 dark:text-zinc-400 mb-2.5">
          {workedExampleTitle}
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-sm">
          {workedLines.map((line, idx) => (
            <div
              key={idx}
              className="flex items-baseline justify-between gap-3 border-b border-zinc-800/70 dark:border-zinc-800/70 pb-1.5"
            >
              <dt className="text-zinc-400 dark:text-zinc-400 font-sans text-xs">{line.metric}</dt>
              <dd className={`tabular-nums text-right ${getToneClass(line.tone)}`}>{line.value}</dd>
            </div>
          ))}
        </dl>
        {footnote && (
          <p className="mt-3 text-xs font-sans text-zinc-400 dark:text-zinc-400 leading-relaxed">
            {footnote}
          </p>
        )}
      </div>
    </div>
  );
}

/**
 * Reusable section header adhering to restrained serif styling without numbered markers.
 */
interface SectionHeaderProps {
  kicker: string;
  title: string;
  subtitle?: string;
}

function SectionHeader({ kicker, title, subtitle }: SectionHeaderProps) {
  return (
    <div className="mb-6 pb-3 border-b border-zinc-200 dark:border-zinc-800">
      <p className="text-xs font-mono uppercase tracking-widest text-[#A8672E] dark:text-[#D08F52] mb-1.5">
        {kicker}
      </p>
      <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight text-zinc-900 dark:text-zinc-50">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-2 text-sm sm:text-base text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-3xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Structured report data strictly sourced from the November 2026 Market Sell-Off paper
const INDEX_BENCHMARKS = [
  {
    name: 'S&P 500',
    close: '6,910.39',
    friday: '-3.70%',
    drawdown: '-11.62%',
    peakRef: 'Oct 6 (7,818.93)',
    ytd: '+0.95%',
    ytdPositive: true,
    drawdownPct: 11.62,
  },
  {
    name: 'Equal-Weight S&P 500 (RSP)',
    close: '$207.44',
    friday: '—',
    drawdown: '-7.12%',
    peakRef: 'Nov 4 ($223.33 close)',
    ytd: '+7.92%',
    ytdPositive: true,
    drawdownPct: 7.12,
  },
  {
    name: 'Dow Jones Industrial Avg',
    close: '48,147.33',
    friday: '-1.93%',
    drawdown: '~-11.0%',
    peakRef: 'Aug 5 peak',
    ytd: '—',
    ytdPositive: true,
    drawdownPct: 11.0,
  },
  {
    name: 'Russell 2000',
    close: '2,581.79',
    friday: '-2.76%',
    drawdown: '-15.86%',
    peakRef: 'Aug 14 record',
    ytd: '+4.0%',
    ytdPositive: true,
    drawdownPct: 15.86,
  },
  {
    name: 'Nasdaq Composite',
    close: '22,617.73',
    friday: '-5.28%',
    drawdown: '-18.05%',
    peakRef: 'Oct 6 (27,599.89)',
    ytd: '-2.7%',
    ytdPositive: false,
    drawdownPct: 18.05,
  },
  {
    name: 'Nasdaq-100',
    close: '25,028.98',
    friday: '-5.61%',
    drawdown: '-19.84%',
    peakRef: '49 pts above -20% bear',
    ytd: '—',
    ytdPositive: false,
    drawdownPct: 19.84,
  },
];

const REAL_ECONOMY_PILLARS = [
  {
    pillar: 'Labor Market',
    category: 'macro',
    releases: 'Oct BLS Payrolls (Nov 6); Sep JOLTS (Nov 3); Oct Challenger (Nov 5); Weekly Claims (Nov 19)',
    resilience: [
      'Payrolls jumped +165K (vs. +65K est.; Sep revised up to 60K); unemployment fell to 4.1%; wages +0.4% m/m (+3.1% YoY).',
      'JOLTS openings rose to 7.52M & quits to 2.1%; Challenger cuts hit a 3-yr Oct low (43,994, -71% YoY).',
      'Initial claims low at 203K (4-wk avg 197.75K, -27K YoY).',
    ],
    cracks: [
      'Continuing claims jumped +70K to 1.763M (though -186K YoY); involuntary part-time rose +339K to 4.8M.',
      'Long-term unemployed share hit 27.6% (2.0M); 12-mo payroll losses in Information (-119K) and Financials (-99K).',
      'Tech leads YTD cuts (171.5K, +21% YoY); softer entry-level/coding demand.',
    ],
  },
  {
    pillar: 'Growth, Demand & New Orders',
    category: 'macro',
    releases: 'Q3 GDP (Oct 29); Oct ISM/PMI (Nov 2–4); Oct Retail/IP (Nov 17); GDPNow (Nov 18); Philly/Empire Fed (Nov 16–19); UMich (Nov 20)',
    resilience: [
      'Q3 GDP accelerated to +3.4% (tracking 3.7% for Nov 25 2nd est.); Q4 GDPNow +3.2% (NY Fed +2.9%; Goldman +2.4%; Morgan Stanley +2.1%).',
      'Oct ISM Mfg PMI 55.5 (New Orders 55.5, Production 59.0); ISM Services 54.5 (New Orders 55.9); S&P Global Composite 57.6.',
      'Oct Census Retail Control Group +0.6% m/m (+5.6% YoY, 4-yr high); UMich Sentiment rose +7.3% to 51.5 as 1Y inflation exp. fell a point to 3.7%.',
    ],
    cracks: [
      'Nov regional factory orders cooled abruptly: Philly Fed dropped 20.9 to 6.3 (New Orders -0.4 vs. 4.3 Oct / 29.2 Sep; future capex down 16 pts to 18.9; prices paid 58.2).',
      'Empire State New Orders slid 23.2 to 3.0; Moody’s Q4 GDP tracker sits at just 0.8%.',
      'Oct Industrial Production -0.4% (utilities/mining drag; mfg +0.3%); CNBC/NRF core retail slowed to +0.3% m/m; Q3 residential investment -3.3%.',
    ],
  },
  {
    pillar: 'Household & CRE Delinquencies',
    category: 'credit',
    releases: 'NY Fed Q3 HHDC (Nov 10); Trepp Oct/Nov CMBS (Nov 2, 12, 20); Fed FSR (Nov 13)',
    resilience: [
      'Overall 90+ day household delinquency inflow fell YoY from 3.03% to 2.64%; credit-card inflows eased (6.87% vs. 7.05%).',
      'Bankruptcies edged down to 135K; household debt-to-GDP sits below historical median.',
      '92.2% of mortgages are fixed-rate averaging 4.5%.',
    ],
    cracks: [
      'Aggregate HH debt in any delinquency ticked up to 5.0% (highest since 2016); student loan 90+ delinquency reached 10.9%.',
      'Mortgage serious delinquency edged to 1.60% (1.8% ages 30–39 vs. 0.8% ages 70+); FHA & auto delinquencies elevated.',
      'CMBS delinquency at 7.87% (Office 12.33%, Multifamily 8.09%, Retail 7.21%); cash traps 4.6%; two-thirds of Nov’s $4.42B hard maturities cannot refinance in full.',
    ],
  },
  {
    pillar: 'Bank Lending Standards',
    category: 'credit',
    releases: 'Oct 2026 Fed SLOOS (Nov 2; KPMG analysis Nov 2)',
    resilience: [
      'Large & middle-market C&I standards held basically unchanged (no net tightening).',
      'Aggregate credit-card (92% unchanged), auto (90% unchanged), and GSE mortgage (96% unchanged) standards stayed steady; bank capital remains high.',
    ],
    cracks: [
      'Small-business C&I standards tightened (5% net) with stricter collateral/rate floors; CRE tightened across all categories (most in 2 years); subprime card approvals tightened.',
      'Loan demand weakened for C&I (-12% net), auto (-13% net), and mortgages (~33% net weaker at 7.28% 30-yr rates), while card demand climbed (+10% net, highest since 2022).',
    ],
  },
  {
    pillar: 'Credit Spreads & Defaults',
    category: 'credit',
    releases: 'FRED/ICE BofA (Nov 19–20); Fitch (Nov 16); Moody’s (Nov 13, 19); S&P Global (Nov 19); KKR (Nov 18)',
    resilience: [
      'IG OAS is just 93–94 bps; broad HY OAS is 352 bps (vs. 515 bps long-run avg since 1996 and 461 bps Apr 2025 high); BB OAS is 210 bps.',
      'Moody’s 4.3% global SG default rate forecast to ease to 3.9% YE26 and 2.4% Oct 2027; S&P direct-lending Q3 upgrades beat downgrades 1.3-to-1.',
    ],
    cracks: [
      'CCC & Lower OAS blew out to 1,361 bps (+523 bps off Jan low; 100th percentile since Oct 2023).',
      'Fitch U.S. private credit default rate sits at 6.2% TTM (49% via PIK/deferrals; Moody’s risk assessment 5.8%).',
      'KKR sees U.S./European leveraged-loan & HY distress nearing 8%–9%; leveraged AI debt (CoreWeave 2031 bonds >16%) trades distressed.',
    ],
  },
  {
    pillar: 'Corporate Earnings & Revisions',
    category: 'macro',
    releases: 'FactSet Earnings Insight (Nov 6, 13, 20); Zacks (Nov 19); Retail Q3 results (Nov 17–19)',
    resilience: [
      'Q3 S&P 500 blended EPS growth +31.9% (3rd straight >25% quarter) on +14.4% revenue growth; 84% beat EPS; 10 of 11 sectors revised up since Sep 30.',
      '45 positive vs. 33 negative Q4 EPS guides; Q4 & CY2027 (+16.2%) estimates revised up; median firm posting double-digit EPS growth.',
      'Walmart (+5.2% rev), Target (+5.6% comps, boosted by $0.50 tariff refund), and Home Depot (+4.9% sales) beat.',
    ],
    cracks: [
      'Aggregate Q3 EPS beat narrowed to +3.1%–3.5% (smallest since Q4 2022); Mag 7 missed by -4.9% in aggregate (Alphabet, Meta, Amazon misses).',
      'Goldman Sachs expects YoY EPS growth to more than halve across major markets in 2027 (echoing Morgan Stanley’s 34% to 14% deceleration).',
      '11 broker downgrades hit Nvidia Nov 11–18; cautious outlooks hit Walmart, Ross, and Intuit.',
    ],
  },
];

const VIX_CURVE_POINTS = [
  { label: 'VIX9D', value: 40.72, tag: '9-Day Spot', highlight: true },
  { label: 'Spot VIX', value: 35.89, tag: 'Intraday 40.03', highlight: true },
  { label: 'Dec Fut', value: 36.48, tag: 'Front Month', highlight: false },
  { label: 'Jan Fut', value: 33.09, tag: 'Inverted', highlight: false },
  { label: 'Feb Fut', value: 31.53, tag: 'Inverted', highlight: false },
  { label: 'VIX3M', value: 30.94, tag: '3-Mo Spot', highlight: false },
  { label: "Sep '27", value: 28.15, tag: '-22.8% vs Dec', highlight: false },
];

const HISTORICAL_ANALOGS = [
  {
    episode: '1987 Black Monday',
    period: 'Aug–Dec 1987',
    depth: '-33.5%',
    duration: '101 days',
    recovery: '~20 months (600d; Jul 1989)',
    peakVix: 'N/A (VIX launched 1990)',
    peakHy: 'N/A (begins 1996)',
    economy: 'Healthy expansion; no recession',
    fedRegime: 'Post-crash policy rescue (origin of "Fed put")',
    fit: 'Moderate',
    fitNote: 'Mechanical selling in healthy economy, but lacks quick monetary rescue.',
    highFit: false,
  },
  {
    episode: '1998 LTCM / Russia',
    period: 'Jul–Aug 1998',
    depth: '-19.3%',
    duration: '45 days',
    recovery: '2.8 months (84d; Nov 1998)',
    peakVix: '45.74',
    peakHy: '>461 bps (well above Apr 2025)',
    economy: 'Tech capex boom; no recession',
    fedRegime: 'Central-bank intervention & Fed easing ("Fed put")',
    fit: 'High leverage / Low Fed',
    fitNote: 'Mirrors record HF leverage & tech boom, but Warsh cannot cut.',
    highFit: true,
  },
  {
    episode: '2011 Euro / U.S. Downgrade',
    period: 'Apr–Oct 2011',
    depth: '-19.4%',
    duration: '157 days',
    recovery: '~5–6 months (early 2012)',
    peakVix: '48.00',
    peakHy: '~900 bps',
    economy: 'Growth scare; no U.S. recession',
    fedRegime: 'Accommodative Fed / policy support',
    fit: 'Moderate-High',
    fitNote: 'Sovereign debt & fiscal brinkmanship producing U-shaped chop; low inflation then.',
    highFit: true,
  },
  {
    episode: 'Q4 2018 Fed / Trade Rout',
    period: 'Sep–Dec 2018',
    depth: '-19.8%',
    duration: '95 days',
    recovery: '4.0 months (120d; Apr 2019)',
    peakVix: '~36.0',
    peakHy: '537 bps',
    economy: 'Solid growth; no recession',
    fedRegime: 'Fed tightening cycle; subsequent pause/easing',
    fit: 'Closest Structural Analog',
    fitNote: 'Midterm shift, China friction, hiking Fed, VIX ~36, ~16.7x fwd P/E—2026 inflation delays pivot.',
    highFit: true,
  },
  {
    episode: 'March 2020 COVID Crash',
    period: 'Feb–Mar 2020',
    depth: '-33.9%',
    duration: '33 days',
    recovery: '4.9 months (148d; Aug 2020)',
    peakVix: '82.69',
    peakHy: '1,087 bps',
    economy: 'Sharp exogenous lockdown recession',
    fedRegime: 'Emergency Fed intervention & liquidity facilities',
    fit: 'Low',
    fitNote: 'Shares 7-day losing streak, but opposite catalyst (lockdown + max stimulus vs. growth + hikes).',
    highFit: false,
  },
  {
    episode: '2022 Inflation Bear Market',
    period: 'Jan–Oct 2022',
    depth: '-25.4%',
    duration: '282 days',
    recovery: '15.2 months (464d; Jan 2024)',
    peakVix: '30–40 range',
    peakHy: '583 bps',
    economy: 'Slowing; no NBER recession',
    fedRegime: 'Sustained inflation-fighting rate-hike cycle',
    fit: 'Primary Bear-Case Analog',
    fitNote: 'Sticky inflation, Fed hiking without a put, Mag 7 lagging equal-weight; offset by lower 2026 fwd P/E & stronger EPS.',
    highFit: true,
  },
  {
    episode: 'April 2024 Slide',
    period: 'Mar–Apr 2024',
    depth: '-5.5%',
    duration: '22 days',
    recovery: '0.9 months (26d; May 2024)',
    peakVix: '<30 (sub-spike)',
    peakHy: 'Minimal widening',
    economy: 'Healthy expansion; no recession',
    fedRegime: 'On hold; cooler CPI swiftly revived rate-cut bets',
    fit: 'Low',
    fitNote: 'Much shallower (-5.5%), held above 200d MA, immediate rate-cut tailwind.',
    highFit: false,
  },
  {
    episode: 'Context: April 2025 Tariff Shock',
    period: 'Feb–Apr 2025',
    depth: '-18.9%',
    duration: '48 days',
    recovery: '2.6 months (80d; Jun 2025)',
    peakVix: '52.33',
    peakHy: '461 bps',
    economy: 'Resilient growth; no recession',
    fedRegime: 'On hold; abrupt White House tariff pause (Apr 9)',
    fit: 'Partial',
    fitNote: 'Shows modern vol shocks unwind rapidly only when explicit policy reversal clears overhang.',
    highFit: false,
  },
  {
    episode: 'Current: Nov 2026 Rout',
    period: 'Oct 6–Nov 20 (ongoing)',
    depth: '-11.6%',
    duration: '45 days',
    recovery: 'TBD (+13.15% to 7,819)',
    peakVix: '35.89 (40.03 intra)',
    peakHy: '352 bps (CCC 1,361)',
    economy: 'Strong (+3.4% GDP, 4.1% U-rate, +31.9% EPS)',
    fedRegime: 'Active Hiking Cycle (Sep hike; Dec 9 92%–97% priced)',
    fit: 'Baseline',
    fitNote: 'Strong fundamentals cap recession risk; hawkish Fed & AI/legal overhangs block instant V-shape.',
    highFit: true,
    isCurrent: true,
  },
];

const MACRO_SIGNPOSTS = [
  {
    signpost: 'Initial Jobless Claims (Weekly, DOL)',
    current: '203,000 (4-wk avg 197.8K)',
    constructive: 'Below 230,000',
    warning: 'Sustained break above 250,000',
    why: 'Primary real-time trigger separating low-fire expansion from BofA’s recessionary "doom loop."',
  },
  {
    signpost: 'IG Corporate Credit OAS (ICE BofA)',
    current: '93–94 bps',
    constructive: 'Below 100 bps',
    warning: 'Break above 100–120 bps (or IG CDX >80 bps)',
    why: 'Signals AI financing friction spilling into broad corporate solvency and bank funding.',
  },
  {
    signpost: 'Broad High-Yield OAS (ICE BofA)',
    current: '352 bps (CCC 1,361 bps)',
    constructive: 'Below 450 bps',
    warning: 'Sustained surge above 500–550 bps',
    why: 'Confirms CCC and private-credit stress is infecting the broad sub-investment-grade market.',
  },
  {
    signpost: 'Core PCE (Nov 25) & FOMC (Dec 9)',
    current: 'Core PCE est. 3.2%–3.3%; 25 bp hike 92%–97% priced',
    constructive: 'Core PCE ≤3.2%; single 25 bp hike with patient guidance',
    warning: 'Core PCE ≥3.4% or 50 bp shock hike / hawkish dots',
    why: 'Determines whether 10Y yields break below 4.5% (bullish relief) or surge past 5.25% (multiple squeeze).',
  },
  {
    signpost: 'Nvidia SEC Scope & Dec 1 Testimony',
    current: 'Unspecified accounting inquiry; NVDA -47.5% off high',
    constructive: 'Narrow geographic/disclosure scope; no revenue restatement',
    warning: 'Formal restatement or systemic circular-financing impairment',
    why: 'Dictates whether AI hardware capex merely moderates or freezes abruptly across hyperscalers.',
  },
  {
    signpost: 'S&P 500 Technical & Policy Lines',
    current: '6,910.39 (200d MA ~7,340)',
    constructive: 'Holds above 6,845 (YTD flat); reclaims 7,340',
    warning: 'Decisive weekly break below 6,845 with VIX >40 & rising spreads',
    why: 'Erasing YTD gains intensifies systematic CTA supply ($80.6B) and household wealth-effect drag.',
  },
];

export default function November2026MarketRoutPage() {
  const [pillarFilter, setPillarFilter] = useState<'all' | 'macro' | 'credit'>('all');
  const [highlightKeyAnalogs, setHighlightKeyAnalogs] = useState(false);

  const visiblePillars = REAL_ECONOMY_PILLARS.filter(
    (item) => pillarFilter === 'all' || item.category === pillarFilter
  );

  return (
    <ArticleFrame slug="november-2026-market-rout-drivers-economy-recovery-odds">
      <div className="font-sans text-zinc-900 dark:text-zinc-100 space-y-14">
        {/* EXECUTIVE STATS & SYNTHESIS */}
        <section className="space-y-6">
          {/* COMPACT 4-STAT ROW */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                S&amp;P 500 Close (Nov 20)
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#BC4128] dark:text-[#E2694A]">
                6,910.39
              </p>
              <p className="mt-1 text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                -11.62% peak &middot; +0.95% YTD
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Nasdaq-100 / SOX
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#BC4128] dark:text-[#E2694A]">
                -19.84%
              </p>
              <p className="mt-1 text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                NDX 25,028.98 &middot; SOX -10.73% Fri
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Spot VIX / Term Curve
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#A8672E] dark:text-[#D08F52]">
                35.89
              </p>
              <p className="mt-1 text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                40.03 intra &middot; 1.160x VIX/VIX3M
              </p>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-4">
              <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Base-Case Recovery
              </p>
              <p className="mt-1.5 font-mono tabular-nums text-2xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                50% U-Shaped
              </p>
              <p className="mt-1 text-xs font-mono tabular-nums text-zinc-600 dark:text-zinc-400">
                4&ndash;12 mo &middot; 25% V / 25% Bear
              </p>
            </div>
          </div>

          {/* KEY TAKEAWAYS BULLETED CARD */}
          <div className="rounded-xl border border-[#A8672E]/30 dark:border-[#D08F52]/30 bg-[#A8672E]/5 dark:bg-[#D08F52]/10 p-5 sm:p-6">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="w-4 h-4 text-[#A8672E] dark:text-[#D08F52]" />
              <h2 className="font-serif text-lg sm:text-xl text-zinc-900 dark:text-zinc-50">
                Executive Synthesis
              </h2>
            </div>
            <ul className="space-y-2.5 text-sm sm:text-[0.95rem] leading-relaxed text-zinc-800 dark:text-zinc-200">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8672E] dark:bg-[#D08F52]" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Beyond the big three explanations:</strong> Setting aside Anthropic&apos;s record <span className="font-mono tabular-nums">$81.3B&ndash;$81.8B</span> IPO liquidity drain, Nvidia&apos;s Q3 earnings beat (<span className="font-mono tabular-nums">$115.8B</span> rev; <span className="font-mono tabular-nums">$130B</span> Q4 guide ex-China), and outdated &ldquo;Fed rate-cut uncertainty&rdquo; (the Fed already resumed hikes in September, with <span className="font-mono tabular-nums">92%&ndash;97%</span> odds of a Dec 9 hike), <strong>five deeper drivers</strong> are propelling the liquidation.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8672E] dark:bg-[#D08F52]" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Financial deleveraging, not a recession yet:</strong> Real GDP grew <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+3.4%</span> in Q3 (<span className="font-mono tabular-nums">3.2%</span> Q4 GDPNow), October payrolls surged <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+165K</span> (<span className="font-mono tabular-nums">4.1%</span> unemployment; <span className="font-mono tabular-nums">203K</span> claims), Q3 S&amp;P 500 EPS climbed <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+31.9%</span>, and broad HY spreads (<span className="font-mono tabular-nums">352 bps</span>) sit far below their <span className="font-mono tabular-nums">515 bps</span> long-run mean.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8672E] dark:bg-[#D08F52]" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Real cracks and 2027 reverse-causality hazard:</strong> Office CMBS delinquencies (<span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">12.33%</span>), CCC spreads (<span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">1,361 bps</span>), private-credit defaults (<span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">6.2%</span>), and slower Nov regional factory orders create risk of{' '}
                  <TermTooltip
                    term="reverse causality"
                    definition="The risk that a deep, prolonged financial drawdown ($5T equity wealth erased this quarter) and an abrupt AI capex freeze spill over to damage real 2027 economic output."
                  />{' '}
                  if equity wealth losses persist.
                </span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A8672E] dark:bg-[#D08F52]" />
                <span>
                  <strong className="font-semibold text-zinc-900 dark:text-zinc-50">Recovery odds &amp; investor stance:</strong> Expect a <strong>U-shaped multi-quarter recovery</strong> (<span className="font-mono tabular-nums">50%</span>; new highs in <span className="font-mono tabular-nums">4&ndash;12</span> months) over a{' '}
                  <TermTooltip
                    term="V-shaped rebound"
                    definition="A rapid recovery back to prior record highs (S&P 500 7,818.93) within roughly one to three months."
                  />{' '}
                  (<span className="font-mono tabular-nums">25%</span>) or an extended bear market (<span className="font-mono tabular-nums">25%</span>). Common long-term investors should <strong>not retreat to cash</strong>&mdash;eliminate leverage, rebalance mega-cap AI concentration into equal-weight, value, and ~5%-yielding high-grade bonds, and maintain automated contributions.
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* SECTION 1: MARKET ANATOMY */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Market Anatomy"
            title="Cap-Weighted Carnage vs. Underlying Resilience"
            subtitle="Extreme dispersion separates mega-cap AI hardware from the broader U.S. equity market, while Friday’s cross-asset liquidation signaled forced cash raising."
          />

          {/* INDEX DISPERSION VISUAL BAR TABLE */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50 mb-4">
              Peak-to-Close Drawdown &amp; YTD Performance (Through Nov 20, 2026)
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th className="py-2.5 pr-4 font-normal">Index / ETF</th>
                    <th className="py-2.5 px-3 font-normal text-right">Nov 20 Close</th>
                    <th className="py-2.5 px-3 font-normal text-right">Fri Move</th>
                    <th className="py-2.5 px-3 font-normal">Off Peak</th>
                    <th className="py-2.5 pl-3 font-normal text-right">YTD</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800/70">
                  {INDEX_BENCHMARKS.map((row) => (
                    <tr key={row.name} className="hover:bg-zinc-50/80 dark:hover:bg-zinc-900/40 transition-colors">
                      <td className="py-3 pr-4">
                        <div className="font-medium text-zinc-900 dark:text-zinc-100">{row.name}</div>
                        <div className="text-xs text-zinc-500 dark:text-zinc-400">{row.peakRef}</div>
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                        {row.close}
                      </td>
                      <td className="py-3 px-3 text-right font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">
                        {row.friday}
                      </td>
                      <td className="py-3 px-3 w-48">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono tabular-nums text-xs w-14 text-[#BC4128] dark:text-[#E2694A]">
                            {row.drawdown}
                          </span>
                          <div className="flex-1 h-2 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                            <div
                              className="h-full rounded-full bg-[#BC4128] dark:bg-[#E2694A]"
                              style={{ width: `${Math.min((row.drawdownPct / 22) * 100, 100)}%` }}
                            />
                          </div>
                        </div>
                      </td>
                      <td
                        className={`py-3 pl-3 text-right font-mono tabular-nums font-medium ${
                          row.ytd === '—'
                            ? 'text-zinc-400 dark:text-zinc-500'
                            : row.ytdPositive
                              ? 'text-[#1D8A70] dark:text-[#3CBF9C]'
                              : 'text-[#BC4128] dark:text-[#E2694A]'
                        }`}
                      >
                        {row.ytd}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">
              Style dispersion through Nov 19 (PortfoliosLab): iShares S&amp;P 500 Value (IVE) <span className="font-mono tabular-nums">-4.75%</span> off peak (<span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+10.55%</span> YTD) vs. S&amp;P 500 Growth (IVW) <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-14.44%</span> drawdown (<span className="font-mono tabular-nums">+1.70%</span> YTD) prior to IVW&apos;s additional <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-5.50%</span> NAV drop on Nov 20.
            </p>
          </div>

          {/* TWO-COLUMN COMPARISON: FRIDAY CROSS-ASSET DIVERGENCE */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 text-[#1D8A70] dark:text-[#3CBF9C] mb-2.5">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                  Treasuries Defy Hawkish Fed Rhetoric
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <li>
                  Even as Fed Gov. Lisa Cook warned Friday that &ldquo;unacceptably high&rdquo; inflation requires further rate hikes, the <strong>10-year yield fell <span className="font-mono tabular-nums">10&ndash;12 bps</span></strong> back below <span className="font-mono tabular-nums">5%</span> to ~<span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">4.92%</span> (off <span className="font-mono tabular-nums">5.15%</span> on Nov 13).
                </li>
                <li>
                  The <strong>2-year yield fell <span className="font-mono tabular-nums">11&ndash;13 bps</span></strong> to <span className="font-mono tabular-nums">4.63%&ndash;4.65%</span>, lifting long Treasury ETFs (TLT) <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+1.36%</span>.
                </li>
                <li>
                  Citi analysts (Reuters, Nov 20) noted bond markets could price out future hikes if selling morphs into a &ldquo;bursting of the AI bubble.&rdquo;
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 text-[#BC4128] dark:text-[#E2694A] mb-2.5">
                <TrendingDown className="w-4 h-4 shrink-0" />
                <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                  Non-Sovereign Havens Liquidate for Cash
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                <li>
                  <strong>Gold dropped <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-3.63% to -4.00%</span></strong> (~<span className="font-mono tabular-nums">$3,517&ndash;$3,538/oz</span>, lowest since Sep 2025) on <span className="font-mono tabular-nums">3.28x</span> normal ETF volume; silver sank <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-7.41%</span>.
                </li>
                <li>
                  <strong>Copper lost <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-2.98%</span></strong> (~<span className="font-mono tabular-nums">8%</span> weekly slump); <strong>Bitcoin tumbled <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-4.6% to -5.9%</span></strong> below <span className="font-mono tabular-nums">$60,000</span>; U.S. Dollar Index held flat at <span className="font-mono tabular-nums">103.81</span>.
                </li>
                <li>
                  Broad liquidation signals margin calls&mdash;what Benzinga called <em>&ldquo;forced selling to raise cash&rdquo;</em> and Delphi Digital&apos;s Scott Freeman termed <em>&ldquo;a liquidity story.&rdquo;</em>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* INLINE INFOGRAPHIC */}
        <InfographicSlot alt="The November 2026 Market Rout: Hidden Drivers, Real-Economy Reality, and Recovery Odds" />

        {/* SECTION 2: FIVE OVERLOOKED DRIVERS */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Hidden Catalysts"
            title="Beyond the Big Three: Five Overlooked Drivers Behind the Selling"
            subtitle="Setting aside Anthropic’s IPO rotation, Nvidia’s earnings beat, and outdated rate-cut debates, institutional research from late October through November 21 isolates five converging shocks."
          />

          <div className="space-y-5">
            {/* DRIVER A */}
            <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                  Semiconductor Governance Collapse, SEC Accounting Scrutiny, and Supply-Chain Cracks
                </h3>
                <span className="text-xs font-mono tabular-nums px-2.5 py-0.5 rounded-full bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A]">
                  NVDA -14.01% Fri &middot; -47.5% off high
                </span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong>Leadership &amp; DOJ crisis:</strong> Following an Oct 29 <em>NYT</em> report linking CEO Jensen Huang to an alleged Chinese espionage target at Singapore&apos;s Megaspeed International (under DOJ probe over allegedly diverting ~<span className="font-mono tabular-nums">$12B</span> in chips to China; denied by China/Megaspeed and unconfirmed by U.S. intelligence), Huang resigned Nov 12, leaving CFO Colette Kress as interim CEO. The board rejected return calls Nov 17; Huang testifies before Congress Dec 1 (GC Tim Teter Dec 2), alongside a DOJ antitrust review of Nvidia&apos;s <span className="font-mono tabular-nums">$12.9B</span> Hugging Face deal.
                </li>
                <li>
                  <strong>Friday&apos;s 2:10 p.m. ET catalyst:</strong> <em>Reuters</em> (following Nov 17 <em>WSJ</em>) reported SEC enforcement staff are examining potential accounting issues at Nvidia after it changed geographic revenue disclosures from billing address to customer HQ, removing Singapore (scope unknown; not a finding of wrongdoing). Nvidia fell <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-14.01%</span> to <span className="font-mono tabular-nums">$125.53</span>, erasing <span className="font-mono tabular-nums">$490B&ndash;$500B</span> in one day (<span className="font-mono tabular-nums">$2.6T&ndash;$2.7T</span> over seven weeks).
                </li>
                <li>
                  <strong>Sector-wide legal &amp; order contagion:</strong> AMD dropped <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-7.7%</span> Nov 19 and <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-13.25% to -13.3%</span> Nov 20 (<span className="font-mono tabular-nums">&gt;24%</span> in 5 days) after Hunterbrook&apos;s short report on Chinese IEIT Systems ties. Broadcom sank <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-12.19%</span> (Marvell ~<span className="font-mono tabular-nums">-10%</span>, Micron <span className="font-mono tabular-nums">-13.89%</span>) after Ming-Chi Kuo reported Google cut 2027 TPU 8i orders by ~<span className="font-mono tabular-nums">1M</span> units (~<span className="font-mono tabular-nums">20%</span>) toward MediaTek.
                </li>
                <li>
                  <strong>Trade-truce overhang:</strong> Tighter U.S. chip export curbs (week of Nov 16) ahead of the <span className="font-mono tabular-nums">Jan 10, 2027</span> U.S.&ndash;China trade truce expiry drew Chinese retaliation warnings despite the Nov 19 Trump&ndash;Xi meeting in Shenzhen.
                </li>
              </ul>
            </article>

            {/* DRIVER B */}
            <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                  Post-Midterm &ldquo;Blue Wave&rdquo; Backlash and the Data-Center Permitting Freeze
                </h3>
                <span className="text-xs font-mono tabular-nums px-2.5 py-0.5 rounded-full bg-[#A8672E]/10 dark:bg-[#D08F52]/15 text-[#A8672E] dark:text-[#D08F52]">
                  ~40% planned U.S. capacity exposed
                </span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong>Bipartisan voter backlash:</strong> After Democrats reclaimed both chambers of Congress and flipped Texas&apos;s governorship and Senate seat on Nov 3, a Nov 19 Navigator Research exit poll (<span className="font-mono tabular-nums">3,000</span> voters) showed a <span className="font-mono tabular-nums">48-pt</span> margin for stronger AI rules&mdash;with <span className="font-mono tabular-nums">63%</span> of core Republicans siding with progressives to restrict data centers (<span className="font-mono tabular-nums">59%</span> on AI oversight).
                </li>
                <li>
                  <strong>State &amp; local pipeline friction:</strong> Roughly <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">40%</span> of planned U.S. data-center capacity sits in states whose incoming governors pledged to halt or slow builds (TX, OH, GA, MI, NM), while IA and NV vowed to end AI tax breaks and <span className="font-mono tabular-nums">11</span> Ohio municipalities enacted bans or near-bans (Bloomberg Nov 5 / Fisher Investments Nov 20). Q3 cancellations doubled following NY&apos;s July moratorium (ESG Dive / Relae, Nov 19).
                </li>
                <li>
                  <strong>Nuance &amp; federal policy overhang:</strong> Texas resumed approvals Nov 18 (and <em>NYT</em> Nov 12 / Fisher Nov 20 expect many projects to proceed), yet federal pressure mounted via the bipartisan AUDIT AI Act, Schwab&apos;s Nov 20 warning on &ldquo;kill switches&rdquo; and model vetting, President Trump&apos;s Nov 20 threat of a <em>&ldquo;tremendous tax&rdquo;</em> on overseas data centers, and a <span className="font-mono tabular-nums">Dec 12</span> federal funding shutdown deadline.
                </li>
              </ul>
            </article>

            {/* DRIVER C */}
            <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                  The $4.5 Trillion AI Debt Wall, Negative Hyperscaler Cash Flow, and Circular Financing
                </h3>
                <span className="text-xs font-mono tabular-nums px-2.5 py-0.5 rounded-full bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A]">
                  +287% off-balance-sheet jump
                </span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong>Central-bank systemic warnings:</strong> The Fed (Nov 13 FSR; Gov. Barr Nov 16) flagged <span className="font-mono tabular-nums">&gt;$800B</span> in on-balance-sheet debt at the 7 largest hyperscalers and <span className="font-mono tabular-nums">&gt;$3T</span> in{' '}
                  <TermTooltip
                    term="off-balance-sheet obligations"
                    definition="Energy contracts, compute leases, and residual value guarantees held outside corporate balance sheets—obscuring risk and raising post-dot-com 'dark fiber' overcapacity concerns."
                  />
                  . The ECB (Nov 18&ndash;19 FSR) tallied 8 U.S. tech firms&apos; commitments at <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$4.5T</span> (<span className="font-mono tabular-nums">+287%</span> vs. 2025) against <span className="font-mono tabular-nums">$5.5T</span> cumulative capex by 2030 (<span className="font-mono tabular-nums">&gt;3%</span> of U.S. GDP/yr through 2032), noting most hyperscalers turned <strong>free-cash-flow negative in 2026</strong> (BofA estimates <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-$283B</span> FCF on <span className="font-mono tabular-nums">$1.3T</span> 2027 capex).
                </li>
                <li>
                  <strong>Circular financing &amp; depreciation stress:</strong> IMF MD Kristalina Georgieva (Nov 19) flagged ~<span className="font-mono tabular-nums">$1T</span> in{' '}
                  <TermTooltip
                    term="circular chip financing"
                    definition="Hardware makers financing buyers of their own gear—roughly two-thirds debt-funded—which the ECB noted can artificially inflate apparent revenue demand."
                  />
                  , while Bloomberg coverage (highlighted Nov 19) noted fluctuating AI power loads prematurely wear out batteries, generators, and cooling gear.
                </li>
                <li>
                  <strong>Credit market saturation:</strong> BlackRock (Oct 30) projects <span className="font-mono tabular-nums">$1.1T</span> (2026) and <span className="font-mono tabular-nums">$1.3T</span> (2027) in AI capital raising&mdash;making AI debt larger than the U.S. HY market by late 2027. AI jumped from <span className="font-mono tabular-nums">1%</span> (2024) to <span className="font-mono tabular-nums">18%</span> of U.S. IG bond supply (<span className="font-mono tabular-nums">40%</span> of 15yr+ IG; Goldman Sachs) and nearly a quarter of non-financial IG (PIMCO). Tech IG spreads widened past the broad IG index (Schwab Nov 13); B+ CoreWeave 2031 bonds yield <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">&gt;16%</span> (<span className="font-mono tabular-nums">~1,195 bps</span> 5Y CDS); Apollo/Goldman priced a record <span className="font-mono tabular-nums">$44B</span> SpaceX GPU debt deal Nov 20 (24/7 Wall St. reported yields up to <span className="font-mono tabular-nums">8.36%</span>, unconfirmed in sponsor release).
                </li>
              </ul>

              {/* TWO-COLUMN BEFORE/AFTER CARD: ACADIAN EQUITY FLOW FLIP */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#161A20] p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]" />
                    <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                      Before (12M Through Nov 2024 &middot; Acadian)
                    </p>
                  </div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    $397B Net Buybacks
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    Magnificent Seven provided a structural equity bid with <span className="font-mono tabular-nums">-$144B</span> in net share retirements.
                  </p>
                </div>
                <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#161A20] p-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="h-2 w-2 rounded-full bg-[#BC4128] dark:bg-[#E2694A]" />
                    <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                      After (2026 Regime &middot; Acadian Nov 12)
                    </p>
                  </div>
                  <p className="font-mono tabular-nums text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                    $2.40T Net Equity Issuance
                  </p>
                  <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                    <span className="font-mono tabular-nums">+$192B</span> ex-SpaceX June IPO; Magnificent Seven flipped to <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">+$276B</span> net issuance, removing a major market bid.
                  </p>
                </div>
              </div>
            </article>

            {/* DRIVER D */}
            <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-3">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                  The Iran-War Energy Shock, Foreign Treasury Retreat, and the Sovereign Yield Trap
                </h3>
                <span className="text-xs font-mono tabular-nums px-2.5 py-0.5 rounded-full bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A]">
                  -$75.5B foreign Treasury pullback
                </span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong>Energy &amp; sticky inflation:</strong> The U.S.&ndash;Iran war (since Feb 28, 2026) left crude oil <span className="font-mono tabular-nums">+44.9%</span> YTD despite a <span className="font-mono tabular-nums">20%&ndash;22%</span> pullback; WTI rebounded <span className="font-mono tabular-nums">+1.1%&ndash;1.4%</span> Friday to <span className="font-mono tabular-nums">$83.60&ndash;$84.00/bbl</span> after Red Sea threats and a Strait of Hormuz tanker strike. Coupled with ~<span className="font-mono tabular-nums">5%</span> electricity pressures (Cook), headline CPI rose <span className="font-mono tabular-nums">+0.6%</span> Sep (<span className="font-mono tabular-nums">3.7%</span> YoY) and <span className="font-mono tabular-nums">+0.4% m/m</span> Oct (core <span className="font-mono tabular-nums">+0.3%</span> for a 3rd month; no official 12-mo Oct CPI due to Oct 2025 lapse). Cook &amp; Bowman estimate Oct core PCE at <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">3.2%&ndash;3.3%</span>&mdash;<strong><span className="font-mono tabular-nums">67</span> straight months above 2%</strong>.
                </li>
                <li>
                  <strong>Active global tightening, no Fed put:</strong> IMF forecasts <span className="font-mono tabular-nums">4.7%</span> global 2026 inflation; BofA counts <span className="font-mono tabular-nums">71</span> global rate hikes (Jun 2026&ndash;May 2027). Chair Kevin Warsh&apos;s Fed hiked <span className="font-mono tabular-nums">25 bps</span> Sep 16 (<span className="font-mono tabular-nums">3.75%&ndash;4.00%</span>), held 10&ndash;2 Oct 28 (Cook/Hammack dissented for a hike), and Nov 18 minutes pointed to more hikes. Waller kept <span className="font-mono tabular-nums">50 bps</span> on the table, Musalem flagged <em>&ldquo;several interest rate increases before the spring of 2027,&rdquo;</em> Cook called financial conditions <em>&ldquo;too accommodative&rdquo;</em>&mdash;though Williams opposed dramatic <span className="font-mono tabular-nums">50 bps</span> action. EY-Parthenon, Nationwide, and CIBC agree there is no{' '}
                  <TermTooltip
                    term="Fed put"
                    definition="Central-bank monetary easing or rescue interventions deployed to cushion steep equity drawdowns—absent at -11.6% today because Chair Warsh’s FOMC is focused on curbing entrenched 3%+ inflation."
                  />{' '}
                  here.
                </li>
                <li>
                  <strong>Sovereign buyer fatigue:</strong> Nov 18 TIC data revealed foreigners cut U.S. Treasuries by <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$75.5B</span> in September (largest drop in 6 months, 1-yr low <span className="font-mono tabular-nums">$9.24T</span>, led by China and France) amid <span className="font-mono tabular-nums">&gt;$2T</span> projected 2027 borrowing (JPM AM), rising Japanese core CPI (<span className="font-mono tabular-nums">2.2%</span>) boosting home bias, and Dutch pension reforms&mdash;driving 30Y auctions to <span className="font-mono tabular-nums">5.618%</span> in Oct and 10Y yields to <span className="font-mono tabular-nums">5.15%</span> Nov 13.
                </li>
              </ul>
            </article>

            {/* DRIVER E + VOLATILITY FORMULA PANEL */}
            <article className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
                  Mechanical Deleveraging, Record Hedge Fund Leverage, and Global Tech Contagion
                </h3>
                <span className="text-xs font-mono tabular-nums px-2.5 py-0.5 rounded-full bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A]">
                  -$104.8B dealer gamma &middot; Panic Index 9/10
                </span>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong>Peak hedge fund leverage &amp; prime-broker nerves:</strong> Nov 19&apos;s outside-day reversal (<span className="font-mono tabular-nums">&ge;+1%</span> to <span className="font-mono tabular-nums">&ge;-2%</span>, seen only twice prior since 1962: Apr 1999 &amp; Jun 2022) hit hedge funds at their <strong>highest gross notional leverage since Form PF began in 2013</strong> (<span className="font-mono tabular-nums">$13.35T</span> assets, <span className="font-mono tabular-nums">+15.2%</span> YoY; Fed FSR). Prime brokers remain wary after Leopold Aschenbrenner&apos;s <em>Situational Awareness</em> (<span className="font-mono tabular-nums">+439%</span> H1 to ~<span className="font-mono tabular-nums">$45B</span> at ~<span className="font-mono tabular-nums">4x</span> leverage) plunged <span className="font-mono tabular-nums">-67%</span> in July, triggering margin calls and a discounted sale to Citadel.
                </li>
                <li>
                  <strong>Systematic CTA &amp; dealer short-gamma cascade:</strong> Goldman Sachs (Nov 20) reported CTAs sold <span className="font-mono tabular-nums">$57B</span> over the past month (flipping <span className="font-mono tabular-nums">$19B</span> net short) with up to <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$80.6B</span> more supply if prices fall, lifting Goldman&apos;s Panic Index to <span className="font-mono tabular-nums">9/10</span>. S&amp;P 500 net dealer gamma hit <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-$104.8B</span> per <span className="font-mono tabular-nums">1%</span> move (nearly double <span className="font-mono tabular-nums">-$58.97B</span> on Oct 23; OptionCharts), locking markets into a{' '}
                  <TermTooltip
                    term="short-gamma regime"
                    definition="Options dealer positioning where net negative gamma forces dealers to sell futures mechanically as prices decline to stay hedged, magnifying intraday swings alongside 0DTE and OpEx flows."
                  />
                  .
                </li>
                <li>
                  <strong>Asia contagion &amp; fading Mag 7 edge:</strong> KOSPI (<span className="font-mono tabular-nums">-7.5%</span> wk) and Nikkei 225 (<span className="font-mono tabular-nums">-6.8%</span> wk) drove MSCI Asia-Pacific toward its worst week since 2020. Meanwhile, FactSet (Nov 20) showed Mag 7 Q3 EPS growth (<span className="font-mono tabular-nums">27.0%</span>) <strong>lagged the S&amp;P 493 (<span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">32.6%&ndash;34.7%</span>)</strong>, with Alphabet, Meta, and Amazon missing and sliding <span className="font-mono tabular-nums">-7.8%</span> vs. <span className="font-mono tabular-nums">-1.1%</span> for other misses&mdash;challenging <span className="font-mono tabular-nums">37.3%&ndash;38%</span> top-10 index concentration.
                </li>
              </ul>

              <FormulaPanel
                label="Systematic De-Risking Mechanics · Volatility-Targeting Funds"
                math={String.raw`\begin{aligned}
\text{Target Equity Allocation} &= \frac{\sigma_{\text{target}}}{\sigma_{\text{realized, 20d}}} \\[4pt]
\text{Forced De-Risking Flow} &\approx \text{AUM} \times \left(w_{\text{initial}} - w_{\text{implied}}\right)
\end{aligned}`}
                workedExampleTitle="Worked Estimate from November 20, 2026 Market Data"
                workedLines={[
                  { metric: 'Estimated Vol-Control AUM (Resonanz Capital)', value: '$300B – $500B', tone: 'neutral' },
                  { metric: 'Oct 6 Entry Allocation (98th pct, 10% vol target)', value: '98%', tone: 'accent' },
                  { metric: 'Nov 20 S&P 500 20d Annualized Realized Vol', value: '26.53% – 27.01%', tone: 'negative' },
                  { metric: 'Implied Allocation (10% ÷ 26.53%–27.01%)', value: '≈ 37% – 38%', tone: 'negative' },
                  { metric: 'Implied De-Risking Over Full Drawdown', value: '$180B – $305B', tone: 'negative' },
                ]}
                footnote="Illustrative estimate based on mechanical target-divided-by-realized volatility rules; exact realized flows depend on undisclosed lookback windows and smoothing caps."
              />
            </article>
          </div>
        </section>

        {/* SECTION 3: REAL ECONOMY VS. FINANCIAL DELEVERAGING */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Signal vs. Noise"
            title="Financial Deleveraging vs. Real-Economy Damage"
            subtitle="Hard economic releases across six core pillars show vigorous aggregate expansion paired with sharp strain inside rate-sensitive and heavily leveraged niches."
          />

          {/* FILTER CONTROLS */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mr-1">
              Filter Pillars:
            </span>
            {(
              [
                { id: 'all', label: 'All Six Pillars (6)' },
                { id: 'macro', label: 'Labor, Growth & Earnings (3)' },
                { id: 'credit', label: 'Delinquencies, Banks & Credit (3)' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setPillarFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-colors border ${
                  pillarFilter === tab.id
                    ? 'bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-zinc-950 border-[#A8672E] dark:border-[#D08F52] font-medium'
                    : 'bg-white dark:bg-[#111418] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-[#A8672E]/50 dark:hover:border-[#D08F52]/50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* SIX-PILLAR RESPONSIVE TABLE */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-[#161A20] border-b border-zinc-200 dark:border-zinc-800 text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th className="py-3 px-4 font-normal w-48">Pillar &amp; Vintages</th>
                    <th className="py-3 px-4 font-normal text-[#1D8A70] dark:text-[#3CBF9C]">
                      Concrete Evidence of Resilience
                    </th>
                    <th className="py-3 px-4 font-normal text-[#BC4128] dark:text-[#E2694A]">
                      Genuine Cracks &amp; Warning Signals
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {visiblePillars.map((row) => (
                    <tr key={row.pillar} className="align-top">
                      <td className="py-4 px-4">
                        <div className="font-serif text-base text-zinc-900 dark:text-zinc-50">
                          {row.pillar}
                        </div>
                        <div className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400 leading-snug">
                          {row.releases}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                          {row.resilience.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </td>
                      <td className="py-4 px-4">
                        <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                          {row.cracks.map((item, i) => (
                            <li key={i}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CLEAR VERDICT: STAGE 1 VS STAGE 2 TWO-COLUMN CARD */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
              Clear Verdict: Is the Real Economy Being Hurt?
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border-2 border-[#1D8A70]/40 dark:border-[#3CBF9C]/40 bg-white dark:bg-[#111418] p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                    <CheckCircle2 className="w-4 h-4" /> Current Regime
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#1D8A70]/10 dark:bg-[#3CBF9C]/15 text-[#1D8A70] dark:text-[#3CBF9C]">
                    Stage 1
                  </span>
                </div>
                <h4 className="font-serif text-lg text-zinc-900 dark:text-zinc-50 mb-2">
                  Financial-Market Deleveraging (No Recession Yet)
                </h4>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                  <li>
                    Recessions do not begin alongside <span className="font-mono tabular-nums">3.4%</span> GDP, <span className="font-mono tabular-nums">203K</span> claims, <span className="font-mono tabular-nums">55.5</span> ISM Mfg New Orders, <span className="font-mono tabular-nums">+31.9%</span> EPS, and <span className="font-mono tabular-nums">352 bps</span> HY OAS.
                  </li>
                  <li>
                    Morgan Stanley&apos;s Lisa Shalett (Nov 11) sees moderating hyperscaler spend as <em>&ldquo;tapping the brakes than abandoning the road&rdquo;</em>; Barclays&apos; Ajay Rajadhyaksha (Nov 19) calls it <em>&ldquo;mid-cycle fear.&rdquo;</em>
                  </li>
                  <li>
                    CIBC and BMO (Nov 20) note four years of <span className="font-mono tabular-nums">100%</span> cumulative S&amp;P 500 gains leave households with large wealth cushions.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#BC4128]/40 dark:border-[#E2694A]/40 bg-white dark:bg-[#111418] p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                    <ShieldAlert className="w-4 h-4" /> 2027 Tail Hazard
                  </span>
                  <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A]">
                    Stage 2 Trigger
                  </span>
                </div>
                <h4 className="font-serif text-lg text-zinc-900 dark:text-zinc-50 mb-2">
                  Reverse-Causality Contraction (&ldquo;Doom Loop&rdquo;)
                </h4>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                  <li>
                    <strong>AI capex pillar:</strong> AI added <span className="font-mono tabular-nums">&gt;1 percentage point</span> to 2026 GDP (Barclays); Oxford Economics warned Nov 20 that <em>&ldquo;seeds of the next recession are being sown&rdquo;</em> in <span className="font-mono tabular-nums">$500B+</span> of 2026 AI debt.
                  </li>
                  <li>
                    <strong>Top-heavy wealth exposure:</strong> Households hold a record <span className="font-mono tabular-nums">71%</span> of liquid assets in equities vs. a 40-yr low <span className="font-mono tabular-nums">8%</span> in fixed income (BlackRock Oct 30), with ~<span className="font-mono tabular-nums">$5T</span> erased this quarter (BofA).
                  </li>
                  <li>
                    <strong>Empirical dividing line (BofA / UBS):</strong> Stage 1 flips into a{' '}
                    <TermTooltip
                      term="doom loop"
                      definition="BofA strategist Michael Hartnett’s empirical threshold where financial deleveraging becomes a recessionary contraction: initial jobless claims >250,000 and IG credit spreads >100 bps."
                    />{' '}
                    only if initial claims exceed <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">250,000</span> (now <span className="font-mono tabular-nums">203K</span>) and IG OAS exceeds <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">100 bps</span> (now <span className="font-mono tabular-nums">93&ndash;94 bps</span>).
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: VALUATION, VOLATILITY & POSITIONING DIAGNOSTICS */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Internal Diagnostics"
            title="Valuation, Volatility, and Positioning Diagnostics"
            subtitle="Compressed forward P/E multiples and acute front-end options panic collide with thin equity risk premiums and unshaken passive fund inflows."
          />

          {/* VALUATIONS: TWO-COLUMN COMPARISON + DARK FORMULA PANEL */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]" />
                  <h3 className="font-serif text-lg text-[#1D8A70] dark:text-[#3CBF9C]">
                    Forward Multiple Relief
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                  <li>
                    S&amp;P 500 forward 12M P/E compressed from <span className="font-mono tabular-nums">22.0x</span> (Dec 31, 2025) to <span className="font-mono tabular-nums">18.3x</span> (Nov 13) and ~<span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">16.6x&ndash;17.2x</span> on Nov 20&mdash;comfortably below 5-yr (<span className="font-mono tabular-nums">19.8x</span>) and 10-yr (<span className="font-mono tabular-nums">19.1x</span>) averages.
                  </li>
                  <li>
                    Driven largely by a <span className="font-mono tabular-nums">+33.6%</span> YTD jump in FactSet NTM consensus EPS to <span className="font-mono tabular-nums">$415.82</span>.
                  </li>
                  <li>
                    Information Technology de-rated to <span className="font-mono tabular-nums">17.3x</span> by Nov 5 (lowest since Mar 2020 vs. <span className="font-mono tabular-nums">20.0x</span> 25-yr avg) before sliding another ~<span className="font-mono tabular-nums">11%</span>; Equal-Weight RSP sits at <span className="font-mono tabular-nums">16.63x</span>.
                  </li>
                </ul>
              </div>

              <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A]" />
                  <h3 className="font-serif text-lg text-[#BC4128] dark:text-[#E2694A]">
                    Structural Valuation Caveats
                  </h3>
                </div>
                <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                  <li>
                    Trailing P/E remains elevated at <span className="font-mono tabular-nums">23.4x</span> (GuruFocus/Multpl) to <span className="font-mono tabular-nums">25.4x</span> (FactSet), Shiller CAPE reads <span className="font-mono tabular-nums">35.71x</span>, and YCharts&apos; alternative forward P/E stands at <span className="font-mono tabular-nums">21.08x</span>.
                  </li>
                  <li>
                    Attractive forward multiples rely heavily on Wall Street&apos;s <span className="font-mono tabular-nums">+16.2%</span> CY2027 EPS forecast holding intact.
                  </li>
                  <li>
                    Against <span className="font-mono tabular-nums">4.92%</span> 10-year Treasuries and ~<span className="font-mono tabular-nums">6%</span> IG bonds, the{' '}
                    <TermTooltip
                      term="Equity Risk Premium (ERP)"
                      definition="Forward earnings yield (1 ÷ Forward P/E) minus the risk-free 10-year Treasury yield—currently +91 to +110 bps, improved from -7 bps in October yet still in the 7th percentile over 30 years (BlackRock)."
                    />{' '}
                    remains historically narrow.
                  </li>
                </ul>
              </div>
            </div>

            <FormulaPanel
              label="Valuation & Yield Spread Equations"
              math={String.raw`\begin{aligned}
\text{Implied Forward P/E} &= \frac{\text{S\&P 500 Close}}{\text{NTM Consensus EPS}} \\[4pt]
\text{Forward Earnings Yield} &= \frac{1}{\text{Forward P/E}} \\[4pt]
\text{Equity Risk Premium (ERP)} &= \text{Forward Earnings Yield} - y_{10\text{Y}}
\end{aligned}`}
              workedExampleTitle="Worked Figures as of November 20, 2026 Close"
              workedLines={[
                { metric: 'Implied Forward P/E (6,910.39 ÷ $415.82)', value: '16.6x', tone: 'positive' },
                { metric: 'Live Corroboration (MacroMicro / StreetStats)', value: '17.16x / 17.21x', tone: 'positive' },
                { metric: 'Forward Earnings Yield (1 ÷ 16.6x–17.2x)', value: '5.83% – 6.02%', tone: 'neutral' },
                { metric: '10-Year U.S. Treasury Yield (Nov 20)', value: '4.92%', tone: 'accent' },
                { metric: 'Implied Equity Risk Premium (vs. -7 bps Oct)', value: '+91 to +110 bps', tone: 'accent' },
              ]}
            />
          </div>

          {/* VOLATILITY TERM STRUCTURE PANEL + VISUAL CURVE */}
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#A8672E] dark:text-[#D08F52]" />
                  <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                    Inverted Cboe Volatility Curve (
                    <TermTooltip
                      term="VIX Backwardation"
                      definition="Term structure inversion where near-term implied volatility (VIX9D 40.72, Spot VIX 35.89) trades well above 3-month volatility (VIX3M 30.94), reflecting acute demand for immediate downside protection."
                    />
                    )
                  </h3>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">
                  Front-to-back drop: -22.8%
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 items-end pt-4 pb-2">
                {VIX_CURVE_POINTS.map((pt) => {
                  const heightPct = Math.max(25, Math.round((pt.value / 42) * 100));
                  return (
                    <div key={pt.label} className="flex flex-col items-center">
                      <span className="font-mono tabular-nums text-sm font-semibold text-zinc-900 dark:text-zinc-100 mb-1.5">
                        {pt.value.toFixed(2)}
                      </span>
                      <div className="w-full h-28 flex items-end justify-center bg-zinc-100 dark:bg-zinc-900 rounded-lg p-1.5">
                        <div
                          className={`w-full rounded-md transition-all ${
                            pt.highlight
                              ? 'bg-[#BC4128] dark:bg-[#E2694A]'
                              : 'bg-[#A8672E] dark:bg-[#D08F52]'
                          }`}
                          style={{ height: `${heightPct}%` }}
                        />
                      </div>
                      <span className="mt-2 font-mono text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {pt.label}
                      </span>
                      <span className="text-[11px] text-zinc-500 dark:text-zinc-400 text-center">
                        {pt.tag}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <FormulaPanel
              label="Volatility Term-Structure & Risk-Premium Spreads"
              math={String.raw`\begin{aligned}
\text{Backwardation Ratio} &= \frac{\text{Spot VIX}}{\text{VIX3M}} \\[4pt]
\text{Implied–Realized Spread} &= \text{Spot VIX} - \sigma_{\text{realized, 20d}}
\end{aligned}`}
              workedExampleTitle="Options Stress Readings (Nov 20 Close)"
              workedLines={[
                { metric: 'Spot VIX / VIX3M (35.89 ÷ 30.94)', value: '1.160x (+4.95 pts)', tone: 'negative' },
                { metric: 'VIX9D − VIX3M (40.72 − 30.94)', value: '+9.78 vol pts', tone: 'negative' },
                { metric: 'Implied vs. Realized (35.89 − 26.53)', value: '+9.36 vol pts', tone: 'accent' },
                { metric: 'Intraday VIX Peak (94th pct since 1990)', value: '40.03 (+26.20% close)', tone: 'negative' },
              ]}
            />
          </div>

          {/* TWO-COLUMN SPLIT: FAST MONEY VS SLOW MONEY */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]" />
                <h3 className="font-serif text-lg text-[#1D8A70] dark:text-[#3CBF9C]">
                  Fast Money &amp; Derivatives: Washed-Out Bounce Fuel
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong>Heavy macro hedging:</strong> Cboe Total Put/Call <span className="font-mono tabular-nums">1.13</span>, Index <span className="font-mono tabular-nums">1.27</span>, SPX <span className="font-mono tabular-nums">1.41</span>, ETP <span className="font-mono tabular-nums">1.35</span> (Equity P/C <span className="font-mono tabular-nums">0.77</span> Cboe / <span className="font-mono tabular-nums">1.02</span> Market Scholars; <span className="font-mono tabular-nums">$4.18B</span> SPY put vs. <span className="font-mono tabular-nums">$1.23B</span> call premium). Index IV rank spiked (NDX <span className="font-mono tabular-nums">97.0</span>, SPX <span className="font-mono tabular-nums">78.1</span>) while median single-stock IV barely moved (<span className="font-mono tabular-nums">38.4</span> vs. <span className="font-mono tabular-nums">37.5</span>; Saxo).
                </li>
                <li>
                  <strong>Correlation &amp; active-manager flush:</strong> Cboe 3M Implied Correlation (COR3M) surged <span className="font-mono tabular-nums">+115%</span> in 6 days to <span className="font-mono tabular-nums">25.34</span> (3rd largest since 2006; all 4 prior <span className="font-mono tabular-nums">90%+</span> surges preceded gains <span className="font-mono tabular-nums">100%</span> of the time at 1w, 6m, 1y). NAAIM fell <span className="font-mono tabular-nums">21.7 pts</span> to <span className="font-mono tabular-nums">51.2</span> (12th pct; higher <span className="font-mono tabular-nums">84%</span> at 13w, <span className="font-mono tabular-nums">89%</span> at 26w). BofA FMS net tech overweight plunged <span className="font-mono tabular-nums">37%</span> to <span className="font-mono tabular-nums">12%</span> (steepest since 2006).
                </li>
                <li>
                  <strong>Oversold breadth:</strong> Only <span className="font-mono tabular-nums">22.9%</span> of 4,767 U.S. stocks sit above 50d MA (<span className="font-mono tabular-nums">27.8%</span> above 200d MA, 0th 1y pct); <span className="font-mono tabular-nums">58%</span> of NDX down <span className="font-mono tabular-nums">20%+</span>; <span className="font-mono tabular-nums">2,177</span> new lows vs. <span className="font-mono tabular-nums">41</span> highs (NYSE A/D <span className="font-mono tabular-nums">0.20</span>). BofA Global Breadth Rule at <span className="font-mono tabular-nums">68%</span>, nearing <span className="font-mono tabular-nums">88%</span> contrarian buy trigger.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 mb-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#BC4128] dark:bg-[#E2694A]" />
                <h3 className="font-serif text-lg text-[#BC4128] dark:text-[#E2694A]">
                  Slow Money &amp; Passive Flows: Unshaken Overhead Supply
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  <strong>No retail/ETF capitulation yet:</strong> Global equity funds still absorbed <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">+$66.6B</span> in net weekly inflows (<span className="font-mono tabular-nums">+$73.5B</span> ETFs vs. <span className="font-mono tabular-nums">-$6.8B</span> mutual funds), tracking a record <span className="font-mono tabular-nums">$1.5T</span> annualized pace (BofA, Nov 20).
                </li>
                <li>
                  <strong>Dip-buying into tech &amp; growth:</strong> U.S. Growth funds drew <span className="font-mono tabular-nums">+$9.1B</span> (largest since Dec 2024) and Tech funds took <span className="font-mono tabular-nums">+$5.4B</span> (8th straight week of inflows).
                </li>
                <li>
                  <strong>Low cash &amp; residual mechanical supply:</strong> FMS cash sits at just <span className="font-mono tabular-nums">3.6%</span> (BofA sell zone), BofA Bull/Bear Gauge stays high at <span className="font-mono tabular-nums">7.1/10</span>, and AAII bearishness actually eased from <span className="font-mono tabular-nums">51.4%</span> to <span className="font-mono tabular-nums">42.2%</span>. Alongside up to <span className="font-mono tabular-nums">$80.6B</span> in potential CTA supply and Schwab&apos;s view (Kevin Peterson, Nov 20) that true capitulation hasn&apos;t hit, early bounces risk choppy retests.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* SECTION 5: HISTORICAL ANALOGS & RECOVERY PROBABILITIES */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Historical Calibration"
            title="Historical Analogs and Forward Recovery Probabilities"
            subtitle="Across modern market history, recovery speed depends less on drawdown depth than on whether the Federal Reserve pivots to ease."
          />

          {/* ANALOGS TABLE WITH HIGHLIGHT TOGGLE */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                Unconditional SPY median recovery since 1993: <span className="text-zinc-900 dark:text-zinc-100">39 days</span> (10%&ndash;15% dips) / <span className="text-zinc-900 dark:text-zinc-100">82 days</span> (15%&ndash;20% dips).
              </p>
              <button
                type="button"
                onClick={() => setHighlightKeyAnalogs((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-colors ${
                  highlightKeyAnalogs
                    ? 'bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-zinc-950 border-[#A8672E] dark:border-[#D08F52]'
                    : 'bg-white dark:bg-[#111418] text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-[#A8672E]/50 dark:hover:border-[#D08F52]/50'
                }`}
              >
                {highlightKeyAnalogs ? 'Showing Key Structural Fits Highlighted' : 'Highlight Closest Structural Analogs'}
              </button>
            </div>

            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[920px] text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-zinc-50 dark:bg-[#161A20] border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                      <th className="py-3 px-3 font-normal">Episode</th>
                      <th className="py-3 px-3 font-normal text-right">S&amp;P Depth</th>
                      <th className="py-3 px-3 font-normal">Duration</th>
                      <th className="py-3 px-3 font-normal">Trough to High</th>
                      <th className="py-3 px-3 font-normal">Peak VIX</th>
                      <th className="py-3 px-3 font-normal">Peak HY OAS</th>
                      <th className="py-3 px-3 font-normal">Macro / Fed Regime</th>
                      <th className="py-3 px-3 font-normal">Fit to Nov 2026</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {HISTORICAL_ANALOGS.map((row) => {
                      const dimmed = highlightKeyAnalogs && !row.highFit;
                      return (
                        <tr
                          key={row.episode}
                          className={`align-top transition-opacity ${
                            row.isCurrent
                              ? 'bg-[#A8672E]/5 dark:bg-[#D08F52]/10 font-medium'
                              : dimmed
                                ? 'opacity-40'
                                : ''
                          }`}
                        >
                          <td className="py-3 px-3">
                            <div className="font-medium text-zinc-900 dark:text-zinc-100">{row.episode}</div>
                            <div className="text-xs text-zinc-500 dark:text-zinc-400">{row.period}</div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A] whitespace-nowrap">
                            {row.depth}
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums text-zinc-700 dark:text-zinc-300 whitespace-nowrap">
                            {row.duration}
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                            {row.recovery}
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                            {row.peakVix}
                          </td>
                          <td className="py-3 px-3 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">
                            {row.peakHy}
                          </td>
                          <td className="py-3 px-3 text-xs text-zinc-700 dark:text-zinc-300 max-w-xs">
                            <div>{row.economy}</div>
                            <div className="text-zinc-500 dark:text-zinc-400 mt-0.5">{row.fedRegime}</div>
                          </td>
                          <td className="py-3 px-3 text-xs max-w-xs">
                            <span className="font-semibold text-[#A8672E] dark:text-[#D08F52]">
                              {row.fit}:
                            </span>{' '}
                            <span className="text-zinc-700 dark:text-zinc-300">{row.fitNote}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              <em>Data-availability note:</em> Under ICE Data Indices licensing changes implemented in April 2026, FRED provides ICE BofA credit spread history only on a rolling 3-year window; accordingly, exact 1998 LTCM HY OAS peak basis points and exact 2022/April 2024 VIX closing figures are reported strictly within verified bounds.
            </p>
          </div>

          {/* REQUIRED RALLY FORMULA PANEL */}
          <FormulaPanel
            label="Breakeven Hurdle · Distance Back to October 2026 Peak"
            math={String.raw`\text{Required Rally} = \frac{P_{\text{peak}}}{P_{\text{current}}} - 1`}
            workedExampleTitle="Nov 20, 2026 Recovery Math"
            workedLines={[
              { metric: 'S&P 500 (7,818.93 ÷ 6,910.39 − 1)', value: '+13.15%', tone: 'accent' },
              { metric: 'Nasdaq-100 (from 25,028.98; -19.84% off peak)', value: '+24.75%', tone: 'negative' },
              { metric: 'Post-VIX >30 History (22 spikes since 1990)', value: '18/22 (82%) retested lower', tone: 'negative' },
              { metric: 'Median S&P Gain After VIX >30 (3m / 12m)', value: '+10.5% / +21.2%', tone: 'positive' },
            ]}
            footnote="Across 22 VIX spikes above 30 since 1990, the median additional post-VIX-peak drop before final bottoming was -4.2%."
          />

          {/* SCENARIO PROBABILITY SYNTHESIS */}
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                  Scenario Probability Distribution (Next 3&ndash;18 Months)
                </h3>
                <span className="text-xs font-mono tabular-nums text-zinc-500 dark:text-zinc-400">
                  Total = 100%
                </span>
              </div>
              {/* STACKED HORIZONTAL PROBABILITY BAR */}
              <div className="h-9 w-full rounded-lg overflow-hidden flex font-mono tabular-nums text-xs font-semibold text-white dark:text-zinc-950">
                <div
                  className="bg-[#1D8A70] dark:bg-[#3CBF9C] flex items-center justify-center px-2"
                  style={{ width: '25%' }}
                >
                  V-Shape 25%
                </div>
                <div
                  className="bg-[#A8672E] dark:bg-[#D08F52] flex items-center justify-center px-2 border-x border-white/20 dark:border-zinc-950/30"
                  style={{ width: '50%' }}
                >
                  U-Shaped Base Case 50%
                </div>
                <div
                  className="bg-[#BC4128] dark:bg-[#E2694A] flex items-center justify-center px-2"
                  style={{ width: '25%' }}
                >
                  Bear 25%
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* V-SHAPE */}
              <div className="rounded-xl border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30 bg-white dark:bg-[#111418] p-5 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">V-Shaped Rebound</h4>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    25%
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Regains 7,818.93 in 1&ndash;3 months (by late Feb 2027)
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                  <li>
                    Tactical bounce fuel is rich, yet prior sub-3-month double-digit recoveries (1998, Apr 2025) required rapid Fed easing or policy reversal&mdash;whereas Dec 9 prices a <em>hike</em>.
                  </li>
                  <li>
                    Requires three catalysts together: cooler Nov 25 PCE / Nov CPI pushing 10Y yields below BofA&apos;s <span className="font-mono tabular-nums">4.5%</span> rally trigger; narrow SEC Nvidia disclosure scope after Dec 1 testimony; and falling realized vol forcing vol-control funds &amp; net-short CTAs to re-lever.
                  </li>
                </ul>
              </div>

              {/* U-SHAPE (BASE CASE) */}
              <div className="rounded-xl border-2 border-[#A8672E]/50 dark:border-[#D08F52]/50 bg-white dark:bg-[#111418] p-5 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                    U-Shaped Recovery
                  </h4>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#A8672E] dark:text-[#D08F52]">
                    50% &middot; Base
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  Choppy retests; new highs in 4&ndash;12 months (Q2&ndash;Q4 2027)
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                  <li>
                    Economy &amp; EPS are too strong for an imminent bust, while hawkish central banks and AI debt overhangs block an instant breakout&mdash;echoing <strong>2011</strong> (<span className="font-mono tabular-nums">5&ndash;6</span> mo) and <strong>Q4 2018</strong> (<span className="font-mono tabular-nums">4</span> mo), stretched by stickier inflation.
                  </li>
                  <li>
                    Likely post-Thanksgiving tactical bounce followed by Q1 chop/retest through Fed hikes, Dec 12 shutdown risk, and residual <span className="font-mono tabular-nums">$80.6B</span> CTA supply.
                  </li>
                  <li>
                    Once the Fed pauses (BofA sees Mar 18 or Apr 28 FOMC) and breadth rotates to S&amp;P 493, Quality, Healthcare, Financials, and Industrials, index tracks late-2027 targets (BofA <span className="font-mono tabular-nums">8,200</span>; JPM <span className="font-mono tabular-nums">8,600</span>; GS/MS/Barclays <span className="font-mono tabular-nums">8,700</span>).
                  </li>
                </ul>
              </div>

              {/* EXTENDED BEAR */}
              <div className="rounded-xl border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-white dark:bg-[#111418] p-5 space-y-2.5">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                    Extended Bear Market
                  </h4>
                  <span className="font-mono tabular-nums text-lg font-semibold text-[#BC4128] dark:text-[#E2694A]">
                    25%
                  </span>
                </div>
                <p className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  S&amp;P &le;6,255 (&ge;20% drop) and/or underwater &gt;12&ndash;18 mo
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                  <li>
                    <span className="font-mono tabular-nums">37%</span> of Nasdaq corrections since 1971 became bear markets (Dow Jones Market Data); NDX sits just <span className="font-mono tabular-nums">0.2%</span> above that threshold.
                  </li>
                  <li>
                    Triggered if three dominoes fall: Warsh&apos;s Fed overtightens into spring 2027 (or delivers a <span className="font-mono tabular-nums">50 bps</span> shock); SEC&apos;s Nvidia probe uncovers revenue/circular-financing issues that freeze AI debt &amp; capex; and CCC (<span className="font-mono tabular-nums">1,361 bps</span>)/private-credit (<span className="font-mono tabular-nums">6.2%</span>) stress infects IG (<span className="font-mono tabular-nums">&gt;100 bps</span>) while <span className="font-mono tabular-nums">$5T&ndash;$10T</span> wealth loss drives claims <span className="font-mono tabular-nums">&gt;250K</span>.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: ACTIONABLE INVESTOR PLAYBOOK */}
        <section className="space-y-6">
          <SectionHeader
            kicker="Investor Playbook"
            title="Actionable Playbook for the Common Investor: Retreat or Hold?"
            subtitle="For long-term investors, retreating wholesale to cash after a seven-day liquidation with VIX at 35.89 systematically locks in losses. Rebalance concentration and eliminate leverage instead."
          />

          {/* TWO-COLUMN DICHOTOMY: RETREATING VS STAYING INVESTED */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 text-[#BC4128] dark:text-[#E2694A] mb-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                  The Cost of Panic Retreat
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  <strong>Missing the 10 best days:</strong> JPM AM (20-yr datasets, 2004&ndash;2024 &amp; 2005&ndash;2024) shows missing just the 10 best days slashes annualized returns nearly in half from <span className="font-mono tabular-nums">10.4%&ndash;10.6%</span> (<span className="font-mono tabular-nums">$64,844&ndash;$71,750</span> on $10K) to <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">6.1%&ndash;6.4%</span> (~<span className="font-mono tabular-nums">$32,000&ndash;$32,871</span>)&mdash;and <strong>7 of the 10 best days happened within 15 trading days of the 10 worst days</strong>.
                </li>
                <li>
                  <strong>T-Bill paralysis:</strong> In Schwab&apos;s 2005&ndash;2024 study ($2K/yr), &ldquo;Larry Linger&rdquo; staying in Treasury bills finished with just <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$47,357</span>.
                </li>
                <li>
                  <strong>Behavioral gaps:</strong> Morningstar (Aug 2026) estimated a <span className="font-mono tabular-nums">1.2%/yr</span> U.S. fund gap (<span className="font-mono tabular-nums">14%+</span> in spot crypto ETFs: <span className="font-mono tabular-nums">-5.8%</span> investor vs. <span className="font-mono tabular-nums">+8.5%</span> fund; partly cash-flow mechanics per Fulkerson &amp; Jordan 2026); DALBAR (Apr 2026) logged an <span className="font-mono tabular-nums">848 bps</span> equity gap in 2024 (<span className="font-mono tabular-nums">72 bps</span> in 2025) and <span className="font-mono tabular-nums">489 bps</span> fixed-income gap in 2025.
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30 bg-white dark:bg-[#111418] p-5">
              <div className="flex items-center gap-2 text-[#1D8A70] dark:text-[#3CBF9C] mb-2">
                <Scale className="w-4 h-4 shrink-0" />
                <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-50">
                  The Reward for Staying Invested
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong>Even terrible timing beats cash:</strong> In Schwab&apos;s study, &ldquo;Rosie Rotten&rdquo; investing at each year&apos;s exact market peak still ended with <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">$151,343</span>&mdash;over <strong>3x</strong> T-bills, closely trailing monthly DCA (<span className="font-mono tabular-nums">$166,591</span>) and immediate investing (<span className="font-mono tabular-nums">$170,555</span>).
                </li>
                <li>
                  <strong>Post-correction rebound power:</strong> Measured from market-correction troughs of <span className="font-mono tabular-nums">10%+</span> since 1997, the S&amp;P 500 averaged a <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+32%</span> total return over the following 12 months.
                </li>
                <li>
                  <strong>Better entry multiples:</strong> Automated payroll contributions now purchase S&amp;P 500 forward earnings at ~<span className="font-mono tabular-nums">16.6x&ndash;17.2x</span> rather than January&apos;s <span className="font-mono tabular-nums">22.0x</span>.
                </li>
              </ul>
            </div>
          </div>

          {/* FIVE-STEP DISCIPLINE (NO NUMBERED MARKERS IN HEADINGS) */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] p-5 sm:p-6 space-y-4">
            <h3 className="font-serif text-xl text-zinc-900 dark:text-zinc-50">
              Five-Part Portfolio Discipline for November 2026
            </h3>
            <div className="divide-y divide-zinc-100 dark:divide-zinc-800/80">
              <div className="py-3.5 first:pt-0">
                <h4 className="font-serif text-base text-[#BC4128] dark:text-[#E2694A] mb-1">
                  Eliminate Leverage Immediately (The Only Mandatory Retreat)
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Unwind margin balances, 2x/3x semiconductor or Nasdaq ETFs (~<span className="font-mono tabular-nums">$190B</span> in Q3, <span className="font-mono tabular-nums">43%</span> Nasdaq/chip-linked), and short-dated speculative calls. Unlevered drawdowns recover; margin calls lock in permanent capital loss.
                </p>
              </div>

              <div className="py-3.5">
                <h4 className="font-serif text-base text-zinc-900 dark:text-zinc-50 mb-1">
                  Verify Your Multi-Year Liquidity Buffer
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Keep <span className="font-mono tabular-nums">6&ndash;12</span> months of living expenses&mdash;plus any home down payment, tuition, or retirement withdrawals needed within <span className="font-mono tabular-nums">3&ndash;5</span> years&mdash;outside equities in money markets or T-bills yielding ~<span className="font-mono tabular-nums">3.7%&ndash;4.3%</span>.
                </p>
              </div>

              <div className="py-3.5">
                <h4 className="font-serif text-base text-zinc-900 dark:text-zinc-50 mb-1">
                  Rebalance Hidden AI Concentration Instead of Exiting Equities
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  With just <span className="font-mono tabular-nums">21</span> firms representing half of S&amp;P 500 market cap and households at <span className="font-mono tabular-nums">71%</span> equities / <span className="font-mono tabular-nums">8%</span> bonds, use relief bounces to rotate oversized single-stock AI hardware bets into <strong>Equal Weight (RSP, <span className="font-mono tabular-nums">16.6x</span>)</strong>, Large-Cap Value/Quality, Healthcare, Financials, Industrials, and developed international equities (Europe/Japan). Rebuild bond ballast with ~<span className="font-mono tabular-nums">4.92%</span> Treasuries, ~<span className="font-mono tabular-nums">5.98%</span> high-grade corporates, and agency MBS (Morgan Stanley, JPM AM, BlackRock, PIMCO).
                </p>
              </div>

              <div className="py-3.5">
                <h4 className="font-serif text-base text-zinc-900 dark:text-zinc-50 mb-1">
                  Keep Automated Contributions Running, and Stage Spare Cash Over 3&ndash;6 Months
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Do not pause 401(k) deferrals or monthly buys. Deploy idle dry powder across <span className="font-mono tabular-nums">3&ndash;4</span> scheduled tranches over <span className="font-mono tabular-nums">3&ndash;6</span> months to respect the <span className="font-mono tabular-nums">50%</span> U-shaped base case and <span className="font-mono tabular-nums">82%</span> historical post-VIX-spike retest rate.
                </p>
              </div>

              <div className="py-3.5 last:pb-0">
                <h4 className="font-serif text-base text-zinc-900 dark:text-zinc-50 mb-1">
                  Anchor Any Future Defensive Shift to Objective Macro Signposts
                </h4>
                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  Track the six hard thresholds below over the next <span className="font-mono tabular-nums">90</span> days rather than reacting to intraday headlines.
                </p>
              </div>
            </div>
          </div>

          {/* SIX MACRO SIGNPOSTS TABLE */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#111418] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[780px] text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-50 dark:bg-[#161A20] border-b border-zinc-200 dark:border-zinc-800 text-[11px] font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    <th className="py-3 px-4 font-normal">Macro / Market Signpost</th>
                    <th className="py-3 px-4 font-normal">Current (Nov 20)</th>
                    <th className="py-3 px-4 font-normal text-[#1D8A70] dark:text-[#3CBF9C]">
                      Constructive Zone
                    </th>
                    <th className="py-3 px-4 font-normal text-[#BC4128] dark:text-[#E2694A]">
                      Warning Threshold
                    </th>
                    <th className="py-3 px-4 font-normal">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                  {MACRO_SIGNPOSTS.map((row) => (
                    <tr key={row.signpost} className="align-top">
                      <td className="py-3.5 px-4 font-medium text-zinc-900 dark:text-zinc-100">
                        {row.signpost}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-zinc-800 dark:text-zinc-200">
                        {row.current}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">
                        {row.constructive}
                      </td>
                      <td className="py-3.5 px-4 font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">
                        {row.warning}
                      </td>
                      <td className="py-3.5 px-4 text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {row.why}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* CLOSING CALLOUT */}
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-[#161A20] p-5">
            <p className="text-sm sm:text-base text-zinc-800 dark:text-zinc-200 leading-relaxed">
              Until hard labor data and broad investment-grade or high-yield credit spreads breach those warning thresholds, November 2026 reads as a painful but healthy purge of extreme AI leverage, political complacency, and opaque capex financing inside an expanding U.S. economy. Stay unlevered, diversify into broader equities and <span className="font-mono tabular-nums">5%</span>-yielding high-grade bonds, keep automated contributions running, and let forced mechanical sellers transfer long-term ownership at lower multiples.
            </p>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
