"use client";

import { useEffect, useState } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { X } from "lucide-react";
import { GET_FORUM_POSTS, REPLY_TO_POST } from "@/lib/graphql/queries";
import { ForumPostList as ForumPostListType, ForumPost } from "@/lib/graphql/types";
import { PostItem } from "@/components/forum/post-item";
import { PostComposer } from "@/components/forum/post-composer";
import { Skeleton } from "@/components/ui/skeleton";

export function PostList({
  threadId,
  categorySlug,
  locked = false,
}: {
  threadId: string;
  /** Passed through to the reply composer's tier gate. */
  categorySlug?: string | null;
  locked?: boolean;
}) {
  const { data, loading } = useQuery<{ forumPosts: ForumPostListType }>(GET_FORUM_POSTS, {
    variables: { threadId, limit: 50, offset: 0 },
  });
  const [replyToPost] = useMutation(REPLY_TO_POST, {
    refetchQueries: [{ query: GET_FORUM_POSTS, variables: { threadId, limit: 50, offset: 0 } }],
  });
  // The post being replied to. Its top-level ancestor is where the composer opens.
  const [replyTarget, setReplyTarget] = useState<ForumPost | null>(null);

  // Links from notifications end in #post-<id>; posts load after the page, so
  // the browser's own jump misses. Scroll once they're on screen.
  const loaded = !!data;
  useEffect(() => {
    if (!loaded || !window.location.hash.startsWith("#post-")) return;
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" });
  }, [loaded]);

  if (loading && !data) {
    return (
      <div className="space-y-3">
        {[0, 1].map((i) => (
          <Skeleton key={i} className="h-16 rounded-lg" />
        ))}
      </div>
    );
  }

  const posts = data?.forumPosts.items ?? [];

  if (posts.length === 0) {
    return (
      <p className="rounded-lg border border-dashed py-8 text-center text-sm text-muted-foreground">
        No replies yet.
      </p>
    );
  }

  // v1 supports exactly one level of nesting: top-level posts, then their
  // direct replies indented once underneath. A reply to a reply is filed by the
  // server under the same top-level post (and notifies the reply's author); it
  // names who it answers with an @mention.
  const topLevel = posts.filter((p) => !p.parentPostId);
  const repliesByParent = new Map<string, ForumPost[]>();
  for (const post of posts) {
    if (post.parentPostId) {
      const list = repliesByParent.get(post.parentPostId) ?? [];
      list.push(post);
      repliesByParent.set(post.parentPostId, list);
    }
  }

  const replyRootId = replyTarget ? replyTarget.parentPostId ?? replyTarget.id : null;
  const onReply = locked ? undefined : setReplyTarget;

  return (
    <div className="space-y-4">
      {topLevel.map((post) => (
        <div key={post.id}>
          <PostItem post={post} onReply={onReply} />
          {(repliesByParent.get(post.id) ?? []).map((reply) => (
            <PostItem key={reply.id} post={reply} indented onReply={onReply} />
          ))}
          {replyTarget && replyRootId === post.id && (
            <ReplyComposer
              target={replyTarget}
              categorySlug={categorySlug}
              onCancel={() => setReplyTarget(null)}
              onSubmit={async (body) => {
                await replyToPost({ variables: { threadId, parentPostId: replyTarget.id, body } });
                setReplyTarget(null);
              }}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function ReplyComposer({
  target,
  categorySlug,
  onCancel,
  onSubmit,
}: {
  target: ForumPost;
  categorySlug?: string | null;
  onCancel: () => void;
  onSubmit: (body: string) => Promise<void>;
}) {
  const name = target.authorDisplayName ?? "Anonymous";
  return (
    <div className="ml-10 mt-3 space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span>
          Replying to <strong className="text-slate-700 dark:text-slate-300">{name}</strong>
        </span>
        <button
          type="button"
          onClick={onCancel}
          className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-slate-100"
        >
          <X className="size-3" /> Cancel
        </button>
      </div>
      <PostComposer
        placeholder={`Reply to ${name}...`}
        submitLabel="Reply"
        categorySlug={categorySlug}
        onSubmit={(body) => onSubmit(`**@${name}** ${body}`)}
      />
    </div>
  );
}
