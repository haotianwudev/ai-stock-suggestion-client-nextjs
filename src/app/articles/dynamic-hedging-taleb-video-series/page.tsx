'use client';

import { ArticleFrame } from '@/components/articles/article-frame';
import { SeriesPlayer, SeriesRoadmap, publishedCount, earlyAccessCount, useSeriesSelection, type SeriesLesson } from '@/components/articles/book-series';
import { FormulaPanel, Jargon, ComparisonGrid, ComparisonCard } from '@/components/articles/article-visuals';
import { BookOpen, GitBranch, Layers } from 'lucide-react';

const SLUG = 'dynamic-hedging-taleb-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl (and minutes) here, then
// point the article's registry entry (src/data/articles/2026-q4.ts) youtubeUrl/imageUrl/
// bilibiliUrl/bilibiliTitle at the newest lesson. The player opens on the newest one.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'Theory vs. the Trading Floor',
    chapters: 'Intro + Ch 1',
    minutes: '8:34',
    focus: 'Frictionless Black-Scholes vs discrete hedging, market vs residual risks, linear vs nonlinear instruments, and why every option is time dependent.',
    youtubeUrl: 'https://youtu.be/hL26FU_LZt4',
    bilibiliUrl: 'https://www.bilibili.com/video/BV1dF4p6REAa/',
  },
  {
    n: 2,
    title: 'Breaking Down Complex Risk',
    chapters: 'Ch 1',
    minutes: '6:13',
    focus: 'Forwards, FRAs and Eurodollars, swaps as strips of FRAs, primary vs secondary risks of exotics, and decomposing a book into liquid pieces.',
    youtubeUrl: 'https://youtu.be/_lHVMoa9wAs',
    bilibiliUrl: 'https://www.bilibili.com/video/BV1nyWY6RE4G/',
  },
  {
    n: 3,
    title: 'The Generalized Option',
    chapters: 'Ch 2',
    minutes: '7:22',
    focus: 'Vanilla vs exotic is about familiarity; homogeneity, deferred-strike options, and soft vs hard path dependence.',
    youtubeUrl: 'https://youtu.be/D0RbgTq00yg',
    bilibiliUrl: 'https://www.bilibili.com/video/BV1Xw1KzNEL8/',
  },
  {
    n: 4,
    title: 'Market Making and Market Using',
    chapters: 'Ch 3',
    minutes: '13:22',
    focus: 'Locals, paper and arbs; the trader’s option; immediacy and negative autocorrelation; adverse selection; the ArcSine law.',
    youtubeUrl: 'https://youtu.be/amW4bf_CSyw',
    bilibiliUrl: 'https://www.bilibili.com/video/BV1uw1mzjECF/',
  },
  {
    n: 5,
    title: 'Liquidity Holes and the Arbitrageurs',
    chapters: 'Ch 4–5',
    minutes: '10:46',
    focus: 'Stop orders and the path of illiquidity, barrier vacuums, portfolio insurance in 1987; mechanical vs behavioral arbitrage and the squeeze.',
    youtubeUrl: 'https://youtu.be/KOCJhLIS3bQ',
    earlyAccessTier: 4,
    publicDate: 'December 7, 2026',
  },
  {
    n: 6,
    title: 'Volatility and Correlation',
    chapters: 'Ch 6',
    minutes: '9:59',
    focus: 'Historical vol, centering around the mean, filtering, no constant vol or correlation, the Parkinson number, variance ratios.',
    youtubeUrl: 'https://youtu.be/oBZ-Y3a5PtE',
    earlyAccessTier: 4,
    publicDate: 'December 14, 2026',
  },
  {
    n: 7,
    title: 'The Delta & Other Lies',
    chapters: 'Part II + Ch 7',
    minutes: '11:10',
    focus: 'Black-Scholes as an almost nonparametric system, delta is not the hedge ratio, cash vs forward delta, barrier deltas, bucketing.',
    youtubeUrl: 'https://youtu.be/wFVV4pPOoaw',
    earlyAccessTier: 4,
    publicDate: 'December 21, 2026',
  },
  {
    n: 8,
    title: 'Gamma & Shadow Gamma',
    chapters: 'Ch 8',
    minutes: '10:54',
    focus: 'Gamma imperfections for a book, back-month gamma correction, shadow gamma, skew and GARCH gamma.',
    youtubeUrl: 'https://youtu.be/arD1hbO01hU',
    earlyAccessTier: 4,
    publicDate: 'December 28, 2026',
  },
  {
    n: 9,
    title: 'Vega & the Volatility Surface',
    chapters: 'Ch 9',
    minutes: '9:13',
    focus: 'Modified vega, weightings, covariance bucket vega, forward implied vol, multifactor vega.',
    youtubeUrl: 'https://youtu.be/PYyiuARQbuU',
    earlyAccessTier: 4,
    publicDate: 'January 4, 2027',
  },
  {
    n: 10,
    title: 'Theta & Minor Greeks',
    chapters: 'Ch 10',
    minutes: '11:28',
    focus: 'Modified theta, carry and self-financing, shadow theta, rho, omega, alpha and the table of Greeks.',
    youtubeUrl: 'https://youtu.be/jLVhQU5HhHg',
    earlyAccessTier: 4,
    publicDate: 'January 11, 2027',
  },
  {
    n: 11,
    title: 'The Greeks & Their Behavior',
    chapters: 'Ch 11',
    minutes: '11:19',
    focus: 'Gamma and delta bleed, going into expiration, ddelta/dvol stability tests, moments of a position.',
    youtubeUrl: 'https://youtu.be/LZ8jGVKru-s',
    earlyAccessTier: 4,
    publicDate: 'January 18, 2027',
  },
  {
    n: 12,
    title: 'Fungibility, Convergence & Stacking',
    chapters: 'Ch 12–13',
    minutes: '13:41',
    focus: 'Cash-and-carry, convergence trading, stacking; pin risk, sticky strikes, market barriers, what “flat” means.',
    youtubeUrl: 'https://youtu.be/FQA5cv-29hk',
    earlyAccessTier: 4,
    publicDate: 'January 25, 2027',
  },
  {
    n: 13,
    title: 'Bucketing Topography & Fat Tails',
    chapters: 'Ch 14–15',
    minutes: '11:13',
    focus: 'Static bucketing, strike and barrier topography; fat tails, random vol, skew and put-call parity rules.',
    youtubeUrl: 'https://youtu.be/T0GQr3n6PvM',
    earlyAccessTier: 4,
    publicDate: 'February 1, 2027',
  },
  {
    n: 14,
    title: 'Option Trading Concepts',
    chapters: 'Ch 16',
    minutes: '8:44',
    focus: 'Vega vs gamma trading, soft vs hard deltas, volatility and higher-moment bets, the worst-case scenario.',
    youtubeUrl: 'https://youtu.be/giRVyfyCFGs',
    earlyAccessTier: 4,
    publicDate: 'February 8, 2027',
  },
  {
    n: 15,
    title: 'European Binary Options',
    chapters: 'Ch 17',
    minutes: '9:52',
    focus: 'Hedging a binary with a vanilla spread, the skew and delta paradoxes, statistical vs dynamic hedging.',
    youtubeUrl: 'https://youtu.be/l-YH4U3AOzo',
    earlyAccessTier: 4,
    publicDate: 'February 15, 2027',
  },
  {
    n: 16,
    title: 'American Binary Options',
    chapters: 'Ch 18',
    minutes: '9:33',
    focus: 'How American binaries fool the Greeks, vega convexity, double binaries, credit risk.',
    youtubeUrl: 'https://youtu.be/XGFM3w_j-6A',
    earlyAccessTier: 4,
    publicDate: 'February 22, 2027',
  },
  {
    n: 17,
    title: 'Barrier Options 1',
    chapters: 'Ch 19',
    minutes: '8:24',
    focus: 'Knock-outs and knock-ins, drift, risk reversals, put-call symmetry, the reflection principle.',
    youtubeUrl: 'https://youtu.be/joLANwUCyDk',
    earlyAccessTier: 4,
    publicDate: 'March 1, 2027',
  },
  {
    n: 18,
    title: 'Barrier Options 2',
    chapters: 'Ch 20',
    minutes: '9:15',
    focus: 'Reverse knock-outs, the knock-out box, double barriers, capped options, reading a risk report.',
    youtubeUrl: 'https://youtu.be/H44RZEt4OLU',
    earlyAccessTier: 4,
    publicDate: 'March 8, 2027',
  },
  {
    n: 19,
    title: 'Compound & Multiasset Options',
    chapters: 'Ch 21–22',
    minutes: '10:04',
    focus: 'Compounds as barrier-vega hedges, choosers; rainbows, baskets, correlation and quanto notes.',
    youtubeUrl: 'https://youtu.be/ITI-JH6SEN0',
    earlyAccessTier: 4,
    publicDate: 'March 15, 2027',
  },
  {
    n: 20,
    title: 'Lookbacks, Asians & Random Walks',
    chapters: 'Ch 23 + Mod A–B',
    minutes: '8:05',
    focus: 'Ladders and Asians as baskets; Brownian motion on a spreadsheet; risk neutrality and the drift.',
    youtubeUrl: 'https://youtu.be/fifim7K1u_g',
    earlyAccessTier: 4,
    publicDate: 'March 22, 2027',
  },
  {
    n: 21,
    title: 'Numeraires, VaR & Ito. The Finale',
    chapters: 'Mod C–G',
    minutes: '9:38',
    focus: 'The two-country paradox, correlation triangles, VaR examples, Ito and Black-Scholes in plain words; series wrap-up.',
    youtubeUrl: 'https://youtu.be/ZLgk0R7WM_Q',
    earlyAccessTier: 4,
    publicDate: 'March 29, 2027',
  },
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
            { v: String(LESSONS.length), l: 'Video Lessons', s: 'the whole book, in order' },
            { v: '23 + 7', l: 'Chapters + Modules', s: 'Part I markets, Part II Greeks, Part III exotics' },
            { v: '1997', l: 'First Published', s: 'Wiley' },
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
            Nassim Nicholas Taleb&apos;s <em>Dynamic Hedging: Managing Vanilla and Exotic Options</em> was written by a
            working option trader for traders. Its running argument is that the textbook world of Black-Scholes &mdash;
            continuous trading, no costs, constant volatility &mdash; is a useful map, but the money is made and lost in
            the gaps between that map and the trading floor: discrete hedging, liquidity holes, unstable Greeks and fat
            tails.
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            The book runs in three parts &mdash; markets, instruments and players (Part I), measuring option risks
            through the Greeks (Part II), and the exotics: binaries, barriers, compounds, multi-asset, lookbacks and
            Asians (Part III) &mdash; followed by technical modules. This series covers all of it in {LESSONS.length}{' '}
            lessons of about ten minutes each, in the book&apos;s order.
          </p>
        </section>

        <SeriesRoadmap lessons={LESSONS} onSelect={select} />

        {/* Lesson 1 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 1 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">Theory vs. the Trading Floor</h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100">Black-Scholes assumes a world that doesn&apos;t exist</h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              The model&apos;s replication argument needs continuous, costless rebalancing. A real trader hedges at
              discrete intervals and pays a spread every time. Hedge more often and tracking error falls but costs rise;
              hedge less and you save costs but carry more risk. There is no setting that makes both go away &mdash; that
              trade-off, not the formula, is the trader&apos;s daily problem.
            </p>
          </div>

          <ComparisonGrid>
            <ComparisonCard
              title="Market risks"
              tone="pos"
              items={['Delta — the underlying moves', 'Gamma — delta itself moves', 'Vega — implied volatility moves', 'Theta and rho — time and rates']}
            />
            <ComparisonCard
              title="Residual risks"
              tone="neg"
              items={['Liquidity and execution', 'Model and parameter error', 'Credit and settlement', 'Operational and legal']}
            />
          </ComparisonGrid>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Taleb&apos;s risk-management tree splits a book&apos;s exposure into market risks the Greeks measure and
            residual risks they don&apos;t &mdash; and the second branch is where blow-ups tend to come from.
          </p>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <GitBranch className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Linear vs nonlinear
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              A forward&apos;s value moves one-for-one with the underlying: hedge it once and you&apos;re done. An
              option&apos;s value curves, so its hedge has to be rebuilt as the price moves. The test is the second
              derivative &mdash; if it isn&apos;t zero, the instrument is nonlinear, and every{' '}
              <Jargon term="nonlinear" definition="An instrument whose value changes by different amounts for equal up and down moves in the underlying — its payoff curves. Options are the classic case." />{' '}
              derivative is also time dependent: its curvature changes as expiry approaches.
            </p>
            <FormulaPanel
              title="Nonlinearity test"
              formula="\frac{\partial^2 V}{\partial S^2} \neq 0"
              legend="V is the instrument's value and S the underlying price. A forward has zero second derivative (linear); an option does not (nonlinear) — that curvature is gamma."
            />
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Taleb&apos;s <strong>contamination principle</strong> follows: put one nonlinear instrument into a
              portfolio of linear ones and, like heat spreading through a metal bar, the whole book now needs dynamic
              hedging.
            </p>
          </div>
        </section>

        {/* Lesson 2 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 2 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">Breaking Down Complex Risk</h2>
          </div>
          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Everything is built from simpler pieces
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              A forward rate agreement locks in a future interest rate; a Eurodollar future is its exchange-traded
              cousin. A swap is nothing more than a strip of FRAs, one per reset date. Seen this way, even a complicated
              structure can be broken into liquid instruments the desk already knows how to price and hedge.
            </p>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Exotics carry a <strong>primary risk</strong> &mdash; the obvious exposure the product was built around
              &mdash; and <strong>secondary risks</strong> that only show up when you decompose it. Taleb&apos;s table of
              exotics lists both for each product, and the payoff curve of a structure like a LIBOR-square swap shows why:
              its shape bends differently on each side, so a single hedge ratio can&apos;t cover it. The practical rule
              is to split a book into liquid segments, hedge each with its natural instrument, and watch the residue.
            </p>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
