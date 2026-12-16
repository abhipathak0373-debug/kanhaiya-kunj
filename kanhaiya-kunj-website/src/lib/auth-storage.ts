import { randomBytes, createHash, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";
import process from "node:process";
import { promisify } from "node:util";
import { DatabaseSync } from "node:sqlite";

const scrypt = promisify(scryptCallback);
const sessionCookieName = "kk_guest_session";
const sessionLifetimeSeconds = 60 * 60 * 24 * 7;
const loginAttempts = new Map<string, { count: number; resetAt: number }>();

const databasePath = resolve(process.env.AUTH_DB_PATH || "data/kanhaiya-kunj-auth.sqlite");
mkdirSync(dirname(databasePath), { recursive: true });
const database = new DatabaseSync(databasePath);
database.exec(`
  PRAGMA foreign_keys = ON;
  PRAGMA busy_timeout = 5000;
  CREATE TABLE IF NOT EXISTS guests (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL COLLATE NOCASE UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  );
  CREATE TABLE IF NOT EXISTS guest_sessions (
    token_hash TEXT PRIMARY KEY,
    guest_id TEXT NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
    expires_at INTEGER NOT NULL
  );
  CREATE INDEX IF NOT EXISTS guest_sessions_expiry ON guest_sessions(expires_at);
`);

type Guest = { id: string; name: string; email: string; password_hash: string };
type GuestProfile = { id: string; name: string; email: string };

function json(body: unknown, status = 200, headers: HeadersInit = {}) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

async function readJson(request: Request): Promise<Record<string, unknown> | null> {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 10_000) return null;
  try {
    const raw = await request.text();
    if (Buffer.byteLength(raw, "utf8") > 10_000) return null;
    const data: unknown = JSON.parse(raw);
    return data && typeof data === "object" && !Array.isArray(data) ? data as Record<string, unknown> : null;
  } catch {
    return null;
  }
}

function authCookie(token: string, maxAge: number) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${sessionCookieName}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}

function readCookie(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const prefix = `${sessionCookieName}=`;
  const entry = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
  return entry ? entry.slice(prefix.length) : "";
}

function hasSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (!origin || !host) return true;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

function hashToken(token: string) {
  return createHash("sha256").update(token).digest("hex");
}

async function createSession(guestId: string) {
  const token = randomBytes(32).toString("base64url");
  const now = Date.now();
  const expiresAt = now + sessionLifetimeSeconds * 1000;
  database.prepare("DELETE FROM guest_sessions WHERE expires_at <= ?").run(now);
  database.prepare("INSERT INTO guest_sessions (token_hash, guest_id, expires_at) VALUES (?, ?, ?)")
    .run(hashToken(token), guestId, expiresAt);
  return token;
}

function getGuest(request: Request): GuestProfile | null {
  const token = readCookie(request);
  if (!token) return null;
  const row = database.prepare(`
    SELECT guests.id, guests.name, guests.email
    FROM guest_sessions JOIN guests ON guests.id = guest_sessions.guest_id
    WHERE guest_sessions.token_hash = ? AND guest_sessions.expires_at > ?
  `).get(hashToken(token), Date.now()) as GuestProfile | undefined;
  return row ?? null;
}

function isRateLimited(email: string) {
  const now = Date.now();
  const key = email.toLowerCase();
  const previous = loginAttempts.get(key);
  if (!previous || previous.resetAt <= now) {
    loginAttempts.set(key, { count: 1, resetAt: now + 15 * 60 * 1000 });
    return false;
  }
  previous.count += 1;
  return previous.count > 8;
}

function clearRateLimit(email: string) {
  loginAttempts.delete(email.toLowerCase());
}

async function makePasswordHash(password: string) {
  const salt = randomBytes(16).toString("base64url");
  const derived = await scrypt(password, salt, 64) as Buffer;
  return `scrypt$${salt}$${derived.toString("base64url")}`;
}

async function verifyPassword(password: string, storedHash: string) {
  const [algorithm, salt, encoded] = storedHash.split("$");
  if (algorithm !== "scrypt" || !salt || !encoded) return false;
  const expected = Buffer.from(encoded, "base64url");
  const actual = await scrypt(password, salt, expected.length) as Buffer;
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

export async function handleSignup(request: Request) {
  if (!hasSameOrigin(request)) return json({ message: "Request origin is not allowed." }, 403);
  const input = await readJson(request);
  const name = typeof input?.name === "string" ? input.name.trim() : "";
  const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input?.password === "string" ? input.password : "";
  if (name.length < 2 || name.length > 80) return json({ message: "Enter a name between 2 and 80 characters." }, 400);
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ message: "Enter a valid email address." }, 400);
  if (password.length < 8 || Buffer.byteLength(password, "utf8") > 1024) return json({ message: "Password must be at least 8 characters." }, 400);
  if (input?.acceptedTerms !== true) return json({ message: "Please agree to the Terms of Service and Privacy Policy." }, 400);
  if (isRateLimited(email)) return json({ message: "Too many attempts. Please wait 15 minutes and try again." }, 429);

  const id = randomBytes(16).toString("hex");
  try {
    const passwordHash = await makePasswordHash(password);
    database.prepare("INSERT INTO guests (id, name, email, password_hash, created_at) VALUES (?, ?, ?, ?, ?)")
      .run(id, name, email, passwordHash, Date.now());
  } catch (error) {
    if (error instanceof Error && error.message.includes("UNIQUE constraint failed")) {
      return json({ message: "An account with this email already exists. Sign in instead." }, 409);
    }
    console.error("Guest account creation failed", error);
    return json({ message: "We could not create your account. Please try again." }, 500);
  }

  clearRateLimit(email);
  const token = await createSession(id);
  return json({ user: { id, name, email } }, 201, { "Set-Cookie": authCookie(token, sessionLifetimeSeconds) });
}

export async function handleSignin(request: Request) {
  if (!hasSameOrigin(request)) return json({ message: "Request origin is not allowed." }, 403);
  const input = await readJson(request);
  const email = typeof input?.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input?.password === "string" ? input.password : "";
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password) {
    return json({ message: "Enter your email and password." }, 400);
  }
  if (isRateLimited(email)) return json({ message: "Too many attempts. Please wait 15 minutes and try again." }, 429);
  const guest = database.prepare("SELECT id, name, email, password_hash FROM guests WHERE email = ?")
    .get(email) as Guest | undefined;
  if (!guest || !(await verifyPassword(password, guest.password_hash))) {
    return json({ message: "Email or password is incorrect." }, 401);
  }
  clearRateLimit(email);
  const token = await createSession(guest.id);
  return json({ user: { id: guest.id, name: guest.name, email: guest.email } }, 200, {
    "Set-Cookie": authCookie(token, sessionLifetimeSeconds),
  });
}

export function handleSession(request: Request) {
  const user = getGuest(request);
  return user ? json({ user }) : json({ user: null }, 401);
}

export function handleSignout(request: Request) {
  if (!hasSameOrigin(request)) return json({ message: "Request origin is not allowed." }, 403);
  const token = readCookie(request);
  if (token) database.prepare("DELETE FROM guest_sessions WHERE token_hash = ?").run(hashToken(token));
  return json({ ok: true }, 200, { "Set-Cookie": authCookie("", 0) });
}
