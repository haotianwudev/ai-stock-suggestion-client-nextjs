---
path: option-strategy/dynamic-hedging-taleb
title: "Taleb's Dynamic Hedging (Book Series)"
articleSlug: dynamic-hedging-taleb-video-series
date: 2026-11-11
labels: ["Options Trading", "Quantitative Finance", "Book Review"]
related: [quant/advanced-portfolio-management]
---

## Overview

Nassim Nicholas Taleb's *Dynamic Hedging: Managing Vanilla and Exotic Options* (Wiley, 1997) is a practitioner's guide to running an options book. Its running argument: Black-Scholes, with its continuous trading, zero costs and constant volatility, is a useful map, but traders make and lose money in the gaps between that map and the trading floor: discrete hedging, liquidity holes, unstable Greeks and fat tails. Sophie's video series covers the whole book in 21 lessons of about ten minutes each, released one at a time.

## Structure of the Book

- **Part I: Markets, instruments, people.** Derivatives basics, what makes an option exotic, market making, liquidity holes, arbitrage, volatility and correlation.
- **Part II: Measuring option risks.** Delta, gamma and shadow gamma, vega and the volatility surface, theta and the minor Greeks, how the Greeks behave, bucketing, fat tails, trading concepts.
- **Part III: Exotics.** European and American binaries, barrier options, compounds and choosers, multi-asset options, lookbacks and Asians.
- **Modules A–G.** Brownian motion, risk neutrality, correlation, VaR, Ito and Black-Scholes in plain words.

## Lesson Roadmap

| # | Chapters | Focus |
|---|----------|-------|
| 1 | Intro + Ch 1 | Theory vs the trading floor: discrete hedging, market vs residual risks, linear vs nonlinear |
| 2 | Ch 1 | Forwards, FRAs, swaps as strips of FRAs, primary vs secondary risks of exotics |
| 3 | Ch 2 | What makes an option exotic: homogeneity, path dependence |
| 4 | Ch 3 | Market making and market using, the trader's option, the ArcSine law |
| 5 | Ch 4–5 | Liquidity holes, stop orders, portfolio insurance 1987; arbitrage and the squeeze |
| 6 | Ch 6 | Volatility and correlation: centering, filtering, Parkinson number, variance ratios |
| 7 | Part II + Ch 7 | The delta: not the hedge ratio, cash vs forward, barrier deltas |
| 8 | Ch 8 | Gamma and shadow gamma |
| 9 | Ch 9 | Vega and the volatility surface |
| 10 | Ch 10 | Theta and the minor Greeks |
| 11 | Ch 11 | The Greeks and their behavior |
| 12 | Ch 12–13 | Fungibility, convergence, stacking; pin risk and sticky strikes |
| 13 | Ch 14–15 | Bucketing and topography; fat tails and skew |
| 14 | Ch 16 | Option trading concepts: vega vs gamma trading |
| 15 | Ch 17 | European binaries |
| 16 | Ch 18 | American binaries |
| 17 | Ch 19 | Barrier options I |
| 18 | Ch 20 | Barrier options II |
| 19 | Ch 21–22 | Compounds, choosers, multi-asset options |
| 20 | Ch 23 + Mod A–B | Lookbacks, Asians, risk neutrality |
| 21 | Mod C–G | Finale: correlation, VaR, Ito and BSM in plain words |

## Lesson 1: Theory vs. the Trading Floor

- **Discrete hedging.** Black-Scholes replication needs continuous, costless rebalancing. Real traders hedge at intervals and pay a spread each time. Hedging more often cuts tracking error but raises costs, and no frequency removes both.
- **Market vs residual risks.** Taleb's risk-management tree separates the market risks the Greeks measure (delta, gamma, vega, theta, rho) from residual risks they don't: liquidity, model error, credit, operations.
- **Linear vs nonlinear.** An instrument is nonlinear if its second derivative to the underlying is not zero. Nonlinear derivatives are also time dependent.
- **Contamination principle.** One nonlinear instrument in a linear book means the whole book needs dynamic hedging, like heat spreading through metal.

## Lesson 2: Breaking Down Complex Risk

- **Building blocks.** FRAs lock in future rates, Eurodollar futures are their listed cousins, and a swap is a strip of FRAs.
- **Primary vs secondary risks.** Each exotic has an obvious primary exposure and secondary risks that show up only when you decompose it.
- **Decompose into liquid segments.** Split a complex book into pieces with natural hedging instruments, hedge each, and monitor the residue.

## Key Concepts

- **Dynamic hedging**: continuously rebalancing a hedge as an option's delta changes.
- **Gamma**: the rate of change of delta; the curvature that makes options nonlinear.
- **Residual risk**: exposure the Greeks don't capture (liquidity, model, credit, operations).
- **Exotic option**: an option whose payoff or path dependence goes beyond plain vanilla calls and puts. Taleb argues the label is about familiarity.

## Formulas

$$
\frac{\partial^2 V}{\partial S^2} \neq 0 \quad \text{(nonlinear instrument)}
$$

## Key Takeaways

- The Greeks are measured in a frictionless model, but they are used on a desk with costs, gaps and changing volatility.
- Nonlinearity and time dependence go together, so options need ongoing hedging.
- Break complex exposures into liquid pieces, and watch the risks the model doesn't see.

## Related Reading

- [Taleb's Dynamic Hedging: A 21-Lesson Video Series on Managing Vanilla and Exotic Options](/articles/dynamic-hedging-taleb-video-series)
- [Watch Lesson 1 on YouTube](https://youtu.be/hL26FU_LZt4)
- [Watch Lesson 2 on YouTube](https://youtu.be/_lHVMoa9wAs)
- [Watch Lesson 3 on YouTube](https://youtu.be/D0RbgTq00yg)
- [Watch Lesson 4 on YouTube](https://youtu.be/amW4bf_CSyw)
