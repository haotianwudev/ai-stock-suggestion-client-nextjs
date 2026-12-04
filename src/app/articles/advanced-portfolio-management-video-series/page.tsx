'use client';

import { ArticleFrame } from '@/components/articles/article-frame';
import { SeriesPlayer, SeriesRoadmap, publishedCount, earlyAccessCount, useSeriesSelection, type SeriesLesson } from '@/components/articles/book-series';
import { FormulaPanel, Jargon } from '@/components/articles/article-visuals';
import { BookOpen, Target, ShieldCheck } from 'lucide-react';

const SLUG = 'advanced-portfolio-management-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl here, then point the
// article's registry entry (src/data/articles/2026-q4.ts) youtubeUrl/imageUrl/
// bilibiliUrl/bilibiliTitle at the newest lesson. The player opens on the newest one.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'From Ideas to Profit: Alpha, Beta and the Simplest Hedge',
    chapters: 'Ch 2–3',
    minutes: '10:56',
    focus: 'Alpha vs beta, single-stock and portfolio risk, why diversification kills idio risk, and hedging with SPY.',
    youtubeUrl: 'https://youtu.be/r2EMjylPTwQ',
    bilibiliUrl: 'https://www.bilibili.com/video/BV14fyozNEbo/',
  },
  {
    n: 2,
    title: 'Multi-Factor Models',
    chapters: 'Ch 4',
    minutes: '7:38',
    focus: 'From one factor to many, time-series vs fundamental vs statistical models, and how a risk model is rebuilt every day.',
    youtubeUrl: 'https://youtu.be/IvtYCtlSlv0',
    bilibiliUrl: 'https://www.bilibili.com/video/BV1hN1KzAEJB/',
  },
  {
    n: 3,
    title: 'The Factor Zoo: The Economic Environment',
    chapters: '§5.1',
    minutes: '8:53',
    focus: 'Country, industry, beta and volatility factors — and why betting against beta pays.',
    youtubeUrl: 'https://youtu.be/-TlJNPteodk',
    earlyAccessTier: 4,
    publicDate: 'December 11, 2026',
  },
  {
    n: 4,
    title: 'The Trading Environment and Value',
    chapters: '§5.2–5.4',
    minutes: '9:37',
    focus: 'Short interest, crowding and the deleveraging cycle, momentum vs trend-following, and value as duration.',
    youtubeUrl: 'https://youtu.be/Z4DyxuwC8Vo',
    earlyAccessTier: 4,
    publicDate: 'December 18, 2026',
  },
  {
    n: 5,
    title: 'Portfolio Sizing & Risk',
    chapters: '§6.1–6.4',
    minutes: '8:24',
    focus: 'Sharpe ratio, expected idiosyncratic returns, and why proportional sizing beats mean-variance out of sample.',
    youtubeUrl: 'https://youtu.be/GMU1gdFQPWw',
    earlyAccessTier: 4,
    publicDate: 'December 25, 2026',
  },
  {
    n: 6,
    title: 'Mastering Alpha Sizing',
    chapters: '§6.5–6.8',
    minutes: '6:15',
    focus: 'Making alphas factor-neutral, and targeting portfolio volatility over time instead of GMV.',
    youtubeUrl: 'https://youtu.be/lB2KXMc5IDE',
    earlyAccessTier: 4,
    publicDate: 'January 1, 2027',
  },
  {
    n: 7,
    title: 'Managing Factor Risk',
    chapters: 'Ch 7',
    minutes: '11:35',
    focus: 'Risk decomposition, “optimize if you must”, factor/market/single-stock limits, and systematic hedging.',
    youtubeUrl: 'https://youtu.be/0lgL2VV0ShI',
    earlyAccessTier: 4,
    publicDate: 'January 8, 2027',
  },
  {
    n: 8,
    title: 'Portfolio Teardown',
    chapters: 'Ch 8',
    minutes: '11:29',
    focus: 'Factor vs idio attribution, selection / sizing / timing, diversification as a skill multiplier, trading earnings.',
    youtubeUrl: 'https://youtu.be/kos9mQenfCE',
    earlyAccessTier: 4,
    publicDate: 'January 15, 2027',
  },
  {
    n: 9,
    title: 'Fund Survival Pillars',
    chapters: 'Ch 9–10',
    minutes: '11:29',
    focus: 'Stop-loss policies and their price, and leverage boxed between a return floor and a drawdown ceiling.',
    youtubeUrl: 'https://youtu.be/PpUPi91uOS0',
    earlyAccessTier: 4,
    publicDate: 'January 22, 2027',
  },
  {
    n: 10,
    title: 'Engine Under the Hood: Finale',
    chapters: 'Ch 1 + Ch 11',
    minutes: '10:08',
    focus: 'The book’s eight themes as one journey, and every appendix result explained in plain words.',
    youtubeUrl: 'https://youtu.be/MwOlCEZbKYs',
    earlyAccessTier: 4,
    publicDate: 'January 29, 2027',
  },
];

const THEMES = [
  'Separate stock-specific from environmental return drivers',
  'Size your positions',
  'Understand your performance',
  'Measure and decompose risk',
  'Hedge the risk you don’t want',
  'Use diversification',
  'Manage your losses',
  'Set a sustainable leverage',
];

const DIVERSIFICATION = [
  { stocks: '1', idioShare: 50 },
  { stocks: '10', idioShare: 9.09 },
  { stocks: '100', idioShare: 0.99 },
  { stocks: '1,000', idioShare: 0.1 },
];

const RISK_MODEL_USES = [
  { name: 'Measure', text: 'How much risk am I running, in dollars?' },
  { name: 'Decompose', text: 'Where does it come from — the market, or my stock picks?' },
  { name: 'Attribute', text: 'Was my PnL skill, or just the market moving?' },
  { name: 'Hedge', text: 'Remove the risk I am not paid to take.' },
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
            { v: '10', l: 'Video Lessons', s: 'one book, cover to cover' },
            { v: '96 min', l: 'Total Runtime', s: '~10 min per lesson' },
            { v: '211 pp', l: 'Source Book', s: 'Wiley, 2021' },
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
            Giuseppe A. Paleologo&apos;s <em>Advanced Portfolio Management: A Quant&apos;s Guide for Fundamental Investors</em>{' '}
            is written for the stock picker, not the quant. Its premise is simple: a fundamental PM&apos;s edge is in
            picking stocks, but good ideas only turn into money through portfolio construction and risk management. The
            book calls itself &ldquo;a short, incomplete guide toward investment enlightenment&rdquo; &mdash; no optimizer
            required, just a handful of transparent rules that work for most PMs.
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            This series walks through the whole book in ten lessons of about ten minutes each, in the book&apos;s own order,
            using its own worked examples. The long chapters (5&ndash;8) are split so each lesson stays focused; Chapter 1
            and the math appendix form the finale.
          </p>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-3">
              The book&apos;s eight themes
            </div>
            <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-700 dark:text-zinc-300">
              {THEMES.map((t, i) => (
                <li key={t} className="flex items-start gap-2">
                  <span className="font-mono tabular-nums text-[#1D8A70] dark:text-[#3CBF9C]">{i + 1}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <SeriesRoadmap lessons={LESSONS} onSelect={select} />

        {/* Lesson 1 notes */}
        <section className="space-y-6">
          <div>
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson 1 notes</div>
            <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100">
              Alpha Pays Your Salary. Beta Can Get You Fired.
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100">Every return has two parts</h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Regress a stock&apos;s daily returns on the market and you split it in two. Synchrony Financial (SYF) moves
              much more in sync with the S&amp;P 500 than Walmart does &mdash; so a PM long Synchrony in a bull market
              looks brilliant, but most of that &ldquo;win&rdquo; is a leveraged market bet. The{' '}
              <Jargon term="beta" definition="The stock's sensitivity to the market: a beta of 1.2 means the stock moves 1.2% on average when the market moves 1%." />{' '}
              part is something anyone can buy with an index fund; only the{' '}
              <Jargon term="alpha" definition="The part of a stock's return the market doesn't explain — what a stock picker is actually paid for." />{' '}
              is yours.
            </p>
            <FormulaPanel
              title="The single-factor return model"
              formula="r = \alpha + \beta \cdot m + \epsilon"
              legend={[
                { label: 'r', value: 'stock return' },
                { label: 'α', value: 'alpha — the expected return your research claims' },
                { label: 'β · m', value: 'beta times the market return' },
                { label: 'ε', value: 'idiosyncratic noise, specific to this stock' },
              ]}
            />
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100">You can&apos;t estimate alpha from prices</h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Beta is stable and easy to measure; alpha isn&apos;t. Regressing Synchrony on the S&amp;P 500 for 2018 gives a
              beta of 1.02 (95% interval 0.84 to 1.20) but an alpha of &minus;24% a year with an interval from &minus;88% to
              +8%. Year to year, the alpha estimate swings from +16% to &minus;40% while beta stays put. That&apos;s the
              point: alpha has to come from forward-looking fundamental research, which is exactly the analyst&apos;s job.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100">Risk adds like a right triangle</h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Market risk and stock-specific risk are independent, so their <em>variances</em> add &mdash; the two
              volatilities are the legs of a right triangle and total risk is the hypotenuse. The book&apos;s example: $10M
              of Synchrony, beta 1.2, daily market vol 0.8%, daily idio vol 1.3%.
            </p>
            <div className="rounded-xl bg-[#14171B] dark:bg-[#05070A] text-white p-5 font-mono text-sm tabular-nums">
              <div className="text-xs uppercase tracking-wider text-gray-400 mb-3">Daily dollar risk of $10M SYF</div>
              <div className="grid grid-cols-[auto_auto_1fr] gap-x-3 gap-y-1.5 items-baseline">
                <span className="text-gray-300">Market vol</span><span className="text-gray-500">=</span><span>$10M × 1.2 × 0.8% = $96K</span>
                <span className="text-gray-300">Idio vol</span><span className="text-gray-500">=</span><span>$10M × 1.3% = $130K</span>
                <span className="text-gray-300">Total variance</span><span className="text-gray-500">=</span><span>96² + 130² ≈ 26,116 (K$)²</span>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-800 grid grid-cols-[auto_auto_1fr] gap-x-3 items-baseline">
                <span className="text-[#3CBF9C] text-base font-semibold">Total vol</span>
                <span className="text-gray-500">=</span>
                <span className="text-[#3CBF9C] text-lg font-semibold">$162K</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100">Diversification kills stock-specific risk</h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Hold more stocks with the same beta and the idiosyncratic pieces cancel out while the market piece
              doesn&apos;t. With unit-beta stocks whose idio vol and the market vol are both 1% a day:
            </p>
            <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5 space-y-3">
              {DIVERSIFICATION.map((d) => (
                <div key={d.stocks} className="grid grid-cols-[5.5rem_1fr_4rem] items-center gap-3 text-sm">
                  <span className="font-mono tabular-nums text-zinc-600 dark:text-zinc-400">{d.stocks} {d.stocks === '1' ? 'stock' : 'stocks'}</span>
                  <div className="h-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                    <div className="h-full rounded-full bg-[#A8672E] dark:bg-[#D08F52]" style={{ width: `${Math.max(d.idioShare * 2, 1)}%` }} />
                  </div>
                  <span className="font-mono tabular-nums text-right">{d.idioShare}%</span>
                </div>
              ))}
              <p className="text-xs text-zinc-500 pt-1">Idiosyncratic share of total variance (book Table 3.6). A long-only index like SPY is essentially all market risk.</p>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C]" />
              The simplest hedge
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Add up each position&apos;s dollar beta (position × beta) and short that much SPY. The portfolio&apos;s market
              exposure goes to zero and every stock bet is left untouched &mdash; you keep the risk you&apos;re paid for and
              drop the risk you aren&apos;t.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Target className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              What a risk model is for
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {RISK_MODEL_USES.map((u, i) => (
                <div key={u.name} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4">
                  <div className="font-mono text-xs text-[#A8672E] dark:text-[#D08F52]">0{i + 1}</div>
                  <div className="font-serif text-lg">{u.name}</div>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">{u.text}</p>
                </div>
              ))}
            </div>
            <blockquote className="border-l-4 border-[#A8672E] dark:border-[#D08F52] pl-4 py-1 font-serif text-xl text-zinc-800 dark:text-zinc-200">
              Invest in your edge, hedge the rest.
            </blockquote>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}

