import { useQuery } from "@tanstack/react-query";
import type { GetRoomsResponse } from "./types/get-rooms-response";

export function useRooms() {
  return useQuery({
    queryKey: ["get-rooms"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3333/rooms");
      const result: GetRoomsResponse = await response.json();

      return result;
    },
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
