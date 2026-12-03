import { Article, ArticleLabel } from './types';

export const articles2027Q1: Article[] = [
  {
    title: "Taleb's Dynamic Hedging (Ep. 10): Theta & Minor Greeks",
    description: "Modified theta, carry and self-financing portfolios, shadow theta, rho, omega, alpha, and how the full table of Greeks interacts.",
    slug: "dynamic-hedging-taleb-lesson-10",
    seriesSlug: "dynamic-hedging-taleb-video-series",
    date: "January 11, 2027",
    imageUrl: "https://img.youtube.com/vi/jLVhQU5HhHg/maxresdefault.jpg",
    youtubeUrl: "https://youtu.be/jLVhQU5HhHg",
    earlyAccessTier: 4,
    options: true,
    labels: [ArticleLabel.QUANT, ArticleLabel.BOOK],
  },
  {
    title: "Taleb's Dynamic Hedging (Ep. 9): Vega & the Volatility Surface",
    description: "Modified vega, maturity weightings, covariance bucket vega, forward implied volatility, and multifactor vega across the surface.",
    slug: "dynamic-hedging-taleb-lesson-9",
    seriesSlug: "dynamic-hedging-taleb-video-series",
    date: "January 4, 2027",
    imageUrl: "https://img.youtube.com/vi/PYyiuARQbuU/maxresdefault.jpg",
    youtubeUrl: "https://youtu.be/PYyiuARQbuU",
    earlyAccessTier: 4,
    options: true,
    labels: [ArticleLabel.QUANT, ArticleLabel.BOOK],
  },
];
