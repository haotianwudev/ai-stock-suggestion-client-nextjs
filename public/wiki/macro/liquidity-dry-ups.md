---
path: macro/liquidity-dry-ups
title: Liquidity Dry-Ups: Detection Framework
articleSlug: defining-detecting-quantifying-market-liquidity-dry-ups
date: 2026-12-09
labels: ["Macro Views", "Quantitative Finance"]
related: [macro/cross-currency-basis, macro/market-crash-mechanics, macro/cross-asset-contagion, macro/nov-2026-market-rout]
---

## Overview

A **systemic liquidity dry-up** is an endogenous phase transition: private market makers run out of balance-sheet capacity, and **par convertibility** between credit instruments and central bank money breaks. It needs three things at once: secondary-market execution collapses, intermediary funding constraints bind, and contagion spreads across assets until primary issuance freezes. The framework measures this across **four layers** (onshore funding, sovereign collateral and short-term funding, credit/offshore dollar/ETFs, and equities/volatility/microstructure). It combines them into a nine-feed **Liquidity Stress Score (LSS)** with breadth and persistence gates, so that systemic dry-ups (2008, March 2020) stand apart from contained shocks (Sept 2019 repo, March 2023 SVB, Aug 2024 yen unwind).

## Key Concepts

- **Four microstructure dimensions (Harris)**: width (bid-ask spread), depth (quoted size), immediacy (time to execute size), and resiliency (speed of price reversion).
- **Market vs. funding liquidity**: market liquidity is the ease of trading with little price impact. Funding liquidity is the ease with which intermediaries finance inventory. They reinforce each other (Foucault-Pagano-Röell; Brunnermeier-Pedersen).
- **Hierarchy of Money (Mehrling)**: a pyramid with central bank reserves at the top, then bank deposits, then shadow money (repo, CP, MMF shares). In a liquidity crisis that pyramid steepens and par convertibility breaks.
- **Kyle's lambda**: price impact per unit of signed order flow. Depth is $1/\lambda$.
- **Amihud ILLIQ / OCAM**: absolute return per dollar of volume, a daily proxy for lambda. The open-to-close variant strips out overnight jumps.
- **Loss and margin spirals**: mark-to-market losses shrink capital while rising haircuts force further deleveraging.
- **LoOP violations**: persistent bases between assets with identical cash flows, such as CIP deviations, the CDS-bond basis and Treasury curve noise.
- **Liquidity illusion**: narrow spreads in calm periods that hide thin dealer inventories.
- **Dash for Cash**: pecking-order liquidation in which Treasuries and gold are sold alongside equities.
- **Reserve Demand Elasticity (RDE)**: the slope of EFFR − IORB with respect to reserves. It turned negative 6 to 9 months before the Sept 2019 repo spike.

## Formulas

Adverse selection and spread decomposition (O'Hara, Hasbrouck):
$$
s = \mu (V_H - V_L), \qquad ES_k = RS_{k,h} + PI_{k,h}
$$
Liquidity supply breaks when $PI_{k,h} > ES_k$, so $RS_{k,h} < 0$.

Kyle and Amihud:
$$
\lambda = \frac{\sigma_v}{2\sigma_u}, \qquad ILLIQ_{iy} = \frac{1}{D_{iy}} \sum_d \frac{|R_{iyd}|}{VOLD_{iyd}}
$$

Brunnermeier-Pedersen margin constraint:
$$
\sum_j \left(x_t^{j+} m_t^{j+} + x_t^{j-} m_t^{j-}\right) \le W_t
$$

Hu-Pan-Wang Treasury noise and CIP basis:
$$
Noise_t = \sqrt{\tfrac{1}{N_t}\textstyle\sum_i (y_i^m - y_i^o)^2}, \qquad x_{t,t+n} = y^{\$}_{t,t+n} - (y^*_{t,t+n} - \rho_{t,t+n})
$$

Composite score and breadth gate:
$$
LSS_t = \sum_{i=1}^{9} w_i \min\left(5, \max\left(0, \frac{\tilde x_{i,t} - Med_i}{\sigma_{rob,i}}\right)\right), \qquad B_t = \sum_{L=1}^{4} \mathbb{1}\left(\max_{i \in L} z_{i,t} \ge 2\right)
$$

## Formal Definitions (Textbooks, Academia, Policy)

- **Textbooks**: Harris (four dimensions), Foucault-Pagano-Röell (low-liquidity traps, leverage cap $q_{max}$), O'Hara/Hasbrouck (Glosten-Milgrom, Roll spread, effective = realized + impact), and Mehrling (a liquidity crisis is "the pressure to make good on the promised monetary qualities of the liabilities").
- **Academic criteria**: Kyle's lambda surges 5–6x in Treasury panics; Amihud ILLIQ more than doubles its baseline; Pástor-Stambaugh troughs line up with 1973, 1987, 1997 and 1998. Also Brunnermeier-Pedersen spirals, Adrian-Shin procyclical leverage ($dL/dA > 0$), Duffie's slow-moving capital, Nagel's VIX-predicted reversal returns, and Hu-Pan-Wang noise (3.61 bps normal, above 15 bps after Lehman).
- **Policy**: BIS/CGFS (liquidity illusion, CIP bases), IMF (liquidity level vs. resilience), the OFR FSI (≥ +7.50 is systemic: +10.27 in March 2020, +29.32 in Oct 2008), and the Fed/NY Fed (volume is a poor proxy; depth recovers more slowly than spreads; Treasuries have grown about 4x relative to dealer balance sheets).

## Transmission Mechanisms and Regime Taxonomy

Escalation runs in four stages:
1. A localized trigger: a macro shock, or a reserve or deposit drain.
2. An intermediary bottleneck: SLR and G-SIB limits, and VaR tightening that pushes dealers from principal trading to agency.
3. Interlocking loss and margin spirals: basis trades at a median 17.6x leverage, and runs on funds and MMFs.
4. A systemic Dash for Cash, which ends only when central bank Dealer-of-Last-Resort tools arrive.

| Regime | State | Breadth | Exemplars |
|---|---|---|---|
| 0 Normal | Reserves above 12%–13% of bank assets; VIX/VIX3M below 1 | 0 of 4 layers | mid-2017, Jan 2020 |
| 1 Fragile / Transient | Reserves drifting; depth thinning; flashes lasting under 2 days | 0–1 layers | 2018–19 QT1, Aug 5 2024 |
| 2 Acute Stress | Localized funding squeeze or bank run | 1–3 layers, no Dash for Cash | Sept 2019, Mar 2023 |
| 3 Systemic Dry-Up | Balance sheets contract across dealers and funds | 3–4 layers for ≥ 2 days | Oct–Dec 2008, Mar 2020 |

## Indicator Matrix (Four Layers)

- **Layer 1, onshore funding and repo**: SOFR − IORB, SOFR99 − SOFR, SOFR − TGCR, SRF usage, discount window, net liquidity ($WALCL - WTREGEN - RRPONTSYD$) and reserves as a share of bank assets.
- **Layer 2, sovereign and short-term funding**: MOVE (above 150 is systemic), Treasury curve noise, the cash-futures basis, 3M financial CP − T-bill (above 150 bps), OFR FSI, STLFSI4 and NFCI.
- **Layer 3, credit, offshore USD and ETFs**: HY OAS (above 800 bps), IG OAS (above 300 bps), bond ETF NAV discounts (LQD −5.3% in March 2020), and the 3M EUR/JPY cross-currency basis (−144 bps for JPY in March 2020).
- **Layer 4, equities, vol and microstructure**: VIX/VIX3M, VVIX, Amihud ILLIQ, ES/ZN top-of-book depth, and rolling SPY/TLT/GLD correlations (the triple sell-off).

## Historical Calibration and Lead-Lag

- **2008**: funding led Lehman by 13 months (CP − T-bill crossed 100 bps in Aug 2007), and credit and NFCI lagged the October 2008 peak by 7–9 weeks.
- **March 2020**: volatility led. VIX/VIX3M inverted on Feb 24, Treasury depth broke Mar 6–9, SOFR, repo and the OFR FSI peaked Mar 17–19, and credit peaked Mar 23–25.
- **Sept 2019**: RDE and payment delays warned early, and the stress stayed in one layer.
- **March 2023**: MOVE and record discount-window use, while ON-RRP buffers and BTFP par lending kept Treasuries working as a safe haven.
- **Aug 2024**: more than 85% of the pre-market VIX spike was quote artifact.
- **Contested attribution of March 2020**: basis-trade unwinds (BIS/Brookings) vs. foreign and mutual-fund selling (OFR/Fed Board).

## Filtering False Positives

Recurring distortions include quarter-end and year-end G-SIB window dressing (SRF draws of $74.6B on Dec 31 2025 and $41.67B on Nov 30 2026), tax dates and Treasury settlements, QT reserve transitions, the SEC clearing migration, pre-market quote artifacts, and the SRF double-counting trap. Five adjustments handle them:
- calendar-dummy regression;
- robust Median/MAD z-scores clipped to [0, 5];
- validation on closing prints only, plus a 2–3 day persistence gate;
- a cross-layer breadth gate (3 of 4 layers for Regime 3);
- reserves measured as a share of bank assets, with an RDE overlay.

## Early-Warning Blueprint

The nine free feeds and their weights:
- SOFR − IORB (15%), SOFR99 − SOFR (10%) and SRF + primary credit (10%);
- MOVE (15%) and CP − T-bill (10%);
- HY OAS (10%) and IG OAS (10%);
- VIX/VIX3M (12%) and VVIX (8%).

Four confirmation feeds carry no weight: the OFR FSI, the OFR funding monitor, net liquidity, and SPY/TLT/GLD correlations.

Regime rules:
- **Regime 2**: LSS ≥ 1.75 with P ≥ 2, or LSS ≥ 1.50 with B ≥ 2 and P ≥ 2.
- **Regime 3**: LSS ≥ 3.00, B ≥ 3 and P ≥ 2.

Backtest scores: 2008 = 4.95 (4/4), Mar 2020 = 4.92 (4/4), Mar 2023 = 2.44 (3/4), Sep 2019 = 1.86 (1/4), Aug 2024 = 1.41 (2/4, 1 day), Dec 2026 = 0.79 (1/4).

## Key Takeaways

- Breadth and persistence separate systemic dry-ups from local shocks, not any single print.
- Reserve-scarcity telemetry and an inverted VIX term structure lead. Credit spreads and weekly indices lag by days to weeks.
- Calendar effects and quote artifacts cause most false alarms, so de-seasonalize, use robust z-scores and gate the signal.
- In late 2026, calm composites (OFR FSI −1.78) sit alongside a $41.67B month-end SRF draw and $1.5M of E-mini top-of-book depth.

## Related Reading

- [Defining, Detecting, and Quantifying Financial Market Liquidity Dry-Ups](/articles/defining-detecting-quantifying-market-liquidity-dry-ups)
- [Full Research Paper](https://docs.google.com/document/d/e/2PACX-1vQBUhHwESAbEnCXdS1_H5vFGRuuvCjNPLiZorlP5U8OqJ2sTUNpv0JzXR04VvMkOKTYMhVFLXVAoM1D/pub)
