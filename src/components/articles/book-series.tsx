'use client';

import { useEffect, useState } from 'react';
import Link from '@/components/ui/link';
import { GraduationCap, Clock, Lock, PlayCircle, HeartHandshake, Sparkles, ExternalLink } from 'lucide-react';
import { VideoCard, SlotKicker } from '@/components/articles/article-frame';
import { useUser } from '@/hooks/use-user';
import {
  activeEarlyAccessTier,
  getTierMetadata,
  getTierName,
  LIKE_TIER_LADDER,
  DONATION_TIER_LADDER,
} from '@/lib/tiers';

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
  /** Set when the lesson is uploaded (public or unlisted early-access). */
  youtubeUrl?: string;
  bilibiliUrl?: string;
  /** Optional minimum tier (e.g. 4 or 5) for unlisted early-access lessons. */
  earlyAccessTier?: number;
  /** Date string (e.g. "December 7, 2026") when `earlyAccessTier` automatically lifts. */
  publicDate?: string;
}

export const publishedCount = (lessons: SeriesLesson[]) =>
  lessons.filter((l) => Boolean(l.youtubeUrl) && activeEarlyAccessTier(l.earlyAccessTier, l.publicDate) === null).length;

export const earlyAccessCount = (lessons: SeriesLesson[]) =>
  lessons.filter((l) => Boolean(l.youtubeUrl) && activeEarlyAccessTier(l.earlyAccessTier, l.publicDate) !== null).length;

const PLAYER_ID = 'series-player';

export function useSeriesSelection(lessons: SeriesLesson[]) {
  // Opens on the newest public lesson (falling back to any available lesson, then lesson 1).
  const latest =
    [...lessons].reverse().find((l) => l.youtubeUrl && activeEarlyAccessTier(l.earlyAccessTier, l.publicDate) === null) ??
    [...lessons].reverse().find((l) => l.youtubeUrl) ??
    lessons[0];
  const [selectedN, setSelectedN] = useState(latest.n);

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get('lesson');
    const n = param ? Number(param) : NaN;
    if (Number.isInteger(n) && lessons.some((l) => l.n === n && l.youtubeUrl)) {
      setSelectedN(n);
    }
  }, [lessons]);

  const selected = lessons.find((l) => l.n === selectedN) ?? latest;
  return { selected, select: setSelectedN };
}

function EarlyAccessGateCard({
  lesson,
  requiredTier,
  signedIn,
}: {
  lesson: SeriesLesson;
  requiredTier: number;
  signedIn: boolean;
}) {
  const tierName = getTierName(requiredTier);
  const tierMeta = getTierMetadata(requiredTier);
  const likesNeeded = LIKE_TIER_LADDER.find((s) => s.tier === requiredTier)?.likesNeeded;
  const donationCents = DONATION_TIER_LADDER.find((s) => s.tier === requiredTier)?.minCents;
  const donationLabel = donationCents ? `$${(donationCents / 100).toFixed(2)}+` : null;

  return (
    <div className="bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl overflow-hidden shadow-sm">
      <div className="px-4 pt-4 pb-2 flex items-center justify-between">
        <SlotKicker icon={Sparkles} label="Early Access" tone="accent" />
        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-mono font-semibold ${tierMeta.classes.badge}`}>
          <Lock className="h-3 w-3" />
          {tierMeta.shortName}+ {tierName}
        </span>
      </div>
      <div className="px-6 py-10 sm:py-12 flex flex-col items-center justify-center text-center gap-4 bg-gradient-to-b from-amber-50/50 to-white dark:from-amber-950/20 dark:to-gray-900">
        <div className="flex items-center justify-center size-14 rounded-full bg-amber-600/10 text-amber-600 dark:text-amber-500">
          <Lock className="size-7" />
        </div>
        <div className="space-y-2 max-w-md">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Watch Lesson {lesson.n} Early ({tierName}+)
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {donationLabel ? (
              <>
                Donate <strong className="font-mono text-gray-900 dark:text-gray-100">{donationLabel}</strong> total to
                unlock {tierName} ({tierMeta.shortName}) early access right away
                {likesNeeded ? ` — or unlock it for free by liking ${likesNeeded} videos.` : '.'}
              </>
            ) : (
              <>Available early for {tierName} ({tierMeta.shortName}) members and above.</>
            )}
          </p>
          <p className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50/70 dark:bg-emerald-950/30 px-3 py-1.5 text-xs text-emerald-800 dark:text-emerald-300">
            {lesson.publicDate
              ? `No rush — you can wait and watch this video for free on ${lesson.publicDate}.`
              : 'No rush — you can wait and watch this video for free once it releases publicly.'}
          </p>
        </div>
        {signedIn ? (
          <Link
            href="/donate"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A8672E] hover:bg-[#8e5625] dark:bg-[#D08F52] dark:hover:bg-[#b87c44] text-white dark:text-[#14171B] font-medium text-sm shadow-sm transition-colors"
          >
            <HeartHandshake className="size-4" />
            {donationLabel ? `Donate ${donationLabel} for Early Access` : 'Donate for Early Access'}
          </Link>
        ) : (
          <Link
            href="/settings/profile"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#A8672E] hover:bg-[#8e5625] dark:bg-[#D08F52] dark:hover:bg-[#b87c44] text-white dark:text-[#14171B] font-medium text-sm shadow-sm transition-colors"
          >
            Log in to unlock{donationLabel ? ` (${donationLabel} donation)` : ''}
          </Link>
        )}
      </div>
    </div>
  );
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
  const { user, profile, loading } = useUser();
  const userTier = profile?.tier ?? 1;
  const published = publishedCount(lessons);
  const early = earlyAccessCount(lessons);

  const selectedRequiredTier = activeEarlyAccessTier(selected.earlyAccessTier, selected.publicDate);
  const selectedUnlocked = Boolean(selected.youtubeUrl) && (selectedRequiredTier === null || userTier >= selectedRequiredTier);

  return (
    <section id={PLAYER_ID} className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-start scroll-mt-24">
      <div className="lg:col-span-1 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-4 shadow-sm">
        <SlotKicker icon={GraduationCap} label="Lessons" tone="accent" />
        <div className={`flex flex-col gap-2 pr-1 ${lessons.length > 10 ? 'max-h-[480px] overflow-y-auto' : ''}`}>
          {lessons.map((l) => {
            const hasVideo = Boolean(l.youtubeUrl);
            const requiredTier = activeEarlyAccessTier(l.earlyAccessTier, l.publicDate);
            const isEarly = hasVideo && requiredTier !== null;
            const unlocked = hasVideo && (requiredTier === null || userTier >= requiredTier);
            const active = l.n === selected.n;
            const tierMeta = requiredTier ? getTierMetadata(requiredTier) : null;

            return (
              <button
                key={l.n}
                disabled={!hasVideo}
                onClick={() => onSelect(l.n)}
                title={
                  !hasVideo
                    ? `${l.title} (coming soon)`
                    : isEarly && tierMeta
                      ? `${l.title} (${tierMeta.shortName}+ Early Access)`
                      : l.title
                }
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-left text-sm font-medium transition-colors ${
                  active
                    ? 'border-[#A8672E] dark:border-[#D08F52] bg-[#A8672E]/5 dark:bg-[#D08F52]/10 text-[#A8672E] dark:text-[#D08F52]'
                    : hasVideo
                      ? 'border-gray-200 dark:border-gray-800 hover:border-[#A8672E]/40 dark:hover:border-[#D08F52]/40 text-gray-700 dark:text-gray-300'
                      : 'border-gray-100 dark:border-gray-800/60 text-gray-400 dark:text-gray-600 cursor-not-allowed'
                }`}
              >
                <span className="font-mono tabular-nums text-xs w-5 shrink-0">{l.n}.</span>
                <span className="min-w-0 flex-1 truncate">{l.title}</span>
                {!hasVideo ? (
                  <Lock className="h-3 w-3 shrink-0" />
                ) : isEarly && tierMeta ? (
                  <span className={`inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded border text-[10px] font-mono shrink-0 ${tierMeta.classes.badge}`}>
                    {!unlocked && <Lock className="h-2.5 w-2.5" />}
                    {tierMeta.shortName}+
                  </span>
                ) : (
                  <span className="font-mono text-[10px] text-gray-400 shrink-0">{l.minutes}</span>
                )}
              </button>
            );
          })}
        </div>
        <p className="mt-3 text-[11px] text-gray-400 dark:text-gray-500">
          {published} of {lessons.length} published
          {early > 0 ? ` · ${early} early access` : ''} &mdash; new ones unlock here as they go live.
        </p>
      </div>

      <div className="lg:col-span-2 space-y-4">
        {selected.youtubeUrl &&
          (selectedRequiredTier !== null && loading ? (
            <div className="aspect-video rounded-2xl bg-gray-200 dark:bg-gray-800 animate-pulse" />
          ) : selectedUnlocked ? (
            <VideoCard
              key={selected.n}
              youtubeUrl={selected.youtubeUrl}
              bilibiliUrl={selected.bilibiliUrl}
              title={`Lesson ${selected.n}: ${selected.title}`}
              articleSlug={articleSlug}
            />
          ) : (
            <EarlyAccessGateCard
              lesson={selected}
              requiredTier={selectedRequiredTier!}
              signedIn={Boolean(user)}
            />
          ))}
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
            {selectedRequiredTier !== null && (
              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] font-mono ${getTierMetadata(selectedRequiredTier).classes.badge}`}>
                <Sparkles className="h-3 w-3" />
                {getTierMetadata(selectedRequiredTier).shortName}+ Early Access
                {selected.publicDate ? ` · Public ${selected.publicDate}` : ''}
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
  const { profile } = useUser();
  const userTier = profile?.tier ?? 1;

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
            {lessons.map((l) => {
              const requiredTier = activeEarlyAccessTier(l.earlyAccessTier, l.publicDate);
              const isEarly = Boolean(l.youtubeUrl) && requiredTier !== null;
              const unlocked = Boolean(l.youtubeUrl) && (requiredTier === null || userTier >= requiredTier);
              const tierMeta = requiredTier ? getTierMetadata(requiredTier) : null;

              return (
                <tr key={l.n}>
                  <td className="px-3 py-2.5 font-mono tabular-nums text-zinc-500">{l.n}</td>
                  <td className="px-3 py-2.5 font-mono text-xs whitespace-nowrap text-zinc-600 dark:text-zinc-400">{l.chapters}</td>
                  <td className="px-3 py-2.5">
                    <div className="font-medium text-zinc-800 dark:text-zinc-200">{l.title}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">{l.focus}</div>
                  </td>
                  <td className="px-3 py-2.5 text-right whitespace-nowrap">
                    {l.youtubeUrl ? (
                      unlocked ? (
                        <a
                          href={l.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={
                            isEarly && tierMeta
                              ? `inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium hover:opacity-90 ${tierMeta.classes.badge}`
                              : 'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium bg-[#A8672E] dark:bg-[#D08F52] text-white dark:text-[#14171B] hover:opacity-90'
                          }
                        >
                          {isEarly && tierMeta ? (
                            <>
                              <Sparkles className="h-3 w-3" /> Early Access
                            </>
                          ) : (
                            <>
                              <PlayCircle className="h-3 w-3" /> Watch
                            </>
                          )}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ) : (
                        <button
                          onClick={() => {
                            onSelect(l.n);
                            document.getElementById(PLAYER_ID)?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-medium hover:opacity-90 ${tierMeta?.classes.badge ?? ''}`}
                        >
                          <Lock className="h-3 w-3" /> {tierMeta?.shortName}+ Early
                        </button>
                      )
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                        <Lock className="h-3 w-3" /> Soon
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
