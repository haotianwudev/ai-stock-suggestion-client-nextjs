---
path: form13f/warren-buffett-legacy
title: "Warren Buffett's Legacy (Dec 2026)"
articleSlug: warren-buffett-1930-2026-life-philosophy-quant-finance
date: 2026-12-02
labels: ["Quantitative Finance", "Stock Analysis", "13F Analysis"]
related: [form13f/berkshire-succession-insurance-float-model]
---

## Overview

Warren Buffett died peacefully in Omaha on December 1, 2026, at 96. That was 74 days after his son Howard G. Buffett became chairman and eleven months after Greg Abel became CEO. Berkshire Hathaway compounded at **19.7% a year from 1965 to 2025**, against 10.5% for the S&P 500 with dividends: $1 at year-end 1964 became $60,994. Most of that outperformance came between 1965 and 1994. Over his final CEO decade (2016–2025), Berkshire returned 14.3% a year against 14.8% for the index. The paradox of his legacy is that the best-known critic of beta and efficient-market theory ended up shaping modern quantitative finance: multi-factor models, quality smart beta, Kelly sizing, funding-liquidity theory, derivatives teaching, and LLM benchmarks.

## Life and Career Arc

- **Early years**: he bought his first stock at 11 (Cities Service Preferred), studied under Benjamin Graham at Columbia (M.S. 1951), and worked at Graham-Newman from 1954 to 1956.
- **Buffett Partnership (1956–1969)**: he started with $105k from seven family members and friends under a **0/25/6** fee: no fixed fee, a 6% cumulative hurdle, and 25% of returns above it. It returned **29.5% gross / 23.8% net** against 7.4% for the Dow, with no down year.
- **Blunders**: the $11.375 "spite purchase" of the Berkshire textile mill (1965), and buying National Indemnity inside 61%-owned Berkshire instead of the partnership. He estimated that second mistake cost him about $100B.
- **Crisis lender**: interim chairman of Salomon (1991); a $4B bid for LTCM (1998); Goldman Sachs ($5B, 10% preferred), GE, and Bank of America in 2011 (~$13B total gain, ~28% CAGR).
- **Late career**: an Apple position with a $36B cost basis (from 2016), stakes above 10% in five Japanese trading houses funded with yen bonds, and staged succession from 2025 to 2026. A 2034 deadline moves his shares to four family foundations.

## Investment Philosophy

- **Phase 1, cigar butts**: buying below two-thirds of net working capital. Example: Sanborn Map at $45 a share while its securities alone were worth $65.
- **Phase 2, the Munger synthesis**: wonderful businesses at fair prices. See's Candies cost $25M (more than 3× tangible book) and produced about $2B of pre-tax profit on only $40M of added capital. Coca-Cola was bought at 4.1× book (1988).
- **The flywheel**: insurance float → economic moats → owner earnings → permanent capital.
- **Behavioral axioms**: treat Mr. Market as a servant, not a guide; stay inside a circle of competence (a kill gate before any valuation); keep a 20-slot punch card. He rejected beta as risk: the Washington Post at $80M market cap against $400M of private value was *safer*, not riskier. He judged gold and Bitcoin as unproductive assets ("rat poison squared").

## The Berkshire Establishment (Q3 2026)

- $1.22T market value; **$178.5B of float** at a negative cost (87.1% combined ratio in 2025); **$377.44B of cash and T-bills**, more than the $335.52B equity portfolio; $761.37B of equity.
- Extreme decentralization: 25–28 head-office staff oversee about 387,800 employees. $85.02B of the $130.78B of debt is non-recourse inside BNSF and BHE.
- **Abel's first year**: bought OxyChem ($9.7B) and Taylor Morrison ($6.8B cash), made $14.41B of buybacks in the first nine months, added Alphabet, and issued ¥182.3B of yen notes. BRK.B returned +13.2% vs +8.4% for the S&P 500.
- **Risks**: Buffett's roughly 29.6% voting block converts by 2034, which invites activist, dividend, and breakup pressure. Other exposures: about $8B of PacifiCorp wildfire claims, a GEICO combined ratio rising to 91.4%, and the loss of his personal credibility as a crisis anchor.

## Impact on Quantitative Finance

- **4.1 Graham-and-Doddsville (1984)**: luck alone would leave about 215 winners among 225M coin-flippers after 20 flips. But the real winners clustered in one intellectual "village" while holding portfolios that didn't overlap. This helped lead to the Fama–French value and size factors.
- **4.2 Decoding the alpha**: CAPM alpha 13.4% a year; Carhart four-factor 8.5%. AQR's six-factor model (adding BAB and QMJ, with 1.7:1 leverage) cuts it to an insignificant 0.3% (t = 0.16). Hou, Mo, Xue & Zhang (1968–2020) restore 0.58–0.74% a month. Sparkline (2025) found 92% of his top holdings traded above book (an intangible-value tilt), plus a −1.9% a year scale drag over 1995–2025.
- **4.3 Limits of factor reductionism**: hindsight bias in a zoo of 316 factors; a six-factor R² of only 0.29; Novy-Marx & Velikov's audit of BAB; non-linear ROIC; the temperament needed to sit through a 44% drawdown; Lamont's critique of concentration.
- **4.4 Kelly and funding liquidity**: his 25–40% conviction bets approximate Kelly log-wealth maximization, and in practice he sized more like fractional Kelly. LTCM's 25× leverage met margin calls; the 2007 quant quake was a crowded deleveraging. Float has **no margin calls** (Brunnermeier & Pedersen).
- **4.5 The derivatives paradox**: he called derivatives "weapons of mass destruction" (2002), then sold $37.1B notional of 15–20 year index puts for $4.9B upfront with almost no collateral. That was cheap, non-callable financing.
- **4.6 Commercialization**: quality ETFs hold $100.7B (QUAL, COWZ, SPHQ, MOAT). In his $1M bet, the S&P index fund returned +125.8% vs 2.8–87.7% for five funds of hedge funds. 13F cloning beat the market by 10.75% a year from 1976 to 2006 but now trails SPY (11.0% vs 13.2%). On InvestPhilBench, LLMs score 0.932 at imitating his prose but only 0.57–0.77 at reconstructing his decision gates.

## Formulas

Owner earnings (1986 letter appendix):

$$
\text{Owner Earnings} = \text{Reported Earnings} + \text{D\&A} - \text{Maintenance CapEx} - \Delta\text{Working Capital}
$$

Kelly leverage and its growth rate:

$$
f^* = \frac{\mu - r}{\sigma^2}, \qquad g(f) = f(\mu - r) - \tfrac{1}{2} f^2 \sigma^2
$$

Half Kelly keeps 75% of the growth with 75% less variance. Above $2f^*$, long-run log growth turns negative.

Implied financing rate on the put float ($B$ = premium received, $F$ = expected payout, $n$ = years):

$$
r = \left(\frac{F}{B}\right)^{1/n} - 1
$$

For a 100-year ATM put with r = 4.4%, q = 1.5% and σ = 20%, Black–Scholes gives about $2.41M per $1B (risk-neutral ℚ probability of a loss 32.6%). The real-world ℙ probability at a 4% equity risk premium is only 0.714%.

## Key Takeaways

- Buffett's outperformance was real but front-loaded. Scale slowly turned Berkshire into an index-like return engine.
- Most of his alpha is explained by quality, low beta, and cheap, non-callable float leverage. The disagreement among factor studies comes down to the sample window.
- How you fund leverage matters as much as how much you use: float with no margin calls survives the crises that destroyed LTCM.
- Copying 13F filings no longer works; the engine (float, private subsidiaries, Japan) never appears in a 13F.
- He wanted to be remembered as a "teacher".

## Related Reading

- [Warren Buffett (1930–2026): Life, Philosophy, Berkshire & Quantitative Finance](/articles/warren-buffett-1930-2026-life-philosophy-quant-finance)
- [Watch on YouTube](https://youtu.be/1OB7gPz6ObA)
- [Full Research Paper](https://docs.google.com/document/d/e/2PACX-1vQhLYLBXLiYcmZuF7NL7UDb0kgAc88jVFLwu8MOvTt6b0j1iFzMCMabR0jxXRpGwvxLREJ8yiAFrAQg/pub)
