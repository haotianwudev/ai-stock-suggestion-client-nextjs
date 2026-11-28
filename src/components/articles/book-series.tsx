'use client';

import { useState } from 'react';
import { GraduationCap, Clock, Lock, PlayCircle } from 'lucide-react';
import { VideoCard, SlotKicker } from '@/components/articles/article-frame';

/**
 * Shared building blocks for a book video-series page (one article page per series, every
 * lesson embedded in it; see the sophie-book-series skill). Mirrors the topic pages' classic
 * "Study Guide + Watch" layout: a lesson selector on the left drives a VideoCard on the right.
 * Use with <ArticleFrame hideVideoCard> so the side panel doesn't show a second player.
 */
export interface SeriesLesson {
  n: number;
  title: string;
  chapters: string;
  /** Runtime as "m:ss"; omit until the lesson is produced. */
  minutes?: string;
  focus: string;
  /** Set when the lesson is published — this alone unlocks it everywhere on the page. */
  youtubeUrl?: string;
  bilibiliUrl?: string;
}

export const publishedCount = (lessons: SeriesLesson[]) => lessons.filter((l) => l.youtubeUrl).length;

const PLAYER_ID = 'series-player';

export function useSeriesSelection(lessons: SeriesLesson[]) {
  // Opens on the newest published lesson.
  const latest = [...lessons].reverse().find((l) => l.youtubeUrl) ?? lessons[0];
  const [selectedN, setSelectedN] = useState(latest.n);
  const selected = lessons.find((l) => l.n === selectedN) ?? latest;
  return { selected, select: setSelectedN };
}

export function SeriesPlayer({
  lessons,
  selected,
  onSelect,
  articleSlug,
}: {
  lessons: SeriesLesson[];
  selected: SeriesLesson;
  onSelect: (n: number) => void;
  articleSlug: string;
}) {
  const published = publishedCount(lessons);
  return (
    <section id={PLAYER_ID} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start scroll-mt-24">
      <div className="lg:col-span-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
        <SlotKicker icon={GraduationCap} label="Lessons" tone="accent" />
        <div className={`flex flex-col gap-2 pr-1 ${lessons.length > 10 ? 'max-h-[480px] overflow-y-auto' : ''}`}>
          {lessons.map((l) => {
            const live = Boolean(l.youtubeUrl);
            const active = l.n === selected.n;
            return (
              <button
                key={l.n}
                disabled={!live}
                onClick={() => onSelect(l.n)}
                title={live ? l.title : `${l.title} (coming soon)`}
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#A8672E] dark:border-[#D08F52] bg-[#A8672E]/5 dark:bg-[#D08F52]/10 text-[#A8672E] dark:text-[#D08F52]'
                    : live
                      ? 'border-gray-200 dark:border-gray-800 hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 text-gray-700 dark:text-gray-300'
                      : 'border-gray-100 dark:border-gray-800/60 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                }`}
              >
                <span className="font-mono tabular-nums text-xs w-5 shrink-0">{l.n}.</span>
                <span className="min-w-0 flex-1 truncate">{l.title}</span>
                {live ? (
                  <span className="font-mono text-[10px] text-gray-400 shrink-0">{l.minutes}</span>
                ) : (
                  <Lock className="h-3 w-3 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-gray-400 dark:text-gray-500">
          {published} of {lessons.length} lessons published &mdash; new ones unlock here as they go live.
        </p>
      </div>

      <div className="lg:col-span-2 space-y-4">
        {selected.youtubeUrl && (
          <VideoCard
            key={selected.n}
            youtubeUrl={selected.youtubeUrl}
            bilibiliUrl={selected.bilibiliUrl}
            title={`Lesson ${selected.n}: ${selected.title}`}
            articleSlug={articleSlug}
          />
        )}
        <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-mono text-xs uppercase tracking-wider text-[#A8672E] dark:text-[#D08F52]">Lesson {selected.n}</span>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400">{selected.chapters}</span>
            {selected.minutes && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 tabular-nums">
                <Clock className="h-3 w-3" />
                {selected.minutes}
              </span>
            )}
          </div>
          <h3 className="font-serif text-lg text-zinc-900 dark:text-zinc-100 mt-1">{selected.title}</h3>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">{selected.focus}</p>
        </div>
      </div>
    </section>
  );
}

export function SeriesRoadmap({ lessons, onSelect }: { lessons: SeriesLesson[]; onSelect: (n: number) => void }) {
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl sm:text-3xl text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
        <PlayCircle className="h-6 w-6 text-[#A8672E] dark:text-[#D08F52]" />
        Series Roadmap
      </h2>
      <div className="overflow-x-auto rounded-xl border border-zinc-200 dark:border-zinc-800">
        <table className="w-full text-sm">
          <thead className="bg-zinc-50 dark:bg-zinc-900 text-left text-xs uppercase tracking-wider text-zinc-500">
            <tr>
              <th className="px-3 py-2 font-medium">#</th>
              <th className="px-3 py-2 font-medium">Chapters</th>
              <th className="px-3 py-2 font-medium">What it covers</th>
              <th className="px-3 py-2 font-medium text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800 bg-white dark:bg-zinc-900/60">
            {lessons.map((l) => (
              <tr key={l.n}>
                <td className="px-3 py-2.5 font-mono tabular-nums text-zinc-500">{l.n}</td>
                <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap text-zinc-600 dark:text-zinc-400">{l.chapters}</td>
                <td className="px-3 py-2.5">
                  <div className="font-medium text-zinc-800 dark:text-zinc-200">{l.title}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{l.focus}</div>
                </td>
                <td className="px-3 py-2.5 text-right whitespace-nowrap">
                  {l.youtubeUrl ? (
                    <button
                      onClick={() => {
                        onSelect(l.n);
                        document.getElementById(PLAYER_ID)?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-[#14171B] hover:opacity-90"
                    >
                      <PlayCircle className="h-3 w-3" /> Watch
                    </button>
                  ) : (
                    <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                      <Lock className="h-3 w-3" /> Soon
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
