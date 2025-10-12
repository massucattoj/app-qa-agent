import { useQuery } from "@tanstack/react-query";
import type { GetRoomsResponse } from "./types/get-rooms-response";
import { env } from "@/lib/env";
import { useAuthStore } from "@/stores/auth-store";

export function useRooms() {
  const { token } = useAuthStore()
  
  return useQuery({
    queryKey: ["get-rooms"],
    queryFn: async () => {
      const response = await fetch(`${env.VITE_API_BASE_URL}/rooms`, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result: GetRoomsResponse = await response.json();
      return result;
    },
    enabled: !!token, // Only run query if token exists
  });
}

/**
 * useQuery hook from TanStack Query (React Query):
 * - Manages server state, caching, and synchronization
 * - queryKey: Unique identifier for this query (used for caching)
 * - queryFn: Function that fetches data from the API
 * - Returns: data (the fetched result), isLoading (loading state), error, etc.
 * - Automatically handles refetching, background updates, and error states
 */
