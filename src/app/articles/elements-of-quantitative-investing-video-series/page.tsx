'use client';

import { ArticleFrame } from '@/components/articles/article-frame';
import {
  SeriesPlayer,
  SeriesRoadmap,
  publishedCount,
  earlyAccessCount,
  useSeriesSelection,
  type SeriesLesson,
} from '@/components/articles/book-series';
import { FormulaPanel, Jargon, ComparisonGrid, ComparisonCard } from '@/components/articles/article-visuals';
import { BookOpen, Building2, Compass, Gauge, Layers } from 'lucide-react';

const SLUG = 'elements-of-quantitative-investing-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl (and earlyAccessTier/
// publicDate if releasing early to supporters) here, plus its seriesSlug card in
// the corresponding quarter file.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'The Map, Market Structure & Performance Metrics',
    chapters: 'Intro + Ch 1 & Ch 3',
    minutes: '12:35',
    focus: 'Standardized securities and venues, sell-side vs. six buy-side types, six sources of excess returns (Palm/3Com, Tesla index add), the 4-stage investment process, Sharpe ratio, Cantelli’s bound, and capacity.',
    youtubeUrl: 'https://youtu.be/4yjSTaBBL34',
    earlyAccessTier: 4,
    publicDate: 'February 5, 2027',
  },
  {
    n: 2,
    title: 'Univariate Returns, Stylized Facts & Volatility Models',
    chapters: 'Ch 2 (§2.1–2.4)',
    minutes: '7:45',
    focus: 'Simple vs. log returns, bid-ask bounce and the Roll model, heavy tails and volatility clustering, GARCH(1,1), 5-minute realized volatility, EWMA, and the Kalman state-space view.',
  },
  {
    n: 3,
    title: 'Linear Factor Models: Geometry & Rotations',
    chapters: 'Ch 4 (§4.1–4.6)',
    minutes: '9:05',
    focus: 'Statistical, economic, and portfolio interpretations of factor models; spanned vs. orthogonal alpha; factor rotations, projections, push-outs, and practical applications.',
  },
  {
    n: 4,
    title: 'Evaluating Risk Models & Fundamental Inputs',
    chapters: 'Ch 5 + §6.1–6.2',
    minutes: '10:41',
    focus: 'Covariance, precision, and ancillary tests for evaluating risk models; fundamental factor inputs (filings, prices, industries) and the cross-sectional regression.',
  },
  {
    n: 5,
    title: 'Factor & Idiosyncratic Covariance Estimation',
    chapters: 'Ch 6 (§6.2–6.7)',
    minutes: '8:13',
    focus: 'Estimating factor and idiosyncratic covariance matrices, winsorization, shrinkage targets, and a guided tour of standard equity risk factors.',
  },
  {
    n: 6,
    title: 'Statistical Factor Models & Production PCA',
    chapters: 'Ch 7 (§7.1–7.5)',
    minutes: '10:15',
    focus: 'Principal component analysis in theory vs. real equity panels, eigenvalue shrinkage, interpreting statistical components, weighted and two-stage PCA, and production stability.',
  },
  {
    n: 7,
    title: 'Backtesting & the Rademacher Anti-Serum',
    chapters: 'Ch 8 (§8.1–8.4)',
    minutes: '10:35',
    focus: 'Data sourcing, research hygiene, cross-validation and walk-forward protocols, the Rademacher Anti-Serum (RAS) haircut for multiple testing, simulations, and historical anomalies.',
  },
  {
    n: 8,
    title: 'Mean-Variance Basics & Signal Geometry',
    chapters: 'Ch 9 (§9.1–9.6)',
    minutes: '12:20',
    focus: 'Why mean-variance optimization remains the unifying lens, trading in factor space (FMPs) vs. idiosyncratic space, IC and the fundamental law, and turning signals into portfolios.',
  },
  {
    n: 9,
    title: 'Beyond Naive MVO & Estimation Error',
    chapters: 'Ch 10 (§10.1–10.3)',
    minutes: '10:31',
    focus: 'Shortcomings of unconstrained MVO, practical constraints and robust objectives, and exact bounds on how covariance and expected-return errors erode realized Sharpe.',
  },
  {
    n: 10,
    title: 'Market Impact & Factor Hedging',
    chapters: 'Ch 11–12',
    minutes: '11:27',
    focus: 'Market-impact-aware portfolio management (Obizhaeva–Wang, finite and infinite horizon) plus practical hedging: factor hedging, time-series betas, and when to hedge less than full.',
  },
  {
    n: 11,
    title: 'Dynamic Risk Allocation, Kelly & Drawdowns',
    chapters: 'Ch 13 (§13.1–13.4)',
    minutes: '10:10',
    focus: 'The Kelly criterion and its growth-optimality properties, why practitioners use fractional Kelly, and dynamic drawdown control (Grossman–Zhou).',
  },
  {
    n: 12,
    title: 'Ex-Post Performance Attribution & Finale',
    chapters: 'Ch 14–15',
    minutes: '9:42',
    focus: 'Ex-post factor attribution with estimation error, maximal attribution, selection vs. sizing decomposition, the coda’s leitmotifs, and series wrap-up.',
  },
];

const EXCESS_RETURN_SOURCES = [
  { name: 'Pure Arbitrage', text: 'Identical payoffs at different prices — vanishingly rare in liquid markets' },
  { name: 'Risk Preferences', text: 'Bearing systematic or tail risks others pay to shed (risk premia)' },
  { name: 'Liquidity Provision', text: 'Absorbing immediacy demand — blocked when shares can’t be borrowed (Palm/3Com)' },
  { name: 'Funding Advantage', text: 'Holding capital when leveraged peers face margin calls and forced deleveraging' },
  { name: 'Flow Predictability', text: 'Public, forecastable rebalancing flows such as index additions (Tesla Nasdaq-100)' },
  { name: 'Informational Edge', text: 'Better forecasts of cash flows or cross-sectional returns (“statistical arbitrage”)' },
];

const PROCESS_STAGES = [
  { step: '01', name: 'Data', text: 'Prices, volumes, firm characteristics, macro series (CPI, VIX) & unstructured “dark matter”' },
  { step: '02', name: 'Pre-Trade', text: 'Risk models, expected-return signals (often millions), and transaction-cost models' },
  { step: '03', name: 'Trade', text: 'Risk constraints, signal aggregation, portfolio optimization, and factor hedging' },
  { step: '04', name: 'Post-Trade', text: 'Performance attribution, dynamic risk allocation over time, and leverage (GMV / AUM)' },
];

export default function ArticlePage() {
  const { selected, select } = useSeriesSelection(LESSONS);
  const published = publishedCount(LESSONS);
  const early = earlyAccessCount(LESSONS);

  return (
    <ArticleFrame slug={SLUG} hideVideoCard>
      <div className="space-y-12 text-zinc-900 dark:text-zinc-100 font-sans antialiased">
        <SeriesPlayer lessons={LESSONS} selected={selected} onSelect={select} articleSlug={SLUG} />

        {/* Stat row */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { v: String(LESSONS.length), l: 'Video Lessons', s: 'the whole textbook, in order' },
            { v: '123 min', l: 'Total Runtime', s: '~10 min per lesson' },
            { v: '403 pp', l: 'Source Book', s: 'Wiley, 2025 (Paleologo)' },
            {
              v: early > 0 ? `${published} + ${early}` : `${published} / ${LESSONS.length}`,
              l: early > 0 ? 'Public + Early Access' : 'Published So Far',
              s: early > 0 ? `${published} public · ${early} early access` : 'new lessons added here',
            },
          ].map((s) => (
            <div key={s.l} className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 rounded-xl p-4">
              <div className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">{s.v}</div>
              <div className="text-xs font-medium text-zinc-700 dark:text-zinc-300 mt-1">{s.l}</div>
              <div className="text-[11px] text-zinc-500 font-mono mt-0.5">{s.s}</div>
            </div>
          ))}
        </section>

        {/* About the book */}
        <section className="space-y-4">
          <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-[#A8672E] dark:text-[#D08F52]" />
            About the Book
          </h2>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            Giuseppe A. Paleologo&apos;s <em>The Elements of Quantitative Investing</em> (Wiley, 2025) is the
            mathematical, practitioner-grade textbook for institutional quantitative investing. Built around three
            choices &mdash; synthesis over encyclopedic sprawl, treating risk and portfolio management as one unified
            subject, and blending finance with modern statistical learning &mdash; it distills multi-strategy quant
            practice down to a memorable rule: <strong>&ldquo;almost everything is linear or quadratic.&rdquo;</strong>
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            This twelve-lesson series walks through Chapters 1&ndash;15 in order: from market microstructure, GARCH,
            Kalman filters, and fundamental/PCA risk models to the Rademacher Anti-Serum for backtesting, robust MVO,
            market-impact control, fractional Kelly, and maximal performance attribution.
          </p>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-3">
              The 4-Stage Quantitative Investment Process (Figure 1.1)
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {PROCESS_STAGES.map((stage) => (
                <div key={stage.step} className="rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 p-3">
                  <div className="font-mono text-xs text-[#1D8A70] dark:text-[#3CBF9C]">{stage.step}</div>
                  <div className="font-serif text-base text-zinc-900 dark:text-zinc-100">{stage.name}</div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">{stage.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <SeriesRoadmap lessons={LESSONS} onSelect={select} />

        {/* Lesson 1 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 1 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              The Map, Market Structure &amp; Performance Metrics
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Building2 className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Standardization Creates Liquidity &mdash; Who Trades Where
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Liquidity comes from fungibility: Apple&apos;s 15.4 billion identical shares trade across more than a
              dozen US exchanges, OTC broker-dealers, and dark pools (~16% of US volume in 2024), whereas a one-of-a-kind
              house takes months to clear. Even credit derivatives unlocked liquidity through standardization &mdash;
              the April 8, 2009 ISDA &ldquo;Big Bang&rdquo; fixed standard CDS coupons at 100 and 500 bps.
            </p>
            <ComparisonGrid>
              <ComparisonCard
                title="Sell side (intermediaries)"
                tone="pos"
                items={[
                  'Dealers earn the bid-ask spread and learn from order flow',
                  'Brokers offer custody, margin loans (SOFR + spread), and short locates',
                  'Broker-dealer conflict & payment for order flow regulated since 1934',
                ]}
              />
              <ComparisonCard
                title="Buy side (6 archetypes)"
                tone="neg"
                items={[
                  'Indexers (>37% of US market cap in 2020) & hedgers',
                  'Active managers (>60% trail in 1y; 91% trail the S&P 500 over 15y)',
                  'Asset allocators, informed traders, and retail (~20% of 2020 volume)',
                ]}
              />
            </ComparisonGrid>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C]" />
              Where Excess Returns Actually Come From
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              A right forecast alone is never enough &mdash; expecting 8% equity returns over 2% cash still does not
              justify going 100% into SPY at 20% volatility. Even blatant mispricings persist when limits to arbitrage
              bind: in the 2000 <strong>Palm / 3Com spin-off</strong>, 3Com floated 5% of Palm ($54B valuation vs. $28B
              for all of 3Com), implying roughly <strong>−$22B</strong> for the rest of 3Com despite $1B in cash and zero
              debt &mdash; yet traders couldn&apos;t short Palm because shares were impossible to borrow.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {EXCESS_RETURN_SOURCES.map((src) => (
                <div key={src.name} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4">
                  <div className="font-serif text-base font-semibold text-zinc-900 dark:text-zinc-100">{src.name}</div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">{src.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Gauge className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Sharpe Ratio, Cantelli&apos;s Bound &amp; Strategy Capacity
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Performance is normalized as <code>return = PnL / AUM</code> so strategies are comparable across periods
              and fund sizes. Because stock returns have a tail index between 2 and 5, variance exists while higher
              moments like kurtosis may not. Even without assuming normality,{' '}
              <Jargon
                term="Cantelli's bound"
                definition="A one-sided Chebyshev inequality bounding tail loss probability using only mean and variance, with no Gaussian assumption."
              />{' '}
              shows that a strategy with Sharpe 3 and $50M annual volatility still has up to a <strong>3.9%</strong>{' '}
              chance of losing $100M (vs. 2.9 in 10 million under a normal distribution).
            </p>
            <FormulaPanel
              title="Annualized Sharpe & its standard error (Chapter 3)"
              formula="\text{SR}_{\text{ann}} = \sqrt{251}\,\text{SR}_{\text{daily}}, \qquad \text{SE}(\widehat{\text{SR}}) = \sqrt{\frac{1 + \text{SR}^2 / 2}{T}}"
              legend="T is the number of years of return history. Capacity is the maximum dollar PnL a strategy can earn while keeping its Sharpe ratio acceptable — pushing volatility 'to 11' degrades Sharpe via market impact."
            />
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4 flex items-start gap-3">
              <Layers className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C] shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                <strong>Watch the Sharpe flaw on negative returns:</strong> at a −5% return, 5% volatility scores a
                Sharpe of −1.0 whereas 10% volatility scores −0.5 &mdash; making higher volatility look better when a
                strategy is losing money.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
