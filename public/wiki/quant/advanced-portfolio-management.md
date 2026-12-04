---
path: quant/advanced-portfolio-management
title: "Advanced Portfolio Management (Book Series)"
articleSlug: advanced-portfolio-management-video-series
date: 2026-11-27
labels: ["Quantitative Finance", "Book Review"]
related: [quant/expected-returns-modeling]
---

## Overview

Giuseppe A. Paleologo's *Advanced Portfolio Management: A Quant's Guide for Fundamental Investors* (Wiley, 2021) is written for the fundamental stock picker. Its premise: a PM's edge is in picking stocks, but good ideas only become money through portfolio construction and risk management, and a handful of simple, transparent rules work for most PMs without an optimizer. Sophie's video series covers the whole book in ten lessons of about ten minutes each (96 minutes total), released one at a time.

## The Book's Eight Themes

1. Separate stock-specific from environmental (factor) return drivers
2. Size your positions
3. Understand your performance
4. Measure and decompose risk
5. Hedge the risk you don't want
6. Use diversification
7. Manage your losses
8. Set a sustainable leverage

## Lesson Roadmap

| # | Chapters | Focus |
|---|----------|-------|
| 1 | Ch 2–3 | Alpha vs beta, single-stock and portfolio risk, diversification, the simplest hedge |
| 2 | Ch 4 | Multi-factor models: time-series, fundamental and statistical; how a risk model is built daily |
| 3 | §5.1 | Country, industry, beta and volatility factors; betting against beta |
| 4 | §5.2–5.4 | Short interest, crowding and deleveraging, momentum, value |
| 5 | §6.1–6.4 | Sharpe ratio, expected idiosyncratic returns, sizing rules; proportional sizing wins |
| 6 | §6.5–6.8 | Factor-neutral positions, volatility targeting over time |
| 7 | Ch 7 | Risk decomposition, tactical optimization, risk limits, systematic hedging |
| 8 | Ch 8 | Performance attribution: factor vs idio, selection / sizing / timing, diversification |
| 9 | Ch 9–10 | Stop-loss policies and leverage between a return floor and a drawdown ceiling |
| 10 | Ch 1 + Ch 11 | Finale: the eight themes and the appendix math |

## Lesson 1: From Ideas to Profit (Ch 2–3)

- **Two parts to every return.** Synchrony (SYF) moves far more with the market than Walmart, so a bull-market "win" on SYF is mostly a leveraged market bet. Alpha pays your salary; beta can get you fired.
- **Alpha can't be estimated from prices.** SYF 2018: beta 1.02 (95% CI 0.84–1.20), alpha −24% a year (95% CI −88% to +8%). Across years the alpha estimate ranges from +16% to −40% while beta is stable, so alpha must come from fundamental research.
- **Risk adds like a right triangle.** Independent variances add. \$10M of SYF (beta 1.2, daily market vol 0.8%, idio vol 1.3%): market vol \$96K, idio vol \$130K, total \$162K a day.
- **Diversification.** With unit-beta stocks and 1% daily idio and market vol, the idiosyncratic share of variance falls from 50% (1 stock) to 9.09% (10), ~1% (100) and ~0.1% (1,000).
- **The simplest hedge.** Short SPY until the portfolio's dollar beta is zero; the stock bets are untouched.
- **Four uses of a risk model:** measure, decompose, attribute, hedge. Invest in your edge, hedge the rest.

## Key Concepts

- **Alpha (α)** — the part of a stock's return not explained by the market; what a stock picker is paid for.
- **Beta (β)** — sensitivity of a stock's return to the market return.
- **Idiosyncratic risk** — stock-specific volatility, diversifiable across many positions.
- **Dollar beta** — position size × beta; the amount of index to short for a market-neutral hedge.
- **Risk model** — a model that splits returns and risk into factor and idiosyncratic parts.

## Formulas

$$
r = \alpha + \beta \cdot m + \epsilon
$$

$$
\text{vol}_{\text{total}} = \sqrt{(\text{NMV} \cdot \beta \cdot \sigma_m)^2 + (\text{NMV} \cdot \sigma_{\text{idio}})^2}
$$

## Key Takeaways

- Separate what you are paid for (idiosyncratic alpha) from what you are not (market and factor exposure).
- Beta is measurable; alpha is not — it has to come from research.
- Variances add, volatilities don't; risk is a right triangle.
- Diversification removes stock-specific risk, and a market hedge removes the rest you don't want.

## Related Reading

- [Advanced Portfolio Management: A 10-Lesson Video Series on Paleologo's Quant Guide](/articles/advanced-portfolio-management-video-series)
- [Watch Lesson 1 on YouTube](https://youtu.be/r2EMjylPTwQ)
- [Watch Lesson 2 on YouTube](https://youtu.be/IvtYCtlSlv0)
