import { createFileRoute } from "@tanstack/react-router";
import { handleSignin } from "@/lib/auth-storage";

export const Route = createFileRoute("/api/auth/signin")({
  server: { handlers: { POST: ({ request }) => handleSignin(request) } },
});
