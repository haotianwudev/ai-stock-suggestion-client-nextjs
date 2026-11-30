"use client";

import { ApolloClient, ApolloProvider, InMemoryCache, HttpLink, from } from "@apollo/client";
import { onError } from "@apollo/client/link/error";
import { setContext } from "@apollo/client/link/context";
import { useMemo } from "react";
import { toast } from "sonner";
import { getGraphQLUri, fetchWithTimeout } from "./gql-config";
import { createClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/env";

// One notice per page load, not one per failed widget.
let degradedNoticeShown = false;
function showDegradedNotice() {
  if (degradedNoticeShown || typeof window === "undefined") return;
  degradedNoticeShown = true;
  toast.warning(
    "Some live data (market data, forum, likes) is temporarily unavailable. Articles and sign-in still work.",
    { duration: 8000 }
  );
}

export function ApolloWrapper({ children }: { children: React.ReactNode }) {
  const client = useMemo(() => {
    // Get GraphQL URI from configuration utility
    const graphqlUri = getGraphQLUri();
    
    // Log the GraphQL URI for debugging (only in development)
    if (process.env.NODE_ENV === 'development') {
      console.log(`Connecting to GraphQL endpoint: ${graphqlUri}`);
    }
    
    // Error handling link with better error reporting
    const errorLink = onError(({ graphQLErrors, networkError, operation, forward }) => {
      if (graphQLErrors) {
        graphQLErrors.forEach(({ message, locations, path }) => {
          console.error(
            `[GraphQL error]: Message: ${message}, Location: ${locations}, Path: ${path}`,
          );
        });
      }
      
      if (networkError) {
        console.error(`[Network error]: ${networkError}`);
        
        // Unreachable, timed out, or a 5xx from the GraphQL server: tell the
        // reader once that only live features are affected.
        const status = (networkError as { statusCode?: number }).statusCode;
        if (status === undefined || status >= 500) {
          showDegradedNotice();
        }
      }
    });

    const httpLink = new HttpLink({
      uri: graphqlUri,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      fetch: fetchWithTimeout,
    });

    // Attaches the current Supabase session's access token, if any, so
    // auth-aware resolvers (Query.me, forum mutations) can identify the
    // caller. Runs per-operation, unlike the rest of this client which is
    // built once on mount.
    const authLink = setContext(async (_, { headers }) => {
      if (!isSupabaseConfigured) return { headers };
      const supabase = createClient();
      const { data } = await supabase.auth.getSession();
      const token = data.session?.access_token;
      return {
        headers: {
          ...headers,
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
      };
    });

    // Optimized cache configuration
    const cache = new InMemoryCache({
      typePolicies: {
        Query: {
          fields: {
            batchStocks: {
              merge: false, // Don't merge arrays, replace them
            },
            coveredTickers: {
              merge: false,
            },
          },
        },
      },
      // Optimize cache garbage collection
      resultCaching: true,
      canonizeResults: true,
    });

    return new ApolloClient({
      link: from([errorLink, authLink, httpLink]),
      cache,
      defaultOptions: {
        watchQuery: {
          fetchPolicy: 'cache-and-network', // Better UX with cached data
          errorPolicy: 'all',
        },
        query: {
          fetchPolicy: 'cache-first', // Use cache when available
          errorPolicy: 'all',
        },
      },
      // Enable query deduplication
      queryDeduplication: true,
      // Add connection pool
      assumeImmutableResults: true,
    });
  }, []);

  return <ApolloProvider client={client}>{children}</ApolloProvider>;
}
