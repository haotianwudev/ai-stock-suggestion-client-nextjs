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
import { AlertTriangle, BookOpen, Flame, Sparkles, TrendingDown } from 'lucide-react';

const SLUG = 'the-black-swan-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl (and earlyAccessTier/
// publicDate if releasing early to supporters) here, plus its seriesSlug card in
// the corresponding quarter file.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'Fat Tails, 21-Sigma & the Empirical Skeptic',
    chapters: 'Prologue + Ch 1–2',
    minutes: '8:10',
    focus: 'The three criteria of a Black Swan, Umberto Eco’s antilibrary, Yevgenia’s sudden leap, 19 Oct 1987 (−20.5% = 21.7σ), 61 days beyond 5σ since 1928, and how missing the 10 best days cuts ×411 to ×136.',
    youtubeUrl: 'https://youtu.be/6NRWf1yqBuw',
    earlyAccessTier: 4,
    publicDate: 'February 13, 2027',
  },
  {
    n: 2,
    title: 'Mediocristan, Extremistan & the Turkey',
    chapters: 'Ch 3–4',
    minutes: '10:24',
    focus: 'Height vs. US wealth concentration (top 1% hold 32.5%), variance concentration (1987 = 1.49% of all squared moves since 1928), and the real-world turkey: SVXY’s ×20 climb before its −88% two-day collapse.',
  },
  {
    n: 3,
    title: 'Confirmation Bias & the Narrative Fallacy',
    chapters: 'Ch 5–6',
    focus: 'Data mining and multiple testing (1,000 random calendar rules: 17 pass t > 2 in-sample, collapse out-of-sample), the Saddam-capture bond headlines vs. actual 10-year yields, and retrospective storytelling.',
  },
  {
    n: 4,
    title: 'Bleed vs. Blowup & Silent Evidence',
    chapters: 'Ch 7–8',
    focus: 'Long-vol bleed (10%-OTM puts losing 99% of months) vs. short-vol blowup (CBOE PutWrite skew −1.65), survivorship bias (10,000 coin-flip managers → 16 beat the market 10 years straight), and 40 heads in a row.',
  },
  {
    n: 5,
    title: 'The Ludic Fallacy & the Scandal of Prediction',
    chapters: 'Ch 9–10',
    focus: 'Fat Tony vs. Dr. John, dice kurtosis (−0.6) vs. S&P 500 daily kurtosis (18.7), and Survey of Professional Forecasters GDP errors since 1969 (missing 21 of 29 negative quarters).',
  },
  {
    n: 6,
    title: 'Chaos, Convexity & the Barbell Strategy',
    chapters: 'Ch 11–13',
    focus: 'Three-body chaos (logistic map diverging in 36 steps), epistemocracy, an honest test of the 90% T-bills + 10% OTM-calls barbell (capping worst year at −10% while lagging index growth), and Bessembinder’s 4% of stocks.',
  },
  {
    n: 7,
    title: 'The Matthew Effect & the Bell Curve Fraud',
    chapters: 'Ch 14–15',
    focus: 'Winner-take-all concentration, re-running Taleb’s height table and 4σ odds (1 in 31,574), and S&P 500 reality: 192 days beyond 4σ (vs. 1.6 expected) and 61 days beyond 6σ (vs. 0 expected).',
  },
  {
    n: 8,
    title: 'Fractals, Power Laws & the Tail Index',
    chapters: 'Ch 16',
    focus: 'Mandelbrot fractals and power-law scaling, re-running Taleb’s wealth table (α = 2), Hill tail-index estimates for S&P daily losses (α ≈ 2.6–3.3), and 28 days below −7% vs. 0.0001 expected.',
  },
  {
    n: 9,
    title: 'Locke’s Madmen, Gaussian VaR & Finale',
    chapters: 'Ch 17–19 + Epilogue',
    focus: 'Markowitz, Sharpe, LTCM’s −19% Aug–Oct 1998 crash, Gaussian 99% VaR breached 2.09% of days (worst breach 9.3× VaR), Figure 14’s 10 best days cutting end wealth nearly in half, and series wrap-up.',
  },
];

const BLACK_SWAN_TRIAD = [
  {
    n: '01',
    title: 'Rarity (Outlier)',
    text: 'Lies outside the realm of regular expectations — nothing in the recent past convincingly points to its possibility.',
  },
  {
    n: '02',
    title: 'Extreme Impact',
    text: 'Carries disproportionate consequences: a single day or event reshapes decades of cumulative returns or history.',
  },
  {
    n: '03',
    title: 'Retrospective Predictability',
    text: 'Despite being an outlier beforehand, human nature invents tidy explanations afterward that make it look obvious.',
  },
];

const DATA_REALITY_CHECKS = [
  { label: 'Oct 19, 1987 (−20.5%)', bell: '1 in 10¹⁰³ (21.7σ)', reality: 'Happened in 1 day' },
  { label: 'S&P 500 days beyond 5σ (since 1928)', bell: '0.01 days expected', reality: '61 days observed' },
  { label: 'Missing 10 best of 24,848 days', bell: 'Negligible if thin-tailed', reality: 'Cuts ×411 down to ×136' },
  { label: 'Calm stretch before 1973', bell: '“Low volatility regime”', reality: '4,186 trading days calm, then crash' },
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
            { v: String(LESSONS.length), l: 'Video Lessons', s: 'Prologue through Epilogue' },
            { v: '24,848', l: 'S&P Days Tested', s: 'daily data since Jan 1928' },
            { v: '2007', l: 'Source Book', s: 'Nassim Nicholas Taleb (1st ed.)' },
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
            Nassim Nicholas Taleb&apos;s <em>The Black Swan: The Impact of the Highly Improbable</em> (2007) was
            written by a former options trader and quant to attack the Gaussian foundations of modern finance &mdash;
            the bell curve, sigma, Value at Risk, Markowitz, and Black&ndash;Scholes.
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            This nine-episode Sophie series pairs Taleb&apos;s stories and philosophy with{' '}
            <strong>real-data quantitative tests</strong> across 24,848 daily S&amp;P 500 sessions (since 1928), VIX,
            SVXY, CBOE PutWrite, Federal Reserve wealth shares, and Philadelphia Fed GDP forecasts &mdash; checking
            where the numbers back him up and where his own remedies (like the barbell) carry real trade-offs.
          </p>
        </section>

        <SeriesRoadmap lessons={LESSONS} onSelect={select} />

        {/* Lesson 1 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 1 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              Fat Tails, 21-Sigma &amp; the Empirical Skeptic
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              What Defines a Black Swan
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {BLACK_SWAN_TRIAD.map((item) => (
                <div key={item.n} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4">
                  <div className="font-mono text-xs text-[#A8672E] dark:text-[#D08F52]">{item.n}</div>
                  <div className="font-serif text-base font-semibold text-zinc-900 dark:text-zinc-100 mt-0.5">{item.title}</div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5 leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Taleb opens with <strong>Umberto Eco&apos;s antilibrary</strong>: unread books are far more valuable than
              read ones because they remind you how large the unknown remains. Whether through his childhood in Lebanon
              or the novelist Yevgenia&apos;s sudden jump from obscurity to worldwide fame, history does not crawl
              smoothly &mdash; it jumps.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-[#BC4128] dark:text-[#E2694A]" />
              Gaussian Odds vs. 98 Years of S&amp;P 500 Reality
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              In Gaussian models, one{' '}
              <Jargon
                term="sigma (σ)"
                definition="One standard deviation — a typical day's move. Under a normal distribution, moves beyond 5σ are effectively impossible."
              />{' '}
              is a typical day&apos;s move, and tail probabilities collapse super-exponentially. Testing 24,848 daily
              S&amp;P 500 returns since January 1928 shows how far real markets sit from the bell curve:
            </p>
            <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
              <table className="w-full text-sm">
                <thead className="bg-zinc-50 dark:bg-zinc-900 text-left text-xs uppercase tracking-wider text-zinc-500">
                  <tr>
                    <th className="px-3 py-2 font-medium">Empirical Check (S&amp;P 500 since 1928)</th>
                    <th className="px-3 py-2 font-medium">Bell-Curve Expectation</th>
                    <th className="px-3 py-2 font-medium text-right">Real Market Data</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-900/60">
                  {DATA_REALITY_CHECKS.map((row) => (
                    <tr key={row.label}>
                      <td className="px-3 py-2.5 font-medium text-zinc-800 dark:text-zinc-200">{row.label}</td>
                      <td className="px-3 py-2.5 font-mono text-xs text-zinc-500 dark:text-zinc-400">{row.bell}</td>
                      <td className="px-3 py-2.5 font-mono text-xs font-semibold text-right text-[#BC4128] dark:text-[#E2694A]">
                        {row.reality}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <FormulaPanel
              title="Why the 1987 crash broke Gaussian risk models"
              formula="z_{1987} = \frac{-20.5\%}{\sigma_{\text{daily}}} \approx -21.7\sigma \quad \Longrightarrow \quad P_{\text{Gaussian}}(Z \le -21.7) \approx 10^{-103}"
              legend="Companion data check (not in Taleb's book): S&P 500 daily returns since Jan 1928. Under a Gaussian tail, a 21.7-sigma drop should not occur even once across billions of lifetimes of the universe."
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Flame className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C]" />
              Negative vs. Positive Black Swans
            </h3>
            <ComparisonGrid>
              <ComparisonCard
                title="Negative Black Swans (avoid fragility)"
                tone="neg"
                items={[
                  'October 19, 1987 (−20.5% in a single day) and sudden liquidity freezes',
                  'Long calm stretches (4,186 days before 1973) that lull models into false confidence',
                  'Short-volatility strategies that earn small steady gains until one jump wipes them out',
                ]}
              />
              <ComparisonCard
                title="Positive Black Swans (seek convexity)"
                tone="pos"
                items={[
                  'Outliers work both ways: missing the 10 best days since 1928 slashes ×411 to ×136',
                  'Yevgenia’s sudden breakout, scientific breakthroughs, and asymmetric upside bets',
                  'Put yourself in environments where unpredictable jumps help rather than kill you',
                ]}
              />
            </ComparisonGrid>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4 flex items-start gap-3">
              <TrendingDown className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52] shrink-0 mt-0.5" />
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                <strong>The empirical skeptic&apos;s rule:</strong> instead of trying to predict the exact next Black
                Swan, focus on understanding the <em>asymmetry of impact</em> &mdash; cap your downside to negative
                jumps and keep exposure to positive ones.
              </p>
            </div>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
