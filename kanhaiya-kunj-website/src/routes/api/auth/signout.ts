import { createFileRoute } from "@tanstack/react-router";
import { handleSignout } from "@/lib/auth-storage";

export const Route = createFileRoute("/api/auth/signout")({
  server: { handlers: { POST: ({ request }) => handleSignout(request) } },
});
