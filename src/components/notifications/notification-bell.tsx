"use client";

import { useEffect } from "react";
import { useMutation, useQuery } from "@apollo/client";
import { Bell } from "lucide-react";
import Link from "@/components/ui/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useUser } from "@/hooks/use-user";
import { useLanguage } from "@/hooks/use-language";
import { MARK_NOTIFICATIONS_READ, MY_NOTIFICATIONS } from "@/lib/graphql/queries";
import { AppNotification, NotificationList } from "@/lib/graphql/types";

const LIMIT = 15;

function notificationHref(n: AppNotification) {
  // The thread page loads by id; the category segment only drives breadcrumbs.
  return `/forum/${n.categorySlug ?? "articles"}/${n.threadId}${n.postId ? `#post-${n.postId}` : ""}`;
}

export function NotificationBell() {
  const { user } = useUser();
  const { t } = useLanguage();
  const { data, refetch } = useQuery<{ myNotifications: NotificationList }>(MY_NOTIFICATIONS, {
    variables: { limit: LIMIT },
    skip: !user,
    fetchPolicy: "cache-and-network",
  });
  const [markRead] = useMutation(MARK_NOTIFICATIONS_READ, {
    refetchQueries: [{ query: MY_NOTIFICATIONS, variables: { limit: LIMIT } }],
  });

  // No polling (keeps phones cool and the server asleep): check again when
  // the tab comes back into focus.
  useEffect(() => {
    if (!user) return;
    const onFocus = () => {
      if (document.visibilityState === "visible") refetch().catch(() => {});
    };
    document.addEventListener("visibilitychange", onFocus);
    return () => document.removeEventListener("visibilitychange", onFocus);
  }, [user, refetch]);

  if (!user) return null;

  const items = data?.myNotifications.items ?? [];
  const unread = data?.myNotifications.unreadCount ?? 0;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          aria-label={t("notifications.bellLabel")}
          className="relative inline-flex size-9 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100 transition-colors"
        >
          <Bell className="size-[18px]" />
          {unread > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#A8672E] dark:bg-[#D08F52] text-[10px] font-bold leading-[18px] text-white dark:text-[#14171B] text-center">
              {unread > 9 ? "9+" : unread}
            </span>
          )}
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-80 max-w-[calc(100vw-2rem)] rounded-xl p-0">
        <div className="flex items-center justify-between px-3 py-2">
          <DropdownMenuLabel className="p-0 text-sm">{t("notifications.heading")}</DropdownMenuLabel>
          {unread > 0 && (
            <button
              type="button"
              onClick={() => markRead({ variables: { ids: null } }).catch(() => {})}
              className="text-xs font-medium text-[#A8672E] dark:text-[#D08F52] hover:underline"
            >
              {t("notifications.markAllRead")}
            </button>
          )}
        </div>
        <DropdownMenuSeparator className="m-0" />
        {items.length === 0 ? (
          <p className="px-3 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
            {t("notifications.empty")}
          </p>
        ) : (
          <div className="max-h-96 overflow-y-auto py-1">
            {items.map((n) => (
              <DropdownMenuItem key={n.id} asChild className="cursor-pointer rounded-none px-3 py-2.5">
                <Link
                  href={notificationHref(n)}
                  onClick={() => {
                    if (!n.read) markRead({ variables: { ids: [n.id] } }).catch(() => {});
                  }}
                  className="flex items-start gap-2"
                >
                  <span
                    className={`mt-1.5 size-2 shrink-0 rounded-full ${n.read ? "bg-transparent" : "bg-[#A8672E] dark:bg-[#D08F52]"}`}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-slate-900 dark:text-slate-100">
                      {t("notifications.repliedIn", {
                        name: n.actorDisplayName ?? t("notifications.someone"),
                        title: n.threadTitle,
                      })}
                    </span>
                    {n.snippet && (
                      <span className="mt-0.5 block truncate text-[11px] text-slate-500 dark:text-slate-400">
                        {n.snippet.replace(/[*_`>#]/g, "")}
                      </span>
                    )}
                    <span className="mt-0.5 block text-[10px] font-mono text-slate-400">
                      {new Date(n.createdAt).toLocaleString()}
                    </span>
                  </span>
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
