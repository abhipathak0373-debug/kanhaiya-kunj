import { createFileRoute } from "@tanstack/react-router";
import { handleSession } from "@/lib/auth-storage";

export const Route = createFileRoute("/api/auth/session")({
  server: { handlers: { GET: ({ request }) => handleSession(request) } },
});
