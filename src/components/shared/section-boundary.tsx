"use client";

import { Component, type ReactNode } from "react";

/**
 * Contains a crash to one section of a page. Wrap anything that depends on the
 * GraphQL server (live widgets, comments) so a backend outage or a lazy chunk
 * that fails to load only removes that section, never the article, the header
 * or sign-in around it. Renders nothing by default, since every wrapped widget
 * is optional on its page.
 */
export class SectionBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode; name?: string },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: unknown) {
    console.error(`[SectionBoundary${this.props.name ? `: ${this.props.name}` : ""}]`, error);
  }

  render() {
    if (this.state.failed) return this.props.fallback ?? null;
    return this.props.children;
  }
}
