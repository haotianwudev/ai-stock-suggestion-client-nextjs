"use client";

// Bridges Sophie Agent's build_strategy suggestions (arriving as AG-UI shared state, see
// chat/chat-thread.tsx's agent.subscribe(onStateSnapshotEvent) and
// sophie-pipeline/sophie_agent/server/ag_ui_mapper.py) across to SpxPayoffBuilder — two otherwise
// unconnected React subtrees, since ChatWidget mounts as a sibling of {children} in app/layout.tsx
// (outside the routed page tree, so a same-tab conversation survives navigation). Mounted once at
// root, mirroring the LanguageProvider pattern (src/hooks/use-language.tsx).

import { createContext, useCallback, useContext, useRef, useState } from "react";
import type { OptionLeg } from "@/lib/options/payoff";

export type ApplyLegsResult = "applied" | "no-target" | "preset-locked";

export interface PayoffSuggestion {
  legs: OptionLeg[];
  presetId: string;
  expiration: string;
  dte: number;
  backtested?: boolean;
}

interface PayoffTarget {
  /** null when the builder's preset selector is unlocked (Options Viewer); a fixed preset id on a
   * locked strategy page (StrategyPayoffPanel) — applying a mismatched suggestion there would
   * silently contradict that page's own strategy heading. */
  lockedPresetId: string | null;
  apply: (legs: OptionLeg[], meta: { presetId: string; expiration: string; dte: number }) => void;
}

interface PayoffBridgeValue {
  pendingSuggestion: PayoffSuggestion | null;
  /** Whether a SpxPayoffBuilder is currently mounted and registered — lets StrategyLegsCard tell
   * the user there's nowhere to apply a suggestion to right now. */
  hasTarget: boolean;
  suggestLegs: (s: PayoffSuggestion) => void;
  applySuggestion: () => ApplyLegsResult;
  dismissSuggestion: () => void;
  registerTarget: (target: PayoffTarget | null) => void;
}

const PayoffBridgeContext = createContext<PayoffBridgeValue | null>(null);

export function PayoffBridgeProvider({ children }: { children: React.ReactNode }) {
  const targetRef = useRef<PayoffTarget | null>(null);
  const [hasTarget, setHasTarget] = useState(false);
  const [pendingSuggestion, setPendingSuggestion] = useState<PayoffSuggestion | null>(null);

  // Only one SpxPayoffBuilder can ever be mounted at a time (route-scoped, and its TabsContent
  // unmounts when its sub-tab isn't active), so a single ref-held target is enough.
  const registerTarget = useCallback((target: PayoffTarget | null) => {
    targetRef.current = target;
    setHasTarget(target !== null); // state, not just the ref, so hasTarget consumers re-render
  }, []);

  const suggestLegs = useCallback((s: PayoffSuggestion) => setPendingSuggestion(s), []);
  const dismissSuggestion = useCallback(() => setPendingSuggestion(null), []);

  const applySuggestion = useCallback((): ApplyLegsResult => {
    const suggestion = pendingSuggestion;
    const target = targetRef.current;
    if (!suggestion || !target) return "no-target";
    if (target.lockedPresetId && target.lockedPresetId !== suggestion.presetId) return "preset-locked";
    target.apply(suggestion.legs, suggestion);
    setPendingSuggestion(null);
    return "applied";
  }, [pendingSuggestion]);

  return (
    <PayoffBridgeContext.Provider
      value={{ pendingSuggestion, hasTarget, suggestLegs, applySuggestion, dismissSuggestion, registerTarget }}
    >
      {children}
    </PayoffBridgeContext.Provider>
  );
}

export function usePayoffBridge(): PayoffBridgeValue {
  const ctx = useContext(PayoffBridgeContext);
  if (!ctx) {
    throw new Error("usePayoffBridge must be used within a PayoffBridgeProvider");
  }
  return ctx;
}
