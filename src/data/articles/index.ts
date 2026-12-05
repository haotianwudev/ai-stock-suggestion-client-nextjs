import { Article, generateSlugFromTitle, postprocessArticles } from './types';
import { articles2027Q1 } from './2027-q1';
import { articles2026Q4 } from './2026-q4';
import { articles2026Q3 } from './2026-q3';
import { articles2026Q2 } from './2026-q2';
import { articles2026Q1 } from './2026-q1';
import { articles2025Q4 } from './2025-q4';
import { articles2025Q3 } from './2025-q3';
import { articles2025Q2 } from './2025-q2';

// All articles combined
const allArticlesRaw = [
  ...articles2027Q1,
  ...articles2026Q4,
  ...articles2026Q3,
  ...articles2026Q2,
  ...articles2026Q1,
  ...articles2025Q4,
  ...articles2025Q3,
  ...articles2025Q2,
];

// Post-process all articles: add slug if missing and auto-generate labels from flags
export const articles = postprocessArticles(
  allArticlesRaw.map(article => ({
    ...article,
    slug: article.slug || generateSlugFromTitle(article.title)
  }))
);

// Series pages whose lessons have their own cards (see Article.seriesSlug).
const seriesHubSlugs = new Set(articles.map((a) => a.seriesSlug).filter(Boolean));

/** False for a series page's own entry: its per-lesson cards represent it in listings. */
export function isListedArticle(article: Article): boolean {
  return !seriesHubSlugs.has(article.slug);
}


export interface BookSeries {
  /** The series page's own article entry (title, description, cover, early access). */
  hub: Article;
  lessonCount: number;
  /** Timestamp of the newest lesson, for ordering. */
  latestLessonTime: number;
}

/**
 * Every book video series, newest activity first — derived from the lesson
 * entries' seriesSlug, so a new series appears on its own once its hub entry exists.
 */
export function getBookSeries(): BookSeries[] {
  const bySlug = new Map<string, BookSeries>();
  for (const hub of articles) {
    if (hub.slug && seriesHubSlugs.has(hub.slug)) bySlug.set(hub.slug, { hub, lessonCount: 0, latestLessonTime: 0 });
  }
  for (const lesson of articles) {
    const series = lesson.seriesSlug ? bySlug.get(lesson.seriesSlug) : undefined;
    if (!series) continue;
    series.lessonCount += 1;
    const time = new Date(lesson.date).getTime();
    if (!Number.isNaN(time)) series.latestLessonTime = Math.max(series.latestLessonTime, time);
  }
  return [...bySlug.values()].sort((a, b) => b.latestLessonTime - a.latestLessonTime);
}
