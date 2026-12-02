"use client";

import Link from "@/components/ui/link";
import { useMutation, useQuery } from "@apollo/client";
import { GET_FORUM_THREAD, GET_FORUM_POSTS, REPLY_TO_POST } from "@/lib/graphql/queries";
import { ForumThread } from "@/lib/graphql/types";
import { PostList } from "@/components/forum/post-list";
import { PostComposer } from "@/components/forum/post-composer";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { ChevronLeft, BookOpen, ExternalLink, ChevronRight, Home } from "lucide-react";
import { TierBadge } from "@/components/shared/tier-badge";

export function ThreadDetailClient({ threadId }: { threadId: string }) {
  const { data, loading } = useQuery<{ forumThread: ForumThread | null }>(GET_FORUM_THREAD, {
    variables: { id: threadId },
  });
  const [replyToPost] = useMutation(REPLY_TO_POST, {
    refetchQueries: [
      { query: GET_FORUM_POSTS, variables: { threadId, limit: 50, offset: 0 } },
    ],
  });

  const thread = data?.forumThread;
  const categorySlug = thread?.categorySlug ?? (thread?.contentSlug ? "articles" : "general");

  let contentUrl: string | null = null;
  let contentLabel = "Article";
  if (thread?.contentSlug) {
    if (thread.contentSlug.startsWith("strategy-")) {
      contentUrl = `/option/strategies/${thread.contentSlug.replace(/^strategy-/, "")}`;
      contentLabel = "Option Strategy";
    } else if (["option101", "greeks", "volatility", "vrp", "gex", "roll", "books"].includes(thread.contentSlug)) {
      contentUrl = `/option/topics/${thread.contentSlug}`;
      contentLabel = "Option Topic";
    } else {
      contentUrl = `/articles/${thread.contentSlug}`;
      contentLabel = "Article";
    }
  }

  return (
    <div className="space-y-6">
      {/* Breadcrumb Navigation */}
      <nav className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 flex-wrap" aria-label="Breadcrumb">
        <Link
          href="/forum"
          className="inline-flex items-center gap-1 font-medium hover:text-[#A8672E] dark:hover:text-[#D08F52] transition-colors"
        >
          <Home className="size-3.5" />
          <span>Forum</span>
        </Link>
        <ChevronRight className="size-3 text-slate-400" />
        <Link
          href={thread?.contentSlug ? "/forum/articles" : `/forum/${categorySlug}`}
          className="font-medium hover:text-[#A8672E] dark:hover:text-[#D08F52] transition-colors capitalize"
        >
          {thread?.contentSlug ? "Article Discussions" : categorySlug}
        </Link>
        {thread && (
          <>
            <ChevronRight className="size-3 text-slate-400" />
            <span className="truncate max-w-[200px] sm:max-w-xs text-slate-700 dark:text-slate-300 font-medium">
              {thread.title}
            </span>
          </>
        )}
      </nav>

      {loading && !data ? (
        <Skeleton className="h-8 w-2/3 rounded-xl" />
      ) : thread ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight text-slate-900 dark:text-slate-100">
              {thread.title}
            </h1>
            {thread.locked && <Badge variant="outline" className="rounded-lg">Locked</Badge>}
          </div>
          <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-slate-400 flex-wrap">
            <span>Started by <strong className="text-slate-700 dark:text-slate-300 font-medium">{thread.authorDisplayName ?? "Anonymous"}</strong></span>
            <TierBadge tier={thread.authorTier ?? 1} size="xs" showTierNumber="prefix" />
            <span>&middot;</span>
            <span>{new Date(thread.createdAt).toLocaleDateString()}</span>
          </div>

          {contentUrl && (
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#A8672E]/30 bg-[#A8672E]/5 dark:bg-[#D08F52]/10 px-4 py-3 text-sm shadow-xs">
              <div className="flex items-center gap-2 text-[#A8672E] dark:text-[#D08F52] font-medium min-w-0">
                <BookOpen className="size-4 shrink-0" />
                <span className="truncate text-xs sm:text-sm">
                  Discussion on {contentLabel}: <strong className="text-slate-900 dark:text-slate-100 font-serif">{thread.title}</strong>
                </span>
              </div>
              <Link
                href={contentUrl}
                className="shrink-0 inline-flex items-center gap-1 font-semibold text-[#A8672E] dark:text-[#D08F52] hover:underline text-xs"
              >
                <span>Read {contentLabel}</span>
                <ExternalLink className="size-3" />
              </Link>
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-slate-500">Thread not found.</p>
      )}

      {thread && <PostList threadId={thread.id} categorySlug={thread.categorySlug} locked={thread.locked} />}

      {thread && (
        <PostComposer
          placeholder="Write a reply..."
          submitLabel="Reply"
          disabled={thread.locked}
          disabledMessage="This discussion is locked."
          categorySlug={thread.categorySlug}
          onSubmit={async (body) => {
            await replyToPost({ variables: { threadId: thread.id, parentPostId: null, body } });
          }}
        />
      )}
    </div>
  );
}
