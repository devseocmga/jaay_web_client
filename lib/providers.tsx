"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState, type ReactNode } from "react"
import { AuthProvider } from "@/lib/auth-context"
import { FavoritesProvider } from "@/lib/favorites-context"
import { RecentlyViewedProvider } from "@/lib/recently-viewed-context"
import { Toaster } from "sonner"

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000, // 1 minute
        refetchOnWindowFocus: false,
      },
    },
  }))

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <FavoritesProvider>
          <RecentlyViewedProvider>
            {children}
            <Toaster position="bottom-center" richColors />
          </RecentlyViewedProvider>
        </FavoritesProvider>
      </AuthProvider>
    </QueryClientProvider>
  )
}


