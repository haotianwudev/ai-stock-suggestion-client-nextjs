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
import { BookOpen, Database, FlaskConical, Layers, ShieldAlert } from 'lucide-react';

const SLUG = 'ml-for-factor-investing-video-series';

// One entry per lesson. Every lesson of this series lives on THIS page — never
// create a separate article for a new lesson. When one goes live (see the
// sophie-book-series skill): add its youtubeUrl/bilibiliUrl (and earlyAccessTier/
// publicDate if releasing early to supporters) here, plus its seriesSlug card in
// the corresponding quarter file.
const LESSONS: SeriesLesson[] = [
  {
    n: 1,
    title: 'Foundation: Factors, Anomalies & the ML Workflow',
    chapters: 'Ch 1–2, §3.1–3.2, Ch 17',
    minutes: '9:37',
    focus: 'The US equity dataset (1,207 stocks, 93 uniformized features), the ML portfolio workflow, why ML is no magic wand, portfolio sorts, classic factors, Fama-MacBeth regressions, and factor competition.',
    youtubeUrl: 'https://youtu.be/B_f7QrVBN8A',
    earlyAccessTier: 4,
    publicDate: 'December 9, 2026',
  },
  {
    n: 2,
    title: 'Data Alchemy: Characteristics, Factor Timing & Preprocessing',
    chapters: '§3.3–3.5 + Ch 4',
    minutes: '9:43',
    focus: 'Factors vs. firm characteristics, factor momentum, timing and ESG, linking characteristics to ML, plus missing data, outliers, cross-sectional scaling, labelling, and feature persistence.',
    youtubeUrl: 'https://youtu.be/qU0KuWvf1io',
    earlyAccessTier: 4,
    publicDate: 'December 16, 2026',
  },
  {
    n: 3,
    title: 'Taming the Noise: Penalized Regressions & Bayes',
    chapters: 'Ch 5 + Ch 9',
    minutes: '8:11',
    focus: 'Ridge, lasso, and elastic net; sparse hedging for minimum-variance portfolios; predictive regressions; and the Bayesian bridge — priors, MCMC sampling, Bayesian regression, naive Bayes, and BART.',
    youtubeUrl: 'https://youtu.be/p-WoGNAnN0I',
    earlyAccessTier: 4,
    publicDate: 'December 23, 2026',
  },
  {
    n: 4,
    title: 'Into the Forest: Tree Methods & SVMs',
    chapters: 'Ch 6 + Ch 8',
    minutes: '10:42',
    focus: 'Simple trees, random forests, AdaBoost, XGBoost with monotonicity constraints and DART, completing BART, and support vector machines for classification and regression.',
    youtubeUrl: 'https://youtu.be/IIAqCdhSR8E',
    earlyAccessTier: 4,
    publicDate: 'December 30, 2026',
  },
  {
    n: 5,
    title: 'Neural Nets: Reality Check',
    chapters: 'Ch 7',
    minutes: '7:58',
    focus: 'Perceptrons, multilayer perceptrons, universal approximation and Barron’s bound, back-propagation, depth vs. sample size, dropout, LSTMs/GRUs, autoencoders, and GANs.',
    youtubeUrl: 'https://youtu.be/aQndYwyGDwg',
    earlyAccessTier: 4,
    publicDate: 'January 6, 2027',
  },
  {
    n: 6,
    title: 'Validation & Tuning',
    chapters: 'Ch 10',
    minutes: '13:05',
    focus: 'Regression and classification metrics, ROC/AUC, the bias–variance trade-off, overfitting per model family, grid/random/Bayesian hyperparameter search, and purged backtest validation.',
    youtubeUrl: 'https://youtu.be/mWrpSotjSwM',
    earlyAccessTier: 4,
    publicDate: 'January 13, 2027',
  },
  {
    n: 7,
    title: 'Ensembles & Backtesting',
    chapters: 'Ch 11–12',
    minutes: '10:28',
    focus: 'Linear and stacked ensembles, turning predictions into portfolio weights, performance metrics, common backtest errors, non-stationarity, and backtest overfitting.',
    youtubeUrl: 'https://youtu.be/kyjydM41jzM',
    earlyAccessTier: 4,
    publicDate: 'January 20, 2027',
  },
  {
    n: 8,
    title: 'Decoding the Black Box: Interpretability & Causality',
    chapters: 'Ch 13–14',
    minutes: '12:11',
    focus: 'Global and local interpretability (surrogate trees, variable importance, PDP, LIME, Shapley values), Granger vs. Pearl causality, covariate shift, concept drift, and online/transfer learning.',
    youtubeUrl: 'https://youtu.be/guSg7PQ51_E',
    earlyAccessTier: 4,
    publicDate: 'January 27, 2027',
  },
  {
    n: 9,
    title: 'Unsupervised & RL: The Finale',
    chapters: 'Ch 15–16',
    minutes: '13:12',
    focus: 'Collinear predictors, PCA, autoencoders, k-means feature clustering, k-nearest neighbours, Q-learning and policy gradients, why RL struggles in markets, and series wrap-up.',
    youtubeUrl: 'https://youtu.be/JtpGmLWsFO8',
    earlyAccessTier: 4,
    publicDate: 'February 3, 2027',
  },
];

const WORKFLOW_STEPS = [
  { name: 'Data', text: 'Monthly cross-section of firm characteristics & forward returns' },
  { name: 'Processing', text: 'Missing values, outliers, cross-sectional scaling & labels' },
  { name: 'Training', text: 'Penalized linear models, trees, neural nets, SVMs & ensembles' },
  { name: 'Validation', text: 'Hyperparameter tuning without leaking future regimes' },
  { name: 'Signals', text: 'Cross-sectional return forecasts or rank probabilities' },
  { name: 'Weights', text: 'Translating signals into long-short or long-only allocations' },
  { name: 'Backtesting', text: 'Turnover, transaction costs, Sharpe & overfitting checks' },
  { name: 'Feedback', text: 'Intertwined loop — inputs and framing drive every stage' },
];

const CLASSIC_FACTORS = [
  { code: 'SMB', name: 'Size', idea: 'Small minus big market capitalization' },
  { code: 'HML', name: 'Value', idea: 'High minus low book-to-market (price-to-book proxy)' },
  { code: 'WML', name: 'Momentum', idea: 'Winners minus losers over past 12–1 months' },
  { code: 'RMW', name: 'Profitability', idea: 'Robust minus weak operating profitability' },
  { code: 'CMA', name: 'Investment', idea: 'Conservative minus aggressive asset growth' },
  { code: 'BAB', name: 'Low Risk', idea: 'Betting against beta — low-beta minus high-beta' },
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
            { v: '95 min', l: 'Total Runtime', s: '~10 min per lesson' },
            { v: '358 pp', l: 'Source Book', s: 'CRC Press, 2023 (Python ed.)' },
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
            Guillaume Coqueret and Tony Guida&apos;s <em>Machine Learning for Factor Investing: Python Version</em>{' '}
            (CRC Press, 2023) tests modern machine learning on real cross-sectional equity data without hype. Its single
            starting premise is modest: future stock returns depend on firm characteristics, through a relationship that
            is unknown, potentially nonlinear, and time-varying. It deliberately leaves out high-frequency trading,
            fraud/credit scoring, alternative data, and NLP so every chapter stays anchored to one transparent monthly
            equity dataset.
          </p>
          <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
            This nine-episode series walks through Chapters 1&ndash;17 in plain words &mdash; skipping line-by-line
            Python boilerplate to focus on the financial intuition, the math, and the sobering empirical reality checks
            behind penalized regressions, trees, neural networks, validation, backtesting, interpretability, and
            reinforcement learning.
          </p>
          <div className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-5">
            <div className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52] mb-3">
              The 8-Stage ML Factor Investing Workflow (Figure 2.1)
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {WORKFLOW_STEPS.map((u, i) => (
                <div key={u.name} className="rounded-lg border border-zinc-100 dark:border-zinc-800 bg-zinc-50/60 dark:bg-zinc-950/40 p-3">
                  <div className="font-mono text-xs text-[#1D8A70] dark:text-[#3CBF9C]">0{i + 1}</div>
                  <div className="font-serif text-base text-zinc-900 dark:text-zinc-100">{u.name}</div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">{u.text}</p>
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
              Foundation: Factors, Anomalies &amp; the ML Workflow
            </h2>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Database className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              One Shared US Equity Dataset
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Every algorithm in the book is benchmarked on the same monthly cross-section: <strong>1,207 US-listed
              stocks</strong> (283,380 full rows from November 1998 to March 2019; 268,336 rows in the filtered
              2000&ndash;2018 working sample), described by <strong>93 features</strong> across valuation, profitability
              and quality, momentum, risk, earnings estimates, and volume/liquidity, paired with forward 1-, 3-, 6-, and
              12-month return labels.
            </p>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Each feature is{' '}
              <Jargon
                term="uniformized"
                definition="Ranked cross-sectionally at every date and rescaled evenly onto [0, 1], preventing extreme outliers and cross-date inflation from dominating models."
              />{' '}
              separately at every date, and binary classification labels assign <code>1</code> when a stock beats that
              month&apos;s cross-sectional median return (keeping classes balanced across both bull runs and crashes).
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-[#BC4128] dark:text-[#E2694A]" />
              &ldquo;Machine Learning Is No Magic Wand&rdquo;
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Coqueret and Guida intentionally leave their baseline models mediocre to drive home a practitioner truth:
              financial returns are dominated by noise, simple edges get arbitraged away, and by the{' '}
              <Jargon
                term="no-free-lunch theorem"
                definition="No single learning algorithm universally outperforms all others across every problem; data quality, feature design, and problem framing matter more than model complexity."
              />
              , better inputs beat fancier architectures. Echoing Jeff Bezos&apos;s question &mdash;{' '}
              <em>&ldquo;What&apos;s not going to change?&rdquo;</em> &mdash; persistent economic relationships outlast
              fragile statistical coincidences.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Layers className="h-5 w-5 text-[#1D8A70] dark:text-[#3CBF9C]" />
              Linear Factor Models &amp; the Classic Anomalies
            </h3>
            <p className="leading-relaxed text-zinc-700 dark:text-zinc-300">
              Under CAPM, only market beta should explain cross-sectional returns &mdash; which is why every extra
              factor in the Arbitrage Pricing Theory (APT) literature is called an <strong>anomaly</strong>.
            </p>
            <FormulaPanel
              title="Linear multi-factor model (Equation 3.1)"
              formula="r_{t,n} = \alpha_n + \sum_{k=1}^{K} \beta_{n,k}\, f_{t,k} + \epsilon_{t,n}"
              legend={[
                { label: 'r_{t,n}', value: 'return of stock n in period t' },
                { label: 'α_n', value: 'stock-specific abnormal return (alpha)' },
                { label: 'β_{n,k}', value: 'loading of stock n on factor k' },
                { label: 'f_{t,k}', value: 'realized return of long-short factor k in period t' },
              ]}
            />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {CLASSIC_FACTORS.map((f) => (
                <div key={f.code} className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/90 p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-base font-semibold text-zinc-900 dark:text-zinc-100">{f.name}</span>
                    <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-[#A8672E]/10 text-[#A8672E] dark:bg-[#D08F52]/15 dark:text-[#D08F52]">
                      {f.code}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1.5">{f.idea}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <FlaskConical className="h-5 w-5 text-[#A8672E] dark:text-[#D08F52]" />
              Detecting Anomalies &amp; the Replication Crisis
            </h3>
            <ComparisonGrid>
              <ComparisonCard
                title="How factors are tested"
                tone="pos"
                items={[
                  'Portfolio sorts: rank stocks into 2–10 buckets each month and compare top vs. bottom',
                  'Fama-MacBeth two-pass: time-series betas first, cross-sectional risk premia second',
                  'Factor competition: regress each factor on the rest (HML turns redundant in FF 2015)',
                ]}
              />
              <ComparisonCard
                title="Why published factors disappoint"
                tone="neg"
                items={[
                  'Post-publication decay and crowding via smart-beta ETFs (McLean & Pontiff)',
                  'Harvey’s higher hurdle: demand t-statistics above 3.0, not the classic 2.0',
                  '~12% publication-bias haircut: a reported 8% annual anomaly is closer to ~7%',
                ]}
              />
            </ComparisonGrid>
            <blockquote className="border-l-4 border-[#A8672E] dark:border-[#D08F52] pl-4 py-1 font-serif text-xl text-zinc-800 dark:text-zinc-200">
              In noisy financial markets, inputs, framing, and honest validation matter far more than the model&apos;s complexity.
            </blockquote>
          </div>
        </section>
      </div>
    </ArticleFrame>
  );
}
