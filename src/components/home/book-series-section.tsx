"use client";

import { useEffect, useState } from "react";
import Link from "@/components/ui/link";
import { Library, PlayCircle, Lock, ArrowRight, CalendarDays, ChevronDown } from "lucide-react";
import { SlotKicker } from "@/components/articles/article-frame";
import { articles, getBookSeries, type Article } from "@/data/articles";
import { useLanguage } from "@/hooks/use-language";
import { useUser } from "@/hooks/use-user";
import { activeEarlyAccessTier } from "@/lib/tiers";

const seriesList = getBookSeries();
const bookNameOf = (title: string) => title.split(":")[0].trim();
const seriesNames = new Map(seriesList.map(({ hub }) => [hub.slug, bookNameOf(hub.title)]));

interface UpcomingLesson {
  lesson: Article;
  seriesSlug: string;
  release: Date;
}

/** Series lessons dated after today, soonest first — the release calendar. */
function getUpcomingLessons(now: Date): UpcomingLesson[] {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  return articles
    .flatMap((lesson) => {
      if (!lesson.seriesSlug || !seriesNames.has(lesson.seriesSlug)) return [];
      const release = new Date(lesson.date);
      if (Number.isNaN(release.getTime()) || release.getTime() <= today) return [];
      return [{ lesson, seriesSlug: lesson.seriesSlug, release }];
    })
    .sort((a, b) => a.release.getTime() - b.release.getTime());
}

const CALENDAR_PREVIEW = 6;

/** Homepage entry point to every book video series (one card per series page). */
export function BookSeriesSection() {
  const { t, language } = useLanguage();
  const { profile } = useUser();
  const userTier = profile?.tier ?? 1;
  // Computed after mount so server and client agree on "today".
  const [upcoming, setUpcoming] = useState<UpcomingLesson[]>([]);
  const [showFullCalendar, setShowFullCalendar] = useState(false);
  useEffect(() => setUpcoming(getUpcomingLessons(new Date())), []);

  if (seriesList.length === 0) return null;

  return (
    <section className="container max-w-screen-2xl mx-auto py-10 md:py-14 border-t border-gray-200/80 dark:border-gray-800/80 px-4">
      <div className="flex flex-col items-center space-y-2 text-center mb-8">
        <SlotKicker icon={Library} label={t("homepage.bookSeriesKicker")} tone="accent" />
        <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl text-slate-900 dark:text-slate-100">
          {t("homepage.bookSeriesHeading")}
        </h2>
        <p className="text-slate-600 dark:text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed mt-1">
          {t("homepage.bookSeriesDescription")}
        </p>
      </div>

      <div className="grid gap-3 sm:gap-5 grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
        {seriesList.map(({ hub, lessonCount }) => {
          // "Book Name: subtitle" — the book name is the card heading.
          const [bookName, ...rest] = hub.title.split(":");
          const subtitle = rest.join(":").trim();
          const earlyTier = activeEarlyAccessTier(hub.earlyAccessTier, hub.date);
          const locked = earlyTier !== null && userTier < earlyTier;
          return (
            <Link
              key={hub.slug}
              href={`/articles/${hub.slug}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 shadow-xs transition-all duration-200 hover:shadow-md hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 hover:-translate-y-0.5"
            >
              <div className="relative aspect-video bg-gray-100 dark:bg-gray-800 overflow-hidden">
                {hub.imageUrl && (
                  <img
                    src={hub.imageUrl}
                    alt={bookName}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                )}
                <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-lg bg-black/70 px-2 py-0.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-white">
                  <PlayCircle className="h-3 w-3" />
                  {t("homepage.bookSeriesLessons", { count: lessonCount })}
                </span>
                {locked && (
                  <span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-lg bg-[#A8672E] dark:bg-[#D08F52] px-2 py-0.5 text-[11px] font-semibold text-white dark:text-[#14171B]">
                    <Lock className="h-3 w-3" />
                    {t("homepage.bookSeriesEarlyAccess")}
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-3 sm:p-4">
                <h3 className="font-serif font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-[#A8672E] dark:group-hover:text-[#D08F52] transition-colors leading-snug">
                  {bookName.trim()}
                </h3>
                {subtitle && (
                  <p className="hidden sm:block text-xs text-slate-600 dark:text-slate-400 leading-snug line-clamp-2">{subtitle}</p>
                )}
                <span className="mt-auto pt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#A8672E] dark:text-[#D08F52]">
                  {t("homepage.bookSeriesOpen")}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {upcoming.length > 0 && (
        <UpcomingCalendar
          upcoming={showFullCalendar ? upcoming : upcoming.slice(0, CALENDAR_PREVIEW)}
          total={upcoming.length}
          expanded={showFullCalendar}
          onToggle={() => setShowFullCalendar((v) => !v)}
          userTier={userTier}
          locale={language === "zh" ? "zh-CN" : "en-US"}
          t={t}
        />
      )}
    </section>
  );
}

type Translate = ReturnType<typeof useLanguage>["t"];

function UpcomingCalendar({ upcoming, total, expanded, onToggle, userTier, locale, t }: {
  upcoming: UpcomingLesson[];
  total: number;
  expanded: boolean;
  onToggle: () => void;
  userTier: number;
  locale: string;
  t: Translate;
}) {
  // Group by month, agenda style.
  const months: { label: string; items: UpcomingLesson[] }[] = [];
  for (const item of upcoming) {
    const label = item.release.toLocaleDateString(locale, { month: "long", year: "numeric" });
    const last = months[months.length - 1];
    if (last?.label === label) last.items.push(item);
    else months.push({ label, items: [item] });
  }

  return (
    <div className="max-w-6xl mx-auto mt-8 rounded-2xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 p-4 sm:p-6 shadow-xs">
      <div className="flex items-center gap-2 mb-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1D8A70]/10 dark:bg-[#3CBF9C]/15 text-[#1D8A70] dark:text-[#3CBF9C]">
          <CalendarDays className="h-4 w-4" />
        </div>
        <h3 className="font-serif font-bold text-lg text-slate-900 dark:text-slate-100">{t("homepage.bookSeriesCalendarHeading")}</h3>
        <span className="text-xs text-slate-500 dark:text-slate-400">
          {t("homepage.bookSeriesCalendarCount", { count: total })}
        </span>
      </div>

      <div className="space-y-5">
        {months.map((month) => (
          <div key={month.label}>
            <p className="mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">{month.label}</p>
            <ul className="grid gap-2 md:grid-cols-2">
              {month.items.map(({ lesson, seriesSlug, release }) => {
                const lessonNo = (lesson.slug ?? "").match(/-lesson-(\d+)$/)?.[1];
                const earlyTier = activeEarlyAccessTier(lesson.earlyAccessTier, lesson.date);
                const canWatchEarly = earlyTier !== null && userTier >= earlyTier;
                return (
                  <li key={lesson.slug} className="min-w-0">
                    <Link
                      href={`/articles/${seriesSlug}${lessonNo ? `?lesson=${lessonNo}` : ""}`}
                      className="group flex items-center gap-3 rounded-xl border border-gray-100 dark:border-gray-800 p-2.5 transition-colors hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 hover:bg-[#FDFBF7] dark:hover:bg-gray-800/60"
                    >
                      <div className="flex h-12 w-12 shrink-0 flex-col items-center justify-center rounded-lg border border-[#A8672E]/30 dark:border-[#D08F52]/30 bg-[#A8672E]/5 dark:bg-[#D08F52]/10">
                        <span className="text-[10px] font-mono font-semibold uppercase leading-none text-[#A8672E] dark:text-[#D08F52]">
                          {release.toLocaleDateString(locale, { weekday: "short" })}
                        </span>
                        <span className="font-serif text-lg font-bold leading-tight text-slate-900 dark:text-slate-100">{release.getDate()}</span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-[#1D8A70] dark:text-[#3CBF9C] truncate">
                          {seriesNames.get(seriesSlug)}{lessonNo ? ` · ${t("homepage.bookSeriesLessonNo", { n: lessonNo })}` : ""}
                        </p>
                        <p className="text-sm text-slate-800 dark:text-slate-200 leading-snug line-clamp-2 group-hover:text-[#A8672E] dark:group-hover:text-[#D08F52] transition-colors">
                          {lesson.title}
                        </p>
                      </div>
                      {earlyTier !== null && (
                        <span className={`shrink-0 inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[10px] font-semibold ${canWatchEarly
                          ? "bg-[#1D8A70]/10 text-[#1D8A70] dark:bg-[#3CBF9C]/15 dark:text-[#3CBF9C]"
                          : "bg-[#A8672E]/10 text-[#A8672E] dark:bg-[#D08F52]/15 dark:text-[#D08F52]"}`}>
                          {canWatchEarly ? <PlayCircle className="h-3 w-3" /> : <Lock className="h-3 w-3" />}
                          <span className="hidden sm:inline">{canWatchEarly ? t("homepage.bookSeriesWatchNow") : t("homepage.bookSeriesEarlyAccess")}</span>
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {total > CALENDAR_PREVIEW && (
        <div className="mt-4 flex justify-center">
          <button
            onClick={onToggle}
            className="inline-flex items-center gap-1.5 rounded-xl border border-gray-200 dark:border-gray-800 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-[#A8672E] dark:hover:text-[#D08F52] hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 transition-colors"
          >
            {expanded ? t("homepage.showLess") : t("homepage.bookSeriesCalendarShowAll", { count: total })}
            <ChevronDown className={`h-3.5 w-3.5 transition-transform ${expanded ? "rotate-180" : ""}`} />
          </button>
        </div>
      )}
    </div>
  );
}
