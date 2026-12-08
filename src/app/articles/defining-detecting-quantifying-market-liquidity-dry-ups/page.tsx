'use client';

import React, { useState, useEffect, useRef } from 'react';
import { ArticleFrame, InfographicSlot } from '@/components/articles/article-frame';
import { MathBlock, InlineMath } from '@/components/articles/math';

const m = String.raw;

/* ============================================================================
 * Rich text: renders ⟪...⟫ segments of a plain string as KaTeX inline math.
 * Lets data-table strings carry real formulas without dollar-sign clashes.
 * ========================================================================== */
function Rich({ text }: { text: string }) {
  const parts = text.split(/⟪(.+?)⟫/);
  return (
    <>
      {parts.map((p, i) => (i % 2 === 1 ? <InlineMath key={i} math={p} /> : <React.Fragment key={i}>{p}</React.Fragment>))}
    </>
  );
}

/* ============================================================================
 * Accessible Hover + Focus + Tap Jargon Tooltip Component
 * ========================================================================== */
interface TermTooltipProps {
  term: string;
  definition: string;
  children?: React.ReactNode;
}

function TermTooltip({ term, definition, children }: TermTooltipProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <span
      ref={containerRef}
      className="relative inline-block"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <span
        tabIndex={0}
        role="button"
        aria-expanded={isOpen}
        aria-label={`${term}: ${definition}`}
        onFocus={() => setIsOpen(true)}
        onBlur={() => setIsOpen(false)}
        onClick={() => setIsOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          }
        }}
        className="cursor-help border-b border-dashed border-[#A8672E] dark:border-[#D08F52] text-zinc-900 dark:text-zinc-100 hover:text-[#A8672E] dark:hover:text-[#D08F52] focus:outline-none focus-visible:ring-1 focus-visible:ring-[#A8672E] dark:focus-visible:ring-[#D08F52] rounded-sm transition-colors"
      >
        {children ?? term}
      </span>
      {isOpen && (
        <span
          role="tooltip"
          className="absolute z-40 left-0 sm:left-1/2 sm:-translate-x-1/2 bottom-full mb-2 w-64 sm:w-72 p-3 rounded-md bg-[#14171B] dark:bg-[#05070A] text-white dark:text-zinc-100 border border-zinc-700 shadow-lg text-xs leading-relaxed font-sans font-normal pointer-events-none"
        >
          <span className="block font-semibold text-[#D08F52] mb-1">{term}</span>
          <span className="block text-zinc-200 dark:text-zinc-300">{definition}</span>
        </span>
      )}
    </span>
  );
}

/* ============================================================================
 * Dark Formula Panel (KaTeX rows, always dark)
 * ========================================================================== */
interface FormulaRow {
  name: string;
  math: string;
}

function FormulaPanel({ label, rows, empiricalNote }: { label: string; rows: FormulaRow[]; empiricalNote?: string }) {
  return (
    <div className="my-4 rounded-lg bg-[#14171B] dark:bg-[#05070A] text-white border border-zinc-800 overflow-hidden">
      <div className="px-4 py-2 border-b border-zinc-800">
        <span className="text-xs font-mono uppercase tracking-wider text-[#D08F52]">{label}</span>
      </div>
      <div className="p-4 space-y-3">
        {rows.map((r, idx) => (
          <div key={idx} className="grid grid-cols-1 md:grid-cols-[13rem_1fr] gap-1 md:gap-4 items-center">
            <span className="text-xs font-mono uppercase tracking-wide text-zinc-400">{r.name}</span>
            <MathBlock math={r.math} className="text-white" />
          </div>
        ))}
      </div>
      {empiricalNote && (
        <div className="px-4 py-2.5 bg-zinc-900/80 dark:bg-zinc-950/80 border-t border-zinc-800 text-xs font-mono tabular-nums text-zinc-300 leading-relaxed">
          <Rich text={empiricalNote} />
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * Two-Column Comparison Card (semantic colour + shape indicator per side)
 * ========================================================================== */
type Tone = 'positive' | 'negative' | 'accent' | 'neutral';

function ToneShape({ tone }: { tone: Tone }) {
  if (tone === 'positive') return <span aria-hidden className="inline-block w-2.5 h-2.5 rounded-full bg-current flex-none" />;
  if (tone === 'negative')
    return (
      <span
        aria-hidden
        className="inline-block w-0 h-0 flex-none border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-current"
      />
    );
  if (tone === 'accent') return <span aria-hidden className="inline-block w-2.5 h-2.5 rotate-45 bg-current flex-none" />;
  return <span aria-hidden className="inline-block w-2.5 h-2.5 bg-current flex-none" />;
}

interface ComparisonCardProps {
  title: string;
  leftTitle: string;
  leftTone?: Tone;
  leftItems: string[];
  rightTitle: string;
  rightTone?: Tone;
  rightItems: string[];
}

function ComparisonCard({
  title,
  leftTitle,
  leftTone = 'positive',
  leftItems,
  rightTitle,
  rightTone = 'negative',
  rightItems,
}: ComparisonCardProps) {
  const toneClass = (tone: Tone) => {
    switch (tone) {
      case 'positive':
        return 'text-[#1D8A70] dark:text-[#3CBF9C]';
      case 'negative':
        return 'text-[#BC4128] dark:text-[#E2694A]';
      case 'accent':
        return 'text-[#A8672E] dark:text-[#D08F52]';
      default:
        return 'text-zinc-900 dark:text-zinc-100';
    }
  };

  const side = (t: string, tone: Tone, items: string[]) => (
    <div className="p-4">
      <p className={`text-sm font-semibold mb-2 flex items-center gap-2 ${toneClass(tone)}`}>
        <ToneShape tone={tone} />
        {t}
      </p>
      <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
        {items.map((item, i) => (
          <li key={i}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div className="my-5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 overflow-hidden">
      <div className="px-4 py-2.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-100/70 dark:bg-zinc-900/80">
        <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">{title}</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-zinc-200 dark:divide-zinc-800">
        {side(leftTitle, leftTone, leftItems)}
        {side(rightTitle, rightTone, rightItems)}
      </div>
    </div>
  );
}

/* ============================================================================
 * Structured Data Arrays (from the research report; ⟪…⟫ = KaTeX)
 * ========================================================================== */
const DEFINITIONS_TABLE = [
  {
    source: 'Harris (2003) — Trading and Exchanges',
    definition: 'Ability to trade when desired via bilateral search across width, depth, immediacy, and resiliency.',
    criterion:
      'Four-dimensional execution trade-off; dealers supply immediacy while value traders and block dealers supply depth and resiliency.',
    threshold:
      'Simultaneous widening of bid-ask spread, collapse in displayed depth, execution delays, and failed price reversion after order-flow shocks.',
  },
  {
    source: 'Foucault, Pagano, & Röell (2013 / 2023) — Market Liquidity',
    definition: 'Market liquidity (low-impact trading) interlocked with funding liquidity (intermediary financing capacity).',
    criterion: m`Endogenous low-liquidity traps, toxic speed-arbitrage pick-off risk, early-liquidation limits to arbitrage (extended in Mgmt. Sci. to dealer leverage cap ⟪q_{\max}⟫).`,
    threshold:
      'Discontinuous quote withdrawal, protracted arbitrage durations, and dealers refusing principal risk above constrained ticket sizes.',
  },
  {
    source: "O'Hara (1995) & Hasbrouck (2007) — Microstructure Theory / Empirical",
    definition: 'Market-maker willingness to quote under adverse selection (Glosten-Milgrom) and inventory risk (Ho-Stoll).',
    criterion: m`⟪s = \mu(V_H - V_L)⟫; Roll spread ⟪= 2\sqrt{-\gamma_1}⟫; ⟪ES_k = RS_{k,h} + PI_{k,h}⟫; Glosten-Harris ⟪\Delta m_t = Q_t(z_0 + z_1 V_t)⟫.`,
    threshold: m`Adverse-selection price impact exceeds effective spread (⟪PI_{k,h} > ES_k \Rightarrow RS_{k,h} < 0⟫), inflicting systematic losses on makers.`,
  },
  {
    source: 'Mehrling (2011 / 2012) — The New Lombard Street',
    definition:
      'Dynamic Hierarchy of Money; liquidity crisis equals pressure to make good on promised monetary qualities of liabilities.',
    criterion:
      'Elasticity (flat hierarchy) vs. Discipline (survival constraint forcing settlement in higher-tier central bank reserves).',
    threshold:
      'Collapse of par convertibility: prime MMFs "breaking the buck," repo/CP freezes, or emergency central bank Dealer-of-Last-Resort backstops.',
  },
  {
    source: 'Kyle (1985) — Econometrica',
    definition: 'Market tightness, depth, and resiliency in a strategic informed-trading auction.',
    criterion: m`Linear price impact ⟪p = p_0 + \lambda y⟫ with ⟪\lambda = \sigma_v / 2\sigma_u⟫; reduced-form ⟪\Delta m_t = \alpha + \lambda_{emp} q_t + \varepsilon_t⟫.`,
    threshold: m`Surge in ⟪\lambda⟫ (5–6x norm in Treasury panics) as value uncertainty ⟪\sigma_v⟫ jumps and noise flow ⟪\sigma_u⟫ retreats (⟪1/\lambda \to 0⟫).`,
  },
  {
    source: 'Amihud (2002) — J. Financial Markets',
    definition: 'Daily absolute price response per dollar of volume as a low-frequency proxy for Kyle’s λ.',
    criterion: m`⟪ILLIQ_{iy} = \frac{1}{D_{iy}} \sum_d |R_{iyd}| / VOLD_{iyd}⟫ (scaled 10⁶); open-to-close OCAM strips overnight jumps.`,
    threshold:
      'Sharp positive shock to unexpected market-wide AILLIQ (>2x pre-event baseline), depressing prices and raising ex-ante risk premia.',
  },
  {
    source: 'Pástor & Stambaugh (2003) — J. Political Economy',
    definition: 'Systematic market liquidity state variable captured by temporary volume-induced return reversals.',
    criterion: m`⟪r^e_{i,d+1} = \theta_i + \phi_i r_{i,d} + \gamma_i\,\mathrm{sign}(r^e_{i,d})\,v_{i,d} + \varepsilon_{i,d+1}⟫; cross-sectional innovations ⟪L_t⟫.`,
    threshold: m`Extreme negative troughs in aggregate innovation ⟪L_t⟫ (matching 1973 oil embargo, Oct 1987, 1997 Asian crisis, and 1998 LTCM).`,
  },
  {
    source: 'Brunnermeier & Pedersen (2009) — Rev. Financial Studies',
    definition: 'Market illiquidity (Λ = price − fundamental) coupled with funding illiquidity (shadow cost of capital).',
    criterion: m`Margin constraint ⟪\sum_j (x_t^{j+} m_t^{j+} + x_t^{j-} m_t^{j-}) \le W_t⟫; margin ⟪m(\sigma, \Lambda)⟫ rising in volatility and illiquidity.`,
    threshold:
      'Binding speculator wealth constraint igniting interlocking loss spirals and margin spirals, plus LoOP bases (Gârleanu & Pedersen, 2011).',
  },
  {
    source: 'Adrian & Shin (2010) — J. Financial Intermediation',
    definition: 'Aggregate liquidity driven by broker-dealer balance-sheet capacity and VaR-governed leverage.',
    criterion: m`Procyclical leverage ⟪dL/dA > 0⟫ (⟪L = A/E⟫), adjusted via collateralized repos/reverse repos (vs. constant bank leverage).`,
    threshold:
      'Rapid contraction in dealer repo liabilities and balance-sheet deleveraging following VaR breaches, forecasting VIX spikes.',
  },
  {
    source: 'Duffie (2010; 2023) — J. Finance; Jackson Hole',
    definition: 'Price overshooting and protracted dislocation due to slow-moving arbitrage capital and dealer capacity limits.',
    criterion:
      'Investor inattention and OTC search delays plus dealer balance-sheet saturation (Treasuries outgrowing dealer assets ~4x).',
    threshold:
      'Persistent LoOP anomalies (CDS-bond basis, Treasury spline RMSE) and nonlinear tail illiquidity (+1.2 SD at 99th pct per 1 SD utilization).',
  },
  {
    source: 'Nagel (2012) — Rev. Financial Studies',
    definition: 'Liquidity evaporation measured by spiking expected returns required by constrained market makers.',
    criterion: 'Expected returns and Sharpe ratios of $1-long/$1-short daily equity reversal strategies predicted by VIX.',
    threshold: 'Sharp surge in VIX and short-term reversal payoffs, signifying withdrawal of risk-bearing liquidity supply.',
  },
  {
    source: 'Hu, Pan, & Wang (2013) — J. Finance',
    definition: 'Market-wide shortage of arbitrage capital revealed by pricing dispersion ("noise") along the U.S. Treasury curve.',
    criterion: m`Svensson curve-fitting RMSE ⟪Noise_t = \sqrt{\tfrac{1}{N_t}\sum_i (y_i^m(b_t) - y_i^o)^2}⟫ (baseline 3.61 bps, SD 2.17 bps).`,
    threshold:
      'Sustained RMSE >8 bps (Bear Stearns 8.08 bps) to >15 bps (post-Lehman sustained) signaling acute arbitrage capital withdrawal.',
  },
  {
    source: 'BIS / CGFS (2014, 2016) & Du, Tepper, Verdelhan (2018)',
    definition: 'Ease of financing and resilient intermediation free of "liquidity illusion" and balance-sheet arbitrage bottlenecks.',
    criterion: m`Cross-currency basis ⟪x_{t,t+n} = y^{\$}_{t,t+n} - (y^*_{t,t+n} - \rho_{t,t+n})⟫ (CIP violation); dealer block-trade shrinkage and NBFI margin spirals.`,
    threshold:
      'Widening 3M EUR/JPY CIP basis beyond -50 to -100+ bps (peaking -144 bps JPY in Mar 2020; -200+ bps in 2008) alongside cross-market contagion.',
  },
  {
    source: 'IMF GFSR (2015, 2023, 2025) & OFR (2017, 2020, 2023)',
    definition:
      'Systemic disruption manifesting simultaneously across uncertainty, information asymmetry, risk aversion, and illiquidity aversion.',
    criterion:
      'OFR FSI 33-variable dynamic factor across 5 pillars (credit, equity, funding, safe assets, vol); IMF futures depth and resilience gap.',
    threshold:
      'OFR FSI >+2.50 (significant multi-channel stress) to ≥+7.50 (systemic crisis: +10.27 Mar 2020, +29.32 Oct 2008) with sovereign depth collapse.',
  },
  {
    source: 'Fed / NY Fed (Fleming 2003, SR 827; Adrian et al. 2017; Afonso et al. 2024)',
    definition: 'Interdealer execution efficiency (spread, depth, price impact) and banking-system reserve ampleness.',
    criterion:
      'Composite Treasury liquidity index; corporate dealer leverage sensitivity; Reserve Demand Elasticity (RDE) slope of EFFR − IORB.',
    threshold:
      'Treasury price impact >5–6x norm, 10Y depth collapsing, RDE turning negative as reserves drop below 12%–13% (ample) toward ≤8%–10% (scarce) of bank assets.',
  },
];

const REGIMES_TABLE = [
  {
    regime: 'Regime 0: Normal',
    tone: 'positive' as const,
    state:
      'Abundant/ample bank reserves (>12%–13% of bank assets); slack dealer VaR and leverage limits; continuous par convertibility across money tiers.',
    signature:
      'Narrow bid-ask spreads; resilient order-book depth; VIX/VIX3M in contango (<1.0); SOFR ≤ IORB; ETF price tracks NAV within ±0.25%; minimal LoOP bases.',
    breadth: '0 of 4 layers breached (≥2σ). Negative equity-bond correlation intact; active primary debt issuance.',
    exemplars: 'Mid-2017; Jan 2020 (pre-COVID); early 2024 calm stretches.',
  },
  {
    regime: 'Regime 1: Tightening / Fragile',
    tone: 'accent' as const,
    state:
      'Reserves drifting toward ample/scarce boundary (8%–13% of bank assets); elevated rate volatility or declining book depth ("liquidity illusion"); seasonal window-dressing frictions.',
    signature:
      'Depth thins while spreads remain orderly; predictable month/quarter-end repo spikes (e.g., SOFR > IORB by 10–30 bps) or single-day volatility flares (<2 trading days).',
    breadth:
      '0 to 1 layer breached (or transient <2-day flash spike). Correlations intact; primary issuance slows modestly on rate volatility but remains open.',
    exemplars: 'Late 2018–mid-2019 QT1 drift; Aug 5, 2024 (1-day VIX flash peak); late-Nov 2026 month-end SRF roll ($41.7B).',
  },
  {
    regime: 'Regime 2: Acute Stress',
    tone: 'accent' as const,
    state:
      'Localized funding squeeze, banking-sector run, or violent leveraged unwind hitting specific intermediaries; margin calls surge in affected venues, but core clearing or Fed backstops prevent generalized cash hoarding.',
    signature:
      'Sharp dislocation in 1–2 core layers: e.g., overnight repo spike (SOFR +315 bps in Sep 2019) OR rate-vol & bank-funding shock (MOVE 198.7, Discount Window $152.9B in Mar 2023).',
    breadth:
      '1 to 3 layers stressed, but fails cross-layer Dash-for-Cash criteria: either onshore credit/equities stay calm (Sep 2019) or safe-haven Treasuries rally normally (Mar 2023).',
    exemplars: 'Sept 16–17, 2019 Repo Spike; March 10–20, 2023 SVB / Signature Regional Banking Crisis.',
  },
  {
    regime: 'Regime 3: Systemic Liquidity Dry-Up',
    tone: 'negative' as const,
    state:
      'Endogenous balance-sheet contraction across dealers, hedge funds, and open-ended funds; interlocking loss and margin spirals; breakdown of par convertibility across shadow money.',
    signature:
      'All microstructure dimensions collapse: Treasury price impact 5–6x norm, MOVE >150–260, VIX >50–80, CP–T-Bill >200 bps, LQD/MUB NAV discounts >5%, 3M XCCY basis <-80 to -200 bps, Hu-Pan-Wang Noise >10–15 bps.',
    breadth:
      '3 to 4 of 4 layers breached simultaneously (≥2 days). Safe-haven liquidation (Treasuries & gold sold alongside equities); primary corporate/loan issuance freezes; requires emergency central bank Dealer-of-Last-Resort intervention.',
    exemplars: 'Oct–Dec 2008 Post-Lehman GFC; March 12–23, 2020 COVID "Dash for Cash".',
  },
];

type LayerId = 'all' | 'layer1' | 'layer2' | 'layer3' | 'layer4';

interface IndicatorRow {
  indicator: string;
  source: string;
  formula: string;
  normal: string;
  acute: string;
  systemic: string;
}

const LAYER1_ROWS: IndicatorRow[] = [
  {
    indicator: 'SOFR – IORB Spread',
    source: 'FRED: SOFR, IORB / NY Fed API: /api/rates/secured/sofr/last/{n}.json',
    formula: m`⟪SOFR_t - IORB_t⟫ (bps; calendar-adjusted outside month/quarter-end)`,
    normal: '-5 to +5 bps (early Dec 2026: +3 bps, 30d avg +3 bps per MacroMicro)',
    acute: '>+10 to +20 bps (non-turn day) or >+2.0σ (>95th pct)',
    systemic:
      '>+30 to +50 bps sustained or >+4.0σ (Sep 2019: +315 bps; Mar 17, 2020: SOFR 0.54% vs. 0.00%–0.25% target range, ~+44 bps over IOER; Oct 31, 2025: +32 bps)',
  },
  {
    indicator: 'SOFR Right-Tail Dispersion',
    source: 'FRED: SOFR99, SOFR / NY Fed API (percentile99Percent)',
    formula: m`⟪SOFR99_t - SOFR_t⟫ (bps)`,
    normal: '+5 to +15 bps (Jul–Aug 2026 typical: +8 to +9 bps; Jun 30, 2026: +12 bps)',
    acute: '>+20 to +30 bps (non-turn day) or >+2.5σ',
    systemic: '>+50 to +100 bps (Sep 17, 2019: +375 bps as SOFR99 hit 9.00% vs. SOFR 5.25%)',
  },
  {
    indicator: 'SOFR – TGCR Segmentation Spread',
    source: 'FRED: SOFR, TGCRRATE / NY Fed API (sofr, tgcr)',
    formula: m`⟪SOFR_t - TGCR_t⟫ (bps; cleared bilateral/DVP vs. tri-party friction)`,
    normal: '0 to +3 bps (exact historical crisis prints omitted in cited extracts; monitored structurally)',
    acute:
      '>+8 to +15 bps or >+2.5σ (2024 quarter-end saw >$500B interdealer/client repo above SRF while tri-party stayed below)',
    systemic: '>+25 to +50 bps (severe interdealer/sponsored DVP bottleneck where tri-party cash cannot reach levered borrowers)',
  },
  {
    indicator: 'Standing Repo Facility (SRF) Usage',
    source:
      'FRED: RPONTSYD (Treasury leg) / NY Fed API: /api/rp/repo/all/results/last/{n}.json (all eligible collateral, 8:15 AM + 1:30 PM ops)',
    formula: 'Sum of daily overnight Treasury, Agency, and MBS repo take-up ($B)',
    normal: '$0.0B–$0.2B on non-turn days (Dec 7, 2026 RPONTSYD: $0.003B)',
    acute:
      '>$10B on a non-turn day (or >$50B on quarter-end; per market press citing NY Fed data: Oct 31, 2025 $50.35B; Nov 30, 2026 $41.67B; Dec 31, 2025 record $74.6B)',
    systemic:
      '>$50B–$100B sustained across consecutive non-turn days (Sep 17, 2019: $53B; Sep 18, 2008: $100B; Mar 17, 2020: $152.75B)',
  },
  {
    indicator: 'Discount Window (Primary Credit)',
    source: 'FRED: WLCFLPCL (H.4.1 Wednesday level, $M); Rate: DPCREDIT',
    formula: 'Weekly primary credit loans ($B); strong stigma makes sudden spikes high-conviction',
    normal: '$0.5B–$10B (Dec 2, 2026: $9.125B; pre-SVB Mar 8, 2023: $4.58B)',
    acute: m`>$25B or weekly jump >+$15B (>+2.5σ on ⟪\ln(1 + \text{\$B})⟫)`,
    systemic: '>$50B–$150B (Mar 2020: $50.6B; 2008 GFC: $111B; Mar 15, 2023 SVB: $152.85B–$152.9B)',
  },
  {
    indicator: 'Net System Liquidity & Reserve Ampleness',
    source: 'FRED: WALCL, WTREGEN, RRPONTSYD (plus H.8 bank assets & NY Fed RDE)',
    formula: m`⟪NetLiq_t = WALCL - WTREGEN - RRPONTSYD⟫; Reserves / Bank Assets (%)`,
    normal:
      'Reserves >12%–13% of bank assets (Abundant; Mar 25, 2026 Fed report: $3.036T reserves, $837B TGA, $1B ON-RRP; Dec 2, 2026 WALCL $6.738T)',
    acute: 'Reserves 8%–12% of bank assets (Ample/Fragile); 4-week NetLiq drain >-$250B; RDE turns statistically negative',
    systemic: 'Reserves ≤8%–10% of bank assets (Scarce; Sep 2019: $1.34T) or top-10 repo-active BHC reserves <$580B',
  },
];

const LAYER2_ROWS: IndicatorRow[] = [
  {
    indicator: 'ICE BofA MOVE Index',
    source: 'Yahoo: ^MOVE / Bloomberg: MOVE Index / Thinkorswim: MOVE:GIF',
    formula: 'Yield-curve-weighted 1M ATM implied Treasury yield vol (20% 2Y, 20% 5Y, 40% 10Y, 20% 30Y), annualized bps',
    normal: '60–100 pts (avg since 2000: 89.1; Dec 4, 2026: 90.43; all-time low: 36.62 Sep 28, 2020)',
    acute: '>120–130 pts (90th pct since 2002: >126.5; >+2.0σ)',
    systemic: '>150–180 pts (Mar 9, 2020: 163.7; Mar 15, 2023: 198.7 per ICE; Oct 10, 2008: 264.6)',
  },
  {
    indicator: 'Bloomberg US Gov. Securities Liquidity Index / Hu-Pan-Wang Noise',
    source: 'Bloomberg: GVLQUSD Index; Academic series: Hu-Pan-Wang (2013) RMSE',
    formula: m`Svensson RMSE ⟪Noise_t = \sqrt{\tfrac{1}{N_t}\sum_i (y_i^m(b_t) - y_i^o)^2}⟫ (bps; >4 SD excluded)`,
    normal: 'Hu-Pan-Wang normal mean 3.61 bps (SD 2.17 bps); exact commercial GVLQUSD level bands are proprietary to Bloomberg',
    acute: 'Hu-Pan-Wang >6.0–8.0 bps (>+1.5 to +2.0σ; 1998 LTCM: 5.89 bps; Mar 2008 Bear Stearns: 8.08 bps)',
    systemic: 'Hu-Pan-Wang >12–15 bps (>+4.0σ; 9/11: 12.54 bps; Oct–Dec 2008 post-Lehman: >15 bps sustained)',
  },
  {
    indicator: 'Treasury Cash-Futures Basis',
    source: 'Bloomberg/J.P. Morgan Markets; Proxies: CFTC CoT Leveraged Net Short Futures, FINRA TRACE, SEC Form PF Net Repo',
    formula: m`⟪Basis_t = P_{cash} - CF \times P_{fut}⟫; net basis / implied repo rate minus actual GC repo (bps)`,
    normal:
      'Narrow positive spread (2Y basis ~0.3 pts 20d MA post-2022; Fed estimates ≥$317B amassed since Q1 2022 & ~$600B Form PF NetRepo by Sep 2023)',
    acute: 'Rapid basis widening (>+15 to +25 bps) amid GC repo rollover stress and futures variation margin hikes',
    systemic:
      'Forced basis unwind (Mar 2020: 2Y basis-vs-bill widened toward 80–100 bps in OFR plots; ~$80B–$100B basis unwind; 10Y yields jumped +64–65 bps Mar 9–18)',
  },
  {
    indicator: '3M AA Financial CP – 3M T-Bill Spread',
    source: 'FRED: DCPF3M minus DTB3 (daily H.15 release; companion CPFF vs. Fed Funds)',
    formula: m`⟪DCPF3M_t - DTB3_t⟫ (bps; note DTB3 is 360-day discount basis)`,
    normal: '5–25 bps (2010–2021 median: 12 bps; Nov 30, 2026: 5 bps, 5th pct since 1997, derived from FRED)',
    acute: '>50–100 bps (crossed 100 bps Aug 15, 2007; crossed 50 bps Mar 11, 2020; >+2.5σ)',
    systemic:
      '>150–250 bps or market publication freeze (Mar 25, 2020: 257 bps followed by 6-week data gap; Oct 15, 2008: 373 bps)',
  },
  {
    indicator: 'OFR Financial Stress Index (OFR FSI)',
    source: 'OFR Direct CSV: financialresearch.gov/financial-stress-index/data/fsi.csv (daily, T-2 lag)',
    formula: 'Single dynamic latent factor across 33 market variables in 5 pillars (Credit, Equity, Funding, Safe Assets, Vol)',
    normal: '-4.00 to 0.00 (57% of days since 2000; Dec 2, 2026: -1.783; all-time low: -5.334 Feb 22, 2007)',
    acute: '+2.50 to +7.50 (Mar 15, 2023 SVB: +2.43; Oct 4, 2011 Euro crisis: +6.93)',
    systemic: '≥+7.50 (Mar 19, 2020: +10.27; Oct 10, 2008 all-time peak: +29.32)',
  },
  {
    indicator: 'St. Louis Fed FSI (STLFSI4) & Chicago Fed (NFCI)',
    source: 'FRED: STLFSI4 (weekly Fri), NFCI & ANFCI (weekly Wed for prior Fri)',
    formula:
      'STLFSI4: 18 weekly series (mean 0); NFCI: 100 weekly, monthly, and quarterly indicators (mean 0, below 0 ~70% of time)',
    normal: 'STLFSI4: -1.0 to 0.0 (Nov 27, 2026: -0.143); NFCI: -0.7 to 0.0 (Nov 27, 2026: -0.407)',
    acute: 'STLFSI4 >+1.0 (Mar 2023: +1.13; 1998 LTCM: +1.87); NFCI >0.0 to +0.5',
    systemic:
      'STLFSI4 >+3.0 (Mar 2020: +5.62–5.64; Oct 2008: +9.61–9.68); NFCI >+1.0 (Nov 28, 2008: +3.1; lags fast shocks: Apr 3, 2020 peaked only +0.30)',
  },
];

const LAYER3_ROWS: IndicatorRow[] = [
  {
    indicator: 'US High Yield OAS (Level & RoC)',
    source: 'FRED: BAMLH0A0HYM2 (daily close; Apr 2026+ rolling 3-yr FRED cap) / ICE Data Indices',
    formula: m`Option-adjusted spread of US HY index over spot Treasury curve (bps); 20-day change ⟪\Delta_{20d}\,OAS⟫`,
    normal: '300–450 bps (Dec 4, 2026: 355 bps; Dec 1, 2026: 351 bps)',
    acute:
      '>500 bps OR 20-day widening >+100 bps (Mar 2023 SVB crossed 500 bps, ~516 bps per pension reports; Apr 2025 tariff shock: 461 bps)',
    systemic: '>800–1,000 bps OR 20-day surge >+250 bps (Mar 23, 2020: 1,087 bps; Dec 15, 2008: 2,182 bps)',
  },
  {
    indicator: 'US Investment Grade OAS (Level & RoC)',
    source: 'FRED: BAMLC0A0CM (Broad IG) & BAMLC0A4CBBB (BBB) (Apr 2026+ 3-yr FRED cap)',
    formula: 'Option-adjusted spread of US IG corporate index over spot Treasury curve (bps); key Dash-for-Cash signal',
    normal: '80–145 bps (avg since 1996: 145 bps; Dec 3, 2026: 93 bps; BBB: 117 bps)',
    acute: '>160–200 bps OR 20-day widening >+40 bps (Mar 2023 saw brief BBB widening while broad IG stayed differentiated)',
    systemic:
      '>300 bps OR IG bond-CDS basis >100–250 bps (Mar 23, 2020: 401 bps with 280–300 bps basis; Dec 5, 2008: 656 bps; BBB Dec 16, 2008: 804 bps)',
  },
  {
    indicator: 'Bond ETF Price-to-NAV Discounts (LQD, HYG, MUB)',
    source: 'NYSE Arca: LQD, HYG, MUB; Free daily NAV via iShares product data / Bloomberg DISCPREM',
    formula: m`⟪Disc_t = (P_{close,t} - NAV_t) / NAV_t \times 100\%⟫ (negative = discount; Authorized Participant arbitrage limits)`,
    normal: '-0.25% to +0.40% (Dec 2026 LQD: 0.002%; pre-Mar 2020 MUB: 0.01%–0.40%)',
    acute: '<-1.0% to -2.0% sustained >2 days (>+3.0σ); APs step back as cash bond bid-ask widens',
    systemic:
      '<-4.0% to -5.0% (Mar 2020: LQD -5.3%, short IG ETFs -6.9%, MUB -5.9%, VTEB -9.4%, HYD -28.3%; US HYG saw minimal NAV gap while European HY ETFs hit >-5% to >-9%)',
  },
  {
    indicator: 'EUR/USD & USD/JPY 3M Cross-Currency Basis Swaps',
    source: 'Bloomberg: EUBSC Curncy (3M EUR/USD), JYBSC Curncy (3M USD/JPY); 1Y/5Y: EUBS1/JYBS1, EUXOQQ5 (ESTR/SOFR)',
    formula: m`CIP deviation ⟪x_{t,t+3m} = y^{\$}_{t,t+3m} - (y^*_{t,t+3m} - \rho_{t,t+3m})⟫`,
    normal: 'Post-2010 calm: -5 to -30 bps (persistent non-zero post-GFC dealer balance-sheet cost)',
    acute: '<-45 to -60 bps (outside quarter-end turns) or >+2.5σ widening',
    systemic:
      '<-80 to -150+ bps (Mar 2020: JYBSC -144 bps, EUBSC -85 bps per BIS, OIS-implied -140 bps per ClarusFT; Oct 2008: ≤-200 bps 3M, up to 597 bps 1Y)',
  },
];

const LAYER4_ROWS: IndicatorRow[] = [
  {
    indicator: 'VIX / VIX3M Ratio & UX1/UX2 Futures Curve',
    source: 'FRED: VIXCLS, VXVCLS; Cboe CSV: VIX_History.csv, VIX3M_History.csv; Futures: CFE VX1/VX2 (UX1/UX2)',
    formula: m`⟪IVTS_t = VIX_t / VIX3M_t⟫; futures slope ⟪= UX1_t - UX2_t⟫ (>1.0 or >0 = backwardation)`,
    normal:
      'Ratio 0.80–0.95 (contango ~92.2% of days since 2010 per market trackers; futures contango ~84%–85%; Dec 4, 2026: 0.9614)',
    acute: 'Ratio >1.00–1.10 (backwardation) or UX1 > UX2 sustained ≥2–3 sessions (Aug 2024 peak: 1.1442; Nov 2026 peak: 1.16)',
    systemic:
      'Ratio >1.20–1.35 sustained >5 sessions with VIX close >40–50 (Feb 28, 2020: 1.34; Mar 16, 2020 VIX close: 82.69; Nov 20, 2008: 80.86)',
  },
  {
    indicator: 'Cboe VVIX (Vol-of-Vol)',
    source: 'Yahoo: ^VVIX / Cboe CSV: VVIX_History.csv',
    formula: 'VIX algorithm applied to 30-day ATM/OTM VIX options (expected 30d vol of 30d forward VIX)',
    normal: '75–100 pts (Cboe 2006–2026 avg: 94; 75th pct since 2007: >102.5; early Dec 2026: ~105.6)',
    acute: '>115–130 pts (90th pct since 2007: >115.1; Nov 20, 2026: 138.0)',
    systemic: '>150–200 pts (Mar 2020 all-time high: 207.6; Cboe range 36–208)',
  },
  {
    indicator: 'Amihud Illiquidity (ILLIQ / OCAM)',
    source: 'Computed from daily OHLCV (Yahoo/CRSP for SPY, IWM, or S&P 500 constituents)',
    formula: m`⟪ILLIQ_t = \frac{1}{D}\sum_d \frac{|r_d|}{P_d V_d} \times 10^6⟫ (prefer open-to-close OCAM to purge overnight news)`,
    normal: 'S&P 500 2023–2025 pre-event mean 2.78 × 10⁻⁷ (scaled 10⁶, MPRA study)',
    acute: '>+65% to +100% above rolling 63-day median (>+2.0σ; Mar 28, 2025 stress doubled ratio from 3.24 to 7.17 × 10⁻⁷)',
    systemic: '>3x–5x rolling baseline across broad equity cross-section (Mar 2020 spiked sharply, below 2008 GFC peak per MSCI)',
  },
  {
    indicator: 'E-mini S&P 500 (ES) & 10Y Treasury (ZN / OTR) Top-of-Book Depth',
    source: 'CME Globex MDP 3.0 (ES, ZN via Databento/Refinitiv); Cash OTR Treasuries via BrokerTec / Fed FSR',
    formula: 'Time-weighted average visible dollar value (or contracts) at best bid + best ask',
    normal: 'ES stress line <$7M (Goldman Sachs via press); 10Y OTR BrokerTec 2001–21 avg: $97.5M (2021$)',
    acute: 'ES depth <$5M–$7M (Mar 2026: $3.8M; Nov 20, 2026: $1.5M per press citing Goldman Sachs); 10Y OTR depth down >50%',
    systemic:
      'ES depth ≤$1.0M–$2.0M (Mar 2020 touched $1.0M–$1.5M per market commentary); 10Y OTR depth collapses alongside 5–6x price impact',
  },
  {
    indicator: 'Rolling Equity-Bond-Gold Correlation',
    source: 'Computed from daily returns of SPY, TLT/IEF, GLD (Yahoo Finance)',
    formula: m`Rolling 21-day ⟪\rho_{21d}(SPY, TLT)⟫ and ⟪\rho_{21d}(SPY, GLD)⟫ conditional on S&P 500 drawdown < -5%`,
    normal: 'ρ(SPY, TLT) negative (~-0.4 post-1998 per CFM); ρ(SPY, GLD) near zero or negative (State Street 30y study)',
    acute: m`Simultaneous 5-day selloff in equities and Treasuries or gold; ⟪\rho_{21d}⟫ flips >+0.25 during rising VIX`,
    systemic:
      'Dash-for-Cash Triple Selloff: S&P 500 <-10%, 10Y yield rising >+40 bps, AND gold down >-5%–10% concurrently (Mar 9–18, 2020: 10Y yield +64–65 bps, gold -12%)',
  },
];

const CRISIS_MATRIX = [
  {
    dimension: 'Primary Origin / Trigger',
    gfc2008:
      'Endogenous bank/shadow-bank insolvency & Lehman failure (Sep 15, 2008); Reserve Primary Fund broke buck; -$369.2B weekly prime MMF run.',
    repo2019:
      'Reserve scarcity ($1.34T after QT1) colliding with Sep 16 corporate tax ($35B) & Treasury coupon settlement ($54B; +$83B ΔTGA).',
    covid2020:
      'Exogenous pandemic shock triggering global margin calls, MMF/bond fund runs, foreign ($300B) & mutual fund ($266B) Treasury sales.',
    svb2023: 'Uninsured deposit run ($42B Mar 9; $100B queued Mar 10) on HTM duration losses at SVB & Signature.',
    yen2024:
      'Hawkish BoJ hike (~0.25%) + weak Aug 2 US payrolls unwinding crowded yen carry trades (~$250B–$500B offshore yen loan/claim footprint).',
  },
  {
    dimension: 'Layer 1: Funding & Fed Backstops',
    gfc2008: 'TED 457 bps & 3M LIBOR-OIS 364–365 bps (Oct 10); ON Repo $100B (Sep 18); Primary Credit $111B.',
    repo2019: 'SOFR 5.25% (+315 bps vs. 2.10% IOER), SOFR99 9.00%, EFFR 2.30% (Sep 17); NY Fed repo $53B ($75B/day Sep 18–20).',
    covid2020: 'SOFR 0.54% (Mar 17, >29 bps over 0.25% target ceiling); ON Repo $152.75B (Mar 17); Primary Credit $50.6B (Mar 22).',
    svb2023:
      'SOFR–IORB calm/negative; Primary Credit record $152.85B–$152.9B (Mar 15); BTFP $64.4B by Mar 29 ($161.5B Jan 2024); ~$180B FDIC bridge loans.',
    yen2024: 'Onshore repo, SOFR–IORB, SRF, and Discount Window completely unperturbed; CCPs absorbed margin spikes orderly.',
  },
  {
    dimension: 'Layer 2: Rates Vol, Treasury & CP',
    gfc2008: 'MOVE 264.6 (Oct 10); 3M Fin CP–TBill 373 bps (Oct 15); HPW Noise >15 bps sustained; OFR FSI +29.32; STLFSI4 9.61–9.68.',
    repo2019: '3M Fin CP–TBill 22 bps; Treasury curve and rate vol remained calm.',
    covid2020:
      'MOVE 163.7 (Mar 9); 10Y yield spiked +64–65 bps (Mar 9–18); price impact 5–6x norm; CP–TBill 257 bps (Mar 25); OFR FSI +10.27; STLFSI4 5.62–5.64.',
    svb2023:
      'MOVE 198.7 (Mar 15 ICE; 182.6 Mar 20 Yahoo); 2Y yield fell >60 bps (Mar 13); 10Y price impact peaked Mar 16; OFR FSI +2.43; STLFSI4 1.13.',
    yen2024: 'Treasury and CP markets remained orderly (exact MOVE print not reported in BIS Bulletins 90/95); JSCC raised JGB short margins +43%.',
  },
  {
    dimension: 'Layer 3: Credit OAS, ETFs & XCCY Basis',
    gfc2008: 'HY OAS 2,182 bps (Dec 15); IG OAS 656 bps (Dec 5); HY/IG CDS-bond basis 700/250 bps; 3M XCCY ≤-200 bps; FX swap lines $583B.',
    repo2019: 'HY & IG OAS flat; ETF NAVs tight; offshore dollar swaps undisturbed.',
    covid2020:
      'HY OAS 1,087 bps & IG OAS 401 bps (Mar 23); IG CDS-bond basis 280–300 bps; LQD -5.3%, MUB -5.9%; 3M XCCY -144 bps JPY / -85 bps EUR; swap lines $450B.',
    svb2023:
      'HY OAS crossed 500 bps (~516 bps per pension reports); IG/BBB widened mildly; bond fund outflows only ~$15B; Fed FX swap lines drew just $410M by May 3.',
    yen2024: 'HY OAS contained (~393 bps per market analysis); credit and primary issuance stayed open (exact XCCY basis unavailable in BIS Bulletin 90).',
  },
  {
    dimension: 'Layer 4: Equity Vol, Depth & Correlations',
    gfc2008: 'VIX intraday 89.53 (Oct 24), close 80.86 (Nov 20; 170d ≥30); S&P -57% trough; gold sold Q4 2008 before recovering.',
    repo2019: 'VIX calm in contango; equity liquidity unaffected.',
    covid2020:
      'VIX close 82.69 (Mar 16; 50d ≥30); VVIX 207.6; VIX/VIX3M 1.34 (43d inverted); ES depth $1.0M–$1.5M; gold fell 12% & Treasuries sold off.',
    svb2023:
      'VIX peaked 26.52 (Mar 13; 0d ≥30); regional bank shares -25%; ES depth fell sharply; Treasuries rallied normally as safe haven.',
    yen2024:
      'TOPIX -12%, Nikkei -12.4%, S&P -3% (Aug 5); VIX pre-market 65.73 (close 38.57, 1d ≥30); VIX/VIX3M 1.1442; UX1 <35; 21d RV only 23.0%.',
  },
  {
    dimension: 'Final Regime & Policy Outcome',
    gfc2008: 'Regime 3: Systemic Dry-Up (Required TARP, CPFF, AMLF, PDCF, FX swap lines, QE1).',
    repo2019: 'Regime 2: Acute Stress (Contained within 48h by NY Fed repo ops & Oct $60B/mo T-bill RMPs).',
    covid2020: 'Regime 3: Systemic Dry-Up (Required $1.6T Treasury QE, SMCCF, MMLF, CPFF, SLR relief, swap lines).',
    svb2023: 'Regime 2: Acute Stress (Contained via FDIC systemic exception + BTFP par lending).',
    yen2024: 'Regime 1 / Transient Flash (Self-resolved within 4 days; zero central bank intervention).',
  },
];

const DENOISING_TOOLKIT = [
  {
    distortion: 'Calendar Turns, Tax & Settlement Spikes',
    method: 'Calendar-Dummy Robust Regression (Huber / OLS)',
    rule: m`Estimate ⟪y_t = \alpha + \beta_1 D^{ME}_t + \beta_2 D^{QE}_t + \beta_3 D^{YE}_t + \beta_4 D^{Tax}_t + \beta_5 D^{Settle}_t + \varepsilon_t⟫ over trailing 252 trading days; feed residual ⟪\tilde y_t = \alpha + \varepsilon_t⟫ into stress scoring.`,
  },
  {
    distortion: 'Fat-Tailed Non-Gaussian Distributions',
    method: 'Robust Median / MAD Z-Score + Asymmetric Winsorization',
    rule: m`Replace mean/SD (distorted for years after 2008/2020) with ⟪z_{i,t} = \mathrm{clip}\big((\tilde x_{i,t} - Med_i)/(1.4826\cdot MAD_i), 0, 5\big)⟫, preventing extreme calm from masking stress while capping single-series outliers.`,
  },
  {
    distortion: 'Single-Day Flash Spikes & Quote Artifacts',
    method: 'Regular-Hours Closing Validation + Multi-Day Persistence Gate',
    rule: 'Evaluate signals strictly on 4:00 p.m. ET closing prints (excluding pre-market VIX); require a 2- to 3-day consecutive breach before upgrading from Regime 1 to Regime 2 or 3.',
  },
  {
    distortion: 'Isolated Single-Layer Shocks',
    method: 'Cross-Layer Breadth Gate',
    rule: 'Require at least 3 of 4 layers simultaneously ≥2.0σ to trigger Regime 3 (Systemic Dry-Up), automatically quarantining single-layer shocks like Sept 2019 (1/4) or Aug 2024 (2/4, 1 day).',
  },
  {
    distortion: 'Structural Reserve / Rate-Regime Drift',
    method: 'Regime-Anchored Normalization & RDE Overlay',
    rule: 'Express bank reserves as % of commercial bank assets (paired with the NY Fed monthly RDE release) rather than nominal dollars, and anchor credit/rate scales to fixed multi-cycle parameters.',
  },
];

const API_FEEDS_TABLE = [
  {
    num: '1',
    indicator: 'Cal-Adjusted SOFR – IORB (Layer 1: 35%)',
    weight: '15%',
    endpoint:
      'NY Fed: GET https://markets.newyorkfed.org/api/rates/secured/sofr/last/10.json (ratePercent) minus FRED IORB (fred/series/observations)',
    schedule: 'Daily, 8:00 a.m. ET (T-1 trade date)',
    calibration: m`Spread in bps minus calendar-dummy turn effect; ⟪Med = -2.0⟫ bps, ⟪\sigma_{rob} = 5.0⟫ bps`,
  },
  {
    num: '2',
    indicator: 'Cal-Adjusted SOFR99 – SOFR (Layer 1)',
    weight: '10%',
    endpoint: 'Same NY Fed SOFR JSON (percentile99Percent minus ratePercent; backup FRED SOFR99 minus SOFR)',
    schedule: 'Daily, 8:00 a.m. ET',
    calibration: m`Tail spread in bps minus calendar-dummy effect; ⟪Med = 8.0⟫ bps, ⟪\sigma_{rob} = 4.0⟫ bps`,
  },
  {
    num: '3',
    indicator: 'Fed Backstop Usage: SRF + Primary Credit (Layer 1)',
    weight: '10%',
    endpoint:
      'NY Fed: GET https://markets.newyorkfed.org/api/rp/repo/all/results/last/15.json (sum daily amtAccepted in $B) + FRED WLCFLPCL ($M / 1000)',
    schedule: 'Daily 2:00 p.m. ET (SRF); Weekly Thu 4:30 p.m. ET (H.4.1)',
    calibration: m`⟪\ln(1 + SRF_{\$B} + PC_{\$B})⟫; ⟪Med = \ln 1.5 \approx 0.4055⟫, ⟪\sigma_{rob} = 0.70⟫`,
  },
  {
    num: '4',
    indicator: 'ICE BofA MOVE Index (Layer 2: 25%)',
    weight: '15%',
    endpoint: 'Yahoo Finance API (^MOVE, daily close)',
    schedule: 'Daily, 5:30 p.m. ET',
    calibration: m`Raw index level (pts); ⟪Med = 75.0⟫, ⟪\sigma_{rob} = 20.0⟫`,
  },
  {
    num: '5',
    indicator: '3M AA Fin CP – 3M T-Bill (Layer 2)',
    weight: '10%',
    endpoint: 'FRED API: DCPF3M minus DTB3 (H.15 release; inner-joined on common business dates)',
    schedule: 'Daily, 4:15 p.m. ET',
    calibration: m`Spread in bps (×100); if DCPF3M prints missing for ≥2 business days while MOVE >130, auto-override ⟪z = 5.0⟫ (CP freeze); ⟪Med = 12.0⟫, ⟪\sigma_{rob} = 10.0⟫`,
  },
  {
    num: '6',
    indicator: 'US High Yield OAS (Layer 3: 20%)',
    weight: '10%',
    endpoint: 'FRED API: BAMLH0A0HYM2 (daily close; persist locally beyond Apr 2026 3-yr cap; fallback BAA10Y)',
    schedule: 'Daily, 10:30 a.m. ET (T-1 close)',
    calibration: m`Spread in bps (×100); ⟪Med = 380.0⟫, ⟪\sigma_{rob} = 90.0⟫`,
  },
  {
    num: '7',
    indicator: 'US Investment Grade OAS (Layer 3)',
    weight: '10%',
    endpoint: 'FRED API: BAMLC0A0CM (daily close; persist locally beyond Apr 2026 3-yr cap)',
    schedule: 'Daily, 10:30 a.m. ET (T-1 close)',
    calibration: m`Spread in bps (×100); captures Dash-for-Cash high-grade liquidation; ⟪Med = 120.0⟫, ⟪\sigma_{rob} = 30.0⟫`,
  },
  {
    num: '8',
    indicator: 'VIX / VIX3M Term-Structure Ratio (Layer 4: 20%)',
    weight: '12%',
    endpoint:
      'Cboe Direct CSV: cdn.cboe.com/api/global/us_indices/daily_prices/VIX_History.csv & VIX3M_History.csv (backup FRED VIXCLS / VXVCLS)',
    schedule: 'Daily, 4:30 p.m. ET (regular close only)',
    calibration: m`Ratio ⟪VIX_{close}/VIX3M_{close}⟫; ⟪Med = 0.88⟫, ⟪\sigma_{rob} = 0.07⟫`,
  },
  {
    num: '9',
    indicator: 'Cboe VVIX Index (Layer 4)',
    weight: '8%',
    endpoint: 'Cboe Direct CSV (VVIX_History.csv) or Yahoo Finance (^VVIX, daily close)',
    schedule: 'Daily, 4:30 p.m. ET',
    calibration: m`Raw index level (pts); ⟪Med = 92.0⟫, ⟪\sigma_{rob} = 12.0⟫`,
  },
];

interface BacktestEpisode {
  id: string;
  short: string;
  episode: string;
  lss: string;
  lssNum: number;
  layers: string;
  persistence: string;
  regime: string;
  tone: 'negative' | 'accent' | 'positive';
  outcome: string;
}

const BACKTEST_EPISODES: BacktestEpisode[] = [
  {
    id: 'gfc2008',
    short: '2008 GFC',
    episode: '2008 GFC Peak (Oct–Nov 2008; pre-SOFR proxy)',
    lss: '4.95',
    lssNum: 4.95,
    layers: '4 / 4',
    persistence: '30+ days',
    regime: 'Regime 3: Systemic Dry-Up',
    tone: 'negative',
    outcome: 'Accurately identifies systemic freeze across all four layers.',
  },
  {
    id: 'covid2020',
    short: 'Mar 2020',
    episode: 'March 2020 COVID Dash for Cash (Mar 17–23, 2020)',
    lss: '4.92',
    lssNum: 4.92,
    layers: '4 / 4',
    persistence: '10+ days',
    regime: 'Regime 3: Systemic Dry-Up',
    tone: 'negative',
    outcome: 'Accurately triggers full Dash-for-Cash systemic alert.',
  },
  {
    id: 'svb2023',
    short: 'Mar 2023',
    episode: 'March 2023 SVB Banking Crisis (Mar 15, 2023)',
    lss: '2.44',
    lssNum: 2.44,
    layers: '3 / 4',
    persistence: '5 days',
    regime: 'Regime 2: Acute Stress',
    tone: 'accent',
    outcome: 'Captures acute bank/rates shock without false Systemic alarm.',
  },
  {
    id: 'repo2019',
    short: 'Sep 2019',
    episode: 'Sept 2019 US Repo Spike (Sep 17, 2019)',
    lss: '1.86',
    lssNum: 1.86,
    layers: '1 / 4',
    persistence: '2 days',
    regime: 'Regime 2: Acute Stress',
    tone: 'accent',
    outcome: '5.0σ cap + Breadth Gate quarantine isolated repo squeeze.',
  },
  {
    id: 'yen2024',
    short: 'Aug 2024',
    episode: 'Aug 2024 Yen Carry Unwind (Aug 5, 2024 close)',
    lss: '1.41',
    lssNum: 1.41,
    layers: '2 / 4',
    persistence: '1 day',
    regime: 'Regime 1: Transient Flash',
    tone: 'positive',
    outcome: 'Persistence Gate + calm funding/credit reject false crisis call.',
  },
  {
    id: 'dec2026',
    short: 'Dec 2026',
    episode: 'Dec 2026 Live Baseline (Dec 2–4, 2026)',
    lss: '0.79',
    lssNum: 0.79,
    layers: '1 / 4',
    persistence: '5 days',
    regime: 'Regime 1: Mildly Fragile',
    tone: 'positive',
    outcome: 'Flags lingering $9.1B Primary Credit & post-turn vol amid calm credit.',
  },
];

const READING_ROADMAP = [
  {
    stage: 'Conceptual Foundations (Order Books & Monetary Hierarchy)',
    works: [
      'Harris, L. (2003). Trading and Exchanges: Market Microstructure for Practitioners. Oxford Univ. Press.',
      'Mehrling, P. (2011). The New Lombard Street: How the Fed Became the Dealer of Last Resort. Princeton Univ. Press; and The Inherent Hierarchy of Money (2012).',
      'Foucault, T., Pagano, M., & Röell, A. (2013; 2nd rev. ed. 2023/2024). Market Liquidity: Theory, Evidence, and Policy. Oxford Univ. Press.',
    ],
    contribution:
      'Establishes the four microstructure dimensions (width, depth, immediacy, resiliency), the Hierarchy of Money and par convertibility, and endogenous liquidity breakdowns / low-liquidity traps.',
  },
  {
    stage: 'Core Microstructure & Crisis Theory (Adverse Selection, Spirals & Procyclical Leverage)',
    works: [
      "O'Hara, M. (1995). Market Microstructure Theory. Blackwell (synthesizing Glosten & Milgrom, 1985; Amihud & Mendelson, 1980; Ho & Stoll, 1981).",
      'Kyle, A. S. (1985). "Continuous Auctions and Insider Trading," Econometrica, 53(6), 1315–1335.',
      'Brunnermeier, M. K., & Pedersen, L. H. (2009). "Market Liquidity and Funding Liquidity," Review of Financial Studies, 22(6), 2201–2238 (paired with Brunnermeier, 2009, JEP, 23(1), 77–100).',
      'Adrian, T., & Shin, H. S. (2010). "Liquidity and Leverage," Journal of Financial Intermediation (NY Fed Staff Report 328).',
      'Duffie, D. (2010). "Presidential Address: Asset Price Dynamics with Slow-Moving Capital," Journal of Finance, 65(4), 1237–1267.',
    ],
    contribution:
      'Formalizes adverse-selection spreads, Kyle’s λ, interlocking loss and margin spirals, VaR-driven procyclical broker-dealer leverage, and slow-moving arbitrage capital.',
  },
  {
    stage: 'Empirical Measurement & Arbitrage Anomalies (Estimators & LoOP Bases)',
    works: [
      'Hasbrouck, J. (2007). Empirical Market Microstructure. Oxford Univ. Press.',
      'Amihud, Y. (2002). "Illiquidity and Stock Returns: Cross-Section and Time-Series Effects," Journal of Financial Markets, 5(1), 31–56 (with open-to-close OCAM refinements).',
      'Pástor, L., & Stambaugh, R. F. (2003). "Liquidity Risk and Expected Stock Returns," Journal of Political Economy, 111(3), 642–685.',
      'Nagel, S. (2012). "Evaporating Liquidity," Review of Financial Studies, 25(7), 2005–2039.',
      'Hu, G. X., Pan, J., & Wang, J. (2013). "Noise as Information for Illiquidity," Journal of Finance, 68(6), 2341–2382.',
      'Du, W., Tepper, A., & Verdelhan, A. (2018). "Deviations from Covered Interest Rate Parity," Journal of Finance, 73(3), 915–957.',
      'Adrian, T., Boyarchenko, N., & Shachar, O. (2017). "Dealer Balance Sheets and Bond Liquidity Provision," Journal of Monetary Economics, 89, 92–109 (NY Fed Staff Report 803).',
    ],
    contribution:
      'Supplies computable estimators: Roll spread, effective/realized spread, ILLIQ, reversal γ, VIX-predicted liquidity returns, Svensson Treasury curve RMSE, CIP deviations, and dealer-constraint bond illiquidity.',
  },
  {
    stage: 'Central Bank Plumbing, Crisis Forensics & Implementation (NY Fed, BIS, OFR, IMF, FSB)',
    works: [
      'NY Fed Research & Liberty Street Economics: Fleming (2003, FRBNY EPR 9(3); NY Fed SR 827); Fleming & Ruela (2020) & Fleming, Liu, Podjasek, & Schurmeier (2022, FRBNY EPR 28(1)); Afonso, Giannone, La Spada, & Williams (2022/2024, NY Fed SR 1019, Reserve Demand Elasticity); Copeland et al. (NBER WP 29090 / NY Fed SR 974) & Duffie (2023 Jackson Hole; 2026 Brookings).',
      'BIS / CGFS / FSB: CGFS Papers No. 52 (2014) & No. 55 (2016); Fender & Lewrick (2015, BIS QR); BIS Quarterly Review (2016, "Covered Interest Parity Lost"); FSB (Nov 2020, Holistic Review of the March Market Turmoil); BIS Bulletins No. 1 (Avdjiev, Eren, & McGuire), No. 2 (Schrimpf, Shin, & Sushko), No. 6 (Bond ETFs), No. 14 & No. 15 (Eren, Schrimpf, & Sushko), No. 90 (Aug 2024 carry unwind), and No. 95 (Aug 2024 VIX anatomy).',
      'OFR, IMF & Fed Board: OFR WP 17-04 (2017, The OFR Financial Stress Index); Munyan (2015/2017, OFR WP 15-22, Regulatory Arbitrage in Repo Markets); OFR Brief 20-01 (Basis Trades) & Kahn, McCormick, Nguyen, Paddrik, & Young (2023, OFR WP 23-04, Anatomy of Sept 2019 Repo Spikes); IMF GFSR (Oct 2015 Ch. 2; Apr 2023; Oct 2025); Haddad et al. (2021, NBER WP 27168); Vissing-Jorgensen (2021, BIS WP 966); Metrick (2024, JEP 38(1), SVB panic); Arseneau, Klee, Kotidis, & Siemer (2025, FEDS 2025-099, BTFP); FEDS 2025-014 (Treasury liquidity fragility); SEC DERA (Apr 2025, Aug 2024 VIX working paper).',
    ],
    contribution:
      'Bridges theory directly to real-time central bank surveillance: Treasury order-book metrics, intraday payment-delay signals, reserve-scarcity curves (RDE), quarter-end window-dressing adjustments, ETF price discovery, and post-2023 crisis facilities.',
  },
];

/* ============================================================================
 * Reusable Indicator Matrix Table
 * ========================================================================== */
function IndicatorTable({ rows }: { rows: IndicatorRow[] }) {
  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
            <th className="py-2.5 px-3 font-semibold min-w-40">Indicator</th>
            <th className="py-2.5 px-3 font-semibold min-w-44">Exact Source / Ticker</th>
            <th className="py-2.5 px-3 font-semibold min-w-44">Formula / Calculation</th>
            <th className="py-2.5 px-3 font-semibold min-w-44 text-[#1D8A70] dark:text-[#3CBF9C]">Normal Baseline</th>
            <th className="py-2.5 px-3 font-semibold min-w-44 text-[#A8672E] dark:text-[#D08F52]">Acute Stress (Abs / Stat)</th>
            <th className="py-2.5 px-3 font-semibold min-w-48 text-[#BC4128] dark:text-[#E2694A]">Systemic Dry-Up (Abs / Stat)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
          {rows.map((row, idx) => (
            <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
              <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{row.indicator}</td>
              <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.source}</td>
              <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">
                <Rich text={row.formula} />
              </td>
              <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.normal}</td>
              <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-800 dark:text-zinc-200">
                <Rich text={row.acute} />
              </td>
              <td className="py-3 px-3 font-mono tabular-nums text-xs text-[#BC4128] dark:text-[#E2694A]">{row.systemic}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ============================================================================
 * LSS track: every backtest episode placed on the 0–5 score axis with the
 * regime thresholds marked, so the separation is visible at a glance.
 * ========================================================================== */
function LssTrack({
  selectedId,
  onSelect,
  badgeTone,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  badgeTone: (t: 'positive' | 'accent' | 'negative') => string;
}) {
  const sorted = [...BACKTEST_EPISODES].sort((a, b) => a.lssNum - b.lssNum);
  const pos = (v: number) => (v / 5) * 100;
  const thresholds = [
    { v: 0.75, label: 'R1 0.75' },
    { v: 1.75, label: 'R2 1.75' },
    { v: 3.0, label: 'R3 3.00' },
  ];
  const dot = (t: BacktestEpisode['tone']) =>
    t === 'negative' ? 'bg-[#BC4128] dark:bg-[#E2694A]' : t === 'accent' ? 'bg-[#A8672E] dark:bg-[#D08F52]' : 'bg-[#1D8A70] dark:bg-[#3CBF9C]';
  return (
    <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 px-6 sm:px-10 pt-16 pb-16 overflow-x-auto">
      <div className="relative h-1.5 min-w-[520px] rounded-full bg-gradient-to-r from-[#1D8A70]/50 via-[#A8672E]/50 to-[#BC4128]/60">
        {thresholds.map((th) => (
          <div key={th.v} className="absolute -top-3 h-7 border-l border-dashed border-zinc-400 dark:border-zinc-600" style={{ left: `${pos(th.v)}%` }}>
            <span className="absolute top-8 -translate-x-1/2 text-[10px] font-mono text-zinc-400 whitespace-nowrap">{th.label}</span>
          </div>
        ))}
        {sorted.map((ep, i) => {
          const above = i % 2 === 1;
          const p = pos(ep.lssNum);
          const shift = p > 90 ? '-85%' : p < 10 ? '-15%' : '-50%';
          const isSel = ep.id === selectedId;
          return (
            <button
              key={ep.id}
              type="button"
              onClick={() => onSelect(ep.id)}
              aria-label={`${ep.episode}: LSS ${ep.lss}`}
              className="absolute -top-[5px] -translate-x-1/2 cursor-pointer"
              style={{ left: `${p}%` }}
            >
              <span className={`block w-4 h-4 rounded-full border-2 border-white dark:border-zinc-950 shadow ${dot(ep.tone)} ${isSel ? 'ring-2 ring-offset-1 ring-[#A8672E] dark:ring-[#D08F52]' : ''}`} />
              <span
                className={`absolute ${above ? 'bottom-7' : 'top-7'} left-1/2 text-[11px] leading-tight whitespace-nowrap text-center`}
                style={{ transform: `translateX(${shift})` }}
              >
                <span className="block text-zinc-500 dark:text-zinc-400">{ep.short}</span>
                <span className={`inline-block mt-0.5 px-1.5 rounded font-mono tabular-nums text-xs ${badgeTone(ep.tone)}`}>{ep.lss}</span>
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * Page
 * ========================================================================== */
export default function ArticlePage() {
  const [activeLayer, setActiveLayer] = useState<LayerId>('all');
  const [selectedEpisodeId, setSelectedEpisodeId] = useState<string>('covid2020');

  const selectedEpisode = BACKTEST_EPISODES.find((ep) => ep.id === selectedEpisodeId) ?? BACKTEST_EPISODES[1];

  const layerFilters: { id: LayerId; label: string }[] = [
    { id: 'all', label: 'All Four Layers' },
    { id: 'layer1', label: 'Onshore Funding & Repo' },
    { id: 'layer2', label: 'Sovereign & Short-Term CP' },
    { id: 'layer3', label: 'Credit, Offshore USD & ETFs' },
    { id: 'layer4', label: 'Equities, Vol & Microstructure' },
  ];

  const badgeTone = (tone: 'positive' | 'accent' | 'negative') => {
    if (tone === 'positive') {
      return 'bg-[#1D8A70]/10 dark:bg-[#3CBF9C]/15 text-[#1D8A70] dark:text-[#3CBF9C] border border-[#1D8A70]/30 dark:border-[#3CBF9C]/30';
    }
    if (tone === 'negative') {
      return 'bg-[#BC4128]/10 dark:bg-[#E2694A]/15 text-[#BC4128] dark:text-[#E2694A] border border-[#BC4128]/30 dark:border-[#E2694A]/30';
    }
    return 'bg-[#A8672E]/10 dark:bg-[#D08F52]/15 text-[#A8672E] dark:text-[#D08F52] border border-[#A8672E]/30 dark:border-[#D08F52]/30';
  };

  return (
    <ArticleFrame
      slug="defining-detecting-quantifying-market-liquidity-dry-ups"
      additionalDisclaimer="The Liquidity Stress Score, its weights, and its backtest values are an illustrative research framework, partly calibrated with indicative inputs where free data is truncated. Market figures reflect third-party sources as of early December 2026. Nothing here is investment advice."
    >
      <div className="text-zinc-900 dark:text-zinc-100 space-y-12">
        {/* ================= Snapshot + Key Takeaways ================= */}
        <section className="space-y-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">OFR FSI (Dec 2, 2026)</p>
              <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">-1.78</p>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">Benign surface stress</p>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">STLFSI4 / NFCI (Nov 27, 2026)</p>
              <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">-0.14 / -0.41</p>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">Calm weekly conditions</p>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">SRF Draw (Nov 30, 2026)</p>
              <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#BC4128] dark:text-[#E2694A]">$41.67B</p>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">Month-end NY Fed repo take-up</p>
            </div>
            <div className="p-3.5 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
              <p className="text-xs text-zinc-500 dark:text-zinc-400">E-mini S&amp;P Depth (Late Nov 2026)</p>
              <p className="mt-1 font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#BC4128] dark:text-[#E2694A]">$1.5M</p>
              <p className="mt-0.5 text-xs text-zinc-600 dark:text-zinc-400">Goldman Sachs via press</p>
            </div>
          </div>

          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-5">
            <h2 className="font-serif text-lg font-normal text-[#A8672E] dark:text-[#D08F52] mb-3">Key Takeaways</h2>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Endogenous phase transition:</strong> A systemic liquidity
                dry-up occurs when private market-maker balance-sheet capacity collapses and severs{' '}
                <TermTooltip
                  term="par convertibility"
                  definition="The fixed 1:1 price of bank deposits in terms of central bank currency—or narrow dealer spreads across securities—straddling tiers of Mehrling's Hierarchy of Money."
                />{' '}
                between credit instruments and central bank money, requiring three simultaneous conditions: collapsing
                secondary-market execution, binding intermediary funding constraints, and cross-asset contagion that freezes
                primary issuance.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Consistent lead-lag hierarchy:</strong> Across five modern
                stress episodes (2008, 2019, 2020, 2023, and 2024), structural reserve-scarcity telemetry and equity volatility
                term-structure inversions provide the earliest signals, whereas cash credit spreads (IG/HY OAS) and weekly
                indices (<span className="font-mono tabular-nums">NFCI</span>) lag by days to weeks.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">False-positive quarantine:</strong> Raw spreads suffer
                recurring calendar and microstructure noise—quarter-end G-SIB window dressing, Treasury settlement and tax
                drains, and pre-market options quote artifacts—requiring calendar de-seasonalization, robust Median/MAD
                normalization, cross-layer breadth gating, and multi-day persistence filters.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Late-2026 structural fragility beneath calm pricing:</strong>{' '}
                One year after the Federal Reserve ended quantitative tightening on{' '}
                <span className="font-mono tabular-nums">Dec 1, 2025</span> and weeks ahead of the{' '}
                <span className="font-mono tabular-nums">Dec 31, 2026</span> SEC cash Treasury clearing deadline, benign stress
                composites contrast with{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$41.67B</span> month-end Standing
                Repo Facility draws and <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">$1.5M</span>{' '}
                E-mini S&amp;P 500 top-of-book depth.
              </li>
            </ul>
          </div>
        </section>

        {/* ================= Formal Definitions ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">
              Formal Definitions and Criteria from Textbooks, Academic Research, and Policy Institutions
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Because liquidity is multidimensional and cannot be observed directly, microstructure textbooks, financial
              economics, and central bank frameworks establish complementary criteria for when private intermediation breaks
              down.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">
              Foundational Microstructure and Banking Textbooks
            </h3>
            <ul className="space-y-3 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Larry Harris (Trading and Exchanges, 2003):</strong>{' '}
                Defines liquidity operationally as &ldquo;the ability to trade when you want to trade&rdquo; and &ldquo;the
                object of bilateral search&rdquo; across four interacting dimensions:{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">width</span> (bid-ask spread),{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">depth</span> (quoted volume at and across price
                levels), <span className="font-medium text-zinc-900 dark:text-zinc-100">immediacy</span> (execution time for
                size at cost), and <span className="font-medium text-zinc-900 dark:text-zinc-100">resiliency</span> (price
                reversion speed after uninformed order-flow shocks). A dry-up hits when fundamental uncertainty widens
                value-trader outside spreads just as risk-averse dealers withdraw immediacy.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">
                  Thierry Foucault, Marco Pagano, &amp; Ailsa Röell (Market Liquidity, 2013; 2nd ed. 2023/2024):
                </strong>{' '}
                Formalizes the feedback between{' '}
                <TermTooltip
                  term="market liquidity"
                  definition="The ease of trading a security with minimal price impact (Foucault, Pagano, & Röell, 2013) or rapidly buying/selling sizable volume at low cost (IMF GFSR, 2015)."
                />{' '}
                and{' '}
                <TermTooltip
                  term="funding liquidity"
                  definition="The ease with which intermediaries raise capital or collateralized financing to carry inventory (Foucault et al., 2013) and the shadow cost of speculator capital (Brunnermeier & Pedersen, 2009)."
                />
                , detailing endogenous breakdowns via &ldquo;low-liquidity traps,&rdquo; pick-off risk from toxic speed
                arbitrage, and limits to arbitrage; subsequent <em>Management Science</em> models show binding leverage caps
                establish a maximum trade size <InlineMath math={m`q_{\max}`} /> above which intermediation ceases.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Maureen O&apos;Hara (1995) &amp; Joel Hasbrouck (2007):</strong>{' '}
                Anchor quote withdrawal in sequential adverse selection (Glosten &amp; Milgrom, 1985) and dealer
                inventory-control models (Amihud &amp; Mendelson, 1980; Ho &amp; Stoll, 1981; O&apos;Hara &amp; Oldfield, 1986),
                paired with discrete-time empirical transaction-cost decompositions.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Perry Mehrling (The New Lombard Street, 2011; 2012):</strong>{' '}
                Models finance as a dynamic{' '}
                <TermTooltip
                  term="Hierarchy of Money"
                  definition="Pyramid of balance sheets with central bank currency and reserves at the apex, followed by commercial bank deposits and private-sector securities."
                />{' '}
                and formally defines a liquidity crisis as &ldquo;the pressure to make good on the promised monetary qualities
                of the liabilities.&rdquo;
              </li>
            </ul>

            <ComparisonCard
              title="Harris (2003) — Division of Microstructure Liquidity Supply"
              leftTitle="Dealer Market Makers"
              leftTone="accent"
              leftItems={[
                'Supply immediacy by standing ready to absorb incoming market orders.',
                'Avoid sustained directional inventory exposures.',
                'Retreat rapidly when adverse-selection or inventory ruin bounds tighten.',
              ]}
              rightTitle="Block Dealers & Value Traders"
              rightTone="positive"
              rightItems={[
                'Supply depth and resiliency by resolving adverse selection.',
                'Absorb temporary mispricings to restore fundamental valuations.',
                'Widen outside spreads under heightened fundamental uncertainty, collapsing all four dimensions simultaneously with dealer retreat.',
              ]}
            />

            <FormulaPanel
              label="O'Hara (1995) & Hasbrouck (2007) — Adverse Selection & Empirical Spread Decomposition"
              rows={[
                { name: 'Glosten-Milgrom zero-profit spread', math: m`s = A - B = \mu\,(V_H - V_L)` },
                { name: 'Roll (1984) implied spread', math: m`\text{Spread}_{Roll} = 2\sqrt{-\gamma_1},\quad \gamma_1 = \mathrm{Cov}(\Delta p_t, \Delta p_{t-1}) = -c^2` },
                { name: 'Hasbrouck generalized Roll', math: m`\text{Total spread} = 2(c + \lambda),\quad \gamma_1 = -c\,(c + \lambda)` },
                { name: 'Glosten-Harris (1988) update', math: m`\Delta m_t = Q_t\,(z_0 + z_1 V_t)` },
                {
                  name: 'Effective spread decomposition',
                  math: m`\underbrace{2D_k(P_k - M_k)}_{ES_k} = \underbrace{2D_k(P_k - M_{k+h})}_{RS_{k,h}} + \underbrace{2D_k(M_{k+h} - M_k)}_{PI_{k,h}}`,
                },
              ]}
              empiricalNote={m`Breakdown rule: liquidity supply breaks down when adverse-selection price impact exceeds the effective spread (⟪PI_{k,h} > ES_k⟫), turning realized spreads negative (⟪RS_{k,h} < 0⟫) and inflicting systematic losses on market makers.`}
            />

            <ComparisonCard
              title="Mehrling (2011 / 2012) — Hierarchy of Money Regimes & Crisis Distinction"
              leftTitle="Elasticity (Credit Expansion) & Solvency Pressure"
              leftTone="positive"
              leftItems={[
                'Hierarchy flattens: shadow-money instruments (repo, commercial paper, prime MMF shares) trade almost interchangeably with cash.',
                'Market makers maintain tight 1:1 par convertibility across adjacent tiers.',
                'Solvency crisis: pressures the price of credit.',
              ]}
              rightTitle="Discipline (Credit Contraction) & Liquidity Crisis"
              rightTone="negative"
              rightItems={[
                'Survival constraint reasserts itself, demanding settlement in higher-tier central bank reserves.',
                'Hierarchy steepens violently as lower-tier credit loses immediate convertibility into cash.',
                'Liquidity crisis: collapse in par convertibility requiring central bank Dealer-of-Last-Resort intervention.',
              ]}
            />
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">
              Seminal Academic Research Criteria
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Kyle (1985, Econometrica):</strong> Formalizes tightness,
                depth, and resiliency via{' '}
                <TermTooltip
                  term="Kyle's Lambda"
                  definition="Linear price impact per unit of aggregate signed net order flow (λ = σ_v / 2σ_u); its inverse 1/λ defines market depth."
                />{' '}
                in a strategic auction facing informed flow <InlineMath math="x" /> and noise flow <InlineMath math="u" />.
                Liquidity dries up as fundamental uncertainty (<InlineMath math={m`\sigma_v`} />) surges while two-way noise
                flow (<InlineMath math={m`\sigma_u`} />) withdraws.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Amihud (2002, J. Financial Markets):</strong> Provides a
                low-frequency daily proxy (<span className="font-mono">ILLIQ</span>) for Kyle&apos;s{' '}
                <InlineMath math={m`\lambda`} />. Empirical caveats: close-to-close returns blend overnight news
                jumps—substituting open-to-close returns (
                <TermTooltip
                  term="OCAM"
                  definition="Open-to-Close Amihud refinement that strips overnight information jumps out of daily ILLIQ, raising estimated cross-sectional liquidity premia by 50%–120%."
                />
                ) raises estimated cross-sectional liquidity premia by{' '}
                <span className="font-mono tabular-nums">50%–120%</span>—and cross-sectional{' '}
                <span className="font-mono">ILLIQ</span> correlates <span className="font-mono tabular-nums">0.94</span> with
                inverse dollar volume.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Pástor &amp; Stambaugh (2003, J. Political Economy):</strong>{' '}
                Isolates systematic liquidity through temporary volume-induced return reversals; deep negative troughs in
                cross-sectional innovations <InlineMath math="L_t" /> flag the 1973 oil embargo, 1987 crash, 1997 Asian crisis,
                and 1998 LTCM collapse.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">
                  Brunnermeier &amp; Pedersen (2009, RFS) &amp; Gârleanu &amp; Pedersen (2011):
                </strong>{' '}
                Unite market illiquidity (<InlineMath math={m`\Lambda`} />) and funding illiquidity under an aggregate margin
                constraint; binding constraints generate persistent{' '}
                <TermTooltip
                  term="Law of One Price (LoOP) violations"
                  definition="Persistent pricing 'bases' between cash assets and derivatives with identical cash flows, proportional to margin differentials multiplied by constrained arbitrageurs' shadow funding cost ψ_t."
                />
                .
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">Adrian &amp; Shin (2010), Duffie (2010), &amp; Nagel (2012):</strong>{' '}
                Broker-dealers actively manage VaR limits, creating{' '}
                <TermTooltip
                  term="procyclical leverage"
                  definition="Active VaR-driven broker-dealer balance-sheet management where leverage rises with asset values (dL/dA > 0), adjusted primarily through overnight repos and reverse repos."
                />{' '}
                (<InlineMath math="dL/dA > 0" /> vs. household <InlineMath math="dL/dA < 0" /> and commercial bank{' '}
                <InlineMath math={m`dL/dA \approx 0`} />);{' '}
                <TermTooltip
                  term="slow-moving arbitrage capital"
                  definition="Delayed capital deployment caused by investor inattention, OTC search frictions, and slow dealer recapitalization, producing steep temporary overshooting and protracted LoOP anomalies."
                />{' '}
                prolongs CDS-bond dislocations; and <span className="font-mono">VIX</span> strongly predicts rising expected
                returns and Sharpe ratios to <span className="font-mono tabular-nums">$1-long/$1-short</span> equity reversal
                liquidity provision.
              </li>
            </ul>

            <FormulaPanel
              label="Core Academic Liquidity & Margin-Constraint Criteria"
              rows={[
                { name: 'Kyle (1985)', math: m`p = p_0 + \lambda y,\quad \lambda = \frac{\sigma_v}{2\sigma_u},\quad \text{Depth} = \frac{1}{\lambda} = \frac{2\sigma_u}{\sigma_v}` },
                { name: 'Reduced-form intraday', math: m`\Delta m_t = \alpha + \lambda_{emp}\, q_t + \varepsilon_t` },
                { name: 'Amihud (2002)', math: m`ILLIQ_{iy} = \frac{1}{D_{iy}} \sum_{d=1}^{D} \frac{|R_{iyd}|}{VOLD_{iyd}} \times 10^6` },
                {
                  name: 'Pástor & Stambaugh (2003)',
                  math: m`r^e_{i,d+1,t} = \theta_{i,t} + \phi_{i,t}\, r_{i,d,t} + \gamma_{i,t}\,\mathrm{sign}(r^e_{i,d,t})\, v_{i,d,t} + \varepsilon_{i,d+1,t}`,
                },
                { name: 'Brunnermeier-Pedersen (2009)', math: m`\sum_j \left(x_t^{j+} m_t^{j+} + x_t^{j-} m_t^{j-}\right) \le W_t` },
                { name: 'Single-asset constraint', math: m`x\, m(\sigma, \Lambda) \le W(\Lambda) := \max\{0,\ B + x_0\,(E_1[v] - \Lambda)\}` },
              ]}
              empiricalNote="Empirical crisis calibration: Kyle's λ jumped 5–6x norm in March 2020 Treasuries; S&P 500 Amihud ILLIQ averaged 2.78 × 10⁻⁷ (2023–2025 pre-event) and doubled from 3.24 to 7.17 × 10⁻⁷ during March 28, 2025 stress."
            />

            <ComparisonCard
              title="Brunnermeier & Pedersen (2009) — Interlocking Funding-Liquidity Spirals"
              leftTitle="Loss Spiral"
              leftTone="negative"
              leftItems={[
                m`Mark-to-market losses on initial holdings ⟪x_0⟫ directly erode intermediary wealth ⟪W_t⟫.`,
                'Reduced net equity forces position liquidations into thin markets.',
                m`Forced sales depress prices further and widen market illiquidity ⟪\Lambda⟫.`,
              ]}
              rightTitle="Margin Spiral"
              rightTone="negative"
              rightItems={[
                m`Financiers raise collateral haircuts ⟪m(\sigma, \Lambda)⟫ as volatility ⟪\sigma⟫ and illiquidity ⟪\Lambda⟫ rise.`,
                'Higher haircuts force steeper deleveraging even without new fundamental news.',
                'Combines with the loss spiral to trigger a discontinuous liquidity dry-up.',
              ]}
            />
          </div>

          <div className="space-y-4">
            <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">
              Central Bank and Regulatory Frameworks
            </h3>
            <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5 leading-relaxed">
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">BIS / CGFS (Papers No. 52 &amp; 55; Fender &amp; Lewrick, 2015):</strong>{' '}
                Warn against{' '}
                <TermTooltip
                  term="liquidity illusion"
                  definition="Condition in which narrow bid-ask spreads during benign cycles disguise shrinking dealer inventory buffers, falling corporate bond block-trade sizes, and heightened market bifurcation."
                />{' '}
                and identify systemic dry-ups via wide negative{' '}
                <TermTooltip
                  term="covered interest parity (CIP) deviations"
                  definition="Cross-currency swap basis (x_{t,t+n}) where synthetic USD borrowing costs exceed direct cash USD rates due to dealer balance-sheet constraints."
                />{' '}
                and NBFI margin spirals.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">IMF GFSR (2015 Ch. 2; 2022–2025):</strong> Separates{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">liquidity level</span> from{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">liquidity resilience</span> (capacity to
                withstand shocks without sudden evaporation), monitoring sovereign futures book depth, curve fitting errors, 3M
                OIS CIP bases, and open-ended fund mismatches.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">OFR Financial Stress Index (OFR WP 17-04, 2017):</strong>{' '}
                Defines systemic stress as the coincident rise of four conditions (valuation uncertainty, information
                asymmetry, lower willingness to hold risky assets, and lower willingness to hold illiquid assets) via a
                33-variable dynamic factor across five pillars; systemic thresholds{' '}
                <span className="font-mono tabular-nums text-[#BC4128] dark:text-[#E2694A]">≥+7.50</span> were reached almost
                exclusively in 2008–2009 and March 2020.
              </li>
              <li>
                <strong className="text-zinc-900 dark:text-zinc-100">
                  Federal Reserve &amp; NY Fed (Fleming 2003; Adrian, Boyarchenko, &amp; Shachar 2017; Duffie 2023; FEDS 2025-014):
                </strong>{' '}
                Prove trading volume is a poor liquidity proxy (volume surges during panics while average trade size plunges).
                10Y Treasury price impact responds nonlinearly to volatility under stress,{' '}
                <span className="font-medium text-zinc-900 dark:text-zinc-100">
                  market depth recovers far more slowly than spreads or price impact
                </span>
                , and marketable Treasury debt has expanded nearly <span className="font-mono tabular-nums">4x</span> relative
                to primary dealer balance sheets under SLR and Volcker constraints.
              </li>
            </ul>

            <ComparisonCard
              title="Central Bank Triage — Localized Flash Event vs. Systemic Liquidity Dry-Up"
              leftTitle="Localized Flash Event"
              leftTone="accent"
              leftItems={[
                'Confined to a single venue or crowded positioning pocket (e.g., Aug 2024 yen carry unwind).',
                'Orderly CCP clearing and unperturbed core money-market funding.',
                'Rapid self-reversion without emergency central bank intervention.',
              ]}
              rightTitle="Systemic Liquidity Dry-Up"
              rightTone="negative"
              rightItems={[
                'Persistent Law of One Price violations: wide negative CIP bases, negative swap spreads, and Treasury curve RMSE noise.',
                'Procyclical margin spirals across NBFIs and dealer intermediation bottlenecks.',
                'Cross-asset contagion pushing OFR FSI ≥+7.50 (+10.27 Mar 2020; +29.32 Oct 2008).',
              ]}
            />

            <FormulaPanel
              label="Hu, Pan, & Wang (2013) — Off-the-Run U.S. Treasury Curve Fitting Noise"
              rows={[{ name: 'Svensson spline RMSE (bps)', math: m`Noise_t = \sqrt{\frac{1}{N_t}\sum_{i=1}^{N_t}\left(y_i^m(b_t) - y_i^o\right)^2}` }]}
              empiricalNote="Empirical benchmarks: normal mean 3.61 bps (SD 2.17 bps) | 1998 LTCM 5.89 bps | Mar 2008 Bear Stearns 8.08 bps | 9/11 12.54 bps | Oct–Dec 2008 post-Lehman >15 bps sustained."
            />
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-xl font-normal">Comparative Synthesis of Formal Definitions and Breakdown Thresholds</h3>
            <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                    <th className="py-2.5 px-3 font-semibold min-w-48">Source / Author (Year)</th>
                    <th className="py-2.5 px-3 font-semibold min-w-52">Formal Definition of Liquidity / Crisis</th>
                    <th className="py-2.5 px-3 font-semibold min-w-56">Mathematical or Conceptual Criterion</th>
                    <th className="py-2.5 px-3 font-semibold min-w-56">Observable Breakdown Threshold</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                  {DEFINITIONS_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                      <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{row.source}</td>
                      <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{row.definition}</td>
                      <td className="py-3 px-3 text-xs text-zinc-700 dark:text-zinc-300">
                        <Rich text={row.criterion} />
                      </td>
                      <td className="py-3 px-3 text-zinc-800 dark:text-zinc-200">
                        <Rich text={row.threshold} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ================= Transmission & Regimes ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Transmission Mechanisms and Regime Taxonomy</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Localized illiquidity escalates into a systemic{' '}
              <TermTooltip
                term="Dash for Cash"
                definition="Systemic liquidity dry-up defined by pecking-order liquidation of safe-haven assets (Treasuries and gold alongside equities), collapsed cash-bond price discovery, and primary debt issuance freezes."
              />{' '}
              only when a shock crosses from one balance-sheet sector into core collateral and cash-intermediation plumbing.
            </p>
          </div>

          <InfographicSlot alt="Quantifying financial market liquidity dry-ups: four-stage escalation, four-layer monitoring architecture, regime taxonomy, and historical crisis calibration" />

          <div className="space-y-3">
            <h3 className="font-serif text-xl font-normal">Anatomy of Escalation into a Dash for Cash</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">1 · Localized Trigger</p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                  <li>
                    Macroeconomic volatility and asset-price shock, or a sudden reserve/funding drain (such as abrupt Treasury
                    General Account absorption or uninsured bank deposit run) strikes leveraged balance sheets.
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">2 · Intermediary Bottleneck</p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                  <li>
                    One-sided selling collides with <span className="font-mono tabular-nums">5%–6%</span> U.S. G-SIB
                    Supplementary Leverage Ratio limits, G-SIB surcharges, Volcker inventory scrutiny, and a{' '}
                    <span className="font-mono tabular-nums">~4x</span> expansion of marketable Treasuries relative to primary
                    dealer balance sheets.
                  </li>
                  <li>
                    Rising realized volatility tightens dealer VaR limits, causing quote withdrawal and a shift from principal
                    risk-taking to agency brokering.
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">3 · Interlocking Loss and Margin Spirals</p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                  <li>
                    Relative-value hedge funds running Treasury basis trades at median{' '}
                    <span className="font-mono tabular-nums">17.6x</span> leverage (average{' '}
                    <span className="font-mono tabular-nums">21x</span>, up to <span className="font-mono tabular-nums">50x</span>{' '}
                    in low-haircut repo) hit simultaneous mark-to-market loss spirals and same-day cash CCP variation margin
                    calls.
                  </li>
                  <li>
                    Open-ended bond funds and prime MMFs face first-mover runs—amplified in March 2020 by the{' '}
                    <span className="font-mono tabular-nums">30%</span> weekly liquid asset threshold—steepening the Hierarchy
                    of Money violently.
                  </li>
                </ul>
              </div>
              <div className="p-4 rounded-lg border border-[#BC4128]/35 dark:border-[#E2694A]/35 bg-[#BC4128]/5 dark:bg-[#E2694A]/10 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">
                  4 · Systemic Dash for Cash &amp; Policy Circuit Breaker
                </p>
                <ul className="space-y-1.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                  <li>
                    <strong className="text-zinc-900 dark:text-zinc-100">Pecking-order liquidation:</strong> Mar 9–18, 2020 saw
                    10Y Treasury yields spike <span className="font-mono tabular-nums">+64–65 bps</span> and gold fall{' '}
                    <span className="font-mono tabular-nums">12%</span> alongside crashing equities.
                  </li>
                  <li>
                    <strong className="text-zinc-900 dark:text-zinc-100">Primary freeze &amp; bank spillover:</strong> New
                    leveraged loans halted and IG issuance dropped abruptly; corporate revolver draws accounted for an estimated{' '}
                    <span className="font-mono tabular-nums">53%</span> of Q1 2020 loan expansion at U.S. affiliates of non-US
                    banks.
                  </li>
                  <li>
                    <strong className="text-[#1D8A70] dark:text-[#3CBF9C]">Circuit breaker:</strong> Terminates only via central
                    bank Dealer-of-Last-Resort tools (emergency repo, FX swap lines, targeted credit backstops, and
                    market-functioning purchases).
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="font-serif text-xl font-normal">Four-Regime Operational Taxonomy</h3>
            <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                    <th className="py-2.5 px-3 font-semibold min-w-40">Regime</th>
                    <th className="py-2.5 px-3 font-semibold min-w-52">Operational Definition &amp; Balance-Sheet State</th>
                    <th className="py-2.5 px-3 font-semibold min-w-56">Microstructure &amp; Pricing Signature</th>
                    <th className="py-2.5 px-3 font-semibold min-w-52">Cross-Layer Breadth &amp; Correlations</th>
                    <th className="py-2.5 px-3 font-semibold min-w-44">Historical Exemplars</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                  {REGIMES_TABLE.map((row, idx) => (
                    <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                      <td className="py-3 px-3">
                        <span className={`inline-block px-2 py-0.5 rounded font-mono text-xs font-medium ${badgeTone(row.tone)}`}>{row.regime}</span>
                      </td>
                      <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{row.state}</td>
                      <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.signature}</td>
                      <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{row.breadth}</td>
                      <td className="py-3 px-3 text-xs text-zinc-600 dark:text-zinc-400">{row.exemplars}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ================= Indicator Matrix ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Comprehensive Indicator Matrix and Exact Data Sources</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Surveillance triangulates four sequential layers—judging every indicator against both absolute structural
              thresholds and rolling Median/MAD statistical triggers.
            </p>
          </div>

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter indicator layers">
            {layerFilters.map((f) => {
              const isSelected = activeLayer === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveLayer(f.id)}
                  className={`px-3 py-1.5 rounded-md text-xs font-mono transition-colors cursor-pointer border ${
                    isSelected
                      ? 'bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-zinc-950 border-[#A8672E] dark:border-[#D08F52] font-semibold'
                      : 'bg-zinc-50 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-zinc-200 dark:border-zinc-800 hover:border-[#A8672E] dark:hover:border-[#D08F52]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {(activeLayer === 'all' || activeLayer === 'layer1') && (
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">Onshore Funding and Repo Plumbing</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Tracks immediate Treasury-to-reserve convertibility at the apex of the hierarchy, where{' '}
                <span className="font-mono">SOFR</span> aggregates <span className="font-mono tabular-nums">$1T–$3T</span> in
                daily overnight volume across tri-party, GCF, and cleared bilateral (DVP) venues.
              </p>
              <FormulaPanel
                label="Net System Liquidity Formula & 2026 Reserve Plumbing"
                rows={[{ name: 'Net system liquidity', math: m`NetLiq_t = WALCL_t - WTREGEN_t - RRPONTSYD_t` }]}
                empiricalNote="Mar 25, 2026 Fed report: $3.036T reserves, $837B TGA, $1B ON-RRP | Dec 2, 2026 WALCL: $6.738T. With ON-RRP near zero ($1B–$6B in Q1 2026), TGA swings pass directly to bank reserves dollar-for-dollar."
              />
              <IndicatorTable rows={LAYER1_ROWS} />
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">FRED vs. NY Fed SRF coverage:</strong> FRED&apos;s{' '}
                  <span className="font-mono">RPONTSYD</span> captures only Treasury securities (
                  <span className="font-mono tabular-nums">$22.354B</span> on Dec 1, 2026), whereas combined NY Fed SRF
                  operations across Treasury, agency, and MBS collateral in the 8:15 a.m. and 1:30 p.m. ET windows reached{' '}
                  <span className="font-mono tabular-nums">$34.01B</span> on Dec 1 and{' '}
                  <span className="font-mono tabular-nums">$41.67B</span> on Nov 30, 2026.
                </li>
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">Post-QT2 reserve purchases:</strong> The Fed ended QT2 on{' '}
                  <span className="font-mono tabular-nums">Dec 1, 2025</span> and launched roughly{' '}
                  <span className="font-mono tabular-nums">$40B/month</span> in Reserve Management Purchases on{' '}
                  <span className="font-mono tabular-nums">Dec 10, 2025</span>.
                </li>
              </ul>
            </div>
          )}

          {(activeLayer === 'all' || activeLayer === 'layer2') && (
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">
                Sovereign Collateral and Unsecured Short-Term Funding
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Tracks U.S. Treasury collateral functioning, unsecured financial commercial paper, and central bank composite
                stress indices; rate volatility spikes (<span className="font-mono">MOVE</span>) mechanically tighten dealer
                VaR budgets and collateral haircuts across downstream markets.
              </p>
              <FormulaPanel
                label="Treasury Cash-Futures Basis"
                rows={[{ name: 'Gross basis', math: m`Basis_t = P_{cash,t} - CF \times P_{fut,t}` }]}
                empiricalNote="Fed estimates ≥$317B basis trade amassed since Q1 2022 & ~$600B Form PF NetRepo by Sep 2023. Mar 2020 saw ~$80B–$100B basis unwind as 2Y basis-vs-bill widened toward 80–100 bps in OFR plots."
              />
              <IndicatorTable rows={LAYER2_ROWS} />
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5">
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">MOVE vendor divergence:</strong> ICE&apos;s official
                  report cites a March 15, 2023 high of <span className="font-mono tabular-nums">198.7</span>, while Yahoo
                  Finance&apos;s <span className="font-mono">^MOVE</span> close prints{' '}
                  <span className="font-mono tabular-nums">182.6</span> on March 20, 2023.
                </li>
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">Proprietary GVLQUSD proxy:</strong> Exact{' '}
                  <span className="font-mono">GVLQUSD Index</span> readings are proprietary to Bloomberg; practitioners without
                  a terminal can compute Hu-Pan-Wang Svensson RMSE from daily Treasury quotes or track{' '}
                  <span className="font-mono">^MOVE</span>, whose co-movement with curve noise strengthened substantially
                  post-2008.
                </li>
              </ul>
            </div>
          )}

          {(activeLayer === 'all' || activeLayer === 'layer3') && (
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">
                Credit, Offshore Dollar, and ETF Dislocations
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Monitors private credit spreads,{' '}
                <TermTooltip
                  term="Authorized Participant (AP) arbitrage"
                  definition="Mechanism keeping bond ETF market prices aligned with Net Asset Value (NAV); breaks down when cash-bond bid-ask spreads widen and dealer balance sheets withdraw, producing steep NAV discounts."
                />{' '}
                in bond ETFs, and offshore dollar funding shortages captured by CIP deviations.
              </p>
              <FormulaPanel
                label="Bond ETF Price-to-NAV Discount & Cross-Currency CIP Basis"
                rows={[
                  { name: 'ETF discount', math: m`Disc_t = \frac{P_{close,t} - NAV_t}{NAV_t} \times 100\%` },
                  { name: '3M CIP basis', math: m`x_{t,t+3m} = y^{\$}_{t,t+3m} - \left(y^*_{t,t+3m} - \rho_{t,t+3m}\right)` },
                ]}
                empiricalNote="Mar 2020 dislocations: LQD -5.3%, MUB -5.9%, VTEB -9.4%, HYD -28.3% | JYBSC -144 bps, EUBSC -85 bps (BIS) / OIS-implied -140 bps (ClarusFT) | Oct 2008 3M XCCY ≤-200 bps, 1Y up to 597 bps."
              />
              <IndicatorTable rows={LAYER3_ROWS} />
              <ComparisonCard
                title="March 2020 Diagnostic Asymmetry — Liquidity Crunch vs. Default Repricing"
                leftTitle="High-Grade Balance-Sheet Dislocation"
                leftTone="negative"
                leftItems={[
                  'Safer investment-grade (LQD -5.3%, short IG ETFs -6.9%) and municipal (MUB -5.9%) ETFs suffered severe NAV discounts.',
                  'IG bond-CDS basis blew out to 280–300 bps, explaining ~75% of the IG bond price drop (Haddad et al., 2021; NBER WP 27168).',
                  'Disproportionate dislocation in high-grade credit signals an acute balance-sheet liquidity crunch rather than pure default risk.',
                ]}
                rightTitle="High-Yield Fundamental Repricing"
                rightTone="accent"
                rightItems={[
                  'U.S. high-yield ETF (HYG) tracked NAV closely as cash HY bonds and CDS fell together on genuine default expectations.',
                  'However, European HY ETFs lacking central bank support still developed >5% to >9% discounts (BIS Bulletin No. 6).',
                ]}
              />
            </div>
          )}

          {(activeLayer === 'all' || activeLayer === 'layer4') && (
            <div className="space-y-3">
              <h3 className="font-serif text-xl font-normal border-b border-zinc-200 dark:border-zinc-800 pb-1.5">Equities, Volatility, and Microstructure</h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400">
                Tracks fastest-moving risk-bearing capacity across equity index options and financial futures; because crowded
                positioning unwinds move Layer 4 violently even when funding stays calm, signals must be corroborated by Layers
                1–3.
              </p>
              <FormulaPanel
                label="Volatility Term-Structure Ratio & VIX Futures Slope"
                rows={[
                  { name: 'Implied vol term structure', math: m`IVTS_t = \frac{VIX_t}{VIX3M_t}\quad(> 1.0 = \text{backwardation})` },
                  { name: 'VIX futures slope', math: m`Slope_t = UX1_t - UX2_t\quad(> 0 = \text{backwardation})` },
                ]}
                empiricalNote="Contango holds ~92.2% of days for VIX/VIX3M since 2010 (~84%–85% for futures). Feb 28, 2020 peaked at 1.34 (43d inverted); Aug 2024 peaked 1.1442; Dec 4, 2026 stood at 0.9614."
              />
              <IndicatorTable rows={LAYER4_ROWS} />
              <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                <strong className="text-zinc-900 dark:text-zinc-100">Data-licensing boundary:</strong>{' '}
                <span className="font-mono">VIX</span>, <span className="font-mono">VIX3M</span>,{' '}
                <span className="font-mono">VVIX</span>, Amihud <span className="font-mono">ILLIQ</span>, and rolling{' '}
                <span className="font-mono">SPY/TLT/GLD</span> correlations are free via daily endpoints, whereas real-time
                top-of-book depth for CME <span className="font-mono">ES/ZN</span> and BrokerTec cash Treasuries requires
                commercial feeds (CME MDP 3.0 via Databento or Refinitiv/Bloomberg); public observers rely on lagged Fed
                Financial Stability Reports and NY Fed <em>Liberty Street Economics</em>.
              </p>
            </div>
          )}
        </section>

        {/* ================= Historical Calibration ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Historical Crisis Calibration and Lead-Lag Analysis</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Testing formal criteria across five modern stress episodes confirms that contagion breadth and lead-lag
              sequencing—not isolated prints—separate systemic dry-ups from contained shocks.
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="py-2.5 px-3 font-semibold min-w-40">Metric / Dimension</th>
                  <th className="py-2.5 px-3 font-semibold min-w-48 text-[#BC4128] dark:text-[#E2694A]">2008 GFC (Post-Lehman)</th>
                  <th className="py-2.5 px-3 font-semibold min-w-44 text-[#A8672E] dark:text-[#D08F52]">Sept 2019 Repo Spike</th>
                  <th className="py-2.5 px-3 font-semibold min-w-48 text-[#BC4128] dark:text-[#E2694A]">Mar 2020 Dash for Cash</th>
                  <th className="py-2.5 px-3 font-semibold min-w-44 text-[#A8672E] dark:text-[#D08F52]">Mar 2023 SVB Crisis</th>
                  <th className="py-2.5 px-3 font-semibold min-w-44 text-[#1D8A70] dark:text-[#3CBF9C]">Aug 2024 Yen Unwind</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                {CRISIS_MATRIX.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                    <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{row.dimension}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.gfc2008}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.repo2019}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.covid2020}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.svb2023}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-700 dark:text-zinc-300">{row.yen2024}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ComparisonCard
            title="Lead-Lag Inversion — Endogenous Slow-Burn vs. Exogenous Shock Cascade"
            leftTitle="2007–2008 Endogenous Slow-Burn (Funding Led)"
            leftTone="accent"
            leftItems={[
              'Unsecured funding led Lehman by 13 months: CP–T-Bill breached 100 bps (Aug 15, 2007), TED rose into 150–200 bps, and OFR FSI jumped from -5.33 (Feb 2007) to +2.50 (Aug 2007).',
              'Cash credit and weekly composites lagged the Oct 10, 2008 funding/vol peak by 7 to 9 weeks: NFCI peaked Nov 28, IG OAS Dec 5, HY OAS Dec 15.',
            ]}
            rightTitle="March 2020 Exogenous Cascade (Volatility Led)"
            rightTone="negative"
            rightItems={[
              'VIX/VIX3M inverted Feb 24—nearly 2 weeks before Treasury bid-ask and depth deteriorated (Mar 6–9).',
              'SOFR, Fed overnight repo ($152.75B), and OFR FSI (+10.27) peaked 3 weeks later (Mar 17–19).',
              'Cash credit HY/IG OAS (Mar 23) and CP–T-Bill (Mar 25) hit maximum dislocation 4 weeks after initial inversion.',
            ]}
          />

          <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Advance structural plumbing warning (Sept 2019):</strong> NY
              Fed{' '}
              <TermTooltip
                term="Reserve Demand Elasticity (RDE)"
                definition="Econometric slope of the EFFR–IORB spread with respect to bank reserves; crosses into negative territory 6 to 9 months ahead of acute reserve scarcity."
              />{' '}
              crossed into its negatively sloped region <span className="font-mono tabular-nums">6 to 9 months</span> ahead of
              Sept 17, 2019; top-10 repo-active BHC reserves dropped below <span className="font-mono tabular-nums">$580B</span>,
              and Fedwire incoming payment delays hit a sample-record <span className="font-mono tabular-nums">155 minutes</span>{' '}
              on Sept 16—one full day before <span className="font-mono">SOFR</span> hit{' '}
              <span className="font-mono tabular-nums">5.25%</span> and <span className="font-mono">SOFR99</span> hit{' '}
              <span className="font-mono tabular-nums">9.00%</span>.
            </li>
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Par-valuation containment (March 2023):</strong>{' '}
              <span className="font-mono">MOVE</span> began rising days before <span className="font-mono">VIX</span> (2Y yield
              fell <span className="font-mono tabular-nums">&gt;60 bps</span> on Mar 13, steepest 1-day drop since 1987).
              Despite record Discount Window Primary Credit (
              <span className="font-mono tabular-nums">$152.85B–$152.9B</span>), over{' '}
              <span className="font-mono tabular-nums">$2T</span> in ON-RRP buffers anchored{' '}
              <span className="font-mono">SOFR–IORB</span> and the BTFP lent against underwater Treasuries/MBS at par
              value—allowing Treasuries to rally normally as safe-haven hedges.
            </li>
            <li>
              <strong className="text-zinc-900 dark:text-zinc-100">Microstructure quote artifacts (August 2024):</strong> BIS
              Bulletin No. 95 and an April 2025 SEC DERA working paper found{' '}
              <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">&gt;85%</span> of spot{' '}
              <span className="font-mono">VIX</span>&apos;s pre-market jump to{' '}
              <span className="font-mono tabular-nums">65.73</span> (+180%) stemmed from asymmetric bid-ask widening on
              illiquid pre-market OTM SPX puts (ATM spreads <span className="font-mono tabular-nums">&lt;$1 → ≥$50</span>;
              3500-strike puts <span className="font-mono tabular-nums">$0.20 → &gt;$15</span>), while front-month futures
              stayed <span className="font-mono tabular-nums">&lt;35</span> and 21-day realized S&amp;P vol peaked at just{' '}
              <span className="font-mono tabular-nums">23.0%</span>.
            </li>
          </ul>

          <ComparisonCard
            title="March 2020 Treasury Selloff — Contested Empirical Attribution"
            leftTitle="Leveraged Basis-Trade Amplifier View (BIS / Brookings)"
            leftTone="accent"
            leftItems={[
              'Schrimpf, Shin, & Sushko (2020) and Kashyap et al. (2025) emphasize leveraged hedge-fund Treasury basis-trade unwinds (~$80B–$100B) as a potent acute stress amplifier.',
              'Highlights futures variation margin spikes forcing rapid deleveraging through congested dealer balance sheets.',
            ]}
            rightTitle="Foreign & Mutual-Fund Liquidation View (OFR / Fed Board)"
            rightTone="positive"
            rightItems={[
              'OFR Brief 20-01 and Vissing-Jorgensen (2021) find foreign official/private investors (~$300B) and U.S. mutual funds (~$236B–$266B) drove the majority of cash Treasury sales.',
              'Documents that futures-deliverable basis Treasuries actually retained stronger relative valuations than comparable off-the-run bonds.',
            ]}
          />
        </section>

        {/* ================= False Positives ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Filtering False Positives: Signal vs. Noise</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Raw daily spreads fire chronic false alarms around scheduled balance-sheet snapshots, fiscal cash flows, and
              regulatory transitions unless explicitly adjusted before scoring.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-1.5">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Month-End, Quarter-End &amp; Year-End G-SIB Window Dressing</p>
              <ul className="space-y-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  Non-U.S. G-SIBs reporting quarter-end leverage snapshots contract tri-party repo by roughly{' '}
                  <span className="font-mono tabular-nums">10%</span> of the entire market every quarter-end (Munyan, OFR WP
                  15-22) and widen short-term CIP bases (Du et al., 2018).
                </li>
                <li>
                  Year-end U.S. G-SIB surcharge snapshots drove SRF draws of <span className="font-mono tabular-nums">$74.6B</span>{' '}
                  (Dec 31, 2025) and <span className="font-mono tabular-nums">$41.67B</span> (Nov 30, 2026). On{' '}
                  <span className="font-mono tabular-nums">Oct 16, 2026</span>, BCBS finalized SCO40/DIS75 averaging rules
                  (best-efforts 2028; mandatory on 2029 data for 2030 assessment).
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-1.5">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Treasury Settlements, MBS Cycles &amp; Tax Deadlines</p>
              <ul className="space-y-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  Mid-month (15th) and month-end Treasury coupon settlements, four monthly SIFMA Agency MBS TBA dates, and 4:00
                  p.m. ET month-end index rebalancing push collateral onto dealer balance sheets.
                </li>
                <li>
                  Federal tax dates (Apr 15, Jun 15, Sep 15, Dec 15) pull deposits directly into the TGA (
                  <span className="font-mono">WTREGEN</span>) without an ON-RRP cushion (Apr 19–20, 2022 reserve trough; Apr
                  15, 2026 <span className="font-mono tabular-nums">$10.46B</span> SRF usage).
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-1.5">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">QT Reserve Transitions &amp; SEC Clearing Migration</p>
              <ul className="space-y-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  Money-market rates move nonlinearly across reserve regimes: abundant (
                  <span className="font-mono tabular-nums">&gt;12%–13%</span> of bank assets), ample (
                  <span className="font-mono tabular-nums">8%–12%</span>), and scarce (
                  <span className="font-mono tabular-nums">≤8%–10%</span>).
                </li>
                <li>
                  The SEC Treasury clearing mandate—effective <span className="font-mono tabular-nums">Dec 31, 2026</span>{' '}
                  (cash) and <span className="font-mono tabular-nums">Jun 30, 2027</span> (repo, with Oct 30, 2026 exemptive
                  relief for certain inter-affiliate/non-U.S. repos)—is shifting client repo into FICC Sponsored Repo, altering{' '}
                  <span className="font-mono">SOFR–TGCR</span> baselines.
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-1.5">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Pre-Market Quote Artifacts &amp; SRF Double-Counting Trap</p>
              <ul className="space-y-1 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  Pre-market option mid-quote widening artificially spikes spot <span className="font-mono">VIX</span> (as on
                  Aug 5, 2024).
                </li>
                <li>
                  Summing consecutive daily overnight SRF prints (e.g., adding{' '}
                  <span className="font-mono tabular-nums">$23.15B + $41.67B + $34.01B + $2.60B</span> across Nov 27–Dec 2,
                  2026 into a misleading &ldquo;$101B injection&rdquo;) double-counts maturing 24-hour loans; always monitor
                  single-day net outstanding balance.
                </li>
              </ul>
            </div>
          </div>

          <FormulaPanel
            label="Calendar De-Seasonalization & Asymmetric Robust Z-Score"
            rows={[
              {
                name: 'Calendar regression (252d)',
                math: m`y_t = \alpha + \beta_1 D^{ME}_t + \beta_2 D^{QE}_t + \beta_3 D^{YE}_t + \beta_4 D^{Tax}_t + \beta_5 D^{Settle}_t + \varepsilon_t`,
              },
              { name: 'De-seasonalized input', math: m`\tilde y_t = \alpha + \varepsilon_t` },
              { name: 'Clamped Median/MAD z-score', math: m`z_{i,t} = \mathrm{clip}\!\left(\frac{\tilde x_{i,t} - Med_i}{1.4826\cdot MAD_i},\ 0,\ 5\right)` },
            ]}
            empiricalNote="Asymmetric zero-flooring prevents extreme calm in one market from masking acute stress in another, while the 5.0σ upper clip prevents a single outlier from dominating the composite score."
          />

          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="py-2.5 px-3 font-semibold min-w-44">Distortion Type</th>
                  <th className="py-2.5 px-3 font-semibold min-w-48">Statistical Adjustment Method</th>
                  <th className="py-2.5 px-3 font-semibold min-w-64">Exact Mathematical / Implementation Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                {DENOISING_TOOLKIT.map((row, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                    <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{row.distortion}</td>
                    <td className="py-3 px-3 text-[#A8672E] dark:text-[#D08F52] font-medium">{row.method}</td>
                    <td className="py-3 px-3 text-xs text-zinc-700 dark:text-zinc-300">
                      <Rich text={row.rule} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ================= Early-Warning Blueprint ================= */}
        <section className="space-y-6 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Blueprint for an Automated Early-Warning Monitoring System</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              A low-noise Tiered Liquidity Stress Score (<span className="font-mono">LSS</span>) built strictly from nine free
              API feeds across the NY Fed Markets Data API (keyless JSON), FRED API (free 32-char key, 120 req/min), Cboe
              Direct CSVs, and Yahoo Finance.
            </p>
          </div>

          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="py-2.5 px-3 font-semibold">#</th>
                  <th className="py-2.5 px-3 font-semibold min-w-44">Indicator (Layer)</th>
                  <th className="py-2.5 px-3 font-semibold">Wt.</th>
                  <th className="py-2.5 px-3 font-semibold min-w-60">Exact Free API Endpoint / Series ID</th>
                  <th className="py-2.5 px-3 font-semibold min-w-36">Schedule (ET)</th>
                  <th className="py-2.5 px-3 font-semibold min-w-52">Transformation &amp; Robust Calibration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                {API_FEEDS_TABLE.map((row) => (
                  <tr key={row.num} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                    <td className="py-3 px-3 font-mono tabular-nums text-zinc-500 dark:text-zinc-400">{row.num}</td>
                    <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{row.indicator}</td>
                    <td className="py-3 px-3 font-mono tabular-nums font-semibold text-[#A8672E] dark:text-[#D08F52]">{row.weight}</td>
                    <td className="py-3 px-3 font-mono text-xs text-zinc-700 dark:text-zinc-300 break-words">{row.endpoint}</td>
                    <td className="py-3 px-3 font-mono tabular-nums text-xs text-zinc-600 dark:text-zinc-400">{row.schedule}</td>
                    <td className="py-3 px-3 text-xs text-zinc-700 dark:text-zinc-300">
                      <Rich text={row.calibration} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#1D8A70] dark:text-[#3CBF9C]">Four Unweighted Free Confirmation Feeds</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  Daily <span className="font-mono">OFR FSI</span> CSV (
                  <span className="font-mono text-xs break-all">financialresearch.gov/financial-stress-index/data/fsi.csv</span>, T-2
                  lag).
                </li>
                <li>
                  Keyless <span className="font-mono">OFR Short-Term Funding Monitor API</span> (
                  <span className="font-mono text-xs break-all">data.financialresearch.gov/v1/series/timeseries</span>).
                </li>
                <li>
                  Weekly Net System Liquidity (<InlineMath math={m`WALCL - WTREGEN - RRPONTSYD`} />).
                </li>
                <li>
                  21-day rolling <span className="font-mono">SPY / TLT / GLD</span> return correlations.
                </li>
              </ul>
            </div>
            <div className="p-4 rounded-lg border border-[#BC4128]/30 dark:border-[#E2694A]/30 bg-[#BC4128]/5 dark:bg-[#E2694A]/10 space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#BC4128] dark:text-[#E2694A]">Verified Production API Engineering Caveats</p>
              <ul className="space-y-1.5 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-4">
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">FRED Apr 2026 3-yr cap:</strong>{' '}
                  <span className="font-mono">BAMLH0A0HYM2</span> &amp; <span className="font-mono">BAMLC0A0CM</span> are capped
                  to a rolling 3-year window; persist locally (SQLite/Parquet) and anchor fixed multi-cycle{' '}
                  <span className="font-mono">Med/MAD</span> scales.
                </li>
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">NY Fed filter bug:</strong>{' '}
                  <span className="font-mono">operationTypes</span> on <span className="font-mono">/api/rp/results/search.json</span>{' '}
                  is a silent no-op; query <span className="font-mono break-all">/api/rp/repo/all/results/last/15.json</span>, filter{' '}
                  <span className="font-mono">operationType == &quot;Repo&quot;</span> client-side, and sum within each unique{' '}
                  <span className="font-mono">operationDate</span>.
                </li>
                <li>
                  <strong className="text-zinc-900 dark:text-zinc-100">CP publication blackout:</strong>{' '}
                  <span className="font-mono">DCPF3M</span> ceased printing Mar 27–May 6, 2020; do not forward-fill—override{' '}
                  <InlineMath math="z = 5.0" /> if missing ≥2 business days when <span className="font-mono">MOVE &gt; 130</span>{' '}
                  or <span className="font-mono">HY OAS &gt; 600</span>.
                </li>
              </ul>
            </div>
          </div>

          <FormulaPanel
            label="Composite Liquidity Stress Score (LSS) & Cross-Layer Breadth Gate (Evaluated Post-5:45 p.m. ET)"
            rows={[
              {
                name: 'Composite score',
                math: m`LSS_t = \sum_{i=1}^{9} w_i \cdot \min\!\left(5,\ \max\!\left(0,\ \frac{\tilde x_{i,t} - Med_i}{\sigma_{rob,i}}\right)\right) \in [0, 5]`,
              },
              { name: 'Breadth gate', math: m`B_t = \sum_{L=1}^{4} \mathbb{1}\!\left(\max_{i \in L} z_{i,t} \ge 2.0\right) \in \{0, 1, 2, 3, 4\}` },
            ]}
            empiricalNote="Backtest calibration across 6 historical & live episodes: 2008 GFC = 4.95 (4/4) | Mar 2020 = 4.92 (4/4) | Mar 2023 = 2.44 (3/4) | Sep 2019 = 1.86 (1/4) | Aug 2024 = 1.41 (2/4, 1d) | Dec 2026 = 0.79 (1/4)."
          />

          <div className="rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 p-4 space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">
              Dual-Gate Regime Classification Rules (Breadth <InlineMath math="B_t" /> + Persistence <InlineMath math="P_t" />)
            </p>
            <ul className="space-y-2 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 list-disc pl-5">
              <li>
                <span className="font-mono font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">Regime 0 — Normal:</span>{' '}
                <InlineMath math="LSS_t < 0.75" /> and <InlineMath math="B_t = 0" />. Standard risk budgets and normal leverage
                limits.
              </li>
              <li>
                <span className="font-mono font-semibold text-[#A8672E] dark:text-[#D08F52]">Regime 1 — Tightening / Fragile (or Transient Flash):</span>{' '}
                (<InlineMath math={m`0.75 \le LSS_t < 1.75`} /> or <InlineMath math={m`B_t \ge 1`} />) when higher gates fail,
                OR any spike with <InlineMath math="P_t < 2" /> days. Audit repo rollover exposure; avoid panic liquidation on
                1-day options flashes.
              </li>
              <li>
                <span className="font-mono font-semibold text-[#A8672E] dark:text-[#D08F52]">Regime 2 — Acute Stress:</span>{' '}
                (<InlineMath math={m`LSS_t \ge 1.75`} /> with <InlineMath math={m`P_t \ge 2`} /> days) OR (
                <InlineMath math={m`LSS_t \ge 1.50`} /> with <InlineMath math={m`B_t \ge 2`} /> and{' '}
                <InlineMath math={m`P_t \ge 2`} /> days), failing Regime 3. Raise cash/T-bill buffers, trim leverage in the
                affected layer, and verify committed credit lines.
              </li>
              <li>
                <span className="font-mono font-semibold text-[#BC4128] dark:text-[#E2694A]">Regime 3 — Systemic Liquidity Dry-Up:</span>{' '}
                <InlineMath math={m`LSS_t \ge 3.00`} /> AND <InlineMath math={m`B_t \ge 3`} /> of 4 layers AND{' '}
                <InlineMath math={m`P_t \ge 2`} /> days. Activate capital-preservation protocol; assume Treasuries and gold may
                liquidate alongside equities; monitor Fed emergency backstops for regime inflection.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <h3 className="font-serif text-xl font-normal">Historical &amp; Live Backtest Verification</h3>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">Select a marker or row to inspect score calibration</span>
            </div>

            <LssTrack selectedId={selectedEpisodeId} onSelect={setSelectedEpisodeId} badgeTone={badgeTone} />

            <div className="p-4 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{selectedEpisode.episode}</p>
                <span className={`px-2.5 py-0.5 rounded text-xs font-mono font-medium ${badgeTone(selectedEpisode.tone)}`}>{selectedEpisode.regime}</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                <div
                  className={`h-full transition-all duration-300 ${
                    selectedEpisode.tone === 'negative'
                      ? 'bg-[#BC4128] dark:bg-[#E2694A]'
                      : selectedEpisode.tone === 'accent'
                      ? 'bg-[#A8672E] dark:bg-[#D08F52]'
                      : 'bg-[#1D8A70] dark:bg-[#3CBF9C]'
                  }`}
                  style={{ width: `${(selectedEpisode.lssNum / 5) * 100}%` }}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs font-mono tabular-nums">
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Composite LSS</span>
                  <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{selectedEpisode.lss} / 5.00</span>
                </div>
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Stressed Layers</span>
                  <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{selectedEpisode.layers}</span>
                </div>
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Persistence</span>
                  <span className="text-base font-semibold text-zinc-900 dark:text-zinc-100">{selectedEpisode.persistence}</span>
                </div>
                <div>
                  <span className="text-zinc-500 dark:text-zinc-400 block">Validation</span>
                  <span className="font-sans text-xs text-zinc-700 dark:text-zinc-300">{selectedEpisode.outcome}</span>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                    <th className="py-2.5 px-3 font-semibold min-w-52">Episode / Evaluation Date</th>
                    <th className="py-2.5 px-3 font-semibold">LSS (0–5)</th>
                    <th className="py-2.5 px-3 font-semibold">
                      Layers (<InlineMath math="B_t" />)
                    </th>
                    <th className="py-2.5 px-3 font-semibold">
                      Persistence (<InlineMath math="P_t" />)
                    </th>
                    <th className="py-2.5 px-3 font-semibold min-w-44">Assigned Regime</th>
                    <th className="py-2.5 px-3 font-semibold min-w-52">Validation Outcome</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                  {BACKTEST_EPISODES.map((ep) => {
                    const isSelected = ep.id === selectedEpisodeId;
                    return (
                      <tr
                        key={ep.id}
                        onClick={() => setSelectedEpisodeId(ep.id)}
                        className={`cursor-pointer transition-colors align-top ${
                          isSelected ? 'bg-[#A8672E]/10 dark:bg-[#D08F52]/15' : 'hover:bg-zinc-50 dark:hover:bg-zinc-900/50'
                        }`}
                      >
                        <td className="py-3 px-3 font-medium text-zinc-900 dark:text-zinc-100">{ep.episode}</td>
                        <td className="py-3 px-3 font-mono tabular-nums font-semibold text-zinc-900 dark:text-zinc-100">{ep.lss}</td>
                        <td className="py-3 px-3 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">{ep.layers}</td>
                        <td className="py-3 px-3 font-mono tabular-nums text-zinc-700 dark:text-zinc-300">{ep.persistence}</td>
                        <td className="py-3 px-3">
                          <span className={`inline-block px-2 py-0.5 rounded font-mono text-xs font-medium ${badgeTone(ep.tone)}`}>{ep.regime}</span>
                        </td>
                        <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{ep.outcome}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Calibration note: Because <span className="font-mono">SOFR</span> launched in April 2018 and FRED truncated ICE
              BofA credit history to 3 years starting April 2026, 2008 Layer 1 inputs use pre-SOFR overnight funding/LIBOR-OIS
              proxies, and isolated series absent from truncated free feeds (Mar 2023 IG OAS and Aug 2024 MOVE/VVIX exact closes)
              use indicative stress calibration inputs alongside verified crisis prints.
            </p>
          </div>
        </section>

        {/* ================= Reading Roadmap ================= */}
        <section className="space-y-5 border-t border-zinc-200 dark:border-zinc-800 pt-10">
          <div className="space-y-1.5">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal tracking-tight">Curated Reading Roadmap</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">
              Progressive four-tier path from order-book and monetary-hierarchy foundations through crisis equilibrium models
              and econometric estimators to central bank plumbing series.
            </p>
          </div>
          <div className="overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 border-b border-zinc-200 dark:border-zinc-800">
                  <th className="py-2.5 px-3 font-semibold min-w-44">Tier</th>
                  <th className="py-2.5 px-3 font-semibold min-w-80">Primary Texts, Papers, and Policy Series</th>
                  <th className="py-2.5 px-3 font-semibold min-w-56">Core Analytical Contribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-950">
                {READING_ROADMAP.map((tier, idx) => (
                  <tr key={idx} className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors align-top">
                    <td className="py-3 px-3 font-medium text-[#A8672E] dark:text-[#D08F52]">{tier.stage}</td>
                    <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">
                      <ul className="space-y-1.5 list-disc pl-4">
                        {tier.works.map((work, wIdx) => (
                          <li key={wIdx}>{work}</li>
                        ))}
                      </ul>
                    </td>
                    <td className="py-3 px-3 text-zinc-700 dark:text-zinc-300">{tier.contribution}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
