import type { DebugScenario } from "@/types";

/**
 * Debug Desk — scenarios of real production mistakes, framed as questions.
 *
 * Each entry walks the reader through: what they'd see, what they'd try first
 * (often wrong), where to actually look, the real cause, the fix, and the
 * lesson that makes the bug findable next time in 30 seconds instead of 3 hours.
 */
export const scenarios: DebugScenario[] = [
  // ─────────────────────────────────────────────────
  // CORS
  // ─────────────────────────────────────────────────
  {
    id: "cors-blocked-in-browser",
    title: "POST works in Postman but the browser says \"blocked by CORS policy\"",
    category: "CORS",
    severity: "Rookie trap",
    stack: ["Browser", "Any backend"],
    symptoms: [
      "Console error: Access to fetch at '…' from origin '…' has been blocked by CORS policy",
      "Network tab shows the request in red with status (failed)",
      "The exact same URL returns 200 in Postman, curl, and Thunder Client",
      "It worked yesterday — or it works for one teammate but not another",
    ],
    firstInstinct:
      "Change the fetch call on the client. Add `mode: 'no-cors'`, try to set the Origin header manually, or reach for a CORS-proxy npm package. None of these fix it — `no-cors` just makes the response opaque (you can't read it), and browsers forbid setting Origin manually for security.",
    whereToLook: [
      "Open DevTools → Network tab → click the failed request",
      "Inspect the Response Headers — is Access-Control-Allow-Origin present, and does it match your exact origin (including port)?",
      "If the method is PUT/DELETE or you're sending custom headers or credentials, look for an OPTIONS request right before the real one — that's the preflight",
      "If OPTIONS returned 404/405 or is missing, your server has no CORS handler on that route",
    ],
    rootCause:
      "CORS is enforced by the browser, not by the network. curl and Postman don't enforce it because they aren't browsers. Your server must return Access-Control-Allow-Origin with your origin (or a wildcard). The fix always lives on the server.",
    theFix:
      "Add a CORS middleware on the server that echoes your frontend's origin. For credentialed requests (cookies, Authorization with credentials: 'include'), you cannot use `*` — you must echo the exact origin and also set Access-Control-Allow-Credentials: true.",
    codeExample: `// Express
import cors from "cors";

app.use(cors({
  origin: ["https://yourapp.com", "http://localhost:3000"],
  credentials: true,            // required if you send cookies
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Next.js App Router — OPTIONS handler for a custom route
export async function OPTIONS() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "https://yourapp.com",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Allow-Credentials": "true",
    },
  });
}`,
    prevention:
      "When you deploy to a new environment, add its domain to the CORS allowlist in the same PR. Keep a list of allowed origins in one place (env var or config) so you can't forget one. And never ship `origin: '*'` together with credentials — the browser silently rejects that combination.",
    lesson:
      "If curl works but the browser doesn't, it's almost always CORS. The fix lives on the server, never on the client.",
  },

  // ─────────────────────────────────────────────────
  // DNS
  // ─────────────────────────────────────────────────
  {
    id: "dns-not-propagating",
    title: "You updated DNS an hour ago. You see the new site — your teammate still sees the old one",
    category: "DNS",
    severity: "Mid-level",
    stack: ["DNS", "CDN", "Deployment"],
    symptoms: [
      "You pointed an A or CNAME record to a new server / CDN",
      "On your machine the new site loads fine",
      "A colleague (on a different network) still sees the old version",
      "Running `dig yourdomain.com` returns different answers from different machines",
    ],
    firstInstinct:
      "Keep clicking refresh. Clear the browser cache. Try incognito. Blame the CDN. Re-push the deploy. None of these touch DNS — the browser is fine, the CDN is fine, the request just isn't reaching the new server yet.",
    whereToLook: [
      "Check the TTL on the old record before you changed it — that's the upper bound on how long caches will hold onto the old value",
      "Run `dig +short yourdomain.com @8.8.8.8` and `@1.1.1.1` — query public resolvers directly to bypass your local cache",
      "Visit whatsmydns.net to see resolution from ~20 locations worldwide",
      "Flush the local resolver: `ipconfig /flushdns` (Windows), `sudo dscacheutil -flushcache` (macOS), `sudo systemd-resolve --flush-caches` (Linux)",
    ],
    rootCause:
      "DNS records are cached at every layer: your OS, your router, your ISP's resolver, the recursive resolver your teammate's ISP uses. Each cache honours the TTL that was set on the OLD record. If you had TTL=86400 (24h) before the change, some resolvers will serve the old value for a full day after you update it.",
    theFix:
      "Wait. There's no way to force every resolver on the internet to drop its cache. For yourself: flush your OS cache and use 8.8.8.8 or 1.1.1.1 as the DNS server. For your team: tell them to do the same, or wait out the original TTL.",
    codeExample: `# Check what different resolvers think your domain is
dig +short yourdomain.com @8.8.8.8    # Google
dig +short yourdomain.com @1.1.1.1    # Cloudflare
dig +short yourdomain.com             # Your local resolver

# Check the current TTL the record is handing out
dig yourdomain.com | grep -A1 ";; ANSWER SECTION"

# Flush local DNS cache (Windows)
ipconfig /flushdns`,
    prevention:
      "Before any planned DNS change, lower the TTL to 60–300 seconds a day in advance. Make the change. Once stable, raise the TTL back. This window of short TTL means the switch is effectively instant for everyone.",
    lesson:
      "DNS problems are almost never \"DNS is broken\" — they're caching problems with known TTLs. If you know the old TTL, you know exactly when the problem ends.",
  },

  // ─────────────────────────────────────────────────
  // Next.js / SSR
  // ─────────────────────────────────────────────────
  {
    id: "hydration-mismatch",
    title: "Next.js throws \"Text content did not match. Server: 'X' Client: 'Y'\" and the UI flickers",
    category: "Next.js",
    severity: "Mid-level",
    stack: ["Next.js", "React"],
    symptoms: [
      "Red Next.js error overlay: \"Hydration failed because the initial UI does not match\"",
      "Page renders once, then flashes and re-renders a different version",
      "The component works fine in a client-only playground but breaks in the app",
      "The error mentions a specific HTML node — often a date, a theme class, or a random value",
    ],
    firstInstinct:
      "Slap `suppressHydrationWarning` on the component and move on. This silences the warning but doesn't fix the underlying double-render — you still ship slower, and the server HTML is now genuinely wrong for SEO and first paint.",
    whereToLook: [
      "The error message names the exact DOM node — start there. Look at what value is being rendered in that spot",
      "Check if that value depends on: `typeof window`, `localStorage`, `document`, `Date.now()`, `Math.random()`, user timezone, or anything that's only defined in the browser",
      "Check if a parent component reads from a store that's populated client-side only (Zustand with persist, theme from localStorage, etc.)",
      "Check the browser extension list — Grammarly and password managers inject DOM and cause false-positive mismatches",
    ],
    rootCause:
      "Server rendered HTML with value A. Client re-rendered and got value B. React throws away the server HTML and replaces it with the client version — costing you a flash and losing any interaction state that happened in between.",
    theFix:
      "Move browser-only values into useEffect, so the server renders a neutral placeholder and the client fills in after mount. For values you truly need both sides to agree on (theme, auth), read them from cookies on the server so SSR and client start from the same source of truth.",
    codeExample: `// BAD — Date.now() differs between server and client
function LastUpdated() {
  return <span>{new Date().toLocaleTimeString()}</span>;
}

// GOOD — render nothing on server, fill in on client
function LastUpdated() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    setTime(new Date().toLocaleTimeString());
  }, []);
  return <span>{time ?? "—"}</span>;
}

// BETTER (for theme) — read from cookie on server so SSR matches
// middleware sets "theme" cookie; server component reads it
const theme = cookies().get("theme")?.value ?? "dark";
return <html data-theme={theme}>…`,
    prevention:
      "Treat the server render as authoritative. Anything that can only be computed in the browser either waits for useEffect, or gets persisted to a cookie so both sides can read it. Avoid reading `window`/`localStorage` inside the render path.",
    lesson:
      "Hydration mismatches are never random — two renders produced different output. The error tells you exactly where; you just have to ask \"what's different between server and client here?\"",
  },

  // ─────────────────────────────────────────────────
  // Database — N+1
  // ─────────────────────────────────────────────────
  {
    id: "n-plus-one-query",
    title: "Your list endpoint is 80ms locally and 10 seconds in production",
    category: "Database",
    severity: "Senior catch",
    stack: ["Any ORM", "SQL"],
    symptoms: [
      "`/api/posts` returns in 80ms with 20 seed rows; in prod (50k rows) it takes 8–12 seconds",
      "CPU on the database is high but not pegged",
      "The query itself looks simple — a single `findMany` or `SELECT`",
      "Response time grows linearly with the number of rows returned",
    ],
    firstInstinct:
      "Add an index. Add more indexes. Scale the database vertically. Cache the response. None of these help, because the problem isn't that one query is slow — it's that you're running hundreds of them without realising.",
    whereToLook: [
      "Turn on query logging for 5 seconds while hitting the endpoint (Prisma: `log: ['query']`, Django: `django.db.connection.queries`, Rails: dev log)",
      "If you see the same SELECT repeated with different IDs, that's N+1",
      "Count queries per request. A list endpoint should do 1–3 queries, not 200",
      "Look in the controller for `.forEach` or `map` loops where each iteration does a database read",
    ],
    rootCause:
      "You fetched N parent rows with one query, then ran 1 extra query per parent to load its related data — N+1 queries total. In dev N is 20 so it's invisible. In prod N is 5,000 and you just did 5,001 round trips.",
    theFix:
      "Fetch the related data in the same query using a JOIN. In ORMs: `include` (Prisma), `select_related` / `prefetch_related` (Django), `includes` (Rails), `.populate()` (Mongoose). The total query count should collapse to 1 or 2 regardless of list size.",
    codeExample: `// BAD — Prisma, N+1
const posts = await prisma.post.findMany();
for (const post of posts) {
  post.author = await prisma.user.findUnique({ where: { id: post.authorId } });
}
// 1 + N queries

// GOOD — single query with a JOIN
const posts = await prisma.post.findMany({
  include: { author: true },
});
// 1 query, done

// Raw SQL equivalent
SELECT p.*, u.name AS author_name
FROM posts p
JOIN users u ON u.id = p.author_id
ORDER BY p.created_at DESC
LIMIT 50;`,
    prevention:
      "In CI, assert query count for hot endpoints (Prisma has \\$on('query'), Django has assertNumQueries). A list endpoint with 1 item should do the same number of queries as one with 10,000. If that number grows with N, fail the test.",
    lesson:
      "If performance degrades linearly with list size, it's almost always N+1. The dev database is too small to show you — query logs in a realistic environment are.",
  },

  // ─────────────────────────────────────────────────
  // Env / Deploy
  // ─────────────────────────────────────────────────
  {
    id: "env-var-missing-in-prod",
    title: "Code works on your machine, crashes on Vercel with \"TypeError: cannot read property of undefined\"",
    category: "Deploy",
    severity: "Rookie trap",
    stack: ["Vercel", "Netlify", "Next.js", "Any host"],
    symptoms: [
      "Local dev: perfect. Production build: crashes on first request",
      "Error message references a Supabase client, Stripe client, or DB connection returning undefined",
      "Stack trace points to `process.env.SOMETHING` being undefined",
      "It was working until you added a new env var locally but didn't add it in the host dashboard",
    ],
    firstInstinct:
      "Redeploy. Clear the build cache. Check for typos in your .env.local. None of these help if the variable simply doesn't exist in the production environment.",
    whereToLook: [
      "Open the host dashboard (Vercel / Netlify / Railway) → Environment Variables — is the variable there for the right environment (Production vs Preview vs Development)?",
      "For Next.js: client-side vars must be prefixed NEXT_PUBLIC_. Without the prefix, `process.env.X` is undefined in the browser bundle",
      "Run `vercel env ls` or the host equivalent — shows exactly what's set in each environment",
      "Check if the variable is set for \"Production\" but your deployment URL is a preview — preview uses Preview env, not Production",
    ],
    rootCause:
      ".env.local is gitignored and never leaves your machine. The host only knows about variables you explicitly set in its dashboard or via its CLI. In Next.js, any var read client-side also must be prefixed NEXT_PUBLIC_ — otherwise it's stripped from the client bundle at build time.",
    theFix:
      "Add the variable in the host dashboard for every environment that needs it (Production, Preview, Development). Redeploy. For client-side access in Next.js, rename to NEXT_PUBLIC_* and update every usage.",
    codeExample: `# Vercel CLI — check what exists
vercel env ls

# Add to Production
vercel env add SUPABASE_SERVICE_KEY production

# Pull production env to .env.local for parity testing
vercel env pull .env.production.local

# Next.js rules of thumb
# Server-only (API route, server component): any name works
const key = process.env.SUPABASE_SERVICE_KEY;

# Client-accessible (client component, bundled JS): must be prefixed
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;`,
    prevention:
      "Keep an .env.example in the repo listing every variable name (no values). On every new var, update .env.example in the same commit. On deploy, a pre-deploy script or README checklist reminds you to add it to the host. Even better: use a tool like dotenv-linter or t3-env to fail the build when a declared variable is missing.",
    lesson:
      "\"Works locally\" means the problem is in the delta between local and prod. For runtime errors that delta is almost always env vars, Node version, or a file that's in .gitignore.",
  },

  // ─────────────────────────────────────────────────
  // Supabase RLS
  // ─────────────────────────────────────────────────
  {
    id: "supabase-rls-returns-empty",
    title: "Supabase SELECT returns an empty array even though the row definitely exists",
    category: "Database",
    severity: "Mid-level",
    stack: ["Supabase", "PostgreSQL", "RLS"],
    symptoms: [
      "You can see the row in the Supabase Table Editor — it's right there",
      "Your query `from('posts').select()` returns `{ data: [], error: null }`",
      "No error, no warning — just an empty result",
      "The same query run from the SQL Editor (as service role) returns the row",
    ],
    firstInstinct:
      "Assume the data isn't there. Re-insert it. Double-check the table name. Re-check the column filter. All of those would fail loudly — empty-with-no-error is a very specific signal.",
    whereToLook: [
      "Check if RLS is enabled on the table (Dashboard → Authentication → Policies)",
      "List the SELECT policies — is there a USING clause that evaluates to true for the current user?",
      "Inspect auth.uid() in the query context — are you actually authenticated? Using the service role key, the anon key with no session, or a user token?",
      "If you're server-side in Next.js, make sure you used the server client that reads cookies, not the anon client that has no session",
    ],
    rootCause:
      "RLS is on, but no policy allows the current user (or anon) to SELECT this row. Postgres filters the row out silently — an empty result is the correct behaviour, not a bug. Service role bypasses RLS, which is why the SQL Editor sees it.",
    theFix:
      "Either add a SELECT policy that matches your use case (e.g., `auth.uid() = user_id` for \"users can read their own rows\"), or ensure the request is made with a valid user session. Use service role keys only on trusted servers, never in the browser.",
    codeExample: `-- Typical \"users read their own rows\" policy
create policy "Users can read own posts"
  on posts for select
  using ( auth.uid() = user_id );

-- Public read
create policy "Anyone can read published posts"
  on posts for select
  using ( is_published = true );

-- Debug — check what your current token sees
select auth.uid();        -- null? you're anon, not signed in
select auth.role();       -- 'authenticated', 'anon', or 'service_role'

// Next.js server component — correct client
import { createClient } from "@/lib/supabase-server";
const supabase = createClient();                 // reads cookies
const { data } = await supabase.from("posts").select();`,
    prevention:
      "Enable RLS on every table from day one and write a policy immediately — don't leave a table open \"for now\". Test your queries as an authenticated user from the app, not only from the SQL Editor (which runs as service role and bypasses RLS).",
    lesson:
      "In Postgres with RLS, \"empty and no error\" means \"no policy allows you to see this\". Service role is a superpower — if it works there and nowhere else, it's an RLS policy, not a query bug.",
  },

  // ─────────────────────────────────────────────────
  // HTTPS / Mixed Content
  // ─────────────────────────────────────────────────
  {
    id: "mixed-content-blocked",
    title: "Images and scripts 404 in production but work perfectly on localhost",
    category: "Browser",
    severity: "Rookie trap",
    stack: ["HTTPS", "Browser", "Any frontend"],
    symptoms: [
      "Console: \"Mixed Content: The page at 'https://…' was loaded over HTTPS, but requested an insecure resource 'http://…'. This request has been blocked\"",
      "Certain assets — often an old image CDN, a legacy tracking script, or an analytics pixel — don't load",
      "Everything works on http://localhost:3000 because mixed-content rules don't apply to localhost",
      "The broken asset URL starts with http:// while the page is https://",
    ],
    firstInstinct:
      "Blame the CDN. Redeploy. Hard-refresh. Disable ad-blockers. The browser already told you what's wrong in plain text — it blocked an HTTP request on an HTTPS page.",
    whereToLook: [
      "Console → filter by \"Mixed Content\" — each blocked URL is listed",
      "Search your codebase for `http://` (not `https://`) — hard-coded insecure URLs are the usual culprit",
      "Check environment variables — a NEXT_PUBLIC_API_URL=http://… will leak into the client bundle",
      "Check third-party scripts — some older analytics and embed codes still hand out http:// by default",
    ],
    rootCause:
      "Modern browsers block any sub-request that is HTTP when the page is HTTPS, because a man-in-the-middle could tamper with the insecure resource and compromise the whole page. The page's security level is only as strong as its weakest request.",
    theFix:
      "Change every hard-coded http:// to https://. For URLs you can't control, use a protocol-relative URL (//example.com/asset.js) so it inherits the page's scheme — though prefer explicit https:// where possible. If a third-party service truly has no HTTPS endpoint in 2026, replace the service.",
    codeExample: `// BAD — will break on HTTPS pages
<img src="http://images.example.com/logo.png" />
<script src="http://analytics.example.com/tracker.js"></script>

// GOOD — explicit HTTPS
<img src="https://images.example.com/logo.png" />

// If you really must inherit the page scheme
<img src="//images.example.com/logo.png" />

# One-shot audit across the repo
grep -rn "http://" src/ --include="*.{ts,tsx,js,jsx}"`,
    prevention:
      "Add a CSP header with `upgrade-insecure-requests` — browsers will auto-upgrade http:// subrequests to https:// where the server supports it, so one stray reference doesn't break the page. Lint rules like `no-http-urls` will catch it at PR time.",
    lesson:
      "The browser's security model doesn't trust a partially-secure page. One http:// asset on an https:// page is a blocked asset, not a warning.",
  },

  // ─────────────────────────────────────────────────
  // Node — Memory leak
  // ─────────────────────────────────────────────────
  {
    id: "node-memory-leak",
    title: "PM2 keeps restarting your Node process every few hours — RSS climbs forever",
    category: "Performance",
    severity: "Senior catch",
    stack: ["Node.js", "Any long-running server"],
    symptoms: [
      "Memory usage (RSS) climbs steadily over hours and never comes back down",
      "PM2 / Kubernetes kills the process once it hits the memory limit, then starts it again",
      "Response times creep up before each restart — GC pauses getting longer",
      "Restarts are regular, which initially looks like \"healthy\" — it isn't",
    ],
    firstInstinct:
      "Raise the memory limit. Add more replicas. Ignore it because PM2 is \"handling it\". This masks the leak but doesn't fix it — eventually the restart interval shrinks to minutes and the app is effectively down.",
    whereToLook: [
      "Run the app locally with `--inspect` and attach Chrome DevTools → Memory tab",
      "Take a heap snapshot. Hit the app with realistic load for 2–3 minutes. Take another snapshot. Use \"Comparison\" view — look at Retained Size column",
      "Sort by Size Delta — the objects that grew the most without being freed are the leak",
      "Common culprits: forgotten `setInterval` without `clearInterval`, event listeners added on every request without removal, a module-level Map or array that's appended to forever, closures holding large objects",
    ],
    rootCause:
      "Something is holding a reference to memory that's no longer needed, so the garbage collector can't free it. Often it's a module-level cache that grows without bound, or long-lived objects capturing short-lived ones via closure.",
    theFix:
      "Remove the reference, or bound it. Swap unbounded Maps for an LRU cache. Remove event listeners when the emitter shuts down. Clear intervals on module teardown. Avoid module-scope mutable state unless you're sure it's bounded.",
    codeExample: `// BAD — unbounded module-level cache
const cache = new Map();
export function lookup(key: string) {
  if (!cache.has(key)) cache.set(key, expensiveFetch(key));
  return cache.get(key);
}
// Every unique key sticks around forever

// GOOD — LRU with a hard cap
import { LRUCache } from "lru-cache";
const cache = new LRUCache<string, Value>({ max: 1000, ttl: 60_000 });

// BAD — listener added per request, never removed
app.get("/stream", (req, res) => {
  emitter.on("tick", (data) => res.write(data));  // accumulates
});

// GOOD — remove on close
app.get("/stream", (req, res) => {
  const handler = (data: unknown) => res.write(String(data));
  emitter.on("tick", handler);
  req.on("close", () => emitter.off("tick", handler));
});`,
    prevention:
      "Track RSS over time with a metric (Prometheus, Grafana, or even just `process.memoryUsage()` logged every minute). A healthy server has RSS that oscillates within a band after warm-up, never a monotonic climb. Alert when the 1-hour trend is strictly upward.",
    lesson:
      "A chart of RSS climbing in a straight line IS the diagnosis — you don't have to guess what's wrong, only where. Heap snapshots before and after load isolate the growing object class in minutes.",
  },

  // ─────────────────────────────────────────────────
  // Auth — SameSite cookies
  // ─────────────────────────────────────────────────
  {
    id: "cookie-samesite-none",
    title: "Login works locally but the session cookie disappears on Safari in production",
    category: "Auth",
    severity: "Mid-level",
    stack: ["Cookies", "Safari", "Cross-site", "OAuth"],
    symptoms: [
      "User logs in successfully (200 response, cookie shows in Network tab)",
      "Next request has no cookie — user is \"logged out\" instantly",
      "Chrome works, Safari and some mobile browsers don't",
      "Your API is on api.yourapp.com, your frontend is on yourapp.com, or you're using an OAuth provider that redirects across domains",
    ],
    firstInstinct:
      "Check CORS. Check the login endpoint. Check the JWT. All of those are fine — the cookie IS being set, it's just not being sent back on the next request because Safari's SameSite default silently drops it.",
    whereToLook: [
      "DevTools → Application → Cookies — is the cookie there after login?",
      "Inspect the cookie's attributes: SameSite, Secure, Domain, Path",
      "If SameSite is Lax or missing, and your frontend + API are on different sites (api.x.com vs x.com counts as cross-site for cookies), the browser won't send it on cross-site fetches",
      "Safari treats SameSite=None without Secure as invalid and drops the cookie silently",
    ],
    rootCause:
      "Browsers default SameSite to Lax, which prevents the cookie from being sent on cross-site requests like fetch() from a different origin. To send a cookie cross-site, you must explicitly set SameSite=None, AND the cookie must be Secure (HTTPS), AND the fetch must use `credentials: 'include'`, AND the server must respond with `Access-Control-Allow-Credentials: true` and an exact origin (not `*`).",
    theFix:
      "Set the cookie with SameSite=None; Secure on the server, include credentials on the client fetch, and echo the exact origin in the CORS response. All four have to be right — missing any one silently breaks the flow.",
    codeExample: `// Server — set the cookie (Express)
res.cookie("session", token, {
  httpOnly: true,
  secure: true,              // required for SameSite=None
  sameSite: "none",          // allow cross-site
  domain: ".yourapp.com",    // leading dot to include subdomains
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

// Client — must include credentials
const res = await fetch("https://api.yourapp.com/me", {
  credentials: "include",
});

// Server CORS — must echo origin and allow credentials
app.use(cors({
  origin: "https://yourapp.com",     // NOT "*"
  credentials: true,
}));`,
    prevention:
      "If your frontend and API are on the same root domain, use a subdomain setup (api.yourapp.com, app.yourapp.com) with `domain: .yourapp.com` on the cookie — SameSite=Lax is fine and cookies \"just work\". Cross-site cookies are a last resort.",
    lesson:
      "Cross-site cookies fail silently. If the Set-Cookie arrives but isn't sent back, walk the SameSite + Secure + credentials + CORS chain — exactly one of the four will be wrong.",
  },

  // ─────────────────────────────────────────────────
  // Auth — JWT expiry
  // ─────────────────────────────────────────────────
  {
    id: "jwt-expires-mid-session",
    title: "A user logged in yesterday. Today, mid-click, every request returns 401",
    category: "Auth",
    severity: "Mid-level",
    stack: ["JWT", "Any auth"],
    symptoms: [
      "App was working. User clicks a button. Every subsequent request is 401",
      "Sometimes the refresh button fixes it, sometimes it kicks them to the login screen",
      "Affects users who left a tab open overnight",
      "Server logs show \"jwt expired\" or \"invalid token\" on all 401s",
    ],
    firstInstinct:
      "Extend the JWT expiry to 30 days. This is the classic wrong fix — long-lived tokens can't be revoked, so if one is stolen the attacker has 30 days of access, and you've just traded a UX bug for a security hole.",
    whereToLook: [
      "Decode the token at jwt.io — check the `exp` claim. Is it a reasonable lifespan (15m–1h for access tokens)?",
      "Check if you have a refresh token flow at all. If the only token is a 24h access token, there's no recovery path once it expires",
      "Check your client code: on a 401 response, does it attempt a refresh and retry, or just propagate the error to the user?",
      "Check for clock skew between auth server and API server (`exp` is evaluated against system time on the verifier)",
    ],
    rootCause:
      "You're treating one token as both an access token (sent with every request) and a session (lives for days). Those are different concerns. Access tokens should be short-lived so they're useless if stolen; session lifetime belongs on a refresh token (or server-side session) that exchanges for a new access token.",
    theFix:
      "Issue a short-lived access token (15 minutes) and a long-lived refresh token (stored httpOnly, rotated on use). On a 401, the client hits the refresh endpoint to get a new access token, retries the request, and the user sees nothing. If the refresh itself fails, THEN send them to login.",
    codeExample: `// Client — fetch wrapper with auto-refresh
async function apiFetch(url: string, options: RequestInit = {}) {
  let res = await fetch(url, { ...options, credentials: "include" });

  if (res.status === 401) {
    const refreshed = await fetch("/api/auth/refresh", {
      method: "POST",
      credentials: "include",
    });
    if (!refreshed.ok) {
      window.location.href = "/auth/login";
      return res;
    }
    res = await fetch(url, { ...options, credentials: "include" });
  }

  return res;
}

// Server — issue both tokens
const accessToken = jwt.sign({ sub: userId }, ACCESS_SECRET, { expiresIn: "15m" });
const refreshToken = jwt.sign({ sub: userId, jti }, REFRESH_SECRET, { expiresIn: "7d" });
// Store refreshToken's jti in DB so you can revoke it`,
    prevention:
      "Never put authorisation in a single long-lived token. Access tokens 15 minutes. Refresh tokens rotated on use and revocable. Log the user out server-side when they log out client-side by invalidating the refresh token's jti.",
    lesson:
      "\"Make the token longer\" is almost always the wrong fix. The right fix is a two-token flow so expiry is invisible to the user but still short enough to be safe.",
  },

  // ─────────────────────────────────────────────────
  // Stripe webhooks
  // ─────────────────────────────────────────────────
  {
    id: "stripe-webhook-signature-fails",
    title: "Stripe webhooks return 400 \"No signatures found matching\" — but the secret is correct",
    category: "Webhooks",
    severity: "Mid-level",
    stack: ["Stripe", "Express", "Next.js"],
    symptoms: [
      "Stripe Dashboard → Webhooks shows all attempts failing with 400",
      "Error message: \"No signatures found matching the expected signature for payload\"",
      "You've triple-checked the webhook secret — it's exactly what Stripe shows you",
      "Manual verification with a copy-pasted payload works in a Node REPL, but not in your live handler",
    ],
    firstInstinct:
      "Regenerate the webhook secret. Rotate it in env vars and redeploy. Same error. Suspect a Stripe bug. None of these fix it — your server is parsing the request body to JSON before you verify it, which mutates the exact bytes Stripe signed.",
    whereToLook: [
      "Check the order of middleware in your server setup — is `express.json()` or `bodyParser.json()` running before your Stripe route?",
      "In Next.js App Router route handlers, check that you're reading the raw body (`await req.text()`) and NOT calling `req.json()`",
      "Log `typeof req.body` inside the handler — if it's `object`, the body was parsed. You need a Buffer or string of the exact unmodified bytes",
      "For Express, the Stripe route needs `express.raw({ type: 'application/json' })` — not the default JSON parser",
    ],
    rootCause:
      "Stripe signs the exact byte-for-byte request body. Any middleware that parses JSON to an object and re-serialises it changes whitespace, key order, or escaping — the signature no longer matches. Signature verification requires the raw bytes Stripe saw when it signed.",
    theFix:
      "Apply raw-body middleware only to the Stripe webhook path, or read the raw body yourself in the handler before any parser touches it. Verify the signature against the raw bytes, THEN parse to JSON for business logic.",
    codeExample: `// Express — apply raw parser ONLY to the webhook route
import express from "express";
import Stripe from "stripe";

const app = express();
const stripe = new Stripe(process.env.STRIPE_SECRET!);

// Raw body for Stripe, JSON for everything else
app.post(
  "/webhooks/stripe",
  express.raw({ type: "application/json" }),
  (req, res) => {
    const sig = req.headers["stripe-signature"]!;
    try {
      const event = stripe.webhooks.constructEvent(
        req.body,                      // Buffer of exact bytes
        sig,
        process.env.STRIPE_WEBHOOK_SECRET!
      );
      // handle event...
      res.json({ received: true });
    } catch (err) {
      res.status(400).send(\`Webhook error: \${(err as Error).message}\`);
    }
  }
);

app.use(express.json());              // everything else

// Next.js App Router — app/api/webhooks/stripe/route.ts
export async function POST(req: Request) {
  const body = await req.text();       // RAW text, not .json()
  const sig = req.headers.get("stripe-signature")!;
  const event = stripe.webhooks.constructEvent(body, sig, SECRET);
  // ...
}`,
    prevention:
      "Name the webhook route something obvious like /webhooks/* and apply raw body middleware there exclusively. Write an integration test that sends a real Stripe-signed fixture payload — it'll catch the moment anyone adds a global JSON parser upstream.",
    lesson:
      "Signature verification is byte-exact. If a framework or middleware touches the body before you verify, the signature will never match — the fix is always about preserving the raw request, never about the secret.",
  },

  // ─────────────────────────────────────────────────
  // Timezones
  // ─────────────────────────────────────────────────
  {
    id: "timezone-off-by-one-day",
    title: "Users report their birthday is showing one day earlier than they entered it",
    category: "Dates",
    severity: "Mid-level",
    stack: ["Any backend", "Any frontend"],
    symptoms: [
      "User picks \"1995-03-15\" in a date picker; your DB shows \"1995-03-14T22:00:00Z\"",
      "UI displays March 14 for users west of UTC, March 15 for users at UTC or east",
      "Works perfectly for you (you're probably near UTC) — bug reports only from US users",
      "The \"fix\" keeps flipping — correct for one group, wrong for another",
    ],
    firstInstinct:
      "Add a .setHours(12, 0, 0) hack to push the time into the middle of the day. Subtract getTimezoneOffset(). These hide the bug for SOME users while breaking it for others — you're fighting the symptom, not the cause.",
    whereToLook: [
      "Inspect what the date picker actually submits — is it \"1995-03-15\" (just a date) or \"1995-03-15T00:00:00.000Z\" (a full UTC timestamp)?",
      "Check the database column type — is it `timestamp` / `DATETIME` (a moment in time) or `date` (a calendar date with no time)?",
      "Log `new Date(\"1995-03-15\").toISOString()` — in a UTC+0 environment it's the 15th; in America/Los_Angeles that same string is the 14th at 16:00 UTC",
      "Check the server's timezone — `date` command in the container. AWS Lambda, most containers, and Vercel default to UTC; dev machines are local time",
    ],
    rootCause:
      "You're using a timestamp (moment in time) to represent a calendar concept (a date that is the same in every timezone). \"1995-03-15\" parsed as a Date in JavaScript becomes midnight UTC — in Los Angeles, that's 4 PM on the 14th. The database stored the moment correctly, but \"the 14th\" is the wrong representation for a birthday.",
    theFix:
      "For calendar dates (birthdays, due dates, holidays) use a DATE column and pass the string \"YYYY-MM-DD\" — no time, no zone. For actual events that happen at a specific moment (meetings, shipments) use timestamptz and always store UTC. The type you pick communicates the meaning.",
    codeExample: `-- Postgres — pick the right type
-- Calendar date, same for all users
create table users ( birthday date );

-- Moment in time
create table events ( starts_at timestamptz );

// Birthday — treat as pure string, never convert
const birthday = "1995-03-15";     // stays "1995-03-15" through DB and back

// Event — store UTC, render with timezone intent
const startsAt = new Date().toISOString();   // "2026-04-23T18:30:00.000Z"
// On render: show in user's timezone
new Intl.DateTimeFormat("en-US", {
  timeZone: user.timezone,
  dateStyle: "long",
  timeStyle: "short",
}).format(new Date(event.startsAt));`,
    prevention:
      "When modelling a field, ask out loud: \"is this a moment, or a calendar date?\" Moments → timestamptz, always UTC. Dates → date, never a Date object. Ban `new Date(\"YYYY-MM-DD\")` in the codebase — it's the bridge that silently converts calendar to moment.",
    lesson:
      "A Date in JavaScript is a moment, not a calendar day. Any time you see an off-by-one-day bug, someone crossed that boundary without noticing.",
  },

  // ─────────────────────────────────────────────────
  // Docker architecture mismatch
  // ─────────────────────────────────────────────────
  {
    id: "docker-arch-mismatch",
    title: "Docker image works on your M-series Mac, crashes in prod with \"exec format error\"",
    category: "Deploy",
    severity: "Mid-level",
    stack: ["Docker", "Apple Silicon", "Linux"],
    symptoms: [
      "Image builds and runs perfectly on your Mac",
      "Same image on AWS / Railway / Fly.io: \"exec /app/server: exec format error\" on startup",
      "Or the container starts but every native module (sharp, bcrypt, prisma query engine) throws \"invalid ELF header\"",
      "Your laptop is an M1/M2/M3 Mac — your production runs on linux/amd64",
    ],
    firstInstinct:
      "Rebuild the image. Try a different base image. Update every dependency. None of these address the actual issue: you built an arm64 image and tried to run it on amd64 hardware. The binary format is fundamentally different.",
    whereToLook: [
      "Inspect the image platform: `docker image inspect <image> | grep Architecture` — arm64 or amd64?",
      "`docker manifest inspect <image>` — does the remote image list both architectures, or just one?",
      "Check your Dockerfile base image tag — `node:20` is multi-arch, but `node:20@sha256:...` pins to a single arch",
      "Check your CI build platform — a Mac GitHub Actions runner default-builds arm64; a Linux runner builds amd64",
    ],
    rootCause:
      "Docker images are architecture-specific. An arm64 (M-series Mac) binary cannot run on amd64 (typical cloud Linux host) and vice versa. When you `docker build` on an M-Mac without specifying a platform, it builds arm64 by default. Pushing that to a registry and pulling it on an amd64 host produces a \"wrong architecture\" error at exec time.",
    theFix:
      "Explicitly build for the target platform — or publish a multi-arch manifest. For CI, use `docker buildx build --platform linux/amd64,linux/arm64 --push`. For local testing of a prod image, `--platform linux/amd64` and accept the emulation slowness.",
    codeExample: `# Build for your deploy target explicitly
docker buildx build \\
  --platform linux/amd64 \\
  -t ghcr.io/you/app:latest \\
  --push .

# Build a multi-arch manifest (runs natively on both)
docker buildx build \\
  --platform linux/amd64,linux/arm64 \\
  -t ghcr.io/you/app:latest \\
  --push .

# Verify before you push
docker manifest inspect ghcr.io/you/app:latest

# Run a prod-arch image locally on a Mac (emulated, slow)
docker run --platform linux/amd64 -p 3000:3000 your-image`,
    prevention:
      "Build images in CI, not on developer laptops — CI runners are amd64 and match production. If you MUST build locally, default to `docker buildx` with `--platform linux/amd64` and never `docker build` bare. In your Dockerfile, use multi-arch base images (official `node`, `python`, `alpine` all are).",
    lesson:
      "A container is portable, but a binary inside it is not. \"Exec format error\" is never about the code — it's always about architecture, and the fix is always to rebuild for the right platform.",
  },

  // ─────────────────────────────────────────────────
  // DB connection pool
  // ─────────────────────────────────────────────────
  {
    id: "connection-pool-exhausted",
    title: "Vercel function works in dev, times out in prod with \"too many connections\"",
    category: "Database",
    severity: "Senior catch",
    stack: ["Serverless", "Vercel", "Postgres", "Prisma"],
    symptoms: [
      "Under light traffic everything is fine",
      "Traffic spike → requests pile up, then 504s",
      "Postgres log: \"FATAL: sorry, too many clients already\" or \"remaining connection slots are reserved\"",
      "Database CPU is low — it's not overloaded, it's just not accepting new connections",
    ],
    firstInstinct:
      "Upgrade the database plan for more connections. Increase the pool size on the client. Both make the problem worse — more connections per instance × more instances = instant exhaustion on the next spike.",
    whereToLook: [
      "Check `SELECT count(*) FROM pg_stat_activity;` during the incident — is it near `max_connections`?",
      "Inspect `SELECT state, count(*) FROM pg_stat_activity GROUP BY state;` — lots of `idle` connections means functions are holding connections they're not using",
      "Count your serverless instances at peak × connections-per-instance. If that number exceeds max_connections, you've found it",
      "Check whether you're creating a new Prisma/pg client per request or reusing one. Either is wrong at scale without a proxy",
    ],
    rootCause:
      "Traditional connection pools assume a single long-lived process. Serverless platforms spin up dozens or hundreds of short-lived instances under load. Each opens its own pool, so your 100 max_connections runs out instantly. Plus each cold start opens a TCP+TLS connection, which takes time and adds latency.",
    theFix:
      "Put a connection pooler between your functions and Postgres — PgBouncer, Supabase Pooler, Neon's built-in pooler, or Prisma Data Proxy. Your many serverless instances share a small set of real database connections. Each function opens a cheap client to the pooler, not the DB.",
    codeExample: `# Instead of connecting directly:
DATABASE_URL="postgresql://user:pass@db.example.com:5432/app"

# Point at a pooler with transaction-mode pooling:
DATABASE_URL="postgresql://user:pass@pooler.example.com:6543/app?pgbouncer=true"
DIRECT_URL="postgresql://user:pass@db.example.com:5432/app"  # for migrations

// Prisma — uses pooler at runtime, direct for migrations
// schema.prisma
datasource db {
  provider  = "postgresql"
  url       = env("DATABASE_URL")     // pooler
  directUrl = env("DIRECT_URL")       // migrations
}

// Singleton client in serverless — critical
import { PrismaClient } from "@prisma/client";
const globalForPrisma = global as unknown as { prisma?: PrismaClient };
export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;`,
    prevention:
      "Treat \"serverless + direct DB connection\" as an anti-pattern. Always route through a pooler in transaction mode. Monitor `pg_stat_activity` count as a first-class metric — if it ever approaches max_connections, page someone.",
    lesson:
      "Serverless multiplies everything, including connections. A pool sized for one server is a disaster for a hundred. The pooler isn't an optimisation — it's the architecture.",
  },

  // ─────────────────────────────────────────────────
  // Secret leaked in git
  // ─────────────────────────────────────────────────
  {
    id: "secret-committed-to-git",
    title: "You committed .env and GitHub's email says \"we detected a secret in your repo\"",
    category: "Security",
    severity: "Rookie trap",
    stack: ["Git", "GitHub", "Any stack"],
    symptoms: [
      "GitHub sends a secret-scanning alert within minutes of the push",
      "Your .env file is visible in the repo's file tree",
      "Or your Supabase service_role key is inside src/lib/supabase.ts as a string literal",
      "You deleted the file and pushed again — but `git log -p` still shows the secret in history",
    ],
    firstInstinct:
      "`git rm .env` then commit. The file vanishes from the working tree, but `git log` still contains every version ever committed. Anyone who cloned the repo — or any automated bot scraping GitHub — already has the secret.",
    whereToLook: [
      "`git log -p -- .env` — every historical version of the file is right there",
      "Search all branches: `git log --all -p -S \"sk_live\"` (or whatever prefix your secret has)",
      "Check if the repo is public, or ever was public. If yes, assume the secret is compromised — don't wait for proof",
      "Check if the secret was used in CI runs, serverless deploys, or anywhere a log was captured — those logs are also leaks",
    ],
    rootCause:
      "Git is designed to remember everything. Deleting a file in a new commit only adds a deletion commit on top — the blob object with the secret still exists in the history, reachable from every prior commit.",
    theFix:
      "Step 1: rotate the secret RIGHT NOW. Generate a new one in the provider dashboard, invalidate the old one. Step 2: remove it from history with `git filter-repo` or BFG Repo-Cleaner, force-push, and make everyone re-clone. Step 3: add .env to .gitignore and verify.",
    codeExample: `# Step 1 — rotate first. Old secret is already compromised.
# Supabase / Stripe / AWS / OpenAI — each has a dashboard to roll keys.

# Step 2 — scrub history (BFG is the simplest)
git clone --mirror https://github.com/you/repo.git
bfg --delete-files .env repo.git
cd repo.git
git reflog expire --expire=now --all
git gc --prune=now --aggressive
git push --force

# Step 3 — .gitignore prevents the next time
echo ".env" >> .gitignore
echo ".env.*" >> .gitignore
echo "!.env.example" >> .gitignore
git add .gitignore
git commit -m "chore: ignore env files"

# Step 4 — local hook that refuses secrets (gitleaks, pre-commit)
pre-commit install
# .pre-commit-config.yaml runs gitleaks on every commit`,
    prevention:
      "Start every project with .env in .gitignore, and keep a .env.example committed. Install gitleaks or husky+lint-staged to scan for known secret patterns pre-commit. Enable GitHub's secret scanning + push protection at the org level — it refuses pushes containing known token formats.",
    lesson:
      "The secret is leaked the moment it hits `git add`. Rotate first, clean history second — in that order. History rewriting is recoverable; a leaked production key is not.",
  },

  // ─────────────────────────────────────────────────
  // Infinite redirect loop
  // ─────────────────────────────────────────────────
  {
    id: "infinite-redirect-loop",
    title: "Browser shows \"ERR_TOO_MANY_REDIRECTS\" after you put Cloudflare in front of your app",
    category: "Deploy",
    severity: "Mid-level",
    stack: ["Cloudflare", "Reverse proxy", "Node"],
    symptoms: [
      "App works fine on the origin server directly",
      "Add Cloudflare (or any CDN/proxy) → infinite redirects",
      "Browser devtools Network tab shows 30+ requests, each a 301/302 redirect to the same URL",
      "Curl with `-L --max-redirs 1` shows the redirect target is literally the same URL",
    ],
    firstInstinct:
      "Toggle Cloudflare SSL mode. Flush DNS. Clear cache. Disable the redirect rule. Each change temporarily breaks differently — the real cause is a proxy telling your app \"this is HTTP\" while your app insists \"redirect HTTP to HTTPS\".",
    whereToLook: [
      "Check Cloudflare SSL/TLS mode — if it's \"Flexible\", Cloudflare talks HTTPS to the browser but HTTP to your origin. Your origin sees HTTP, redirects to HTTPS, Cloudflare rewrites it to HTTP again...",
      "In your app, look for middleware that redirects HTTP → HTTPS. Express: `req.secure`. Next.js: headers('x-forwarded-proto')",
      "Log `req.headers['x-forwarded-proto']` on the origin — when behind a proxy, this header tells you the original scheme",
      "Check if your framework is set to `trust proxy` / `trustHost` — without it, it doesn't know to trust the forwarded headers",
    ],
    rootCause:
      "Two systems each think the request is HTTP and each tries to redirect to HTTPS. Cloudflare terminates TLS and calls your origin over HTTP. Your app sees HTTP and redirects to HTTPS. Cloudflare receives the redirect, rewrites back to HTTP for its next origin hop, and the cycle repeats.",
    theFix:
      "Set Cloudflare SSL mode to \"Full\" (or \"Full (strict)\" with a valid origin cert) — then Cloudflare talks HTTPS to your origin and there's no ambiguity. Tell your app to trust `X-Forwarded-Proto` so it understands the connection is already HTTPS even when the direct socket is HTTP.",
    codeExample: `// Express — trust the proxy headers
app.set("trust proxy", 1);

app.use((req, res, next) => {
  if (req.secure) return next();         // already HTTPS (via X-Forwarded-Proto)
  res.redirect(\`https://\${req.headers.host}\${req.url}\`);
});

// Next.js — no redirect middleware needed if hosted on Vercel.
// If you do redirect, read the header directly:
import { headers } from "next/headers";
const proto = (await headers()).get("x-forwarded-proto");
if (proto !== "https") { /* redirect */ }

# Cloudflare:
# SSL/TLS → Overview → set encryption mode to "Full (strict)"
# Install an Origin Certificate on your server for free with Cloudflare.`,
    prevention:
      "Always set Cloudflare to Full or Full (strict) unless you have a specific reason. Tell every framework about the proxy (trust proxy = true). Test the HTTPS redirect via curl with -L before flipping DNS — `curl -IL http://yourdomain.com` should end in one redirect to HTTPS, not a loop.",
    lesson:
      "Infinite redirects behind a proxy are always a scheme mismatch. One side thinks it's HTTP, the other thinks it's HTTPS, and they argue forever. Trust the forwarded headers; end the argument.",
  },

  // ─────────────────────────────────────────────────
  // React infinite re-render
  // ─────────────────────────────────────────────────
  {
    id: "useeffect-infinite-loop",
    title: "Your React component triggers a network request 10,000 times in a few seconds",
    category: "React",
    severity: "Rookie trap",
    stack: ["React", "useEffect"],
    symptoms: [
      "Browser slows to a crawl. Fans spin up",
      "Network tab: the same request to /api/whatever, repeated nonstop",
      "React DevTools shows the component re-rendering constantly",
      "Sometimes the backend crashes first — hundreds of requests per second from one tab",
    ],
    firstInstinct:
      "Remove the dependency array. Add a ref to \"block\" the second call. Wrap everything in useCallback without thinking. Each of these either hides or worsens the loop — the real issue is that a value in your deps array is a NEW reference on every render.",
    whereToLook: [
      "Find the useEffect that triggers the fetch. Look at its dependency array",
      "For each dep, is it a primitive (string, number, boolean) or an object/array/function?",
      "Objects and arrays literal-declared in the component body are new every render — `{ a: 1 }` !== `{ a: 1 }`. An object in deps means \"run this effect every render\"",
      "Inline functions (arrow functions in JSX, functions defined in the body) are also new every render",
    ],
    rootCause:
      "A dependency of the effect is a reference (object, array, function) that's recreated on every render. React compares deps by Object.is — two objects with the same shape are not equal, so the effect re-runs. The effect updates state, triggering a re-render, creating a new reference, running the effect again.",
    theFix:
      "Make dependencies stable: primitives if possible, useMemo for objects/arrays, useCallback for functions, or better — move the object construction out of the render path entirely.",
    codeExample: `// BAD — options is a new object every render
function Users({ orgId }: { orgId: string }) {
  const [users, setUsers] = useState([]);
  const options = { headers: { "x-org": orgId } };   // new every render

  useEffect(() => {
    fetch("/api/users", options).then(r => r.json()).then(setUsers);
  }, [options]);                                     // ← infinite loop
  // ...
}

// GOOD — depend on the primitive
useEffect(() => {
  fetch("/api/users", { headers: { "x-org": orgId } })
    .then(r => r.json())
    .then(setUsers);
}, [orgId]);                                         // ← stable

// If you truly need the object, memoise it
const options = useMemo(
  () => ({ headers: { "x-org": orgId } }),
  [orgId]
);`,
    prevention:
      "Enable the `react-hooks/exhaustive-deps` ESLint rule. When it complains, don't silence it with a comment — fix the dependency. Prefer depending on the primitives inside an object over the object itself.",
    lesson:
      "React re-renders on state change; effects re-run when deps change by reference. If an object is declared in render and used in deps, the effect runs forever. Deps should almost always be primitives.",
  },

  // ─────────────────────────────────────────────────
  // CLS
  // ─────────────────────────────────────────────────
  {
    id: "layout-shift-cls",
    title: "User clicks a button, but something else loads in and now they clicked an ad",
    category: "Performance",
    severity: "Mid-level",
    stack: ["HTML", "Images", "Web Vitals"],
    symptoms: [
      "Lighthouse flags CLS (Cumulative Layout Shift) as poor (> 0.1)",
      "Page content visibly jumps as images, fonts, or ads finish loading",
      "Users complain they clicked the wrong button — usually after something loaded above the fold",
      "Feels worst on slow 3G or cold cache",
    ],
    firstInstinct:
      "Add `min-height` everywhere. Hide content until it's loaded. Delay rendering until everything is fetched. Each of these hurts perceived performance to hide one bug — users now see a blank page longer.",
    whereToLook: [
      "Lighthouse → Performance → \"Avoid large layout shifts\" — it lists the exact DOM elements that shifted and when",
      "Chrome DevTools → Performance tab → record a reload → look for \"Layout Shift\" entries. Each has a screenshot of the before/after",
      "Inspect every `<img>` — does it have `width` and `height` attributes? Without them, the browser reserves 0px until the image loads, then pushes everything down",
      "Check font loading — \"flash of unstyled text\" with different metrics swaps can cause shifts; `font-display: optional` or `size-adjust` prevents it",
    ],
    rootCause:
      "The browser renders the page before all resources (images, fonts, late-mounting components) have loaded. When they arrive, they take up space they didn't previously reserve, pushing everything else down. The user's click intent is mapped to the wrong element at the moment of the shift.",
    theFix:
      "Reserve the space before the content arrives. Width+height attributes on images let the browser compute aspect ratio and reserve the slot. Skeleton loaders with fixed dimensions do the same for dynamic content. For ads and embeds, use a fixed-size container.",
    codeExample: `<!-- BAD — browser doesn't know the size until bytes arrive -->
<img src="/hero.webp" alt="hero" />

<!-- GOOD — space reserved immediately (modern browsers compute aspect-ratio) -->
<img
  src="/hero.webp"
  alt="hero"
  width="1200"
  height="600"
  loading="lazy"
/>

/* Or reserve with CSS aspect-ratio */
.hero {
  width: 100%;
  aspect-ratio: 2 / 1;        /* space is known before image arrives */
  background: #1a1a2e;        /* placeholder colour */
}

// Next.js — <Image> forces you to specify dimensions
import Image from "next/image";
<Image src="/hero.webp" alt="hero" width={1200} height={600} priority />

/* Fonts — tell the browser the fallback has the right metrics */
@font-face {
  font-family: "Inter";
  src: url("/fonts/inter.woff2") format("woff2");
  font-display: optional;     /* don't swap if not cached */
  size-adjust: 98%;           /* match fallback metrics */
}`,
    prevention:
      "Put a CLS budget in CI. Tools like Lighthouse CI or SpeedCurve fail the build when CLS > 0.1. Code review rule: every `<img>` must have width+height; every dynamic area above the fold must have reserved space.",
    lesson:
      "Layout shift is a user-hostile bug disguised as a cosmetic one. The fix is always reserving space up front — never delaying rendering.",
  },

  // ─────────────────────────────────────────────────
  // Stale cache after deploy
  // ─────────────────────────────────────────────────
  {
    id: "stale-bundle-after-deploy",
    title: "Users are stuck on old JS after deploy — error is \"Failed to fetch dynamically imported module\"",
    category: "Deploy",
    severity: "Mid-level",
    stack: ["SPA", "Next.js", "Vite", "CDN"],
    symptoms: [
      "You deploy v2. Your Sentry lights up with \"ChunkLoadError\" and \"Failed to fetch dynamically imported module: /assets/Page-abc123.js\"",
      "Users on new sessions are fine; users who had the tab open before the deploy see errors when they navigate",
      "Errors stop an hour later (or whenever their CDN cache entry expires)",
      "The missing file name looks like a content hash — it existed in v1, not in v2",
    ],
    firstInstinct:
      "Force-refresh the page programmatically. Add `window.location.reload()` to every error boundary. That's nuclear — you interrupt users mid-task and you still haven't fixed the cause.",
    whereToLook: [
      "Check your build output — each deploy emits JS files with content hashes in their names. Old hashes are gone after deploy",
      "Check your CDN cache headers on the HTML entry point — is it cached? It shouldn't be, or should be revalidated",
      "Check your upload strategy — did you upload the new files AND delete the old ones, or do both coexist during the deploy window?",
      "Check the error — the module path is a literal file that no longer exists on the server. The user's browser has old HTML that references it",
    ],
    rootCause:
      "A user's browser has cached HTML from v1, which references /assets/Page-ABC.js. You deployed v2, which references /assets/Page-XYZ.js. The old chunk was deleted on deploy. When the user navigates to a lazy-loaded route, the browser tries to fetch the old chunk and gets a 404.",
    theFix:
      "Two parts. First, keep old chunks around for a deploy overlap window (days, not minutes) so in-flight sessions can still load them. Second, gracefully handle ChunkLoadError by reloading the page — but only on that specific error, not all errors.",
    codeExample: `// React Router / Next.js — catch chunk errors and reload once
window.addEventListener("vite:preloadError", () => {
  window.location.reload();
});

// Generic approach — error boundary recognises the shape
class ChunkErrorBoundary extends React.Component {
  componentDidCatch(err: Error) {
    const isChunkError =
      /Loading chunk|Failed to fetch dynamically imported module/i.test(err.message);
    if (isChunkError && !sessionStorage.getItem("chunk-reloaded")) {
      sessionStorage.setItem("chunk-reloaded", "1");
      window.location.reload();
    }
  }
  // ...
}

# Deploy strategy — keep old assets for a week
# 1. Upload new assets WITHOUT deleting old ones
aws s3 sync ./dist s3://bucket/ --cache-control "public, max-age=31536000, immutable"

# 2. Upload index.html with short/no cache
aws s3 cp ./dist/index.html s3://bucket/index.html \\
  --cache-control "no-cache, must-revalidate"

# 3. Run a weekly cleanup job removing assets older than 7 days`,
    prevention:
      "HTML entry points must never be long-cached — `no-cache, must-revalidate`. Hashed assets get `immutable, max-age=31536000`. On deploy, upload new assets before flipping HTML. Keep old assets around for at least one TTL window so open tabs don't break.",
    lesson:
      "Content-hashed filenames are great for caching but unforgiving about cleanup. Old tabs are old clients of your old server — give them time to catch up.",
  },

  // ─────────────────────────────────────────────────
  // Missing index
  // ─────────────────────────────────────────────────
  {
    id: "missing-db-index",
    title: "One SELECT is taking 8 seconds and it used to be instant",
    category: "Database",
    severity: "Mid-level",
    stack: ["PostgreSQL", "MySQL", "Any RDBMS"],
    symptoms: [
      "One specific query went from <50ms to multiple seconds",
      "No code change — the slowdown happened gradually as the table grew",
      "Database CPU is high on that query only",
      "Other queries on the same table are fine",
    ],
    firstInstinct:
      "Add caching in front of the query. Add an ORM hint. Rewrite the query with the same filter. These might mask it briefly, but the DB is doing a full table scan — the next query hitting a different value will be equally slow.",
    whereToLook: [
      "Run `EXPLAIN ANALYZE <your query>` — look for \"Seq Scan\" instead of \"Index Scan\"",
      "The rows count in EXPLAIN tells you the cost: a scan over 2M rows to find 3 matches is what you're paying for",
      "Check existing indexes: `\\d+ table_name` in psql, or `SHOW INDEX FROM table` in MySQL",
      "Check the ORDER BY and WHERE columns in the slow query — those are your index candidates",
    ],
    rootCause:
      "The query filters on a column that has no index. When the table was small, a full scan was faster than an index lookup. As the table grew to millions of rows, the scan cost grew linearly while an index lookup would stay O(log n).",
    theFix:
      "Add an index on the column(s) used in WHERE and ORDER BY. For multi-column queries, create a composite index in the order the query uses them. Use `CREATE INDEX CONCURRENTLY` in Postgres to avoid locking the table during creation.",
    codeExample: `-- Before: EXPLAIN ANALYZE shows "Seq Scan on orders (cost=0.00..85000.00 rows=1)"
SELECT * FROM orders
WHERE user_id = 42
ORDER BY created_at DESC
LIMIT 20;

-- Create a composite index matching the query shape
CREATE INDEX CONCURRENTLY idx_orders_user_created
  ON orders (user_id, created_at DESC);

-- After: EXPLAIN ANALYZE shows "Index Scan using idx_orders_user_created"
-- Same query, now <10ms regardless of table size.

-- For partial indexes (only active rows)
CREATE INDEX CONCURRENTLY idx_orders_active
  ON orders (user_id, created_at DESC)
  WHERE status = 'active';`,
    prevention:
      "For every new query pattern, run EXPLAIN ANALYZE on a realistic data volume. Don't index blindly — indexes cost write performance and disk. A slow-query log threshold (Postgres: log_min_duration_statement = 500) alerts you before users complain.",
    lesson:
      "Queries don't \"become slow\". They always were — you just didn't have enough data to notice. EXPLAIN ANALYZE is the only honest source of truth about why.",
  },

  // ─────────────────────────────────────────────────
  // Flaky test
  // ─────────────────────────────────────────────────
  {
    id: "flaky-test-in-ci",
    title: "Test passes 100/100 locally but fails once every five CI runs",
    category: "Testing",
    severity: "Senior catch",
    stack: ["Jest", "Vitest", "Playwright", "Any CI"],
    symptoms: [
      "Green locally every time",
      "CI fails intermittently, on different tests each time",
      "Re-running the CI job usually makes it pass",
      "The team starts ignoring red builds (\"just retry\") — which is how real bugs start shipping",
    ],
    firstInstinct:
      "Retry failed tests automatically. Increase timeouts. Skip the flaky test. Each of these makes the problem go away visually but leaves the underlying race / ordering / timing bug in place, where it will eventually bite production.",
    whereToLook: [
      "Run the test 20x in a loop locally — can you reproduce? If not, CI has something local doesn't (parallelism, clock, shared state)",
      "Look for global or module-level mutable state that leaks across tests — date mocks, singleton clients, DB fixtures, env vars",
      "Inspect the test order — if it fails only when tests run in a specific order, there's cross-test pollution. Run tests with `--randomize` or `--shuffle` locally to reproduce",
      "Time-sensitive asserts: `setTimeout`, network latency, animation frames. Any test that waits for a duration is a candidate",
    ],
    rootCause:
      "Usually one of three: (a) shared state between tests (module-level vars, DB rows not cleaned up), (b) timing — a test awaits N ms when the real wait depends on the CI machine's speed, (c) real concurrency — two tests hitting the same resource in parallel.",
    theFix:
      "Isolate state per test (fresh DB transaction that rolls back, fresh module imports, unique IDs per test). Replace arbitrary timeouts with event-driven waits (waitFor the thing you actually expect). Use fake timers for anything time-dependent.",
    codeExample: `// BAD — shared state; order matters
let counter = 0;
beforeEach(() => counter++);
test("first", () => expect(counter).toBe(1));
test("second", () => expect(counter).toBe(2));

// GOOD — reset per test
let counter: number;
beforeEach(() => { counter = 0; });

// BAD — timing-based wait
await new Promise(r => setTimeout(r, 500));
expect(el).toHaveTextContent("Loaded");

// GOOD — wait for the actual condition
await waitFor(() => expect(el).toHaveTextContent("Loaded"));

// Playwright — use auto-waits, not sleeps
// BAD: await page.waitForTimeout(1000);
// GOOD:
await expect(page.getByRole("button", { name: "Save" })).toBeEnabled();

// Fake timers for anything time-dependent
vi.useFakeTimers();
vi.setSystemTime(new Date("2026-04-23"));`,
    prevention:
      "Run tests in random order locally (`jest --randomize`, `vitest --shuffle`). Run the full suite 20× as a nightly job — anything that fails once is flaky. Make a rule: a flaky test gets quarantined and fixed, never retried in prod CI. Retry-on-failure is how intermittent bugs ship.",
    lesson:
      "A flaky test is a real bug with bad timing. If you can't reproduce it, randomize order and parallelism until you can — CI isn't cursed, it's exposing something your dev loop hides.",
  },

  // ─────────────────────────────────────────────────
  // Cron silently died
  // ─────────────────────────────────────────────────
  {
    id: "cron-silently-died",
    title: "\"Where's our weekly report?\" — turns out the cron job stopped running 3 weeks ago",
    category: "Ops",
    severity: "Senior catch",
    stack: ["Cron", "Scheduled jobs"],
    symptoms: [
      "Someone notices a report is missing, stats are stale, or a weekly email didn't arrive",
      "You SSH in: the job exists in crontab, the script hasn't been touched",
      "Running the script manually succeeds",
      "No alerts, no pages, nothing in the dashboard — because nothing was monitoring \"did it run?\"",
    ],
    firstInstinct:
      "Re-enable the cron. Run the script manually to catch up. Close the ticket. None of that answers why it stopped, which is the only way to stop it happening again.",
    whereToLook: [
      "Look for the job's log file or stdout redirect. Is there a \"permission denied\", \"out of disk\", \"ModuleNotFoundError\" that killed it?",
      "Check /var/log/syslog or `journalctl -u cron` for the scheduler's own logs — did it try to run and fail?",
      "If the cron is in a container or serverless scheduler, check its execution history in the platform dashboard",
      "Check whether the server itself was rebooted and cron didn't restart. Check whether the deploy pipeline wipes crontab on release",
    ],
    rootCause:
      "Cron silently fails by design — stderr goes to email (which nobody reads on a modern cloud box), and there's no retry or alert. Any of a dozen things (disk full, credentials rotated, dependency missing after a deploy, reboot without cron restart) kills it and nobody finds out until someone misses the output.",
    theFix:
      "Monitor the run, not just the cron. Services like Healthchecks.io or Dead Man's Snitch give you a URL — your job pings it when it completes. If the ping doesn't arrive in the expected window, they alert you. This catches every failure mode: crashed, never started, machine down.",
    codeExample: `# Step 1 — add a heartbeat to your cron
# crontab -e
0 8 * * 1 /app/weekly-report.sh && curl -fsS --retry 3 https://hc-ping.com/YOUR-UUID

# Step 2 — pipe stderr somewhere you'll see it
0 8 * * 1 /app/weekly-report.sh \\
  >> /var/log/weekly-report.log 2>&1 \\
  && curl -fsS https://hc-ping.com/YOUR-UUID \\
  || curl -fsS https://hc-ping.com/YOUR-UUID/fail

# Or use a supervised platform — GitHub Actions, Vercel Cron,
# Cloud Scheduler — which surface failures as first-class events.

# Serverless cron (Vercel):
# vercel.json
{
  "crons": [
    { "path": "/api/cron/weekly-report", "schedule": "0 8 * * 1" }
  ]
}
# In the handler, on failure, send to Sentry so the failure is loud.`,
    prevention:
      "Every scheduled job gets a heartbeat + failure alert. If the job doesn't ping within its window, someone pages. This turns \"silent failure\" into \"noisy failure\" — which is the only kind you can act on.",
    lesson:
      "A cron you can't see is a cron that will eventually stop. Failures you don't hear about always become \"we haven't run this in three weeks\" stories. Make every scheduled job prove it ran.",
  },

  // ─────────────────────────────────────────────────
  // Office IP rate limited
  // ─────────────────────────────────────────────────
  {
    id: "office-ip-rate-limited",
    title: "Half the team can't log in — the other half is fine. Login page says \"too many attempts\"",
    category: "Auth",
    severity: "Mid-level",
    stack: ["Rate limiting", "Auth"],
    symptoms: [
      "Several users in the same office report login is blocked",
      "Users at home on the same app have no issue",
      "429 responses, or custom \"too many attempts\" messages",
      "Coffee shops, co-working spaces, and corporate networks all trigger it",
    ],
    firstInstinct:
      "Disable the rate limiter entirely — now your login endpoint is a credential-stuffing target. Or whitelist the office IP — then a mobile team on hotspot triggers it again. Neither addresses why the rate limiter is catching real users.",
    whereToLook: [
      "Inspect the rate limiter config — is the key the client's IP address?",
      "Check whether the office is behind NAT — 50 people sharing one public IP look like one very active user",
      "Check your X-Forwarded-For parsing — if you're behind a proxy and reading req.ip, you might be rate-limiting the proxy's IP (literally the same IP for every request in the world)",
      "Look at the limit — \"5 login attempts per IP per 15 minutes\" in an office of 50 people is 5 attempts TOTAL across the whole office",
    ],
    rootCause:
      "IP-based rate limiting assumes one IP = one user. On a corporate network, a coffee shop, mobile carriers, or Cloudflare Warp users, many users share one IP. The limiter correctly counts requests and incorrectly assumes they're attackers.",
    theFix:
      "Key the limiter on the thing you actually want to protect. Login attempts should be keyed by (attempted username + IP) — so spraying different usernames from one IP still gets caught, but real users retrying their own account aren't penalised by their neighbours. For general API rate limits, key by authenticated user ID, not IP.",
    codeExample: `// BAD — one office = one quota
rateLimit({ keyGenerator: (req) => req.ip });

// BETTER — login: key by email+IP so spray attacks are still caught
rateLimit({
  keyGenerator: (req) =>
    \`login:\${req.body.email}:\${req.ip}\`,
  windowMs: 15 * 60_000,
  max: 5,
});

// Authenticated endpoints — key by user, not IP
rateLimit({
  keyGenerator: (req) => \`user:\${req.user.id}\`,
  max: 100,
  windowMs: 60_000,
});

// Make sure IP is the REAL IP, not your proxy's
// Express:
app.set("trust proxy", true);       // now req.ip = X-Forwarded-For

// Combine with progressive backoff, not hard block:
// 5 failures → 2s delay; 10 → 30s; 20 → lockout per account (not IP)`,
    prevention:
      "Never rate-limit purely by IP for user actions. Login limits should be account-scoped (5 failed attempts on THIS email in 15min → temp lockout OF THE ACCOUNT). General API limits scope to the authenticated user. IP blocking is a fallback for unauthenticated abuse only.",
    lesson:
      "IP is a network identifier, not a user identifier. Rate limiting by IP protects you from one type of attacker and punishes your own users on shared networks. Key by what you actually want to protect.",
  },

  // ─────────────────────────────────────────────────
  // File upload size
  // ─────────────────────────────────────────────────
  {
    id: "upload-size-413",
    title: "Users can upload small images but anything over 1MB returns 413",
    category: "Deploy",
    severity: "Rookie trap",
    stack: ["Nginx", "Node", "Express", "NextJS"],
    symptoms: [
      "Upload endpoint works for 500KB files",
      "Files over ~1MB return 413 \"Payload Too Large\"",
      "The response sometimes comes from nginx (plain HTML page) and sometimes from your app (JSON)",
      "No clear error from the client — just a failed request",
    ],
    firstInstinct:
      "Raise the body parser limit in your app code. Ship. Users still get 413 because there are multiple size limits in the request path and you only fixed one of them.",
    whereToLook: [
      "Check your web server — nginx default `client_max_body_size` is 1MB. Look at /etc/nginx/nginx.conf or site configs",
      "Check your body parser — Express's `express.json()` defaults to 100kb, `express.urlencoded()` also 100kb, `multer`/`formidable` have their own limits",
      "If behind a CDN / proxy (Cloudflare, Vercel), check that too — serverless function bodies are often capped at 4.5MB",
      "Check where the 413 originated — nginx response looks like raw HTML, framework response is JSON. That tells you which layer needs adjusting",
    ],
    rootCause:
      "A request passes through multiple layers (CDN → reverse proxy → web server → app server → body parser). Each has its own size limit. The lowest wins. Raising one doesn't help if the next one is still smaller.",
    theFix:
      "Raise the limit at EVERY layer — CDN, proxy, web server, body parser — to match your intended max upload size. For large files, skip body parsing entirely and stream directly to object storage with a presigned URL.",
    codeExample: `# nginx — /etc/nginx/conf.d/your-site.conf
server {
  client_max_body_size 25m;          # 25MB allowed
  client_body_timeout 60s;           # and time for slow networks
}
# Reload: sudo nginx -s reload

// Express — body parser limits
app.use(express.json({ limit: "25mb" }));
app.use(express.urlencoded({ limit: "25mb", extended: true }));

// multer for file uploads
const upload = multer({ limits: { fileSize: 25 * 1024 * 1024 } });

// Next.js App Router — app/api/upload/route.ts
export const runtime = "nodejs";
export const maxDuration = 60;
// Vercel serverless body limit is 4.5MB hard cap — use presigned URLs instead

// BETTER pattern for large uploads — presigned URL
// Step 1: client asks server for a presigned S3 URL
// Step 2: client PUTs file directly to S3 (no proxy in the middle)
// Step 3: client tells server "upload done, here's the key"
// No body ever touches your server — works for 5GB files.`,
    prevention:
      "Know every layer in your request path and their defaults. For any upload-heavy endpoint, use presigned URLs / direct-to-storage patterns so your server isn't handling the bytes. Document the max upload size and enforce it with a pre-flight size check on the client so users fail fast.",
    lesson:
      "Size limits exist at every layer between the user and your code. Raising one is pointless unless you know they all match. For anything over a few MB, the right answer is not bigger limits — it's a different upload pattern.",
  },

  // ─────────────────────────────────────────────────
  // Race condition — duplicate records
  // ─────────────────────────────────────────────────
  {
    id: "duplicate-records-under-load",
    title: "Two users get the same username/invoice number during a traffic spike",
    category: "Concurrency",
    severity: "Senior catch",
    stack: ["Postgres", "MySQL", "Any DB"],
    symptoms: [
      "You check-then-insert for uniqueness: \"does this username exist? No. Create it.\"",
      "In dev, behaves perfectly",
      "Under real load, two users register with the same username, get the same invoice number, or end up with duplicate \"unique\" keys",
      "Happens rarely — hard to reproduce — but always during peak traffic",
    ],
    firstInstinct:
      "Add a second check before insert. Wrap both in a try-catch. These don't close the race — they just make the window smaller. Eventually two requests will still slip through within microseconds of each other.",
    whereToLook: [
      "Find the check-then-act pattern: `SELECT ... WHERE username = ?` followed by `INSERT`. Between those two queries, another request can insert the same value",
      "Check the unique constraints on the table — `\\d users` in psql. Is there a UNIQUE index on the column?",
      "If yes, the DB will reject the duplicate — but your app might not handle the error, and might have already done half the work (sending a welcome email, charging a card)",
      "Check whether your app treats \"uniqueness\" as an application concern or a database concern",
    ],
    rootCause:
      "Classic TOCTOU (time-of-check / time-of-use) race. Two requests arrive within milliseconds. Both SELECT and see \"username available.\" Both INSERT. Either both succeed (if no DB constraint) or one fails (if there is one) — but your code didn't expect it.",
    theFix:
      "Let the database enforce uniqueness with a UNIQUE constraint — it's the only place with a consistent view of all writes. Handle the unique-violation error in your application as a user-facing \"try again\" or with an atomic upsert. For sequence-like IDs (invoice numbers), use a sequence or a transaction with SELECT FOR UPDATE.",
    codeExample: `-- Always enforce at the DB, not just in code
ALTER TABLE users ADD CONSTRAINT users_username_unique UNIQUE (username);

-- Atomic upsert — no race window
INSERT INTO users (username, email)
VALUES ('alice', 'a@example.com')
ON CONFLICT (username) DO NOTHING
RETURNING id;

-- Node / Prisma — handle the unique-violation error code
try {
  await prisma.user.create({ data: { username, email } });
} catch (err) {
  if (err.code === "P2002") {           // unique constraint violation
    return { error: "Username taken" };
  }
  throw err;
}

-- For sequential numbers (invoice_no)
CREATE SEQUENCE invoice_seq;
-- then inside a transaction:
INSERT INTO invoices (invoice_no, ...) VALUES (nextval('invoice_seq'), ...);
-- nextval is atomic across all transactions; no race possible.

-- For "pick the next available slot" style reservations
BEGIN;
SELECT * FROM slots WHERE taken = false LIMIT 1 FOR UPDATE SKIP LOCKED;
UPDATE slots SET taken = true WHERE id = $1;
COMMIT;`,
    prevention:
      "Never rely on \"check then act\" for invariants that must hold across concurrent requests. Uniqueness → UNIQUE constraint. Ordered IDs → database sequence. \"One winner\" situations → SELECT FOR UPDATE or a conditional UPDATE with a WHERE clause that only one row can satisfy. Test with a loop of 100 parallel requests in CI.",
    lesson:
      "Application-level uniqueness checks always race. If two requests can produce incorrect state when they arrive together, your validation has to live in the database — that's the only place serialisation happens.",
  },
];

export const scenarioCategories = [
  ...new Set(scenarios.map((s) => s.category)),
].sort();

export const scenarioSeverities = ["Rookie trap", "Mid-level", "Senior catch"] as const;
