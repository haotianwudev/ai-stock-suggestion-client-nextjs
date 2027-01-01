---
path: macro/quant-year-in-review-2026
title: Quant & Trading Year in Review (2026)
articleSlug: quant-finance-trading-2026-year-in-review
date: 2027-01-01
labels: [Quantitative Finance, Macro Views, Gen AI]
related: [quant/china-a-share-quant]
---

## Overview

2026 was a violent year of two halves. Elite multi-asset systematic platforms and electronic market makers pulled far ahead of crowded mid-frequency equity books and synchronized multi-strategy **pod shops**. GS Prime's asset-weighted systematic L/S returned **+18.46%** YTD through November versus **+1.27%** for the median fundamental L/S fund. HFR's trailing 12-month top-to-bottom decile spread reached **58.0 pp**. The top three U.S. market makers (Jane Street, HRT, Citadel Securities) booked more than **$76B** of net trading revenue in 8–9 months, and global hedge fund AUM hit a record **$5.64T** in Q3.

Traditional hedges failed together. The S&P 500 gained only ~7%–8.6%. U.S. 10-year yields rose ~80 bps to ~5.0% as new Fed Chair Kevin Warsh hiked in September and December. Gold fell 15%–17% after topping $5,300/oz, and Bitcoin dropped nearly 50%.

*Data vintage:* hedge fund returns are unaudited, press-reported net figures through Oct/Nov 2026. Private market-maker revenues are 8M–9M press reports.

## The 2026 Macro and Quant Regime

- **H1, risk-on and a geopolitical shock:** this was the strongest first half since 2009. A February "SaaSpocalypse" software sell-off came before the Feb 28 U.S.–Iran war. In March crude jumped from $67 to nearly $120/bbl. Powell handed the Fed chair to Warsh in May.
- **H2, a hawkish pivot and crowding unwinds:** two 25 bp hikes (Sept 16 and Dec 9) took the policy rate to 4.00%–4.25%, and the Dec 30 FOMC minutes pointed to more. Losses came in July (a historic momentum crash), October (every strategy lost together) and November (an energy and AI unwind).

### Three structural amplifiers
1. **Gross leverage:** quant equity ran about **450% gross** ($4.50 of exposure per $1 of equity). Multi-strat median gross was **8.3×** investor capital. Global quant equity averaged **−5.0%** in July. Momentum had its worst month ever in EM, developed Asia ex-Japan and Europe.
2. **Factor-coupled "hedged" books:** Situational Awareness LP was up +439% through June on ~4× leverage, long AI hardware and short software. It fell ~−67% in July and sold its public book to Citadel in one block on July 30.
3. **Synchronized risk limits:** under uniform pod stop-loss ladders, about **108 pods** were closed in the October cascade. The PivotalPath Composite had its third-weakest October in 30 years.

## What Worked and What Failed

**Worked:** equity dispersion and volatility arbitrage (single-stock vol in the 95th percentile, COR1M near or below 10; PivotalPath Vol +6.0%). Also systematic macro and slower CTAs (SG Trend +12.71% est. on Dec 30), value, quality and min-vol (VLUE +36.68% vs. MTUM +8.73%; HFRI Yield Alternatives +16.28%), and HFT market making fed by the ETF and 0DTE boom (0DTE reached 66.2% of SPX volume in July).

**Failed:** crowded mid-frequency quant equity and momentum (three style reversals; HFRI Quant Directional −3.31% in Nov) and synchronized pod shops (PivotalPath Multi-Strat +4.0%, where pass-through fees left LPs about $0.41 per $1 of gross return). Discretionary credit (+1.9%) and directional crypto (BTC −46% to −49%; HFR Crypto −15.5% in Nov) also failed. Crowded short-correlation dispersion books became a tail risk.

## Fund and Trading Firm Scorecard

Ken Griffin's equilibrium hurdle is the T-bill rate plus 4% net, about **8.2%** YTD through November.

- **Cleared:** Quantedge Global +60.0%, D.E. Shaw Oculus +34.5%, AQR Style Premia +33.4%, Citadel Tactical +29.9%, RIDA +24.0%, CFM Discus +22.1%, QRT Torus ~+21%, Bridgewater Pure Alpha +18.4%, D.E. Shaw Composite +18.3%, Citadel Wellington +15.3%, Point72 +11.2%.
- **Below:** Millennium +6.6%, Schonfeld +5.2%, ExodusPoint +1.3%, Brevan Howard −0.76%, Balyasny −1.2%, Verition −1.6%, Walleye −5.6%, and Arini (discretionary credit) −33% through Sept.
- **Market makers:** Jane Street >$40B net revenue in 8M despite a ~$15B July loss. HRT $21.4B in 9M (+74% over FY25). Citadel Securities >$15B in 9M. Virtu $3.44B revenue in 9M. After Jane Street's drawdown, the UK PRA and the U.S. Fed opened inquiries into how banks finance non-bank trading giants.

## The Year of AI in Quant Finance

- **Control boundary:** agents propose, deterministic rules validate, humans approve. In a review of 20 agentic quant systems, all 20 used agents for signal discovery, 3 used them for core execution, and 2 covered the full pipeline.
- **Deployments:** Bridgewater AIA Macro (+16.4% YTD Sept), Man Group AlphaGPT (86× jump in token spend), Millennium's Digital Risk Analyst (Anthropic), Balyasny (~95% of teams use it), Numerai (>$900M AUM).
- **Model frontiers:** general time-series foundation models failed zero-shot (TimesFM R² −2.80%; 49.9%–51.1% directional accuracy vs. a 52.2% "always up" baseline). The finance-native Kronos raised RankIC by +93%. RL matured for limit-order-book execution, not alpha. Alt data became a commodity, and quant shops began licensing data *to* AI labs.
- **Reality check:** in the Goldman survey, 73% use GenAI for productivity and only 18% for alpha. NBER WP 35273 finds an AI-fund edge of +50 bps/month that decays to ~0 after 2017.
- **Security:** in Cubist v. Xin Jin, an analyst allegedly distilled 14 repos through AI coding tools, which makes the case for **prompt-level DLP**. There were also autonomous-agent failures and rising cyber incidents.

## Market Structure, Regulation and Industry Trends

- **Always-on markets:** 23/5 U.S. equities went live Dec 6. The DTCC tokenized collateral pilot ran July 15. Tokenized RWAs reached ~$30B, and prediction markets drew institutional market makers.
- **Single-stock perpetual futures:** the CFTC approved them Nov 3. An SDNY injunction on Dec 29 froze them, and the CFTC plans a Second Circuit appeal. Incumbents (Citadel Securities, Cboe) are on one side; challengers (Jump, DRW, Coinbase, Kalshi) are on the other.
- **Latency moat:** FPGA order firing takes 50–300 ns, and hollow-core fiber is ~30% faster, saving ~1.5 µs/km.
- **Regulation:** SEC Treasury clearing (cash Dec 31, 2026; repo June 30, 2027). Proposed rescission of Form SHO. The UK SSR now uses anonymized ANSP disclosure. AI rules: EU AI Act, MiFID II, FINRA/FCA. India SEBI Algo-ID and the STT hike. IRS Notice 2026-62.
- **Industry:** self-owned GPU data centers (HRT, XTX, Optiver), consolidation (Jain Global, Two Sigma's stake-sale talks), non-compete fights, a quant credit breakout (6.50% of FI AUM), and a rush for physical power and commodities talent.

## Formulas

$$
\text{Hurdle}_{\text{net}} = r_{\text{3M T-bill}} + 4\% \;\approx\; 8.2\% \text{ YTD (Nov 2026)}
$$

$$
\text{Gross leverage} = \frac{|\text{Long}| + |\text{Short}|}{\text{Equity}} \approx \frac{\$4.50}{\$1.00} = 450\%
$$

Pod stop-loss ladder: drawdown ≤ −5% → PM capital × 0.5; drawdown ≤ −7.5% → book closed.

## Key Watchpoints for 2027

- A correlation spike from higher-for-longer rates could unwind the crowded dispersion trade.
- The June 30, 2027 Treasury repo clearing deadline.
- Pass-through fees squeezed between ~8% hurdles and compute capex.
- The Second Circuit appeal on perpetuals and always-on liquidity.
- Auditable agent orchestration and prompt-level DLP ahead of the FCA (Mar 2027) and EU AI Act (Dec 2027) deadlines.

## Key Takeaways
- Scale and breadth won: asset-weighted systematic beat equal-weighted quant indices by a wide margin.
- Shared leverage and uniform stop-loss rules turned separate pods into one crowded trade.
- AI raised productivity widely, but direct AI alpha decays quickly once others adopt it.

## Related Reading
- [2026 Quantitative Finance and Trading Year in Review](/articles/quant-finance-trading-2026-year-in-review)
- [Full Research Paper](https://docs.google.com/document/d/e/2PACX-1vSk2QpsNjWtQpfrG1bL5MO5muPBdn9kA2LHJhBgCuhPlY-1dj6Nq_M9rMj5zmSddGhSNw0xswvWuY0N/pub)
