import { useQuery } from "@tanstack/react-query";
import type { GetRoomQuestionsResponse } from "./types/get-room-questions-response";
import { env } from "@/lib/env";
import { useAuthStore } from "@/stores/auth-store";

export function useRoomQuestions(roomId: string) {
  const { token } = useAuthStore()
  
  return useQuery({
    queryKey: ["get-questions", roomId],
    queryFn: async () => {
      const response = await fetch(
        `${env.VITE_API_BASE_URL}/rooms/${roomId}/questions`,
        {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        }
      );
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result: GetRoomQuestionsResponse = await response.json();
      return result;
    },
    enabled: !!token && !!roomId,
  });
}
