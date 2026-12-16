import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/sign-in")({
  head: () => ({
    meta: [
      { title: "Guest Sign In | Kanhaiya Kunj Heritage Guest House" },
      { name: "description", content: "Sign in to Kanhaiya Kunj Heritage Guest House." },
    ],
  }),
  component: SignInPage,
});

type Mode = "signin" | "signup" | "reset";

function SignInPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isSignup = mode === "signup";
  const isReset = mode === "reset";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice("");
    if (isReset) {
      setNotice("For password help, please call or WhatsApp our front desk. Email reset delivery is not set up yet.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const payload = isSignup
      ? {
          name: String(formData.get("name") ?? "").trim(),
          email: String(formData.get("email") ?? "").trim(),
          password: String(formData.get("password") ?? ""),
          acceptedTerms: formData.get("terms") === "on",
        }
      : {
          email: String(formData.get("email") ?? "").trim(),
          password: String(formData.get("password") ?? ""),
        };
    setIsSubmitting(true);
    try {
      const response = await fetch(isSignup ? "/api/auth/signup" : "/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({})) as { message?: string };
      if (!response.ok) {
        throw new Error(result.message || "Please check your details and try again.");
      }
      await navigate({ to: "/" });
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f7f4ed] px-4 py-6 font-sans text-[#26372e] sm:px-8 sm:py-10">
      <div className="mx-auto max-w-6xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#526459] transition hover:text-[#b18a48]"
        >
          <ArrowLeft className="size-4" /> Back to Kanhaiya Kunj
        </Link>

        <div className="mt-6 grid min-h-[min(760px,calc(100vh-110px))] overflow-hidden rounded-[2rem] border border-[#e7e0d2] bg-white shadow-[0_24px_80px_-36px_rgba(38,55,46,0.28)] lg:grid-cols-[1.02fr_0.98fr]">
          <section className="relative hidden min-h-[650px] overflow-hidden bg-[#17362d] lg:block">
            <img
              src="/guest-house/signup-building.jpg"
              onError={(event) => {
                event.currentTarget.src = "/guest-house/guest-house-27.jpeg";
              }}
              alt="Kanhaiya Kunj Guest House building"
              className="auth-photo-motion absolute inset-0 size-full object-cover opacity-75"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#10271f]/95 via-[#17362d]/35 to-[#17362d]/10" />
            <div className="absolute inset-x-0 bottom-0 p-12 text-white xl:p-16">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] backdrop-blur-sm">
                <span className="size-1.5 rounded-full bg-[#d5b16c]" /> A little home in Braj
              </span>
              <h1 className="mt-6 max-w-lg font-display text-5xl font-semibold leading-[1.05] xl:text-6xl">
                Come back to a peaceful stay.
              </h1>
              <p className="mt-5 max-w-md text-base leading-7 text-white/80">
                Rest, recharge, and make room for what brought you to Govardhan.
              </p>
              <div className="mt-10 flex items-center gap-3 text-sm text-white/80">
                <span className="flex size-10 items-center justify-center rounded-full bg-white/15">
                  <ShieldCheck className="size-5 text-[#e8ce9a]" />
                </span>
                A warm welcome for every yatri and family
              </div>
            </div>
          </section>

          <section className="auth-enter flex items-center justify-center px-5 py-10 sm:px-12 lg:px-14 xl:px-20">
            <div className="w-full max-w-md">
              <div className="mb-9 text-center lg:text-left">
                <img src="/guest-house/kanhaiya-kunj-logo.png" alt="Kanhaiya Kunj Guest House, Goverdhan" className="auth-logo-motion mx-auto h-20 w-full max-w-[280px] object-contain lg:mx-0" />
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#8b806b]">
                  Guest House · Govardhan
                </p>
                <p className="mt-10 text-xs font-semibold uppercase tracking-[0.22em] text-[#ae8950]">
                  {isSignup
                    ? "Your next stay starts here"
                    : isReset
                      ? "Account assistance"
                      : "Welcome back"}
                </p>
                <h2 className="mt-2 font-display text-4xl font-semibold text-[#26372e]">
                  {isSignup ? "Create your account" : isReset ? "Reset your password" : "Sign in"}
                </h2>
                <p className="mt-2 text-sm leading-6 text-[#77796f]">
                  {isSignup
                    ? "Save your details for a smoother booking."
                    : isReset
                      ? "Enter your email and we’ll help you get back in."
                      : "Sign in to continue to your guest account."}
                </p>
              </div>

              <form onSubmit={handleSubmit} className="auth-form space-y-5">
                {isSignup && (
                  <label className="block text-sm font-medium">
                    Your name
                    <input
                      required
                      name="name"
                      autoComplete="name"
                      placeholder="Full name"
                      className={inputClass}
                    />
                  </label>
                )}
                <label className="block text-sm font-medium">
                  Email address
                  <span className="relative mt-2 block">
                    <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#98988e]" />
                    <input
                      required
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={`${inputClass} !mt-0 !pl-11`}
                    />
                  </span>
                </label>
                {!isReset && (
                  <label className="block text-sm font-medium">
                    Password
                    <span className="relative mt-2 block">
                      <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[#98988e]" />
                      <input
                        required
                        name="password"
                        minLength={8}
                        type={showPassword ? "text" : "password"}
                        autoComplete={isSignup ? "new-password" : "current-password"}
                        placeholder="At least 8 characters"
                        className={`${inputClass} !mt-0 !pl-11 !pr-12`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-[#85877c] hover:text-[#244436]"
                      >
                        {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                      </button>
                    </span>
                  </label>
                )}

                {isSignup && (
                  <label className="flex items-start gap-3 text-sm leading-6 text-[#666b61]">
                    <input required name="terms" type="checkbox" className="mt-1 size-4 accent-[#315b45]" />
                    <span>
                      I agree to the{" "}
                      <span className="font-medium text-[#315b45]">Terms of Service</span> and{" "}
                      <span className="font-medium text-[#315b45]">Privacy Policy</span>.
                    </span>
                  </label>
                )}
                {!isSignup && !isReset && (
                  <div className="-mt-1 text-right">
                    <button
                      type="button"
                      onClick={() => {
                        setMode("reset");
                        setNotice("");
                      }}
                      className="text-sm font-medium text-[#567261] hover:text-[#ae8950]"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="auth-submit flex w-full items-center justify-center rounded-xl bg-[#315b45] px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#244936] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#315b45] disabled:cursor-wait disabled:opacity-70"
                >
                  {isSubmitting ? "Please wait…" : isSignup ? "Create account" : isReset ? "Send reset link" : "Sign in"}
                </button>
              </form>

              {notice && (
                <p
                  role="status"
                  className="auth-notice mt-5 rounded-xl border border-[#eadfc8] bg-[#fbf7ed] px-4 py-3 text-sm leading-6 text-[#62583f]"
                >
                  {notice}{" "}
                  <a
                    href="https://wa.me/919719378899"
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold underline underline-offset-2"
                  >
                    Message us on WhatsApp
                  </a>
                </p>
              )}
              <div className="mt-7 border-t border-[#eee9df] pt-6 text-center text-sm text-[#77796f]">
                {mode === "signin" ? (
                  <>
                    New to Kanhaiya Kunj?{" "}
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signup");
                        setNotice("");
                      }}
                      className="font-semibold text-[#315b45] hover:text-[#ae8950]"
                    >
                      Create an account
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signin");
                        setNotice("");
                      }}
                      className="font-semibold text-[#315b45] hover:text-[#ae8950]"
                    >
                      Back to sign in
                    </button>
                    {mode === "signup" && (
                      <span>
                        {" "}
                        · Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setMode("signin")}
                          className="font-semibold text-[#315b45] hover:text-[#ae8950]"
                        >
                          Sign in
                        </button>
                      </span>
                    )}
                  </>
                )}
              </div>
              <p className="mt-8 text-center text-xs leading-5 text-[#929187]">
                Need help with a booking? Call{" "}
                <a href="tel:+919719378899" className="font-medium text-[#526459]">
                  +91 97193 78899
                </a>
              </p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

const inputClass =
  "mt-2 w-full rounded-xl border border-[#e5e1d7] bg-[#fdfcf9] px-4 py-3.5 text-sm text-[#26372e] outline-none transition placeholder:text-[#aaa99f] focus:border-[#698773] focus:ring-4 focus:ring-[#315b45]/10";
