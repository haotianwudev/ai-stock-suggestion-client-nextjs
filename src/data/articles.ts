// Re-export from the new modular structure
export type { Article } from './articles/types';
export { ArticleLabel } from './articles/types';
export { articles, isListedArticle, getBookSeries } from './articles/index';
export type { BookSeries } from './articles/index';
