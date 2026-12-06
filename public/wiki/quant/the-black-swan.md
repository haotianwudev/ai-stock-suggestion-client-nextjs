---
path: quant/the-black-swan
title: "The Black Swan (Book Series)"
articleSlug: the-black-swan-video-series
date: 2027-02-13
labels: ["Quantitative Finance", "Macro Views", "Book Review"]
related: [option-strategy/dynamic-hedging-taleb, macro/mastering-the-market-cycle]
---

## Overview

Nassim Nicholas Taleb's *The Black Swan: The Impact of the Highly Improbable* (2007) challenges Gaussian finance — the bell curve, sigma, VaR, Markowitz, and Black–Scholes. Sophie's nine-lesson "by the Numbers" series pairs every chapter's stories with real-data tests across 24,848 daily S&P 500 sessions since 1928, VIX, SVXY, CBOE PutWrite, Federal Reserve wealth shares, and Philadelphia Fed GDP forecasts.

## Lesson Roadmap

| # | Chapters | Focus |
|---|----------|-------|
| 1 | Prologue + Ch 1–2 | Black Swan triad, antilibrary, Yevgenia, 1987's 21.7σ day, 61 days beyond 5σ, missing 10 best days (×411 → ×136) |
| 2 | Ch 3–4 | Mediocristan vs. Extremistan, US top 1% wealth (32.5%), variance concentration, SVXY turkey (−88% in two days) |
| 3 | Ch 5–6 | Confirmation bias, multiple testing (1,000 random rules), narrative fallacy, Saddam-capture 10y yields |
| 4 | Ch 7–8 | Long-vol bleed vs. short-vol blowup (CBOE PutWrite skew −1.65), survivorship bias, 40 heads |
| 5 | Ch 9–10 | Ludic fallacy (dice vs. S&P kurtosis 18.7), SPF GDP forecast errors since 1969 |
| 6 | Ch 11–13 | Chaos (logistic map), honest test of the 90/10 barbell strategy, Bessembinder's 4% of stocks |
| 7 | Ch 14–15 | Matthew effect, height table re-run, 192 S&P days beyond 4σ (vs. 1.6 expected) and 61 beyond 6σ |
| 8 | Ch 16 | Fractals, power-law tail index (Hill α ≈ 2.6–3.3 for S&P daily losses), 28 days below −7% |
| 9 | Ch 17–19 + Epilogue | Gaussian 99% VaR backtest (2.09% breaches, worst 9.3× VaR), LTCM 1998, Figure 14, series wrap-up |

## Lesson 1: Fat Tails, 21-Sigma & the Empirical Skeptic (Prologue + Ch 1–2)

- **The Black Swan triad.** Rarity (outlier), extreme impact, and retrospective predictability (inventing tidy stories after the fact).
- **19 Oct 1987 in Gaussian terms.** A −20.5% S&P 500 drop equals a 21.7-sigma move — bell-curve odds of roughly 1 in `10^103`.
- **Fat tails across 98 years.** In 24,848 daily sessions since Jan 1928, the S&P 500 posted **61 days beyond 5σ** vs. **0.01** expected under a normal distribution.
- **History jumps both ways.** Missing just the 10 best days of 24,848 cuts the S&P 500's cumulative multiplier from **×411 down to ×136**; meanwhile 4,186 calm trading days preceded the 1973–74 bear market.

## Formulas

$$
z_{1987} = \frac{-20.5\%}{\sigma_{\text{daily}}} \approx -21.7\sigma \quad \Longrightarrow \quad P_{\text{Gaussian}}(Z \le -21.7) \approx 10^{-103}
$$

## Related Reading

- [The Black Swan by the Numbers: A 9-Lesson Quant Walkthrough of Taleb](/articles/the-black-swan-video-series)
- [Taleb's Dynamic Hedging (Book Series)](/wiki/option-strategy/dynamic-hedging-taleb)
