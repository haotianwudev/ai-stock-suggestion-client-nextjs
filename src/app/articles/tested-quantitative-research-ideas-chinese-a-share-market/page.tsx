'use client';

import React, { useState, useId } from 'react';
import {
  Check,
  AlertTriangle,
  TrendingUp,
  ShieldAlert,
  Layers,
  Cpu,
  BookOpen,
  CheckSquare,
} from 'lucide-react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock, InlineMath } from '@/components/articles/math';

/**
 * Glossary definitions sourced strictly from the paper.
 * Used by the accessible hover+focus tooltip component.
 */
const GLOSSARY: Record<string, string> = {
  'CH-3':
    'China three-factor model (Liu, Stambaugh, & Yuan, 2019): excludes the smallest 30% of A-shares (~93% of market cap retained) to strip IPO shell distortions and substitutes earnings-to-price (E/P) for book-to-market.',
  'CH-4':
    'Extends CH-3 by adding PMO (Pessimistic minus Optimistic), a turnover-based sentiment factor tailored to A-share retail participation.',
  PMO: 'Pessimistic minus Optimistic: a turnover-based sentiment factor added to CH-3 to form the CH-4 asset pricing benchmark.',
  ESP: 'Expected Shell Probability: a dynamic filter (Li & Rao, 2022) replacing the static 30% size cutoff to remove reverse-merger shell firms in revised CH-3_R and CH-4_R models.',
  DMA: 'Direct Market Access: leveraged market-neutral swap structures running up to 300% leverage that suffered forced liquidations during the February 2024 micro-cap quake.',
  'T+1':
    'Asymmetric A-share settlement rule prohibiting same-day selling of newly purchased shares, forcing buyers to demand an opening-price discount.',
  IVOL: 'Idiosyncratic Volatility: stock-specific return volatility that persists independently of lottery demand (MAX) in China due to short-sale limits.',
  MAX: 'Lottery-demand proxy capturing extreme positive daily returns; unlike in U.S. equities, MAX does not subsume IVOL in Chinese A-shares.',
  高频因子低频化:
    'High-frequency-to-low-frequency alpha extraction: mining granular footprints from tick-by-tick and 1-minute order flows, then smoothing or aggregating them to forecast 5-day to 20-day excess returns.',
  JinGong:
    'Onshore Chinese sell-side financial engineering ("金工") research desks—such as Huatai, Founder, and Kaiyuan Securities—serving as the closest public proxy to live domestic hedge fund R&D.',
  'Factor Slicing':
    'Kaiyuan Securities framework ("因子切割论") partitioning intraday return, volatility, and volume series by time-of-day, amplitude regimes, or order-size brackets.',
  TGD: 'Time Gravity Deviation ("时间重心偏离"): a Kaiyuan Securities factor that strips out return-structure distortions and event shocks.',
  PortfolioNet:
    'Huatai Securities end-to-end neural portfolio optimization module placed directly atop GRU-based AI price-volume factors.',
  AlphaPool:
    'Reinforcement-learning-guided screening mechanism used to reject redundant factor candidates prior to production.',
  FaVOR:
    'Factor Validation through Observable Reasoning (Aug 2026): decomposes candidate LLM hypotheses into observable distributional statistics (mean, median, q90, kurtosis) before portfolio backtesting.',
  FCM: 'Fuzzy C-Means clustering: groups stocks by 1-minute "smart money" order flow rather than decile sorting, lowering portfolio volatility.',
  PPO: 'Proximal Policy Optimization: reinforcement learning algorithm found to train more stably than Soft Actor-Critic (SAC) when weighting 50 standardized alphas.',
};

interface TermProps {
  /** Key in the GLOSSARY dictionary */
  id: keyof typeof GLOSSARY;
  /** Visible inline label */
  children: React.ReactNode;
}

/**
 * Accessible inline jargon tooltip.
 * Supports hover, keyboard focus (tabIndex={0}), and tap-to-toggle on touch devices.
 */
function Term({ id, children }: TermProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const definition = GLOSSARY[id];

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
        className="cursor-help border-b border-dashed border-[#A8672E]/70 dark:border-[#D08F52]/70 text-stone-900 dark:text-stone-100 hover:text-[#A8672E] dark:hover:text-[#D08F52] focus:outline-none focus:ring-1 focus:ring-[#A8672E] dark:focus:ring-[#D08F52] rounded-sm transition-colors"
      >
        {children}
      </span>
      {open && definition && (
        <span
          id={tooltipId}
          role="tooltip"
          className="absolute z-30 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 sm:w-72 max-w-[85vw] p-3 rounded-lg shadow-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-stone-900 text-xs leading-relaxed font-sans font-normal text-stone-700 dark:text-stone-200 pointer-events-none"
        >
          <span className="block font-semibold text-[#A8672E] dark:text-[#D08F52] mb-1">
            {id}
          </span>
          {definition}
        </span>
      )}
    </span>
  );
}

/**
 * Regulatory milestones table data (2023–2026).
 */
const REGULATORY_MILESTONES = [
  {
    date: 'Aug 28, 2023',
    milestone: 'Stamp duty halved',
    constraint: 'Securities transaction stamp tax cut from 0.1% to 0.05%',
    implication:
      'Lowers baseline drag on weekly/bi-weekly turnover, partially offsetting HFT fee surcharges',
    tone: 'positive' as const,
  },
  {
    date: 'Jan–Jul 2024',
    milestone: 'Securities lending & relending curbed',
    constraint:
      'Restricted share lending suspended (Jan 29); new lending halted (Feb 6, balance fell 24% to RMB 63.7B, or 0.1% of float); relending suspended (Jul 11)',
    implication:
      'Limits scalable single-stock shorting; neutral strategies rely on index futures and absorb basis-swing risk',
    tone: 'negative' as const,
  },
  {
    date: 'Oct 8, 2024',
    milestone: 'CSRC Programme Trading Rules (Trial)',
    constraint:
      'Pre-trade reporting required for capital, leverage, strategy, and software; material changes due within 5 trading days',
    implication:
      'Validates legality of programme trading while institutionalizing strategy-drift oversight',
    tone: 'neutral' as const,
  },
  {
    date: 'Jul 7, 2025',
    milestone: 'SSE / SZSE Implementation Rules',
    constraint:
      'HFT defined as >300 declarations/cancellations per second or >20,000 per day per single account; differentiated fees & abnormal-order monitoring',
    implication:
      'Penalizes quote-stuffing and low-fill message churn; favors smoothed weekly/monthly alpha',
    tone: 'negative' as const,
  },
  {
    date: 'Oct 9, 2025',
    milestone: 'CSRC Futures Programme Trading Rules (Trial)',
    constraint:
      'Extends programme-trading reporting and abnormal-order rules to futures; reaffirms DMA/colocation for futures with broker risk duties',
    implication:
      'Futures remain viable for CTA and hedging, though dense short-window order bursts face scrutiny',
    tone: 'neutral' as const,
  },
  {
    date: 'Jan 12, 2026',
    milestone: 'Stock Connect Guidance (SSE No. 2 / SZSE No. 3)',
    constraint:
      'Aligns offshore Northbound Stock Connect quants with domestic HFT thresholds, reporting templates, and differentiated fee tiers',
    implication:
      'Eliminates regulatory arbitrage between Stock Connect and onshore WFOE/QFI channels',
    tone: 'neutral' as const,
  },
  {
    date: 'Dec 2026 (Proposed)',
    milestone: 'Non-public information penalty rules',
    constraint:
      'Draft rules standardizing penalties for trading on non-public info, including quant trading (17 CSRC "rat trading" cases each in 2024 & 2025 vs. 5 in 2023)',
    implication:
      'Raises legal scrutiny around alternative-data provenance and internal information walls',
    tone: 'negative' as const,
  },
];

/**
 * Five empirically tested A-share anomalies.
 */
const TESTED_ANOMALIES = [
  {
    name: 'T+1 Negative Overnight Return Overlay',
    mechanism:
      'T+1 bans same-day selling of newly bought shares, forcing buyers to demand an opening-price discount; disappears in China bonds, futures, and B-shares.',
    evidence:
      'Qiao & Dam (2020): mean overnight returns of -0.124% and -0.045% across regimes; T+1 discount drives 5.02%–10.04% of overnight variance.',
    caveats:
      'High turnover erodes standalone alpha; Quantpedia recommends deploying strictly as an entry/exit execution timing overlay on slower strategies.',
  },
  {
    name: 'IVOL Conditioned on Lottery (MAX) Demand',
    mechanism:
      'Unlike U.S. equities where MAX subsumes IVOL, both persist independently in China due to retail lottery preferences and short-sale limits.',
    evidence:
      '2025 NYU Shanghai thesis (1995–2024): value-weighted IVOL (Low-minus-High) rises from 0.25% (t=0.37) to 2.27% (t=7.82) across MAX quintiles; open-access study reports high-MAX averaging 9.98% vs. 2.52%.',
    caveats:
      'Standalone low-beta appears largely contemporaneous rather than predictive; double-sort IVOL with MAX and monitor drawdowns during risk-on tech rallies.',
  },
  {
    name: 'Arbitrage-Constrained Asset Growth',
    mechanism:
      'Retail optimism inflates fast-expanding firms; short-sale frictions delay correction until subsequent earnings disappoint.',
    evidence:
      '2013–2023 A-share empirical study (ResearchGate): negative AGR-return link reverses around earnings windows, far stronger in High-IVOL stocks.',
    caveats:
      'Most usable as a negative screen / underweight signal in index-enhanced long-only portfolios given shorting bans.',
  },
  {
    name: 'Adapted Momentum (CH-MOM & Stable Turnover)',
    mechanism:
      'Pure 12-1 price momentum historically underperforms in A-shares due to retail overreaction; conditioning on turnover stability or volatility isolates institutional drift.',
    evidence:
      '2019–2024 study evaluates turnover- and IVOL-enhanced momentum on CSI 300 & CSI 1000; SUFE CH-MOM framework extracts missing China momentum.',
    caveats:
      'Specific out-of-sample Sharpe figures were not available in the summarized snippets; verify net of turnover before deployment.',
  },
  {
    name: '1-Minute "Smart Money" Flow + FCM Clustering',
    mechanism:
      'Informed institutions submit aggressive market orders at favorable intraday prices; Amihud-style 1-min bar trackers detect informed buying (lower SMART score).',
    evidence:
      '1999–2019 1-min A-share study: Fuzzy C-Means (FCM) clustering outperformed quantile sorting with an annual Sharpe ratio of 1.169; large net trades earn excess returns.',
    caveats:
      'Clustering lowers portfolio volatility vs. decile sorting; older sample window (through 2019) requires re-testing against post-2023 tick-ML crowding.',
  },
];

/**
 * Curated practitioner ecosystem sources with filterable categories.
 */
type ResourceCategory =
  | 'All'
  | 'Academic & Preprints'
  | 'Sell-Side JinGong'
  | 'Open-Source & Blogs'
  | 'YouTube';

const ECOSYSTEM_SOURCES: {
  category: Exclude<ResourceCategory, 'All'>;
  label: string;
  sources: string;
  value: string;
  caveats: string;
}[] = [
  {
    category: 'Academic & Preprints',
    label: 'Peer-Reviewed Journals',
    sources:
      'Pacific-Basin Finance Journal, Economic Modelling, Management Science, Journal of Empirical Finance',
    value:
      'Rigorous asset pricing baselines (CH-3/CH-4 pre-registered tests, 469-anomaly multiple-testing hurdles, cross-regime comparisons).',
    caveats:
      '1–3 year publication lag; monthly anomalies are frequently well known onshore.',
  },
  {
    category: 'Academic & Preprints',
    label: 'Preprint & Paper Trackers',
    sources: 'arXiv (q-fin.PM, q-fin.ST, q-fin.CP); QuantDock (quantdock.com)',
    value:
      '2025–2026 LLM agent miners (FaVOR, RD-Agent-Quant, Auto-Alpha), RL weighting, and curated SSRN China quant papers (updated through Dec 2026).',
    caveats:
      'Unrefereed; benchmark rigorously against Qlib Alpha158 and verify net-of-cost assumptions.',
  },
  {
    category: 'Sell-Side JinGong',
    label: 'Chinese Sell-Side "JinGong"',
    sources:
      'Huatai Securities (AI Series, PortfolioNet); Founder Securities (16 Price-Volume & Expectation factors); Kaiyuan Securities (Wei Jianrong — Factor Slicing, TGD, Northbound rotation)',
    value:
      'Closest publicly available proxy to live onshore quant fund R&D—tick-level Transformers, behavioral slicing, and live 2026 weekly/monthly tracking.',
    caveats:
      'Published in Chinese (BigQuant, Sina Finance, Eastmoney, Hibor); sell-side factor backtests often omit trading fees.',
  },
  {
    category: 'Open-Source & Blogs',
    label: 'Open-Source Code & Data',
    sources: 'Microsoft Qlib & RD-Agent (GitHub); Baostock; quant-field-notes (GitHub)',
    value:
      'Standardized CSI 300/500 backtest harnesses, Alpha158/Alpha360 baselines, automated factor-mining pipelines, and A-share anomaly replication postmortems.',
    caveats:
      'Default Qlib forward-return labels must be audited for A-share limit-up/down tradability constraints.',
  },
  {
    category: 'Open-Source & Blogs',
    label: 'Practitioner Blogs & Portals',
    sources:
      'Quantpedia; Premia Partners / Rayliant Insights (Dr. Phillip Wool); QuantSeeker (Substack); Waylandz Quant Book; BigQuant; Zhihu / Zhida',
    value:
      'Translates academic A-share papers into rules, tracks live 2026 style rotations, curates ML factor notes, documents 2024–2026 quant blowups, and aggregates sell-side wikis.',
    caveats:
      'Secondary syntheses; verify raw statistics against primary papers and exchange rules.',
  },
  {
    category: 'YouTube',
    label: 'YouTube Channels',
    sources:
      'Quantopian (@Quantopianvideos — Quant Radio); Quantpedia (@Quantpedia); CICC Official (@ciccofficial)',
    value:
      'Conceptual video explainers of SUFE CH-MOM ("Finding the Missing Momentum in China"), China strategy summaries, and CICC panels on cross-border HK/A-share AI workflows.',
    caveats:
      'Thin alpha depth: no institutional-grade English channel devoted primarily to A-share cross-sectional alpha; avoid retail forecast channels or simplistic offshore FXI clips.',
  },
];

/**
 * Interactive implementation checklist items (unnumbered).
 */
const CHECKLIST_ITEMS = [
  {
    id: 'universe',
    title: 'Enforce China-Specific Universe and Shell Hygiene',
    details: [
      'Exclude ST/*ST special-treatment stocks, IPOs listed <6 months, and suspended or next-day limit-up/limit-down locked shares.',
      'Evaluate cross-sectional alpha against CH-3/CH-4 (excluding smallest 30% of market cap or high-ESP shells) rather than unmodified U.S. Fama-French models.',
    ],
  },
  {
    id: 'shorting',
    title: 'Model Realistic Shorting Constraints and Futures Basis Risk',
    details: [
      'With onshore securities lending and relending suspended since 2024, test every factor as an index-enhanced long-only book (CSI 300, CSI 500, or CSI 1000).',
      'For market-neutral designs, stress-test index-futures basis inversions comparable to the October 2024 "924" stimulus surge.',
    ],
  },
  {
    id: 'hft',
    title: 'Design for HFT Order-Rate Caps and Staggered Turnover',
    details: [
      'Keep single-account order declarations/cancellations safely below >300/sec or >20,000/day (enforced equally on Northbound Stock Connect).',
      'Adopt 5-path staggered weekly rebalancing (Huatai style) or monthly smoothing (Founder style), charge ≥0.05% stamp duty plus slippage, and apply T+1 overnight-discount effects strictly as an execution timing overlay.',
    ],
  },
  {
    id: 'style',
    title: 'Constrain Style Drift and Track Cross-Factor Correlation Regimes',
    details: [
      'Impose explicit size and industry deviation limits against the stated benchmark to prevent February 2024-style micro-cap drift.',
      'Monitor rolling correlations among momentum, liquidity, and volatility factors; blend fundamental anchors (e.g., Expectation Inertia) with orthogonalized microstructure signals to cushion thematic whipsaws like Q2–July 2026.',
    ],
  },
  {
    id: 'pit',
    title: 'Prevent Point-in-Time and LLM Look-Ahead Leakage',
    details: [
      'Align annual accounting data strictly to China’s April 30 mandatory annual-report filing deadline.',
      'Audit model pretraining cutoffs rigorously for LLM-generated factors and DeepSeek/BERT Guba sentiment models to prevent historical data contamination.',
    ],
  },
  {
    id: 'validation',
    title: 'Require Distributional Validation Above Multiple-Testing Hurdles',
    details: [
      'Demand candidate factors clear both the A-share multiple-testing hurdle (t-statistic > 2.85) and Qlib’s Alpha158 baseline on identical chronological splits and forward-return labels.',
      'Run FaVOR-style distributional checks—verifying monotonic tail and kurtosis behavior matching the economic hypothesis—before live capital allocation.',
    ],
  },
];

export default function ArticlePage() {
  const [selectedCategory, setSelectedCategory] = useState<ResourceCategory>('All');
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});

  const toggleChecklist = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;

  const filteredSources =
    selectedCategory === 'All'
      ? ECOSYSTEM_SOURCES
      : ECOSYSTEM_SOURCES.filter((item) => item.category === selectedCategory);

  return (
    <ArticleFrame slug="tested-quantitative-research-ideas-chinese-a-share-market">
      <div className="space-y-12 sm:space-y-14 text-stone-800 dark:text-stone-200 font-sans antialiased selection:bg-[#A8672E]/20 dark:selection:bg-[#D08F52]/30">
        {/* Executive Summary: Stat Row, Key Takeaways & Market Dichotomy */}
        <section className="space-y-6 border-b border-stone-200 dark:border-stone-800 pb-10">
          {/* Compact Stat Row (4 standout figures from the paper) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                22.25%
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                CSI 500 net excess return (<span className="font-mono tabular-nums">IR 1.53</span>) via{' '}
                <Term id="FaVOR">FaVOR</Term> LLM factors vs.{' '}
                <span className="font-mono tabular-nums">11.23%</span> on S&amp;P 500
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#BC4128] dark:text-[#E2694A]">
                37 / 469
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                Only <span className="font-mono tabular-nums">8%</span> of tested anomalies survive{' '}
                <Term id="CH-3">CH-3</Term> adjustment at the{' '}
                <span className="font-mono tabular-nums">t &gt; 2.85</span> hurdle
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#A8672E] dark:text-[#D08F52]">
                &gt;300/s
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                CSRC HFT cap (or <span className="font-mono tabular-nums">&gt;20,000/day</span> per
                account), enforced onshore &amp; on Stock Connect
              </div>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800">
              <div className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
                ~71
              </div>
              <div className="text-xs text-stone-600 dark:text-stone-400 mt-1 leading-snug">
                Onshore quant managers <span className="font-mono tabular-nums">&gt;RMB 10B</span> AUM
                (Apr 2026), averaging <span className="font-mono tabular-nums">~33%</span> in 2025
              </div>
            </div>
          </div>

          {/* Key Takeaways Bulleted Card */}
          <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
            <h2 className="font-serif text-lg font-normal text-stone-900 dark:text-stone-100">
              Key Research Takeaways
            </h2>
            <ul className="space-y-2.5 text-sm sm:text-base text-stone-700 dark:text-stone-300 list-disc pl-5 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  Four highest-conviction alpha pillars:
                </strong>{' '}
                China-specific asset pricing (<Term id="CH-3">CH-3</Term>/<Term id="CH-4">CH-4</Term>),{' '}
                <Term id="高频因子低频化">high-frequency-to-low-frequency</Term> microstructure slicing,
                tick-level hierarchical Transformers + end-to-end neural optimization, and closed-loop LLM
                multi-agent factor discovery with distributional validation.
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  What stopped working:
                </strong>{' '}
                Unhedged micro-cap drift, leveraged <Term id="DMA">DMA</Term> neutral swaps, and
                high-message-rate order churn became unviable after three major 2024&ndash;2026 drawdowns
                and codified HFT/short-sale curbs.
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  Source weighting matters:
                </strong>{' '}
                Peer-reviewed journals supply clean statistical baselines; arXiv{' '}
                <span className="font-mono text-xs sm:text-sm">q-fin</span> preprints on Microsoft Qlib
                anchor ML benchmarks; onshore <Term id="JinGong">JinGong</Term> brokerage reports reflect
                live domestic workflows (though often gross of fees); English YouTube coverage is thin and
                strictly conceptual.
              </li>
            </ul>
          </div>

          {/* Dichotomy Card: China A-Shares vs. U.S. Equities */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                  aria-hidden="true"
                />
                <span>Chinese A-Shares (CSI 500)</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  Annual share turnover averages{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    6.53x
                  </span>{' '}
                  across a 20-year Tsinghua PBCSF sample.
                </li>
                <li>
                  Persistent retail participation, asymmetric <Term id="T+1">T+1</Term> settlement, daily
                  price limits, and binding short-sale curbs keep cross-sectional anomalies wide.
                </li>
                <li>
                  Identical Qlib <Term id="FaVOR">FaVOR</Term> LLM harness delivered{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    22.25%
                  </span>{' '}
                  net excess return (<span className="font-mono tabular-nums">IR 1.53</span>).
                </li>
              </ul>
            </div>
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-stone-400 dark:bg-stone-500"
                  aria-hidden="true"
                />
                <span>U.S. Equities (S&amp;P 500 Benchmark)</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                <li>
                  Annual share turnover averages{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    2.38x
                  </span>{' '}
                  over the same 20-year comparison window.
                </li>
                <li>
                  Deeper institutional share, T+1/intraday shorting availability, and no daily price-limit
                  bands compress cross-sectional dispersion.
                </li>
                <li>
                  Identical Qlib <Term id="FaVOR">FaVOR</Term> LLM harness delivered{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    11.23%
                  </span>{' '}
                  net excess return (<span className="font-mono tabular-nums">IR 1.13</span>)&mdash;roughly
                  half the CSI 500 capture.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Inline Infographic Slot */}
        <InfographicSlot alt="Tested Quantitative Research Ideas from the Chinese A-Share Market" />

        {/* Section: Operating Regime */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              The 2024&ndash;2026 Operating Regime: Stress Events, Crowding, and Regulatory Guardrails
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Historical A-share backtests must be stress-tested against three drawdown episodes and
              statutory caps on order rates and short selling that crystallized between early 2024 and late
              2026.
            </p>
          </div>

          {/* Three Stress Events Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  Feb 2024
                </span>
                <AlertTriangle className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                Micro-Cap &amp; DMA Quant Quake
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  CSI 500-benchmarked funds drifted heavily into illiquid CSI 2000 and micro-cap names.
                </li>
                <li>
                  State-backed large-cap ETF buying plus &ldquo;snowball&rdquo; knock-ins dried up
                  micro-cap liquidity; <Term id="DMA">DMA</Term> books at up to{' '}
                  <span className="font-mono tabular-nums">300%</span> leverage faced forced liquidation
                  until Central Huijin bought CSI 2000 ETFs on Feb 8.
                </li>
                <li>
                  On Feb 19, Lingjun sold <span className="font-mono tabular-nums">RMB 2.567B</span> (
                  <span className="font-mono tabular-nums">$360M</span>) in the opening minute, drawing a
                  3-day suspension and accelerating formal rulemaking.
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  Oct 2024
                </span>
                <ShieldAlert className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                &ldquo;924&rdquo; Stimulus Basis Squeeze
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  Explosive stimulus rallies and an exchange trading glitch overwhelmed order routing.
                </li>
                <li>
                  Index futures flipped to a steep premium, severely damaging short hedge legs of
                  market-neutral books.
                </li>
                <li>
                  Industry trackers credit the episode with pushing flagship manager High-Flyer out of
                  market-neutral products altogether.
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  Jul 2026
                </span>
                <TrendingUp className="w-4 h-4 text-[#BC4128] dark:text-[#E2694A]" />
              </div>
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                AI-Factor Correlation Shock
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  Autonomous ML models drifted into tech exposures during H1 2026; a global AI sell-off
                  handed long-only quant funds an average{' '}
                  <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-17%</span>{' '}
                  drop.
                </li>
                <li>
                  Surging cross-correlations among momentum, liquidity, and volatility briefly erased
                  multi-factor diversification.
                </li>
                <li>
                  A cohort of <span className="font-mono tabular-nums">692</span> quant hedge funds snapped
                  back{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+9.1%</span>{' '}
                  in the week ended Aug 7, 2026.
                </li>
              </ul>
            </div>
          </div>

          {/* Regulatory Milestones Table */}
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between">
              <h3 className="font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                CSRC &amp; Exchange Regulatory Guardrails
              </h3>
              <span className="text-xs font-mono text-stone-500 dark:text-stone-400">
                Onshore &amp; Stock Connect
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4 whitespace-nowrap">Effective Date</th>
                    <th className="py-3 px-4">Regulatory Milestone</th>
                    <th className="py-3 px-4">Core Constraint / Threshold</th>
                    <th className="py-3 px-4">Strategy Implication</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {REGULATORY_MILESTONES.map((row) => (
                    <tr
                      key={row.milestone}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-mono tabular-nums text-xs whitespace-nowrap text-stone-600 dark:text-stone-400">
                        {row.date}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-stone-900 dark:text-stone-100">
                        <span
                          className={
                            row.tone === 'positive'
                              ? 'text-[#1D8A70] dark:text-[#3CBF9C]'
                              : row.tone === 'negative'
                                ? 'text-[#BC4128] dark:text-[#E2694A]'
                                : 'text-stone-900 dark:text-stone-100'
                          }
                        >
                          {row.milestone}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed">
                        {row.constraint}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed">
                        {row.implication}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Institutional Capital Return Callout */}
          <div className="p-4 sm:p-5 rounded-xl bg-stone-100/80 dark:bg-stone-900/70 border border-stone-200 dark:border-stone-800">
            <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-5 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  Global allocator rebound (BNP Paribas, Feb 2026):
                </strong>{' '}
                <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">9%</span>{' '}
                invested in China-focused hedge funds in 2025 and{' '}
                <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">14%</span>{' '}
                planned to allocate in 2026, reversing a{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">42%</span> net
                reduction in 2023.
              </li>
              <li>
                <strong className="font-semibold text-stone-900 dark:text-stone-100">
                  Onshore scale (Waylandz Quant Book):
                </strong>{' '}
                Managers above <span className="font-mono tabular-nums">RMB 5B</span> collectively oversaw
                more than{' '}
                <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                  RMB 1.8 trillion
                </span>{' '}
                by Q1 2026; <span className="font-mono tabular-nums">RMB 10B+</span> quants rose from{' '}
                <span className="font-mono tabular-nums">55</span> (end-2025) to{' '}
                <span className="font-mono tabular-nums">~71</span> (Apr 2026), outnumbering discretionary
                peers since Jul 2025.
              </li>
            </ul>
          </div>
        </section>

        {/* Section: Structural Asset Pricing & Anomalies */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              Structural Asset Pricing and Anomalies That Survive Multiple Testing
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Porting U.S. Fama-French factors onto A-shares introduces severe measurement error from IPO
              reverse-merger &ldquo;shells,&rdquo; making local factor construction and steep
              multiple-testing hurdles mandatory.
            </p>
          </div>

          {/* Asset Pricing Benchmarks Bulleted Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                China-Specific Factor Models
              </h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <Term id="CH-3">CH-3</Term> &amp; <Term id="CH-4">CH-4</Term> (LSY 2019): exclude
                  smallest <span className="font-mono tabular-nums">30%</span> of A-shares (~
                  <span className="font-mono tabular-nums">93%</span> of market cap retained), swap E/P for
                  B/M, and add <Term id="PMO">PMO</Term> sentiment. Pre-registered{' '}
                  <em>Pacific-Basin Finance Journal</em> (2025/2026) confirms every LSY factor adds
                  incremental explanatory power.
                </li>
                <li>
                  Dynamic shell filtering (<Term id="ESP">ESP</Term>): Li &amp; Rao (
                  <em>Economic Modelling</em>) replace the static 30% cutoff with Expected Shell
                  Probability to form <span className="font-mono text-xs">CH-3_R</span> and{' '}
                  <span className="font-mono text-xs">CH-4_R</span> under registration-based IPOs.
                </li>
                <li>
                  Investor-clientele PCA (Jul 2003 &ndash; Dec 2025): first 3 principal components of 10
                  investor-holdings factors explain{' '}
                  <span className="font-mono tabular-nums font-semibold text-stone-900 dark:text-stone-100">
                    78.9%
                  </span>{' '}
                  of total variance (PC1 <span className="font-mono tabular-nums">39.8%</span>, PC2{' '}
                  <span className="font-mono tabular-nums">22.8%</span>, PC3{' '}
                  <span className="font-mono tabular-nums">16.3%</span>).
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                Multiple-Testing Attrition &amp; Crowding
              </h3>
              <ul className="space-y-2 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#BC4128] dark:marker:text-[#E2694A]">
                <li>
                  Tsinghua PBCSF / <em>Management Science</em> replicated{' '}
                  <span className="font-mono tabular-nums">469</span> anomalies (mainboard breakpoints,
                  value-weighted) using a multiple-testing hurdle of{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#BC4128] dark:text-[#E2694A]">
                    t &gt; 2.85
                  </span>{' '}
                  (<span className="font-mono tabular-nums">5%</span> Type I,{' '}
                  <span className="font-mono tabular-nums">6%</span> Type II,{' '}
                  <span className="font-mono tabular-nums">19%</span> odds ratio).
                </li>
                <li>
                  Survival funnel: <span className="font-mono tabular-nums">104</span> significant raw
                  &rarr; <span className="font-mono tabular-nums">103</span> CAPM-adjusted &rarr; only{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#BC4128] dark:text-[#E2694A]">
                    37 (8%)
                  </span>{' '}
                  retain significant alpha after <Term id="CH-3">CH-3</Term>.
                </li>
                <li>
                  Post-discovery crowding: A-share anomaly returns shrink measurably in stocks with higher
                  quant fund ownership.
                </li>
              </ul>
            </div>
          </div>

          {/* Five Tested Anomalies Table */}
          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-stone-200 dark:border-stone-800">
              <h3 className="font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                Five Practical A-Share Structural &amp; Behavioral Anomalies
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4">Tested Idea</th>
                    <th className="py-3 px-4">A-Share Mechanism</th>
                    <th className="py-3 px-4">Quantitative Evidence</th>
                    <th className="py-3 px-4">Implementation &amp; Caveats</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {TESTED_ANOMALIES.map((item) => (
                    <tr
                      key={item.name}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-semibold text-stone-900 dark:text-stone-100 min-w-[11rem]">
                        {item.name}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed min-w-[14rem]">
                        {item.mechanism}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed font-mono tabular-nums text-xs min-w-[15rem]">
                        {item.evidence}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed min-w-[14rem]">
                        {item.caveats}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section: JinGong & Deep Learning Pipelines */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              High-Frequency-to-Low-Frequency (&ldquo;JinGong&rdquo;) and Deep Learning Pipelines
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Because HFT caps penalize <span className="font-mono tabular-nums">&gt;300</span>{' '}
              messages/sec and stamp duty levies <span className="font-mono tabular-nums">0.05%</span> per
              trade, onshore <Term id="JinGong">JinGong</Term> teams pioneered{' '}
              <Term id="高频因子低频化">高频因子低频化</Term>&mdash;extracting tick/1-minute footprints to
              forecast <span className="font-mono tabular-nums">5</span>- to{' '}
              <span className="font-mono tabular-nums">20</span>-day cross-sectional returns.
            </p>
          </div>

          {/* Two-Column Comparison: Interpretable Behavioral Slicing vs. Tick-Level Deep Learning */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Left Column: Interpretable Track */}
            <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                  aria-hidden="true"
                />
                <Layers className="w-4 h-4" />
                <span>Interpretable Track &middot; Behavioral Slicing</span>
              </div>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100">
                Founder &amp; Kaiyuan Securities Libraries
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Founder 16 Price-Volume Factors (Mar 2026 report, 2013&ndash;2025):
                  </strong>{' '}
                  <span className="font-mono tabular-nums">15</span> minute-level +{' '}
                  <span className="font-mono tabular-nums">1</span> daily (&ldquo;Team&rsquo;s
                  Coin&rdquo;), smoothed monthly across non-ST/non-BSE stocks listed{' '}
                  <span className="font-mono tabular-nums">&ge;6</span> months. Every factor individually
                  reported{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    |monthly RankICIR| &gt; 3.5
                  </span>
                  .
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Behavioral primitives:
                  </strong>{' '}
                  Volume surges (&ldquo;Moderate Risk-Taking&rdquo;), volume tides (&ldquo;Complete
                  Tide&rdquo;), vol-of-vol ambiguity aversion (&ldquo;Clouds Dispersing&rdquo;), salience
                  distortion (&ldquo;Panic at Every Sound&rdquo;), post-large-order follow-through
                  (&ldquo;Waiting for Salvation&rdquo;), liquidity elasticity
                  (&ldquo;Undercurrents&rdquo;), and periodicity (&ldquo;Constant Dripping&rdquo;).
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Fundamental anchors:
                  </strong>{' '}
                  Paired with &ldquo;Real Insight&rdquo; and &ldquo;Expectation Inertia&rdquo; (steady
                  net-value growth without major drawdowns).
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Kaiyuan <Term id="Factor Slicing">Factor Slicing</Term> (Wei Jianrong):
                  </strong>{' '}
                  Partitions intraday series by retail morning vs. institutional afternoon sessions,
                  amplitude, or order size. Releases include <Term id="TGD">TGD</Term> (monthly RankIC{' '}
                  <span className="font-mono tabular-nums">~0.10</span>), Northbound flow vs. holdings
                  rotation, &ldquo;chasing-and-panic&rdquo; detectors, and Broker Golden Stocks (
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+8.7%</span>{' '}
                  excess over CSI 500 in H1 2025;{' '}
                  <span className="font-mono tabular-nums">5.4%</span> absolute in Jun 2025).
                </li>
              </ul>
            </div>

            {/* Right Column: Deep Learning Track */}
            <div className="p-5 sm:p-6 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-[#1D8A70] dark:bg-[#3CBF9C]"
                  aria-hidden="true"
                />
                <Cpu className="w-4 h-4" />
                <span>Deep Learning Track &middot; Tick Transformers &amp; Neural Opt</span>
              </div>
              <h3 className="font-serif text-xl text-stone-900 dark:text-stone-100">
                Huatai AI Series 93 &amp; PortfolioNet
              </h3>
              <ul className="space-y-2.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Dual-Branch Tick Transformers (Jul&ndash;Aug 2025):
                  </strong>{' '}
                  <span className="font-mono tabular-nums">40</span>-day lookback targeting{' '}
                  <span className="font-mono tabular-nums">10</span>-day excess returns (averaged across{' '}
                  <span className="font-mono tabular-nums">3</span> random seeds):
                  <ul className="mt-1.5 space-y-1 list-disc pl-4 text-xs sm:text-sm text-stone-600 dark:text-stone-400">
                    <li>
                      <em>Multi-Bar Capital Flow Branch:</em> 8x 30-min Timebars, Tickbars, and Volumebars
                      fed into a 2-layer Hierarchical Attention Transformer.
                    </li>
                    <li>
                      <em>Event-Driven Branch:</em> Large orders, intraday tops, and intraday bottoms via
                      temporal + cross-event attention.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    CSI 1000 Enhanced fusion (Jan 2017&ndash;Jun 2025):
                  </strong>{' '}
                  <span className="font-mono tabular-nums font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">
                    19.92%
                  </span>{' '}
                  annualized excess return (<span className="font-mono tabular-nums">IR 4.04</span>) with 5
                  staggered daily rebalancing paths. <em>Caveat:</em> All-A RankIC tests excluded
                  transaction costs; CSI 300/500 excess returns were omitted.
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    <Term id="PortfolioNet">PortfolioNet</Term> (Oct 2024):
                  </strong>{' '}
                  End-to-end neural optimizer atop GRU factors lifted annualized excess returns by{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+3.70%</span>{' '}
                  (CSI 300) and{' '}
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">+5.92%</span>{' '}
                  (CSI 1000) over Nov 2020&ndash;Sep 2024; 2024 YTD gains hit{' '}
                  <span className="font-mono tabular-nums">+2.85%</span> (CSI 300),{' '}
                  <span className="font-mono tabular-nums">+9.55%</span> (CSI 500), and{' '}
                  <span className="font-mono tabular-nums">+7.40%</span> (CSI 1000).
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Modernized GP &amp; <Term id="AlphaPool">AlphaPool</Term>:
                  </strong>{' '}
                  GPU multi-objective search paired with RL-guided redundancy screening; Apr 2026 update
                  confirmed minute-level auxiliary features boosted CSI 1000 DL performance.
                </li>
              </ul>
            </div>
          </div>

          {/* Live 2026 Reality Check: Two-Column Dichotomy Cards */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-normal text-stone-900 dark:text-stone-100">
              Live 2026 Reality Check: Index Dispersion and Style Reversal
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Q1 2026 Long-Short vs Long-Only */}
              <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                  <span
                    className="inline-block w-2 h-2 rounded-full bg-[#A8672E] dark:bg-[#D08F52]"
                    aria-hidden="true"
                  />
                  <span>Q1 2026 (Through Mar 20) &middot; Founder Tracking</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">Decile Long-Short</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C] mt-0.5">
                      +5.24%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">Long-Only Excess</div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                      +0.92%
                    </div>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                  <li>
                    Index dispersion: CSI 300 Enhanced{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">
                      +3.09%
                    </span>{' '}
                    and CSI 2000 Enhanced{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">
                      +2.54%
                    </span>{' '}
                    vs. CSI 500{' '}
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">
                      -0.26%
                    </span>{' '}
                    and CSI 1000{' '}
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">
                      -0.03%
                    </span>
                    .
                  </li>
                  <li>
                    Fundamental lead: Expectation Inertia posted{' '}
                    <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">
                      +3.62%
                    </span>{' '}
                    YTD (<span className="font-mono tabular-nums">+17.33%</span> trailing 12M), alongside
                    Analyst Expectation Adjustment (<span className="font-mono tabular-nums">+3.82%</span>)
                    and Market Cap (<span className="font-mono tabular-nums">+3.87%</span>).
                  </li>
                </ul>
              </div>

              {/* Q2 2026 Style Reversal */}
              <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  <span
                    className="inline-block w-2 h-2 rounded-sm bg-[#BC4128] dark:bg-[#E2694A]"
                    aria-hidden="true"
                  />
                  <span>Q2 2026 &middot; Premia / Rayliant Style Reversal (30.2pp Spread)</span>
                </div>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      New Economic Engine (Growth/IT)
                    </div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C] mt-0.5">
                      +18.9%
                    </div>
                  </div>
                  <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                    <div className="text-xs text-stone-500 dark:text-stone-400">
                      Bedrock Economy (Value/Low-Risk)
                    </div>
                    <div className="font-mono tabular-nums text-xl font-semibold text-[#BC4128] dark:text-[#E2694A] mt-0.5">
                      -11.3%
                    </div>
                  </div>
                </div>
                <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                  <li>
                    Driven by AI compute enthusiasm (CSI 300 gained{' '}
                    <span className="font-mono tabular-nums">+12.8%</span> in CNY over the same quarter;
                    Dividend, Quality, and Momentum were not reported).
                  </li>
                  <li>
                    This Q2 tech rally directly preceded the July 2026 AI sell-off (
                    <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">-17%</span>{' '}
                    avg quant drop), underscoring the risk of unconstrained sector beta.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Section: LLM Factor Mining & RL */}
        <section className="space-y-6">
          <div className="space-y-2">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
              LLM-Driven Factor Mining, Multi-Agent Validation, and Reinforcement Learning
            </h2>
            <p className="text-sm sm:text-base text-stone-600 dark:text-stone-400">
              Open-source arXiv <span className="font-mono text-xs sm:text-sm">q-fin</span> research on
              Microsoft Qlib pivoted from brute-force symbolic search toward closed-loop LLM multi-agent
              discovery with observable distributional validation.
            </p>
          </div>

          {/* Two-Column Comparison: Symbolic Search vs Closed-Loop LLM Multi-Agent */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                <span
                  className="inline-block w-2 h-2 rounded-sm bg-stone-400 dark:bg-stone-500"
                  aria-hidden="true"
                />
                <span>Prior Generation &middot; Symbolic &amp; Early RL Search</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                <li>
                  Genetic Programming, <em>AlphaGen</em>, and <em>AlphaForge</em> relied on brute-force
                  formula search.
                </li>
                <li>
                  Vulnerable to plausible-sounding expressions that clear in-sample IC screens by chance
                  without measuring the hypothesized market state.
                </li>
              </ul>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <span
                  className="inline-block w-2 h-2 rounded-full bg-[#1D8A70] dark:bg-[#3CBF9C]"
                  aria-hidden="true"
                />
                <span>2025&ndash;2026 Frontier &middot; Closed-Loop Multi-Agent LLMs</span>
              </div>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#1D8A70] dark:marker:text-[#3CBF9C]">
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    RD-Agent-Quant (2025):
                  </strong>{' '}
                  Co-optimizes formulaic factors and downstream models (e.g., LightGBM on CSI 300) in a
                  unified hypothesis-to-code loop.
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    Alpha-GPT &amp; AlphaAgent (2025):
                  </strong>{' '}
                  Regularized exploration to preserve hypothesis consistency and slow alpha decay; Feb 2026
                  CSI 300 self-evolutionary agents organize factors into overnight/auction, range
                  volatility, trend/liquidity re-rating, and exhaustion/reversal pillars.
                </li>
                <li>
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">
                    <Term id="FaVOR">FaVOR</Term> (Aug 2026):
                  </strong>{' '}
                  High-temperature hypothesis generation + low-temperature distributional verification
                  across mean, median, <span className="font-mono text-xs">q90</span>, and
                  kurtosis&mdash;discarding factors with conflicting tail behavior before backtesting.
                </li>
              </ul>
            </div>
          </div>

          {/* Empirical Reality Checks: Two-Column Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                CSI 300 Baseline Check &middot; Handcrafted vs. LLM Graph
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1 font-mono tabular-nums">
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">Qlib Alpha158</div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    IC 0.0320
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">RankICIR 0.5668</div>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    CosmosAlpha (LLM)
                  </div>
                  <div className="text-sm font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    IC 0.0324
                  </div>
                  <div className="text-xs text-stone-600 dark:text-stone-400">RankICIR 0.5670</div>
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Classic handcrafted Alpha158 remains nearly indistinguishable from compute-heavy LLM
                multi-relational graph search on large-cap CSI 300 (AIQuantForge benchmark).
              </p>
            </div>

            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2.5">
              <div className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                Sim-to-Real Decay &middot; Jul 2025 arXiv Study
              </div>
              <div className="grid grid-cols-2 gap-3 pt-1 font-mono tabular-nums">
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    Synthetic Panel (3k)
                  </div>
                  <div className="text-lg font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    Sharpe 2.05
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-stone-50 dark:bg-stone-950/60 border border-stone-200 dark:border-stone-800">
                  <div className="text-xs font-sans text-stone-500 dark:text-stone-400">
                    Real A-Share (22&ndash;24)
                  </div>
                  <div className="text-lg font-semibold text-[#BC4128] dark:text-[#E2694A] mt-1">
                    Sharpe 1.63
                  </div>
                </div>
              </div>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Annualized Sharpe ratio dropped roughly <span className="font-mono tabular-nums">20%</span>{' '}
                when moving from a calibrated 3,000-stock synthetic panel to proprietary real A-share data.
              </p>
            </div>
          </div>

          {/* Dark KaTeX Formula Panel: Regime-Aware RL Alpha Weighting */}
          <div className="space-y-4">
            <div className="p-5 sm:p-6 rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white border border-stone-800 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono uppercase tracking-wider text-[#D08F52]">
                  Regime-Aware RL Alpha Weighting &middot; Sep 2025 arXiv (<Term id="PPO">PPO</Term>)
                </span>
                <span className="text-xs font-mono text-stone-400">
                  50 Standardized Alphas &middot; L1 Normalized
                </span>
              </div>

              <div className="space-y-1 text-white">
                <MathBlock
                  math={String.raw`P_t^{\text{regime}} = \lambda_{\text{reg}} \cdot |p_t| \cdot \mathbb{I}\!\left(\operatorname{sign}(p_t) \neq \text{regime}_t\right)`}
                />
                <MathBlock
                  className="text-stone-300 text-sm"
                  math={String.raw`\text{regime}_t = \mathbb{I}\!\left(\text{MA}_{20,t} > \text{MA}_{100,t}\right), \qquad \text{exposure\_scale} = \min\!\left(2,\; \frac{\text{target\_vol}}{\text{annual\_vol}}\right)`}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-stone-800 text-xs font-mono text-stone-300">
                <div>
                  <span className="text-[#3CBF9C]">Algorithm:</span>{' '}
                  <span className="text-white">PPO</span> trains more stably than SAC across 50 alphas.
                </div>
                <div>
                  <span className="text-[#3CBF9C]">Entry Filter:</span> Trade only outside rolling 126-day
                  quartiles (<span className="text-white">Q0.75</span> /{' '}
                  <span className="text-white">Q0.25</span>).
                </div>
                <div>
                  <span className="text-[#D08F52]">Penalty Role:</span> Discourages counter-trend exposure{' '}
                  <InlineMath math="p_t" className="text-white" /> against the 20d/100d MA regime.
                </div>
              </div>
            </div>

            {/* Adjacent NLP Sentiment Card */}
            <div className="p-5 rounded-xl bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 space-y-2">
              <h3 className="font-serif text-lg text-stone-900 dark:text-stone-100">
                Chinese Retail NLP Sentiment (Guba Forums &amp; DeepSeek)
              </h3>
              <ul className="space-y-1.5 text-sm text-stone-700 dark:text-stone-300 list-disc pl-4 marker:text-[#A8672E] dark:marker:text-[#D08F52]">
                <li>
                  Retail commentary modeling progressed from BERT+BiGRU+Self-Attention pipelines toward
                  open-weight reasoning LLMs like{' '}
                  <strong className="font-semibold text-stone-900 dark:text-stone-100">DeepSeek</strong>,
                  reporting accuracy gains mapping Chinese financial text to individual A-share excess
                  returns.
                </li>
                <li>
                  <span className="text-[#BC4128] dark:text-[#E2694A] font-medium">
                    Three deployment hazards flagged by authors:
                  </span>{' '}
                  pretraining data contamination leaking historical price outcomes, hallucinated reasoning,
                  and institutional trading constraints.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section: Curated Practitioner Ecosystem */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
                <BookOpen className="w-4 h-4" />
                <span>Source Reliability &amp; Intake</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
                Curated Practitioner Ecosystem
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-1.5"
              role="group"
              aria-label="Filter resources by category"
            >
              {(
                [
                  'All',
                  'Academic & Preprints',
                  'Sell-Side JinGong',
                  'Open-Source & Blogs',
                  'YouTube',
                ] as ResourceCategory[]
              ).map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors border ${
                      active
                        ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-950 border-stone-900 dark:border-stone-100'
                        : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-400 border-stone-200 dark:border-stone-800 hover:border-[#A8672E] dark:hover:border-[#D08F52]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-stone-900 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-stone-200 dark:border-stone-800 bg-stone-50 dark:bg-stone-950/60 text-xs font-mono uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    <th className="py-3 px-4 whitespace-nowrap">Category</th>
                    <th className="py-3 px-4">Specific Sources / Channels</th>
                    <th className="py-3 px-4">Primary Research Value</th>
                    <th className="py-3 px-4">Access &amp; Reliability Caveats</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                  {filteredSources.map((row) => (
                    <tr
                      key={row.label}
                      className="hover:bg-stone-50/80 dark:hover:bg-stone-800/40 transition-colors align-top"
                    >
                      <td className="py-3.5 px-4 font-semibold text-[#A8672E] dark:text-[#D08F52] whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="py-3.5 px-4 font-medium text-stone-900 dark:text-stone-100 min-w-[13rem]">
                        {row.sources}
                      </td>
                      <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 leading-relaxed min-w-[15rem]">
                        {row.value}
                      </td>
                      <td className="py-3.5 px-4 text-stone-600 dark:text-stone-400 leading-relaxed min-w-[14rem]">
                        {row.caveats}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Section: Implementation Checklist */}
        <section className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">
                <CheckSquare className="w-4 h-4" />
                <span>Simulator Audit</span>
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-950 dark:text-stone-50">
                Implementation Checklist for Backtesting A-Share Quant Ideas
              </h2>
            </div>
            <div className="font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400">
              {completedCount} / {CHECKLIST_ITEMS.length} verified
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {CHECKLIST_ITEMS.map((item) => {
              const checked = !!checkedItems[item.id];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleChecklist(item.id)}
                  aria-pressed={checked}
                  className={`text-left p-5 rounded-xl border transition-colors flex items-start gap-3.5 ${
                    checked
                      ? 'bg-[#1D8A70]/5 dark:bg-[#3CBF9C]/10 border-[#1D8A70]/40 dark:border-[#3CBF9C]/40'
                      : 'bg-white dark:bg-stone-900 border-stone-200 dark:border-stone-800 hover:border-stone-300 dark:hover:border-stone-700'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded flex items-center justify-center border transition-colors ${
                      checked
                        ? 'bg-[#1D8A70] dark:bg-[#3CBF9C] border-[#1D8A70] dark:border-[#3CBF9C] text-white dark:text-stone-950'
                        : 'border-stone-300 dark:border-stone-600 bg-transparent'
                    }`}
                  >
                    {checked && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                  </span>
                  <span className="space-y-2">
                    <span className="block font-serif text-base font-normal text-stone-900 dark:text-stone-100">
                      {item.title}
                    </span>
                    <ul className="space-y-1 text-xs sm:text-sm text-stone-600 dark:text-stone-400 list-disc pl-4 marker:text-stone-400 dark:marker:text-stone-500">
                      {item.details.map((detail) => (
                        <li key={detail} className="leading-relaxed">
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </span>
                </button>
              );
            })}
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
