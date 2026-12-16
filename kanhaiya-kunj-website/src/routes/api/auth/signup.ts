import { createFileRoute } from "@tanstack/react-router";
import { handleSignup } from "@/lib/auth-storage";

export const Route = createFileRoute("/api/auth/signup")({
  server: { handlers: { POST: ({ request }) => handleSignup(request) } },
});
