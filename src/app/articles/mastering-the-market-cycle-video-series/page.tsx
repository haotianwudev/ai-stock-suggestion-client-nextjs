'use client';

import Link from '@/components/ui/link';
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
import { Activity, BarChart3, BookOpen, Compass, Gauge } from 'lucide-react';

const SLUG = 'mastering-the-market-cycle-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl (and earlyAccessTier/
// publicDate if releasing early to supporters) here, plus its seriesSlug card in
// the corresponding quarter file.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'Why Study Cycles? Probabilities, CAPE & Mean Reversion',
    chapters: 'Intro + Ch I–III',
    minutes: '12:23',
    focus: 'Marks’s 70:30 jar and Kelly sizing, Shiller CAPE-tercile return distributions, NBER cycle irregularity, bull vs. bear asymmetry, AR(1) mean-reversion half-life, and data-mining traps.',
    youtubeUrl: 'https://youtu.be/0tlwPF1O5m8',
    earlyAccessTier: 4,
    publicDate: 'December 12, 2026',
  },
  {
    n: 2,
    title: 'The Economic Cycle, Government & the Investment Clock',
    chapters: 'Ch IV–V',
    minutes: '11:30',
    focus: 'Output as hours × productivity by decade, why extrapolation misses every recession turn, the 4-phase Investment Clock regimes since 1954, Fed rate cycles, and fiscal deficits.',
    youtubeUrl: 'https://youtu.be/BogXwfjV45Y',
    earlyAccessTier: 4,
    publicDate: 'December 19, 2026',
  },
  {
    n: 3,
    title: 'Profits, Leverage & the Pendulum of Investor Psychology',
    chapters: 'Ch VI–VII',
    minutes: '9:25',
    focus: 'Why corporate profits swing 5× more than GDP, cyclical vs. defensive industry returns, why “average isn’t the norm” (3 of 47 years), extreme-year clustering, sentiment, and stock-bond correlations.',
    youtubeUrl: 'https://youtu.be/jr228AimcNs',
    earlyAccessTier: 4,
    publicDate: 'December 26, 2026',
  },
  {
    n: 4,
    title: 'Attitudes Toward Risk & the Capital Market Line',
    chapters: 'Ch VIII',
    minutes: '9:46',
    focus: 'How risk tolerance flattens or steepens the capital market line (2007 vs. 2008), credit spread quintiles vs. forward returns, the VIX paradox, expected-loss ladders, and leverage multipliers.',
    youtubeUrl: 'https://youtu.be/MYXUccGqiyc',
    earlyAccessTier: 4,
    publicDate: 'January 9, 2027',
  },
  {
    n: 5,
    title: 'The Credit Cycle & Distressed Debt',
    chapters: 'Ch IX–X',
    minutes: '7:44',
    focus: 'Credit amplitude vs. GDP and profits, Fed Senior Loan Officer Survey (SLOOS) leading charge-offs by 4 quarters, excess bond premium horizons, commercial paper freezes, and distressed debt.',
    youtubeUrl: 'https://youtu.be/WaLDIwt6EiU',
    earlyAccessTier: 4,
    publicDate: 'January 16, 2027',
  },
  {
    n: 6,
    title: 'Real Estate & the Market Cycle',
    chapters: 'Ch XI–XII',
    minutes: '10:28',
    focus: 'Housing starts per capita, time-to-build lags and the cobweb model, Shiller excess volatility, loss aversion, three stages of bull and bear markets, and CAPE-decile return distributions.',
    youtubeUrl: 'https://youtu.be/ZZdy15rR_tI',
    earlyAccessTier: 4,
    publicDate: 'January 23, 2027',
  },
  {
    n: 7,
    title: 'How to Cope: Taking the Market’s Temperature',
    chapters: 'Ch XIII',
    minutes: '12:28',
    focus: 'A 5-input no-look-ahead market temperature composite, tranche default correlation, dollar-cost averaging vs. waiting for confirmation, and why selling at the bottom is the cardinal sin.',
    youtubeUrl: 'https://youtu.be/X5ToCrm1km4',
    earlyAccessTier: 4,
    publicDate: 'January 30, 2027',
  },
  {
    n: 8,
    title: 'Cycle Positioning, Limits & the Cycle of Success',
    chapters: 'Ch XIV–XVI',
    minutes: '12:22',
    focus: 'Aggressive vs. defensive calibration, market-timer hit-rate simulations, CAPE timing rule limits and non-stationarity, few big calls vs. breadth, survivorship bias, and factor rotation decay.',
    youtubeUrl: 'https://youtu.be/oK-WmR6S0zA',
    earlyAccessTier: 4,
    publicDate: 'February 6, 2027',
  },
  {
    n: 9,
    title: 'The Future of Cycles & Where We Stand Today (Finale)',
    chapters: 'Ch XVII–XVIII',
    minutes: '9:29',
    focus: 'The Great Moderation and “this time is different” myths, Marks’s three-part essence of cycles, a live “where are we now” dashboard (CAPE, spreads, lending, sentiment, clock), and series wrap-up.',
    youtubeUrl: 'https://youtu.be/aVH5TCSRDf8',
    earlyAccessTier: 4,
    publicDate: 'February 13, 2027',
  },
];

const CAPE_TERCILES = [
  { bucket: 'Cheap third', range: '4.8 – 13.4', median: '10.2%', p10p90: '3.6% to 15.4%', lossRate: '1%' },
  { bucket: 'Middle third', range: '13.4 – 18.5', median: '6.4%', p10p90: '−1.1% to 12.3%', lossRate: '14%' },
  { bucket: 'Expensive third', range: '18.5 – 44.2', median: '4.9%', p10p90: '−2.3% to 10.1%', lossRate: '20%' },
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
            { v: String(LESSONS.length), l: 'Video Lessons', s: 'all 18 chapters, by the numbers' },
            { v: '96 min', l: 'Total Runtime', s: '~10 min per lesson' },
            { v: '2018', l: 'Source Book', s: 'Howard Marks (Oaktree)' },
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
            About the Book &mdash; &ldquo;By the Numbers&rdquo;
          </h2>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            Howard Marks&apos;s <em>Mastering the Market Cycle: Getting the Odds on Your Side</em> (2018) distills five
            decades of Oaktree memos into one argument: you cannot predict the exact macro future, but knowing{' '}
            <strong>where we stand in the cycle</strong> tilts the probability distribution of future returns in your
            favor &mdash; telling you when to lean aggressive and when to play defense.
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            Marks deliberately writes almost without statistics, calling market temperature assessment
            &ldquo;non-quantifiable.&rdquo; This nine-episode Sophie series pairs every chapter&apos;s stories and
            intuition with an honest <strong>quantitative companion layer</strong> built from Shiller (since 1871),
            Damodaran (since 1928), NBER/FRED macro history, and Ken French industry data &mdash; testing where the data
            backs Marks up, where it pushes back, and connecting directly to Sophie&apos;s live{' '}
            <Link
              href="/investment-clock"
              className="underline underline-offset-2 text-[#A8672E] dark:text-[#D08F52] hover:opacity-80"
            >
              Investment Clock
            </Link>
            .
          </p>
        </section>

        <SeriesRoadmap lessons={LESSONS} onSelect={select} />

        {/* Lesson 1 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 1 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              Why Study Cycles? Probabilities, CAPE &amp; Mean Reversion
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Compass className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              The 70:30 Jar &amp; Fractional Kelly
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Marks likens investing to drawing balls from a jar whose mix shifts with the cycle &mdash; say 70 winners
              and 30 losers when markets are cheap. At even odds on a $10 bet, the expected edge is $4 per draw, yet
              in the data there is still a <strong>4.7% chance of being behind after 10 draws</strong> (15% behind or
              flat). The edge shows up over many draws, never as certainty on the next one.
            </p>
            <FormulaPanel
              title="Kelly fraction at even odds (quant bridge)"
              formula="f^* = 2p - 1 \quad \Rightarrow \quad p = 0.70 \implies f^* = 40\%"
              legend="When true probabilities are estimated rather than known, quants scale down to fractional Kelly — the mathematical counterpart to Marks's aggressive-to-defensive calibration."
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C]" />
              Valuation Shifts the Distribution (Data Since 1881)
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Marks draws three bell curves to show how starting prices slide future outcomes left or right without ever
              eliminating surprises. Grouping US monthly starts (1881&ndash;2016) by starting{' '}
              <Jargon
                term="Shiller CAPE"
                definition="Cyclically Adjusted Price-to-Earnings ratio: real S&P price divided by 10-year trailing average inflation-adjusted earnings."
              />{' '}
              shows the exact shift in forward 10-year real annualized total returns:
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-sm">
                <thead className="bg-zinc-50 dark:bg-zinc-900 text-left text-xs uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-3 py-2 font-medium">Starting CAPE Tercile</th>
                    <th className="px-3 py-2 font-medium">CAPE Range</th>
                    <th className="px-3 py-2 font-medium">Median 10y Real/yr</th>
                    <th className="px-3 py-2 font-medium">10th&ndash;90th Pct</th>
                    <th className="px-3 py-2 font-medium text-right">10y Loss Share</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-900/60 font-mono tabular-nums">
                  {CAPE_TERCILES.map((row) => (
                    <tr key={row.bucket}>
                      <td className="px-3 py-2.5 font-sans font-medium text-zinc-800 dark:text-zinc-200">{row.bucket}</td>
                      <td className="px-3 py-2.5 text-zinc-600 dark:text-zinc-400">{row.range}</td>
                      <td className="px-3 py-2.5 font-semibold text-[#1D8A70] dark:text-[#3CBF9C]">{row.median}</td>
                      <td className="px-3 py-2.5 text-zinc-600 dark:text-zinc-400">{row.p10p90}</td>
                      <td className="px-3 py-2.5 text-right text-zinc-700 dark:text-zinc-300">{row.lossRate}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Companion data check (not in Marks&apos;s book): Shiller US equity dataset, monthly starts 1881&ndash;2016.
              Every outcome remains possible from every bucket &mdash; tendency, not certainty.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Activity className="h-5 w-5 text-[#BC4128] dark:text-[#E2694A]" />
              Irregular Cycles, Asymmetric Bears &amp; Slow Mean Reversion
            </h3>
            <ComparisonGrid>
              <ComparisonCard
                title="Bull markets (since 1871, 20% rule)"
                tone="pos"
                items={[
                  '22 bull markets in monthly Shiller S&P composite data',
                  'Median duration: 33 months (slow, grinding climb)',
                  'Median gain: +83%',
                ]}
              />
              <ComparisonCard
                title="Bear markets (“air goes out faster”)"
                tone="neg"
                items={[
                  '23 bear markets over the same span',
                  'Median duration: 18 months (~half as long as bulls)',
                  'Median loss: −32% (plus NBER recessions avg 17 mo vs. 41 mo expansions)',
                ]}
              />
            </ComparisonGrid>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Gauge className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Why &ldquo;Overpriced&rdquo; Is Not a Timing Signal
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Modeling log CAPE as an AR(1) process yields a monthly persistence of <strong>&phi; = 0.9965</strong>{' '}
              &mdash; a <strong>mean-reversion half-life of roughly 16.5 years</strong>. Valuations do get pulled back
              toward their midpoint, but slowly and with long overshoots. Meanwhile, hunting for calendar rules (like
              Marks&apos;s warning about two-year default anniversaries) runs straight into{' '}
              <Jargon
                term="multiple testing"
                definition="Testing 10 independent candidate rules at a 5% significance level yields a 1 − 0.95¹⁰ ≈ 40% probability that at least one looks real purely by chance."
              />
              : coincidence is not causality.
            </p>
            <blockquote className="border-l-4 border-[#A8672E] dark:border-[#D08F52] pl-4 py-1 font-serif text-xl text-zinc-800 dark:text-zinc-200">
              We may never know where we&apos;re going, but we&apos;d better have a good idea where we are.
            </blockquote>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
