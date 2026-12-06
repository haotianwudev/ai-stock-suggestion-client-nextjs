---
path: quant/elements-of-quantitative-investing
title: "Elements of Quant Investing (Book Series)"
articleSlug: elements-of-quantitative-investing-video-series
date: 2027-02-05
labels: ["Quantitative Finance", "Book Review"]
related: [quant/advanced-portfolio-management, quant/ml-for-factor-investing]
---

## Overview

Giuseppe A. Paleologo's *The Elements of Quantitative Investing* (Wiley, 2025) is the mathematical practitioner textbook covering the full institutional quant stack: risk models, factor models, backtesting, portfolio optimization, market impact, Kelly sizing, and ex-post attribution. Sophie's twelve-lesson video series (~123 minutes total) walks through Chapters 1–15 in plain words.

## Lesson Roadmap

| # | Chapters | Focus |
|---|----------|-------|
| 1 | Intro + Ch 1 & 3 | Securities and venues, sell-side vs. six buy-side types, six sources of excess returns, investment process, Sharpe, Cantelli's bound, capacity |
| 2 | Ch 2 (§2.1–2.4) | Simple vs. log returns, Roll model, heavy tails and volatility clustering, GARCH(1,1), 5-min realized vol, EWMA, Kalman state-space view |
| 3 | Ch 4 (§4.1–4.6) | Linear factor models: interpretations, spanned vs. orthogonal alpha, rotations, projections, push-outs |
| 4 | Ch 5 + §6.1–6.2 | Evaluating risk models (covariance, precision, ancillary tests); fundamental model inputs and cross-sectional regression |
| 5 | Ch 6 (§6.2–6.7) | Factor and idiosyncratic covariance estimation, winsorization, shrinkage, tour of standard factors |
| 6 | Ch 7 (§7.1–7.5) | Statistical factor models: PCA, eigenvalue shrinkage, interpreting components, weighted/two-stage PCA, production |
| 7 | Ch 8 (§8.1–8.4) | Backtesting: data sourcing, walk-forward/CV, Rademacher Anti-Serum (RAS) haircut, simulations, anomalies |
| 8 | Ch 9 (§9.1–9.6) | Mean-variance basics: FMPs vs. idio space, IC and diversification, signals vs. portfolios |
| 9 | Ch 10 (§10.1–10.3) | Beyond naive MVO: constraints, robust objectives, how estimation error hits realized Sharpe |
| 10 | Ch 11–12 | Market-impact-aware portfolio management (Obizhaeva–Wang) and factor hedging |
| 11 | Ch 13 (§13.1–13.4) | Dynamic risk allocation: Kelly criterion, fractional Kelly, Grossman–Zhou drawdown control |
| 12 | Ch 14–15 | Ex-post performance attribution (with errors, maximal attribution, selection vs. sizing) and finale |

## Lesson 1: The Map, Market Structure & Performance (Intro + Ch 1 & 3)

- **Standardization creates liquidity.** Fungible securities (ISDA 2009 Big Bang fixing CDS coupons at 100/500 bps) trade across exchanges, OTC dealers, and dark pools (~16% of US share volume in 2024).
- **Six sources of excess returns.** Pure arbitrage, heterogeneous risk preferences, liquidity (e.g., Palm/3Com −\$22B stub blocked by short-borrow scarcity), funding constraints, flow predictability (e.g., Tesla Nasdaq-100 addition), and informational advantage (stat arb).
- **Performance & Cantelli's bound.** Normalized return = PnL / AUM; stock tail index between 2 and 5 means variance exists while kurtosis may not. Without assuming normality, Cantelli's bound puts up to a 3.9% chance of a \$100M loss on a Sharpe-3 strategy with \$50M vol (vs. 2.9 in 10M under Gaussian tails).
- **Sharpe standard error & capacity.** Annualized Sharpe scales by `√251`; standard error is `√((1 + SR²/2) / T)`. Capacity is the maximum PnL achievable before market impact degrades Sharpe.

## Formulas

$$
\text{SR}_{\text{ann}} = \sqrt{251}\,\text{SR}_{\text{daily}}, \qquad \text{SE}(\widehat{\text{SR}}) = \sqrt{\frac{1 + \text{SR}^2 / 2}{T}}
$$

## Related Reading

- [The Elements of Quantitative Investing: A 12-Lesson Video Series on Paleologo](/articles/elements-of-quantitative-investing-video-series)
- [Advanced Portfolio Management (Book Series)](/wiki/quant/advanced-portfolio-management)
