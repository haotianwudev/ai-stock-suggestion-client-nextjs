import NextLink from "next/link";
import type { ComponentProps } from "react";

/**
 * Site-wide `Link`: next/link with viewport prefetch OFF by default.
 *
 * next/link prefetches every link that scrolls into view. On this site that was
 * 30-60 extra requests per page view (header, footer, cards, topic lists), each
 * one billed by Vercel as a CDN request, plus an ISR read and origin transfer --
 * about half of all traffic, mostly for pages nobody clicked. Navigation still
 * works the same; a page is fetched when it's clicked. Pass `prefetch` to opt a
 * specific, likely-next link back in.
 *
 * Import this instead of next/link everywhere.
 */
export default function Link({ prefetch = false, ...props }: ComponentProps<typeof NextLink>) {
  return <NextLink prefetch={prefetch} {...props} />;
}
