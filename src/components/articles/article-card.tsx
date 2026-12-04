"use client";

import Link from "@/components/ui/link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight, Music, Maximize2, PlayCircle, ImageIcon, Bookmark, Lock, Sparkles } from "lucide-react";
import { FullScreenImageViewer } from "@/components/ui/full-screen-image-viewer";
import { useState } from "react";
import { youtubeThumbnailUrl } from "@/lib/youtube";
import { useBookmarks } from "@/hooks/use-bookmarks";
import { useUser } from "@/hooks/use-user";
import { useLanguage } from "@/hooks/use-language";
import { articles } from "@/data/articles";
import { activeEarlyAccessTier, getTierMetadata } from "@/lib/tiers";

interface ArticleCardProps {
  title: string;
  description: string;
  slug: string;
  date: string;
  imageUrl?: string;
  googleDoc?: string;
  websiteUrl?: string;
  deepResearch?: boolean;
  youtubeUrl?: string;
  bilibiliUrl?: string;
  bilibiliTitle?: string;
  isVideo?: boolean;
  options?: boolean;
  noSummary?: boolean;
  podcastUrl?: string;
  /** Lesson card of a book series: link to the series page instead of /articles/{slug}. */
  seriesSlug?: string;
  earlyAccessTier?: number;
}

export function ArticleCard({ title, description, slug, date, imageUrl, googleDoc, websiteUrl, deepResearch, youtubeUrl, bilibiliUrl, bilibiliTitle, isVideo, options, noSummary, podcastUrl, seriesSlug, earlyAccessTier }: ArticleCardProps) {
  const [isImageViewerOpen, setIsImageViewerOpen] = useState(false);
  const { isBookmarked, toggleBookmark, bookmarking } = useBookmarks();
  const bookmarked = isBookmarked(slug);
  const { profile } = useUser();
  const { t, language } = useLanguage();
  // Resolve earlyAccessTier / seriesSlug from the registry as fallback so every
  // ArticleCard caller (homepage, /option, /quant, topics) stays in sync automatically.
  const registryEntry = articles.find((a) => a.slug === slug);
  const resolvedSeriesSlug = seriesSlug ?? registryEntry?.seriesSlug;
  const requiredEarlyTier = activeEarlyAccessTier(earlyAccessTier ?? registryEntry?.earlyAccessTier, date);
  const lockedEarlyAccess = requiredEarlyTier !== null && (profile?.tier ?? 1) < requiredEarlyTier;
  const earlyTierMeta = requiredEarlyTier !== null ? getTierMetadata(requiredEarlyTier) : null;
  const lessonMatch = resolvedSeriesSlug ? slug.match(/-lesson-(\d+)$/) : null;
  const articleHref = resolvedSeriesSlug
    ? `/articles/${resolvedSeriesSlug}${lessonMatch ? `?lesson=${lessonMatch[1]}` : ""}`
    : `/articles/${slug}`;

  // In Chinese mode, prefer the video's actual Chinese title (from the Bilibili cross-post)
  // over the article's English title, when one was captured for this article.
  const displayTitle = language === "zh" && bilibiliTitle ? bilibiliTitle : title;
  // Same video, whichever platform the reader prefers -- falls back to YouTube
  // when there's no Bilibili cross-post, or no preference set.
  const preferBilibili = profile?.preferredVideoSource === "bilibili" && Boolean(bilibiliUrl);
  const primaryVideoUrl = lockedEarlyAccess ? undefined : (preferBilibili ? bilibiliUrl : youtubeUrl);
  const primaryVideoLabel = preferBilibili ? "Bilibili" : "YouTube";
  // Bilibili's brand pink instead of YouTube red when that's the active source.
  const videoButtonGradient = preferBilibili
    ? "bg-gradient-to-r from-[#FB7299] to-[#F65E8D] hover:from-[#F65E8D] hover:to-[#E14A79]"
    : "bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800";
  // Consolidated card: an article with an attached video can toggle its
  // thumbnail between the article infographic and the video thumbnail.
  const hasAttachedVideo = Boolean(youtubeUrl) && !isVideo;
  const videoThumbnail = hasAttachedVideo ? youtubeThumbnailUrl(youtubeUrl!) : null;
  const [showVideoThumb, setShowVideoThumb] = useState(false);
  const displayImageUrl = hasAttachedVideo && showVideoThumb && videoThumbnail ? videoThumbnail : imageUrl;

  return (
    <>
      <Card className="overflow-hidden flex flex-col shadow-xs border border-gray-200 dark:border-gray-800 rounded-2xl bg-white dark:bg-gray-900 hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 hover:shadow-md transition-all duration-200 h-auto">
        <div className="flex flex-col sm:flex-row gap-2 md:gap-3 p-2 md:p-3 pb-0">
          {displayImageUrl && (
            <div className="relative flex-shrink-0 w-full sm:w-64 h-48 sm:h-48 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 group">
              <img
                src={displayImageUrl}
                alt={displayTitle}
                className="h-full w-full object-contain hover:object-cover transition-all duration-300 cursor-pointer"
                onClick={() => setIsImageViewerOpen(true)}
                onError={(e) => {
                  // Not every video has a maxresdefault thumbnail; hqdefault is effectively always available.
                  const fallback = displayImageUrl.includes('/maxresdefault.jpg')
                    ? displayImageUrl.replace('/maxresdefault.jpg', '/hqdefault.jpg')
                    : null;
                  if (fallback && e.currentTarget.src !== fallback) {
                    e.currentTarget.src = fallback;
                    return;
                  }
                  e.currentTarget.className = "h-full w-full object-cover hover:object-contain transition-all duration-300 cursor-pointer";
                }}
              />
              {/* Full-screen button overlay */}
              <button
                onClick={() => setIsImageViewerOpen(true)}
                className="absolute top-2 left-2 bg-black/50 hover:bg-black/70 text-white p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10"
                title={t("articleCard.viewFullScreen")}
              >
                <Maximize2 className="h-3 w-3" />
              </button>
              {earlyTierMeta ? (
                <span className="absolute top-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-600 text-xs text-white font-semibold shadow">
                  {lockedEarlyAccess ? <Lock className="h-3 w-3" /> : <Sparkles className="h-3 w-3" />}
                  {earlyTierMeta.shortName}+ Early
                </span>
              ) : (isVideo || hasAttachedVideo) && (
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-red-600 to-red-700 text-xs text-white font-semibold shadow">
                  {t("articleCard.video")}
                </span>
              )}
              {podcastUrl && !isVideo && !hasAttachedVideo && (
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-green-600 to-green-700 text-xs text-white font-semibold shadow">
                  {t("articleCard.podcast")}
                </span>
              )}
              {options && (
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-gradient-to-r from-orange-500 to-yellow-600 text-xs text-white font-semibold shadow">
                  {t("articleCard.options")}
                </span>
              )}
              {/* Toggle chip: swap between infographic and YouTube thumbnail */}
              {hasAttachedVideo && !lockedEarlyAccess && videoThumbnail && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowVideoThumb((prev) => !prev);
                  }}
                  className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-md bg-black/60 hover:bg-black/80 text-white text-[10px] font-medium shadow transition-colors z-10 touch-manipulation"
                  title={showVideoThumb ? t("articleCard.showInfographic") : t("articleCard.showVideoThumbnail")}
                >
                  {showVideoThumb ? <ImageIcon className="h-3 w-3" /> : <PlayCircle className="h-3 w-3" />}
                  {showVideoThumb ? t("articleCard.infographic") : t("articleCard.video")}
                </button>
              )}
            </div>
          )}
        <div className="flex-1 flex flex-col justify-between min-w-0">
          <div>
            <div className="flex items-start justify-between gap-2">
              <CardTitle className="font-serif text-lg sm:text-xl font-bold leading-tight line-clamp-2 mb-0.5 text-slate-900 dark:text-slate-100">{displayTitle}</CardTitle>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  toggleBookmark(slug);
                }}
                disabled={bookmarking}
                aria-label={bookmarked ? t("articleCard.bookmarkRemove") : t("articleCard.bookmarkAdd")}
                title={bookmarked ? t("articleCard.bookmarkRemove") : t("articleCard.bookmarkAdd")}
                className={`shrink-0 inline-flex items-center justify-center size-7 rounded-lg border transition-colors disabled:opacity-50 ${
                  bookmarked
                    ? "border-[#A8672E] text-[#A8672E] dark:border-[#D08F52] dark:text-[#D08F52] bg-[#A8672E]/10 dark:bg-[#D08F52]/10"
                    : "border-gray-200 dark:border-gray-800 text-slate-400 dark:text-slate-500 hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 hover:text-[#A8672E] dark:hover:text-[#D08F52]"
                }`}
              >
                <Bookmark className="size-3.5" fill={bookmarked ? "currentColor" : "none"} />
              </button>
            </div>
            <div className="flex items-center text-xs text-muted-foreground mb-1 gap-2">
              <span>{requiredEarlyTier !== null ? `Free on ${date}` : date}</span>
              {googleDoc && (
                <>
                  <span className="mx-1">·</span>
                  <a
                    href={googleDoc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-primary"
                  >
                    {t("articleCard.googleDoc")}
                  </a>
                </>
              )}
              {primaryVideoUrl && (
                <>
                  <span className="mx-1">·</span>
                  <a
                    href={primaryVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={preferBilibili ? "underline hover:text-[#FB7299]" : "underline hover:text-red-700"}
                  >
                    {primaryVideoLabel}
                  </a>
                </>
              )}
              {podcastUrl && (
                <>
                  <span className="mx-1">·</span>
                  <a
                    href={podcastUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-green-700"
                  >
                    {t("articleCard.podcast")}
                  </a>
                </>
              )}
              {websiteUrl && (
                <>
                  <span className="mx-1">·</span>
                  <a
                    href={websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-blue-700"
                  >
                    {t("articleCard.website")}
                  </a>
                </>
              )}
            </div>
            <CardDescription className="mb-2 text-sm text-muted-foreground">
              {description}
            </CardDescription>
          </div>
          {(() => {
            // Count the number of buttons
            const buttonCount = (isVideo && primaryVideoUrl ? 1 : 0) +
                               (websiteUrl ? 1 : 0) +
                               (podcastUrl ? 1 : 0) +
                               (hasAttachedVideo ? 1 : 0) +
                               (!noSummary ? 1 : 0);

            return (
              <div className="flex flex-wrap gap-1.5 md:gap-2 mt-1 mb-1">
                {isVideo && primaryVideoUrl ? (
                  <a
                    href={primaryVideoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex-1 inline-flex items-center justify-center px-4 py-2 rounded-lg ${videoButtonGradient} text-white font-semibold shadow transition-colors text-sm`}
                  >
                    {preferBilibili ? (
                      <PlayCircle className="mr-2 h-4 w-4" />
                    ) : (
                      <svg className="mr-2 h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M23.498 6.186a2.991 2.991 0 0 0-2.11-2.11C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.388.576A2.991 2.991 0 0 0 .502 6.186C-.074 8.07-.074 12-.074 12s0 3.93.576 5.814a2.991 2.991 0 0 0 2.11 2.11C4.495 20.5 12 20.5 12 20.5s7.505 0 9.388-.576a2.991 2.991 0 0 0 2.11-2.11C23.574 15.93 23.574 12 23.574 12s0-3.93-.576-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                      </svg>
                    )}
                    {t("articleCard.watchOn", { platform: primaryVideoLabel })}
                  </a>
                ) : (
                  <>
                    {hasAttachedVideo && primaryVideoUrl && (
                      <a
                        href={primaryVideoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 inline-flex items-center justify-center px-2 py-2 rounded-lg ${videoButtonGradient} text-white font-semibold shadow transition-colors text-sm`}
                      >
                        {preferBilibili ? (
                          <PlayCircle className="mr-1.5 h-4 w-4 shrink-0 hidden sm:block" />
                        ) : (
                          <svg className="mr-1.5 h-4 w-4 shrink-0 hidden sm:block" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a2.991 2.991 0 0 0-2.11-2.11C19.505 3.5 12 3.5 12 3.5s-7.505 0-9.388.576A2.991 2.991 0 0 0 .502 6.186C-.074 8.07-.074 12-.074 12s0 3.93.576 5.814a2.991 2.991 0 0 0 2.11 2.11C4.495 20.5 12 20.5 12 20.5s7.505 0 9.388-.576a2.991 2.991 0 0 0 2.11-2.11C23.574 15.93 23.574 12 23.574 12s0-3.93-.576-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                          </svg>
                        )}
                        <span className="truncate">{primaryVideoLabel}</span>
                      </a>
                    )}
                    {podcastUrl && (
                      <a
                        href={podcastUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center px-2 py-2 rounded-lg bg-gradient-to-r from-green-600 to-green-700 text-white font-semibold shadow hover:from-green-700 hover:to-green-800 transition-colors text-sm"
                      >
                        <Music className="mr-1.5 h-4 w-4 shrink-0 hidden sm:block" />
                        <span className="truncate">{t("articleCard.podcast")}</span>
                      </a>
                    )}
                    {websiteUrl && (
                      <a
                        href={websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center px-2 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold shadow hover:from-blue-700 hover:to-cyan-700 transition-colors text-sm"
                      >
                        <span className="truncate">{t("articleCard.website")}</span>
                      </a>
                    )}
                    {!noSummary && (
                      <Link
                        href={articleHref}
                        className="flex-1 inline-flex items-center justify-center px-2 py-2 rounded-lg border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 text-slate-800 dark:text-slate-200 hover:text-[#A8672E] dark:hover:text-[#D08F52] hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 font-semibold shadow-xs transition-colors text-sm"
                      >
                        <span className="truncate">{t("articleCard.readArticle")}</span>
                        <ArrowRight className="ml-1.5 h-4 w-4 shrink-0 hidden sm:block text-[#A8672E] dark:text-[#D08F52]" />
                      </Link>
                    )}
                  </>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </Card>

    {/* Full-screen image viewer */}
    {displayImageUrl && (
      <FullScreenImageViewer
        src={displayImageUrl}
        alt={displayTitle}
        isOpen={isImageViewerOpen}
        onClose={() => setIsImageViewerOpen(false)}
      />
    )}
  </>
  );
} 