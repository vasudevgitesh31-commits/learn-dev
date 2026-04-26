import type { Project } from "@/types";

export const projects: Project[] = [
  // ─────────────────────────────────────────────────────────────
  // 1. PORTFOLIO WEBSITE
  // ─────────────────────────────────────────────────────────────
  {
    id: "portfolio-website",
    title: "Build a Developer Portfolio",
    description:
      "Build a fully responsive, production-ready portfolio site from scratch. Real layout, real deployment.",
    stack: ["HTML", "CSS", "JavaScript"],
    difficulty: "Beginner",
    duration: "3 hours",
    color: "#e94560",
    glowClass: "glow-primary",
    chapters: [
      {
        id: "ch1",
        title: "Project Setup & File Structure",
        description: "Organize files like a real project, not a mess.",
        content: `Before writing a single line of HTML, senior devs plan the structure.

A professional portfolio has a clear separation:
- \`index.html\` — the entry point
- \`styles/\` — split CSS by section (reset.css, layout.css, components.css)
- \`js/\` — behavior only (no inline JS in HTML)
- \`assets/images/\` — optimized assets
- \`assets/fonts/\` — self-hosted fonts for performance

**Why this matters:** When you revisit the project in 6 months, or when a colleague picks it up, structure communicates intent.

Start with a CSS reset. Every browser applies different default styles. A reset normalizes them so you start from zero, not from browser quirks.

Use CSS custom properties (variables) for your color palette, font sizes, and spacing. This lets you update the entire site by changing one value.`,
        codeExample: `portfolio/
├── index.html
├── styles/
│   ├── reset.css
│   ├── variables.css
│   ├── layout.css
│   ├── components.css
│   └── animations.css
├── js/
│   └── main.js
└── assets/
    ├── images/
    │   └── profile.webp
    └── fonts/
        └── inter-variable.woff2

/* variables.css */
:root {
  --color-bg:       #0d0d1a;
  --color-surface:  #1a1a2e;
  --color-primary:  #e94560;
  --color-accent:   #00ff88;
  --color-text:     #e2e8f0;
  --color-muted:    #94a3b8;

  --font-heading: "Inter", sans-serif;
  --font-mono:    "JetBrains Mono", monospace;

  --space-xs:  0.25rem;
  --space-sm:  0.5rem;
  --space-md:  1rem;
  --space-lg:  2rem;
  --space-xl:  4rem;
  --space-2xl: 8rem;

  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 16px;
}

/* reset.css */
*, *::before, *::after { box-sizing: border-box; }
* { margin: 0; padding: 0; }
img, video { max-width: 100%; display: block; }
input, button, textarea, select { font: inherit; }`,
      },
      {
        id: "ch2",
        title: "Hero Section — Layout & Typography",
        description: "Build a hero section that stops people mid-scroll.",
        content: `The hero is the first thing visitors see. It needs to communicate **who you are** and **what you do** in under 3 seconds.

**Layout approach:** CSS Grid for the overall section, Flexbox for alignment within items. This is the modern professional approach — no floats, no absolute positioning hacks.

**Typography hierarchy:**
- Eyebrow text (small, muted): sets context
- H1 (large, bold): your name
- Subtitle: your value proposition
- CTA: one clear action

**\`clamp()\` for fluid typography:**
Instead of media queries for every font size, use \`clamp(min, preferred, max)\`. The font scales smoothly between viewport widths without breakpoints. This is the modern pro approach.

**The avatar:** Use \`object-fit: cover\` on your photo inside a fixed-size container so it always fills the space regardless of the image's original dimensions.`,
        codeExample: `.hero {
  display: grid;
  grid-template-columns: 1fr 1fr;
  min-height: 100vh;
  align-items: center;
  padding: 0 var(--space-2xl);
  gap: var(--space-xl);
}

.hero__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-lg);
}

.hero__eyebrow {
  font-size: 0.875rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-accent);
  font-family: var(--font-mono);
}

.hero__name {
  font-size: clamp(2.5rem, 5vw, 4.5rem);
  font-weight: 800;
  line-height: 1.1;
  color: var(--color-text);
}

.hero__highlight {
  color: var(--color-primary);
}

.hero__subtitle {
  font-size: clamp(1rem, 2vw, 1.25rem);
  color: var(--color-muted);
  max-width: 45ch;
  line-height: 1.7;
}

.hero__cta {
  display: flex;
  gap: var(--space-md);
  flex-wrap: wrap;
}

/* Avatar */
.hero__avatar-wrap {
  width: 320px;
  height: 320px;
  border-radius: 50%;
  border: 3px solid var(--color-primary);
  overflow: hidden;
  justify-self: center;
  box-shadow: 0 0 40px rgba(233,69,96,0.3);
}

.hero__avatar-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (max-width: 768px) {
  .hero {
    grid-template-columns: 1fr;
    padding: 6rem var(--space-lg);
    text-align: center;
  }
  .hero__avatar-wrap { width: 200px; height: 200px; justify-self: center; }
  .hero__cta { justify-content: center; }
}`,
      },
      {
        id: "ch3",
        title: "Sticky Navigation & Mobile Menu",
        description: "A professional nav that works on every screen size.",
        content: `A sticky nav keeps your links accessible as users scroll. The key challenge: on mobile, you need a hamburger menu.

**Sticky nav pattern:**
Use \`position: sticky; top: 0\` with a backdrop blur. This keeps the nav in view while making content visible behind it — better UX than a solid background.

**Mobile hamburger — pure CSS + JS:**
The nav links are hidden on mobile (display: none). The hamburger button toggles an \`is-open\` class on the nav. CSS handles the visual transition.

**Accessibility:** The hamburger button needs \`aria-expanded\` and \`aria-controls\` attributes updated via JavaScript. Screen readers announce the open/close state.

**Active link highlighting:**
Use \`IntersectionObserver\` to watch each section and update the active nav link as the user scrolls. Much better than scroll event listeners.`,
        codeExample: `<!-- HTML: Nav structure -->
<header class="site-header">
  <nav class="nav" id="main-nav">
    <a href="/" class="nav__logo">GD<span>.</span></a>
    <ul class="nav__links" id="nav-links">
      <li><a href="#about"    class="nav__link">About</a></li>
      <li><a href="#projects" class="nav__link">Projects</a></li>
      <li><a href="#skills"   class="nav__link">Skills</a></li>
      <li><a href="#contact"  class="nav__link">Contact</a></li>
    </ul>
    <button
      class="nav__hamburger"
      id="hamburger"
      aria-label="Toggle navigation"
      aria-expanded="false"
      aria-controls="nav-links"
    >
      <span></span><span></span><span></span>
    </button>
  </nav>
</header>

/* CSS */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  background: rgba(13, 13, 26, 0.85);
  border-bottom: 1px solid rgba(255,255,255,0.06);
}

.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.nav__links {
  display: flex;
  list-style: none;
  gap: 2rem;
}

.nav__link {
  color: var(--color-muted);
  text-decoration: none;
  font-size: 0.875rem;
  transition: color 0.2s;
}
.nav__link:hover,
.nav__link.active { color: var(--color-primary); }

@media (max-width: 768px) {
  .nav__links {
    display: none;
    position: absolute;
    top: 100%;
    left: 0; right: 0;
    flex-direction: column;
    background: var(--color-surface);
    padding: 1.5rem 2rem;
    gap: 1.5rem;
    border-bottom: 1px solid rgba(255,255,255,0.08);
  }
  .nav__links.is-open { display: flex; }
}

// JS: toggle + active section tracking
const hamburger = document.getElementById("hamburger");
const navLinks  = document.getElementById("nav-links");

hamburger.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("is-open");
  hamburger.setAttribute("aria-expanded", isOpen);
});

// Highlight active section on scroll
const sections = document.querySelectorAll("section[id]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      const link = document.querySelector(\`.nav__link[href="#\${entry.target.id}"]\`);
      if (link) link.classList.toggle("active", entry.isIntersecting);
    });
  },
  { threshold: 0.5 }
);
sections.forEach((s) => observer.observe(s));`,
      },
      {
        id: "ch4",
        title: "Projects Grid & Filtering",
        description: "Showcase work with an animated, filterable projects grid.",
        content: `The projects section is where you land clients. Each card should communicate:
1. What the project **does** (title + description)
2. What **tech** was used (badges)
3. **How to see it** (live link + GitHub)

**Card design principle:** cards have a clear visual hierarchy. The eye flows: image → title → description → badges → actions.

**Filtering with JavaScript:** no frameworks needed. Use \`data-category\` attributes on cards and toggle CSS transitions. Pure JS filtering is faster to load than importing a library.

**Card hover effect:** A subtle translateY + box-shadow change creates depth. Keep the transition under 200ms — users notice delay above that.

**Image aspect ratio:** Use \`aspect-ratio: 16/9\` on the image wrapper. The image fills it with \`object-fit: cover\`. This prevents layout shift as images load.`,
        codeExample: `<!-- Project card structure -->
<article class="project-card" data-category="frontend">
  <div class="project-card__img-wrap">
    <img
      src="/assets/images/project-1.webp"
      alt="Task management dashboard UI"
      loading="lazy"
      width="600" height="338"
    />
    <div class="project-card__overlay">
      <a href="https://project.live" class="btn btn--sm" target="_blank">Live</a>
      <a href="https://github.com/..." class="btn btn--sm btn--ghost" target="_blank">GitHub</a>
    </div>
  </div>
  <div class="project-card__body">
    <h3 class="project-card__title">Task Dashboard</h3>
    <p class="project-card__desc">Kanban board with drag-and-drop, filters, and real-time sync.</p>
    <div class="project-card__tags">
      <span class="tag">React</span>
      <span class="tag">Supabase</span>
      <span class="tag">TypeScript</span>
    </div>
  </div>
</article>

/* CSS */
.project-card {
  background: var(--color-surface);
  border: 1px solid rgba(255,255,255,0.06);
  border-radius: var(--radius-lg);
  overflow: hidden;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 40px rgba(233,69,96,0.15);
}

.project-card__img-wrap {
  position: relative;
  aspect-ratio: 16 / 9;
  overflow: hidden;
}

.project-card__img-wrap img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.project-card:hover .project-card__img-wrap img {
  transform: scale(1.05);
}

.project-card__overlay {
  position: absolute;
  inset: 0;
  background: rgba(13,13,26,0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  opacity: 0;
  transition: opacity 0.2s ease;
}
.project-card:hover .project-card__overlay { opacity: 1; }

// JS filter
const filterBtns = document.querySelectorAll("[data-filter]");
const cards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    cards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.style.opacity = show ? "1" : "0.2";
      card.style.transform = show ? "scale(1)" : "scale(0.97)";
      card.style.pointerEvents = show ? "auto" : "none";
    });
  });
});`,
      },
      {
        id: "ch5",
        title: "Contact Form & Validation",
        description: "A working contact form with real client-side validation.",
        content: `A contact form is table stakes for a portfolio. But most devs just slap an \`<input>\` in and call it done.

**Real-world concerns:**
1. **Validation before submit** — check fields client-side, give instant feedback
2. **Loading state** — show the user something is happening
3. **Success/error feedback** — clear, friendly messaging
4. **Spam prevention** — honeypot field (hidden field bots fill, humans don't)

**Sending the email:** Use a free service like FormSubmit, Web3Forms, or EmailJS. No backend needed. For production, Resend or SendGrid with your own server gives you control.

**Validation pattern:** Validate on blur (when the user leaves a field) — not on every keystroke (annoying) and not only on submit (too late). Show inline error messages below each field.`,
        codeExample: `<form class="contact-form" id="contact-form" novalidate>
  <!-- Honeypot: hidden from users, bots fill it -->
  <input type="text" name="_honey" style="display:none" tabindex="-1" />

  <div class="form-group">
    <label for="name">Name</label>
    <input type="text" id="name" name="name" placeholder="Your name" required />
    <span class="form-error" id="name-error"></span>
  </div>

  <div class="form-group">
    <label for="email">Email</label>
    <input type="email" id="email" name="email" placeholder="you@company.com" required />
    <span class="form-error" id="email-error"></span>
  </div>

  <div class="form-group">
    <label for="message">Message</label>
    <textarea id="message" name="message" rows="5" placeholder="Tell me about your project..." required></textarea>
    <span class="form-error" id="message-error"></span>
  </div>

  <button type="submit" class="btn btn--primary" id="submit-btn">
    Send Message
  </button>
</form>

// JS validation
const form = document.getElementById("contact-form");

function setError(fieldId, message) {
  document.getElementById(fieldId + "-error").textContent = message;
  document.getElementById(fieldId).classList.add("is-invalid");
}
function clearError(fieldId) {
  document.getElementById(fieldId + "-error").textContent = "";
  document.getElementById(fieldId).classList.remove("is-invalid");
}

function validateField(id, value) {
  if (id === "name"    && value.trim().length < 2)   return "Name must be at least 2 characters.";
  if (id === "email"   && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
  if (id === "message" && value.trim().length < 10)  return "Message must be at least 10 characters.";
  return null;
}

["name", "email", "message"].forEach((id) => {
  document.getElementById(id).addEventListener("blur", (e) => {
    const error = validateField(id, e.target.value);
    error ? setError(id, error) : clearError(id);
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const btn = document.getElementById("submit-btn");

  let valid = true;
  ["name", "email", "message"].forEach((id) => {
    const error = validateField(id, document.getElementById(id).value);
    if (error) { setError(id, error); valid = false; }
    else clearError(id);
  });
  if (!valid) return;

  btn.textContent = "Sending...";
  btn.disabled = true;

  try {
    const res = await fetch("https://formsubmit.co/ajax/your@email.com", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });
    if (!res.ok) throw new Error();
    btn.textContent = "Sent! ✓";
    form.reset();
  } catch {
    btn.textContent = "Failed — try again";
    btn.disabled = false;
  }
});`,
      },
      {
        id: "ch6",
        title: "Animations & Scroll Effects",
        description: "Add motion that makes the site feel alive — without being annoying.",
        content: `Animations done right make a portfolio memorable. Done wrong, they make it unusable.

**The rule:** animation should guide attention, not demand it. Every animation should have a purpose.

**Scroll reveal with IntersectionObserver:**
Elements start invisible and translate up slightly. When they enter the viewport, they fade in and slide to position. This is cleaner than scroll event listeners — no performance hit.

**CSS transitions vs keyframes:**
- Transitions: for hover states and toggled classes (simple A → B)
- Keyframes: for looping or multi-step animations

**\`prefers-reduced-motion\`:** Always respect this. Some users get motion sickness. Wrap your animations in a media query check — skip the motion for those users. This is a real accessibility requirement.`,
        codeExample: `/* Scroll reveal — CSS side */
.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger children */
.reveal:nth-child(1) { transition-delay: 0ms; }
.reveal:nth-child(2) { transition-delay: 80ms; }
.reveal:nth-child(3) { transition-delay: 160ms; }
.reveal:nth-child(4) { transition-delay: 240ms; }

/* Respect user preference */
@media (prefers-reduced-motion: reduce) {
  .reveal {
    opacity: 1;
    transform: none;
    transition: none;
  }
}

// JS: IntersectionObserver scroll reveal
const reveals = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target); // fire once only
      }
    });
  },
  { threshold: 0.15 }
);
reveals.forEach((el) => revealObserver.observe(el));

/* Typing effect for hero tagline */
const taglines = ["Full-Stack Developer", "UI/UX Enthusiast", "Open Source Contributor"];
let tagIdx = 0, charIdx = 0, deleting = false;
const typingEl = document.querySelector(".hero__typing");

function type() {
  const current = taglines[tagIdx];
  typingEl.textContent = deleting
    ? current.slice(0, --charIdx)
    : current.slice(0, ++charIdx);

  let delay = deleting ? 60 : 100;
  if (!deleting && charIdx === current.length) { delay = 1800; deleting = true; }
  if (deleting && charIdx === 0) { deleting = false; tagIdx = (tagIdx + 1) % taglines.length; delay = 400; }

  setTimeout(type, delay);
}
type();`,
      },
      {
        id: "ch7",
        title: "Deployment to Netlify",
        description: "Ship the site to a real URL — free, fast, with automatic deploys.",
        content: `A portfolio that only runs on localhost isn't a portfolio. Time to ship.

**Netlify** is the best option for static sites:
- Free tier is generous
- Drag-and-drop deploy in under 60 seconds
- Connect GitHub → auto-deploys on every push
- Free HTTPS, global CDN, custom domain support

**Before deploying — performance checklist:**
1. **Compress images** to WebP (use Squoosh or imagemin). Images are the #1 performance killer.
2. **Minify CSS/JS** — Netlify does this automatically with their build pipeline
3. **Check Lighthouse score** in Chrome DevTools. Aim for 90+ on all metrics.
4. **Add meta tags** for SEO and social sharing (Open Graph)

**Custom domain:** Buy a domain ($10-15/yr) from Namecheap or Porkbun. Add it in Netlify's Domain settings. Netlify handles the SSL certificate automatically.`,
        codeExample: `<!-- index.html: Essential meta tags before deploy -->
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />

  <!-- SEO -->
  <title>Gitesh Dev — Full-Stack Developer</title>
  <meta name="description" content="Full-stack developer building fast, user-first web applications. Available for freelance projects." />
  <link rel="canonical" href="https://yoursite.com" />

  <!-- Open Graph (LinkedIn, Twitter, Discord previews) -->
  <meta property="og:type"        content="website" />
  <meta property="og:title"       content="Gitesh Dev — Full-Stack Developer" />
  <meta property="og:description" content="Building fast, user-first web apps." />
  <meta property="og:image"       content="https://yoursite.com/assets/og-image.png" />
  <meta property="og:url"         content="https://yoursite.com" />

  <!-- Twitter/X card -->
  <meta name="twitter:card"  content="summary_large_image" />
  <meta name="twitter:title" content="Gitesh Dev — Full-Stack Developer" />
  <meta name="twitter:image" content="https://yoursite.com/assets/og-image.png" />

  <!-- Performance: preconnect to font CDN -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
</head>

# netlify.toml — optional, for redirects & headers
[build]
  publish = "."         # root of your project

[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options        = "DENY"
    X-Content-Type-Options = "nosniff"
    Referrer-Policy        = "strict-origin-when-cross-origin"

[[redirects]]
  from = "/*"
  to   = "/index.html"
  status = 200`,
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 2. REST API FROM SCRATCH
  // ─────────────────────────────────────────────────────────────
  {
    id: "rest-api-tool",
    title: "Build a REST API from Scratch",
    description:
      "Build a fully functional REST API with auth, validation, and a real database. What you'd build at a company.",
    stack: ["Node.js", "Express", "PostgreSQL"],
    difficulty: "Intermediate",
    duration: "5 hours",
    color: "#00ff88",
    glowClass: "glow-accent",
    chapters: [
      {
        id: "ch1",
        title: "Project Architecture & Setup",
        description: "Structure an API the way senior engineers do it.",
        content: `The biggest mistake beginners make: putting everything in one file.

Professional APIs use **layered architecture**:
- **Routes layer**: URL mapping only. No business logic.
- **Controller layer**: Parse request, call service, return response.
- **Service layer**: All business logic lives here. Testable in isolation.
- **Repository layer**: All database queries. Swappable (Postgres today, Mongo tomorrow).

This separation means: when your business logic changes, only the service changes. When you switch databases, only the repository changes.

**Express setup best practice:**
Separate \`app.js\` (Express config, middleware) from \`server.js\` (starts the HTTP listener). This lets you import \`app\` in tests without binding to a port.

**Environment variables:** Never hardcode secrets. Use \`dotenv\` for local dev and your hosting platform's env vars in production.`,
        codeExample: `src/
├── app.js            # Express setup, middleware registration
├── server.js         # Starts HTTP server (separate from app)
├── config/
│   └── db.js         # Database connection pool
├── routes/
│   ├── index.js      # Mounts all routers
│   ├── users.js
│   └── products.js
├── controllers/
│   ├── users.js
│   └── products.js
├── services/
│   ├── users.js
│   └── products.js
├── repositories/
│   ├── users.js
│   └── products.js
├── middleware/
│   ├── auth.js
│   ├── validate.js
│   └── errorHandler.js
└── utils/
    └── logger.js

// app.js
import express from "express";
import cors from "cors";
import helmet from "helmet";
import { router } from "./routes/index.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(helmet());                        // security headers
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json({ limit: "10kb" })); // prevent large payload attacks

app.use("/api/v1", router);
app.use(errorHandler);

export default app;

// server.js
import app from "./app.js";
const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(\`API running on :\${PORT}\`));`,
      },
      {
        id: "ch2",
        title: "JWT Authentication",
        description: "Secure every route with stateless JWT auth.",
        content: `JWT (JSON Web Token) is the standard for stateless auth in REST APIs.

**How it works:**
1. User logs in with credentials
2. Server validates credentials, creates JWT signed with a secret
3. Client stores the token (httpOnly cookie is safer than localStorage)
4. Every subsequent request sends the token in the Authorization header
5. Server validates the signature — no DB lookup needed

**Access + Refresh token pattern:**
- Access token: short-lived (15 min). Used for API calls.
- Refresh token: long-lived (7 days), stored in httpOnly cookie. Used only to get new access tokens.

This way, even if an access token is stolen, it expires in minutes. The refresh token stays in a cookie the JavaScript can't read — safe from XSS attacks.

**Password hashing:** Never store plain-text passwords. Use \`bcryptjs\` with a cost factor of 12. The hash is one-way — you can only verify, never reverse.`,
        codeExample: `import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

const ACCESS_SECRET  = process.env.JWT_ACCESS_SECRET;
const REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;

export function signAccessToken(userId) {
  return jwt.sign({ sub: userId }, ACCESS_SECRET, { expiresIn: "15m" });
}
export function signRefreshToken(userId) {
  return jwt.sign({ sub: userId }, REFRESH_SECRET, { expiresIn: "7d" });
}

// Middleware — attach userId to request
export function authenticate(req, res, next) {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  try {
    const token = header.slice(7);
    const payload = jwt.verify(token, ACCESS_SECRET);
    req.userId = payload.sub;
    next();
  } catch {
    res.status(401).json({ error: "Token expired or invalid" });
  }
}

// POST /auth/register
export async function register(req, res, next) {
  try {
    const { email, password, name } = req.body;
    const existing = await userRepo.findByEmail(email);
    if (existing) return res.status(409).json({ error: "Email already in use" });

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await userRepo.create({ email, passwordHash, name });

    const accessToken  = signAccessToken(user.id);
    const refreshToken = signRefreshToken(user.id);

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.status(201).json({ accessToken, user: { id: user.id, email: user.email, name: user.name } });
  } catch (err) { next(err); }
}

// POST /auth/login
export async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const user = await userRepo.findByEmail(email);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) return res.status(401).json({ error: "Invalid credentials" });

    const accessToken  = signAccessToken(user.id);
    const refreshToken = signRefreshToken(user.id);

    res.cookie("refresh_token", refreshToken, {
      httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    res.json({ accessToken });
  } catch (err) { next(err); }
}`,
      },
      {
        id: "ch3",
        title: "Request Validation with Zod",
        description: "Reject bad input at the edge — before it reaches your business logic.",
        content: `Validation is your API's first line of defense. Bad input that reaches your service layer causes subtle bugs. Bad input that reaches your database causes disasters.

**Zod** is the TypeScript-first validation library. It's declarative, composable, and generates TypeScript types from schemas — one source of truth.

**Validation middleware pattern:**
Write a factory function \`validate(schema)\` that returns an Express middleware. The middleware runs \`schema.safeParse(req.body)\`, and either calls \`next()\` or returns a 400 with structured error messages.

This pattern keeps validation out of your controllers. Controllers just trust that \`req.body\` is valid.

**What to validate:**
- \`req.body\` — POST/PUT/PATCH payloads
- \`req.params\` — URL parameters (e.g., is the ID a valid UUID?)
- \`req.query\` — query string params (pagination, filters)`,
        codeExample: `import { z } from "zod";

// ── Schemas ──────────────────────────────────────────────────
export const CreateUserSchema = z.object({
  name:  z.string().min(2).max(50).trim(),
  email: z.string().email().toLowerCase(),
  role:  z.enum(["admin", "user"]).default("user"),
});

export const UpdateUserSchema = CreateUserSchema.partial();  // all fields optional

export const UUIDParamSchema = z.object({
  id: z.string().uuid("Must be a valid UUID"),
});

export const PaginationSchema = z.object({
  page:  z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

// TypeScript types derived from schemas — DRY
export type CreateUserInput = z.infer<typeof CreateUserSchema>;

// ── Middleware factory ────────────────────────────────────────
export function validate(schema, source = "body") {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);
    if (!result.success) {
      const errors = result.error.flatten();
      return res.status(400).json({
        error: "Validation failed",
        fields: errors.fieldErrors,
        form:   errors.formErrors,
      });
    }
    req[source] = result.data;  // replace with parsed/coerced data
    next();
  };
}

// ── Usage in routes ───────────────────────────────────────────
// routes/users.js
import { validate } from "../middleware/validate.js";
import { CreateUserSchema, UUIDParamSchema, PaginationSchema } from "../schemas/users.js";

router.get("/users",
  validate(PaginationSchema, "query"),
  usersController.list
);

router.post("/users",
  validate(CreateUserSchema),
  usersController.create
);

router.patch("/users/:id",
  validate(UUIDParamSchema, "params"),
  validate(UpdateUserSchema),
  usersController.update
);`,
      },
      {
        id: "ch4",
        title: "PostgreSQL — Database Layer",
        description: "Connect to a real Postgres database with a connection pool.",
        content: `Raw \`pg\` (node-postgres) is the most performant way to use Postgres in Node. No ORM magic — you write real SQL and get full control.

**Connection pooling:** Never create a new DB connection per request. That's 100ms of overhead each time. Instead, create a pool at app startup and reuse connections. \`pg.Pool\` manages this automatically.

**The repository pattern:**
One file per table, one function per query. This gives you:
- SQL in one place (easy to optimize)
- Easy to mock in tests
- Swap out pg for Drizzle/Prisma later without touching your service layer

**Parameterized queries:** ALWAYS use \`$1, $2\` placeholders. Never string-concatenate user input into SQL. This prevents SQL injection — the #1 web vulnerability.

**Transactions:** When you need multiple queries to succeed or fail together, wrap them in a transaction. \`BEGIN\` → queries → \`COMMIT\`. If anything throws, \`ROLLBACK\`.`,
        codeExample: `// config/db.js
import pg from "pg";

const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: 20,              // max 20 connections in pool
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 2_000,
});

pool.on("error", (err) => console.error("Unexpected pool error", err));

export const query = (text, params) => pool.query(text, params);
export const getClient = () => pool.connect();

// repositories/users.js
import { query, getClient } from "../config/db.js";

export const userRepo = {
  async findAll({ page, limit }) {
    const offset = (page - 1) * limit;
    const { rows } = await query(
      \`SELECT id, name, email, role, created_at
       FROM users
       WHERE deleted_at IS NULL
       ORDER BY created_at DESC
       LIMIT $1 OFFSET $2\`,
      [limit, offset]
    );
    const { rows: [{ count }] } = await query(
      "SELECT COUNT(*) FROM users WHERE deleted_at IS NULL"
    );
    return { data: rows, total: parseInt(count), page, limit };
  },

  async findById(id) {
    const { rows } = await query(
      "SELECT id, name, email, role, created_at FROM users WHERE id = $1 AND deleted_at IS NULL",
      [id]
    );
    return rows[0] ?? null;
  },

  async findByEmail(email) {
    const { rows } = await query(
      "SELECT * FROM users WHERE email = $1 AND deleted_at IS NULL",
      [email]
    );
    return rows[0] ?? null;
  },

  async create({ name, email, passwordHash, role = "user" }) {
    const { rows } = await query(
      \`INSERT INTO users (name, email, password_hash, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, name, email, role, created_at\`,
      [name, email, passwordHash, role]
    );
    return rows[0];
  },

  // Transaction example: transfer credits between users
  async transferCredits(fromId, toId, amount) {
    const client = await getClient();
    try {
      await client.query("BEGIN");
      await client.query(
        "UPDATE users SET credits = credits - $1 WHERE id = $2 AND credits >= $1",
        [amount, fromId]
      );
      await client.query(
        "UPDATE users SET credits = credits + $1 WHERE id = $2",
        [amount, toId]
      );
      await client.query("COMMIT");
    } catch (err) {
      await client.query("ROLLBACK");
      throw err;
    } finally {
      client.release();
    }
  },
};`,
      },
      {
        id: "ch5",
        title: "CRUD Endpoints — Full Resource Lifecycle",
        description: "Wire up create, read, update, delete with proper HTTP semantics.",
        content: `REST APIs have a standard set of HTTP methods and status codes. Using the wrong one is a code smell that signals inexperience.

**HTTP method semantics:**
- \`GET\` — read, idempotent, no body
- \`POST\` — create, returns 201 with the created resource
- \`PUT\` — full replace, idempotent
- \`PATCH\` — partial update, only provided fields change
- \`DELETE\` — delete, returns 204 No Content (no body)

**Idempotency:** GET/PUT/DELETE called multiple times = same result. POST is not idempotent — calling it twice creates two records.

**Pagination:** Never return all rows. Paginate with \`limit\` and \`offset\`. Return metadata: \`{ data, total, page, limit, pages }\`.

**Soft delete:** Add a \`deleted_at\` column instead of actually deleting rows. You can restore, audit, and comply with data regulations. Filter with \`WHERE deleted_at IS NULL\` everywhere.`,
        codeExample: `// controllers/users.js
import { userRepo } from "../repositories/users.js";

export const usersController = {
  // GET /users?page=1&limit=20
  async list(req, res, next) {
    try {
      const result = await userRepo.findAll(req.query);
      res.json({
        data: result.data,
        meta: {
          total: result.total,
          page:  result.page,
          limit: result.limit,
          pages: Math.ceil(result.total / result.limit),
        },
      });
    } catch (err) { next(err); }
  },

  // GET /users/:id
  async getOne(req, res, next) {
    try {
      const user = await userRepo.findById(req.params.id);
      if (!user) return res.status(404).json({ error: "User not found" });
      res.json({ data: user });
    } catch (err) { next(err); }
  },

  // POST /users → 201
  async create(req, res, next) {
    try {
      const user = await userRepo.create(req.body);
      res.status(201).json({ data: user });
    } catch (err) { next(err); }
  },

  // PATCH /users/:id — partial update
  async update(req, res, next) {
    try {
      const user = await userRepo.findById(req.params.id);
      if (!user) return res.status(404).json({ error: "User not found" });

      const updated = await userRepo.update(req.params.id, req.body);
      res.json({ data: updated });
    } catch (err) { next(err); }
  },

  // DELETE /users/:id → 204
  async remove(req, res, next) {
    try {
      const user = await userRepo.findById(req.params.id);
      if (!user) return res.status(404).json({ error: "User not found" });

      await userRepo.softDelete(req.params.id);
      res.status(204).end();
    } catch (err) { next(err); }
  },
};

// routes/users.js
router
  .route("/users")
  .get(validate(PaginationSchema, "query"), usersController.list)
  .post(authenticate, validate(CreateUserSchema), usersController.create);

router
  .route("/users/:id")
  .get(validate(UUIDParamSchema, "params"), usersController.getOne)
  .patch(authenticate, validate(UUIDParamSchema, "params"), validate(UpdateUserSchema), usersController.update)
  .delete(authenticate, validate(UUIDParamSchema, "params"), usersController.remove);`,
      },
      {
        id: "ch6",
        title: "Error Handling & Rate Limiting",
        description: "Handle failures gracefully and protect your API from abuse.",
        content: `Two non-negotiables in a production API: proper error handling and rate limiting.

**Centralized error handler:**
Express's 4-argument middleware \`(err, req, res, next)\` catches errors from anywhere in the pipeline. Map error types to HTTP status codes here — not scattered across controllers.

**Never leak stack traces to clients in production.** Log internally, return a clean message externally.

**Rate limiting:**
Without rate limiting, one bad actor can exhaust your server with thousands of requests per second. \`express-rate-limit\` is simple and effective for most APIs.

**Tiered limits:**
- Public endpoints: 60 req/min
- Auth endpoints: 10 req/min (prevents brute force)
- Authenticated endpoints: 600 req/min

**Store rate limit state in Redis** (not memory) when you have multiple server instances. Otherwise one server's limit doesn't apply to requests hitting another.`,
        codeExample: `// middleware/errorHandler.js
export function errorHandler(err, req, res, next) {
  // Operational errors we threw intentionally
  if (err.isOperational) {
    return res.status(err.statusCode).json({ error: err.message });
  }

  // Postgres unique violation → 409
  if (err.code === "23505") {
    return res.status(409).json({ error: "Resource already exists" });
  }

  // Postgres foreign key violation → 422
  if (err.code === "23503") {
    return res.status(422).json({ error: "Referenced resource does not exist" });
  }

  // JWT errors (shouldn't reach here, but just in case)
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({ error: "Invalid token" });
  }

  // Unknown — log and return generic message
  console.error("[ERROR]", { message: err.message, stack: err.stack, path: req.path });
  res.status(500).json({
    error: process.env.NODE_ENV === "production"
      ? "Internal server error"
      : err.message,
  });
}

// Custom error class
export class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode  = statusCode;
    this.isOperational = true;
  }
}

// middleware/rateLimiter.js
import rateLimit from "express-rate-limit";

// General API limiter
export const apiLimiter = rateLimit({
  windowMs: 60 * 1000,  // 1 minute
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many requests — slow down." },
});

// Strict limiter for auth routes (brute-force prevention)
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,  // 15 minutes
  max: 10,
  message: { error: "Too many login attempts — try again later." },
});

// app.js — apply limiters
app.use("/api/v1", apiLimiter);
app.use("/api/v1/auth/login",    authLimiter);
app.use("/api/v1/auth/register", authLimiter);`,
      },
      {
        id: "ch7",
        title: "Deployment to Railway",
        description: "Ship the API to a real URL with a managed Postgres database.",
        content: `Railway is the best platform for deploying Node + Postgres APIs. You get a managed Postgres instance, environment variables, and automatic deploys from GitHub — free tier included.

**Steps:**
1. Push your code to GitHub
2. Create a new Railway project → connect your repo
3. Add a Postgres plugin — Railway provisions a managed DB instantly
4. Copy \`DATABASE_URL\` from the Postgres plugin into your service's env vars
5. Set all other env vars (JWT secrets, NODE_ENV=production)
6. Railway auto-deploys on every push to main

**Database migrations:**
Never run \`CREATE TABLE\` manually. Use a migration tool. \`node-pg-migrate\` or \`db-migrate\` are simple. Each migration is a file that Railway can run on deploy.

**Health check endpoint:**
Add a \`GET /health\` route that returns \`{ status: "ok" }\`. Railway (and any load balancer) pings this to verify the service is alive.`,
        codeExample: `// app.js — add health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// migrations/001_create_users.js (node-pg-migrate format)
exports.up = (pgm) => {
  pgm.createTable("users", {
    id:            { type: "uuid", primaryKey: true, default: pgm.func("gen_random_uuid()") },
    name:          { type: "text", notNull: true },
    email:         { type: "text", notNull: true, unique: true },
    password_hash: { type: "text", notNull: true },
    role:          { type: "text", notNull: true, default: "user",
                     check: "role IN ('admin', 'user')" },
    credits:       { type: "integer", notNull: true, default: 0 },
    deleted_at:    { type: "timestamptz" },
    created_at:    { type: "timestamptz", notNull: true, default: pgm.func("now()") },
  });

  pgm.createIndex("users", "email");
  pgm.createIndex("users", "created_at", {
    where: "deleted_at IS NULL",
    name: "idx_users_active",
  });
};

exports.down = (pgm) => pgm.dropTable("users");

// package.json scripts
{
  "scripts": {
    "dev":       "node --watch src/server.js",
    "start":     "node src/server.js",
    "migrate":   "node-pg-migrate up",
    "migrate:down": "node-pg-migrate down"
  }
}

# railway.toml
[deploy]
  startCommand = "npm run migrate && npm start"
  healthcheckPath = "/health"
  healthcheckTimeout = 30`,
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 3. FULL-STACK SAAS
  // ─────────────────────────────────────────────────────────────
  {
    id: "fullstack-saas",
    title: "Build a Full-Stack SaaS App",
    description:
      "Build a real SaaS product end-to-end: auth, dashboard, payments-ready, deployed to production.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind"],
    difficulty: "Advanced",
    duration: "10 hours",
    color: "#7c3aed",
    glowClass: "glow-purple",
    chapters: [
      {
        id: "ch1",
        title: "SaaS Architecture Overview",
        description: "How real SaaS products are structured before writing a single line.",
        content: `A SaaS product is not just a web app with a login screen. It needs:

**Multi-tenancy** — each customer's data is isolated. You can do this at the:
- Database level (separate DB per tenant — expensive, best isolation)
- Schema level (separate Postgres schema per tenant)
- Row level (RLS policies — the best tradeoff for most SaaS apps)

**Feature plan enforcement:**
- Free / Pro / Enterprise tiers control feature access
- Implement this in middleware, not in UI checks (UI checks are cosmetic, not security)

**Subscription state machine:**
- active → canceled → (grace period) → expired
- Each state change is an event you handle via webhooks (Stripe → your API)

**The tech stack we're using:**
- Next.js 15 (App Router) — fullstack framework
- Supabase — Postgres + Auth + Storage + Realtime
- Tailwind — styling
- Stripe — payments (chapter 7)`,
        codeExample: `-- Supabase: Row Level Security for multi-tenancy
CREATE TABLE notes (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title      TEXT NOT NULL,
  content    TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

-- Users can only see their own rows
CREATE POLICY "notes: select own"
  ON notes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "notes: insert own"
  ON notes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "notes: update own"
  ON notes FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "notes: delete own"
  ON notes FOR DELETE
  USING (auth.uid() = user_id);

-- Profiles table (extends auth.users)
CREATE TABLE profiles (
  id         UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username   TEXT UNIQUE,
  avatar_url TEXT,
  plan       TEXT NOT NULL DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'enterprise')),
  updated_at TIMESTAMPTZ DEFAULT now()
);

-- Auto-create profile on signup via trigger
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id) VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();`,
      },
      {
        id: "ch2",
        title: "Next.js + Supabase Auth",
        description: "Wire up sign-up, sign-in, and OAuth with Supabase SSR.",
        content: `Auth in a Next.js App Router app with Supabase SSR works differently from client-side auth. The session lives in cookies, and the server can read it on every request.

**The two clients:**
- \`createBrowserClient\` — for Client Components. Reads cookies from the browser.
- \`createServerClient\` — for Server Components, Route Handlers, and middleware. Reads cookies from the request.

**The auth flow:**
1. User fills sign-up form → calls \`supabase.auth.signUp()\`
2. Supabase sends a confirmation email
3. User clicks link → hits \`/auth/callback\` route handler
4. Route handler exchanges the code for a session → sets cookies
5. Redirects to dashboard — user is now logged in

**Server-side session check:**
In any Server Component: \`const { data: { user } } = await supabase.auth.getUser()\`. If \`user\` is null, the user is not logged in — redirect to login.`,
        codeExample: `// lib/supabase-server.ts
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import type { Database } from "@/types/supabase";

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cookiesToSet) => {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {}
        },
      },
    }
  );
}

// app/auth/callback/route.ts
import { NextRequest, NextResponse } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  if (!code) return NextResponse.redirect(\`\${origin}/auth/error\`);

  const cookieStore = await cookies();
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll: (cs) => cs.forEach(({ name, value, options }) => cookieStore.set(name, value, options)),
      },
    }
  );

  const { error } = await supabase.auth.exchangeCodeForSession(code);
  if (error) return NextResponse.redirect(\`\${origin}/auth/error\`);
  return NextResponse.redirect(\`\${origin}/dashboard\`);
}

// app/(app)/dashboard/page.tsx — server-side session check
import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("username, plan")
    .eq("id", user.id)
    .single();

  return (
    <main>
      <h1>Welcome back, {profile?.username ?? user.email}</h1>
      <p>Plan: {profile?.plan}</p>
    </main>
  );
}`,
      },
      {
        id: "ch3",
        title: "Dashboard Layout & Data Fetching",
        description: "Build the core app shell with a sidebar, topbar, and real data.",
        content: `The dashboard is the heart of a SaaS app. Every authenticated user lands here.

**App shell pattern:**
- \`app/(app)/layout.tsx\` — sidebar + topbar. This wraps all authenticated pages.
- Individual pages (\`dashboard\`, \`notes\`, \`settings\`) render in the main content area.

**Sidebar navigation:**
The sidebar links are hardcoded. The active link is highlighted using \`usePathname()\` in a Client Component wrapper. Keep the layout itself as a Server Component — only the nav needs to be a client component.

**Data fetching in Server Components:**
Fetch data directly in the page component. No \`useEffect\`, no loading state, no client-side fetch. The server renders the HTML with data already in it — faster first paint, better SEO.

**Suspense for async pages:**
Wrap slow data fetches in \`<Suspense fallback={<Skeleton />}>\`. The page shell renders immediately; the slow content streams in after. This makes the app feel instant.`,
        codeExample: `// app/(app)/layout.tsx — Server Component shell
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import { createClient } from "@/lib/supabase-server";
import { redirect } from "next/navigation";

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("username, avatar_url, plan")
    .eq("id", user.id)
    .single();

  return (
    <div className="flex h-screen bg-gray-950">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <Topbar user={user} profile={profile} />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}

// components/Sidebar.tsx — "use client" for active link
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Settings, CreditCard } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard",  icon: LayoutDashboard },
  { href: "/notes",     label: "Notes",       icon: FileText },
  { href: "/billing",   label: "Billing",     icon: CreditCard },
  { href: "/settings",  label: "Settings",    icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-56 border-r border-white/5 flex flex-col">
      <div className="p-4 text-lg font-bold text-white">NotesApp</div>
      <nav className="flex-1 px-2 py-4 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className={\`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors
                \${active ? "bg-violet-600/20 text-violet-400" : "text-gray-400 hover:text-white hover:bg-white/5"}\`}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}

// app/(app)/notes/page.tsx — Server Component with data
import { createClient } from "@/lib/supabase-server";
import { NoteCard } from "@/components/NoteCard";

export default async function NotesPage() {
  const supabase = await createClient();
  const { data: notes } = await supabase
    .from("notes")
    .select("id, title, content, created_at")
    .order("created_at", { ascending: false });

  return (
    <div>
      <h1>My Notes</h1>
      <div className="grid grid-cols-3 gap-4">
        {notes?.map((note) => <NoteCard key={note.id} note={note} />)}
      </div>
    </div>
  );
}`,
      },
      {
        id: "ch4",
        title: "CRUD with Server Actions",
        description: "Create, update, and delete records without writing API routes.",
        content: `Server Actions are Next.js's way to run server-side code from a form or button click — no API route needed.

**Why Server Actions over API routes for CRUD:**
- Less code — no \`fetch()\`, no \`JSON.stringify\`, no route handler
- Automatic CSRF protection (Next.js handles this)
- Can be called from both Server and Client Components
- Form submissions work even with JavaScript disabled

**The pattern:**
1. Create a file with \`"use server"\` at the top
2. Write async functions — they run on the server
3. Call them from Client Components or \`<form action={...}>\`
4. After mutations, call \`revalidatePath()\` to refresh server data

**Optimistic updates:**
Use \`useOptimistic\` in client components to instantly show the expected result of a mutation before the server responds. If the server fails, roll back. This makes the UI feel instant.`,
        codeExample: `// actions/notes.ts
"use server";
import { createClient } from "@/lib/supabase-server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";

const NoteSchema = z.object({
  title:   z.string().min(1).max(100).trim(),
  content: z.string().min(1).trim(),
});

export async function createNote(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const parsed = NoteSchema.safeParse({
    title:   formData.get("title"),
    content: formData.get("content"),
  });
  if (!parsed.success) return { error: parsed.error.flatten() };

  const { error } = await supabase.from("notes").insert({
    ...parsed.data,
    user_id: user.id,
  });

  if (error) return { error: error.message };
  revalidatePath("/notes");
}

export async function deleteNote(noteId: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  await supabase.from("notes").delete().eq("id", noteId).eq("user_id", user.id);
  revalidatePath("/notes");
}

export async function updateNote(noteId: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  const parsed = NoteSchema.safeParse({
    title:   formData.get("title"),
    content: formData.get("content"),
  });
  if (!parsed.success) return { error: parsed.error.flatten() };

  await supabase.from("notes").update(parsed.data).eq("id", noteId).eq("user_id", user.id);
  revalidatePath("/notes");
}

// components/CreateNoteForm.tsx — Client Component
"use client";
import { createNote } from "@/actions/notes";
import { useFormState, useFormStatus } from "react-dom";

function SubmitButton() {
  const { pending } = useFormStatus();
  return <button type="submit" disabled={pending}>{pending ? "Saving..." : "Create Note"}</button>;
}

export function CreateNoteForm() {
  const [state, action] = useFormState(createNote, null);

  return (
    <form action={action} className="space-y-4">
      <input name="title" placeholder="Title" required />
      <textarea name="content" placeholder="Content..." required />
      {state?.error && <p className="text-red-400 text-sm">Something went wrong.</p>}
      <SubmitButton />
    </form>
  );
}`,
      },
      {
        id: "ch5",
        title: "Feature Gating by Plan",
        description: "Enforce Free vs Pro limits on the server — not just in the UI.",
        content: `Feature gating means restricting what users can do based on their plan. This is how SaaS products monetize.

**The golden rule: gate on the server.** UI-only gates are cosmetic — any user can inspect the HTML and bypass them. The gate must be enforced in your Server Actions and API routes.

**Plan limits example:**
- Free: up to 5 notes
- Pro: unlimited notes, file attachments, export
- Enterprise: custom limits, SSO, audit log

**Checking the plan:**
In your Server Actions, fetch the user's \`profile.plan\` from Supabase before allowing the operation. If they're on free and have hit the limit, return an error.

**Showing upgrade prompts:**
Pass the plan from server to the Client Component. If the user is on Free and tries a Pro feature, show a modal instead of performing the action. The modal links to billing.`,
        codeExample: `// actions/notes.ts — plan-enforced create
export async function createNote(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/auth/login");

  // Check plan limits
  const { data: profile } = await supabase
    .from("profiles")
    .select("plan")
    .eq("id", user.id)
    .single();

  if (profile?.plan === "free") {
    const { count } = await supabase
      .from("notes")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id);

    if ((count ?? 0) >= 5) {
      return { error: "Free plan limit reached. Upgrade to Pro for unlimited notes." };
    }
  }

  // ... rest of create logic
}

// lib/plans.ts — central plan config
export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    limits: { notes: 5, attachments: false, export: false },
  },
  pro: {
    name: "Pro",
    price: 9,
    limits: { notes: Infinity, attachments: true, export: true },
  },
} as const;

export type Plan = keyof typeof PLANS;

export function canUseFeature(plan: Plan, feature: keyof typeof PLANS.pro.limits) {
  return PLANS[plan].limits[feature] !== false;
}

// components/UpgradeGate.tsx — wraps Pro features
"use client";
import { PLANS, canUseFeature, type Plan } from "@/lib/plans";

export function UpgradeGate({
  plan,
  feature,
  children,
}: {
  plan: Plan;
  feature: "attachments" | "export";
  children: React.ReactNode;
}) {
  if (canUseFeature(plan, feature)) return <>{children}</>;

  return (
    <div className="border border-violet-500/30 rounded-lg p-4 text-center">
      <p className="text-sm text-gray-400 mb-3">
        This feature is available on the <strong>Pro plan</strong>.
      </p>
      <a href="/billing" className="btn-primary text-xs">Upgrade to Pro →</a>
    </div>
  );
}`,
      },
      {
        id: "ch6",
        title: "Stripe Checkout & Webhooks",
        description: "Add real subscription billing with Stripe.",
        content: `Stripe is the standard for SaaS payments. You never handle card data — Stripe does. You just redirect users to their hosted checkout page.

**The payment flow:**
1. User clicks "Upgrade to Pro"
2. Your server creates a Stripe Checkout Session
3. User is redirected to Stripe's hosted checkout page
4. User completes payment
5. Stripe redirects user back to your \`/billing/success\` page
6. Stripe also sends a webhook to your server confirming payment

**Why webhooks?** The redirect to \`/success\` can be blocked (network issues, user closes tab). The webhook is the reliable confirmation — always update the DB based on the webhook, never based on the redirect.

**Key webhook events:**
- \`checkout.session.completed\` → payment successful, update plan to Pro
- \`customer.subscription.deleted\` → subscription canceled, downgrade to Free
- \`invoice.payment_failed\` → payment failed, notify user`,
        codeExample: `// app/api/stripe/checkout/route.ts
import Stripe from "stripe";
import { createClient } from "@/lib/supabase-server";
import { NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    line_items: [{
      price: process.env.STRIPE_PRO_PRICE_ID!, // from Stripe dashboard
      quantity: 1,
    }],
    customer_email: user.email,
    metadata: { userId: user.id },
    success_url: \`\${process.env.NEXT_PUBLIC_APP_URL}/billing/success\`,
    cancel_url:  \`\${process.env.NEXT_PUBLIC_APP_URL}/billing\`,
  });

  return NextResponse.json({ url: session.url });
}

// app/api/stripe/webhook/route.ts
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);
// Use service role key — bypasses RLS for admin operations
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig  = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.CheckoutSession;
      const userId  = session.metadata?.userId;
      if (userId) {
        await supabase.from("profiles").update({ plan: "pro" }).eq("id", userId);
      }
      break;
    }
    case "customer.subscription.deleted": {
      const sub    = event.data.object as Stripe.Subscription;
      const userId = sub.metadata?.userId;
      if (userId) {
        await supabase.from("profiles").update({ plan: "free" }).eq("id", userId);
      }
      break;
    }
  }

  return NextResponse.json({ received: true });
}`,
      },
      {
        id: "ch7",
        title: "Deployment to Vercel + Supabase",
        description: "Ship to production with automatic deploys and a managed database.",
        content: `Deploying a Next.js + Supabase app is straightforward. Vercel (the company behind Next.js) has first-class support.

**Production checklist before deploying:**

1. **Environment variables** — add all env vars to Vercel's project settings
2. **Supabase Auth redirect URLs** — in Supabase dashboard → Auth → URL Configuration, add your production domain to "Redirect URLs" (e.g., \`https://yourapp.vercel.app/**\`)
3. **Stripe webhook** — create a new webhook endpoint in Stripe pointing to your production URL: \`https://yourapp.vercel.app/api/stripe/webhook\`
4. **RLS policies** — double-check all tables have RLS enabled and policies are correct
5. **Seed data** — if needed, run any initial data setup

**Vercel deployment steps:**
1. Push code to GitHub
2. Import project in Vercel → connect repo
3. Add environment variables
4. Deploy — Vercel builds and deploys automatically

**Preview deployments:** Every PR gets its own preview URL. Share with stakeholders for review before merging to production.`,
        codeExample: `# .env.local — local development
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key

STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_PRO_PRICE_ID=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000

# Vercel env vars — set the same variables in Vercel dashboard
# with production values (sk_live_... instead of sk_test_...)

// vercel.json — optional, for custom regions or headers
{
  "headers": [
    {
      "source": "/api/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options",        "value": "DENY" }
      ]
    }
  ]
}

// next.config.ts — production hardening
import type { NextConfig } from "next";

const config: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*.supabase.co" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-DNS-Prefetch-Control", value: "on" },
          { key: "Referrer-Policy",        value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default config;`,
      },
    ],
  },

  // ─────────────────────────────────────────────────────────────
  // 4. CLI TOOL
  // ─────────────────────────────────────────────────────────────
  {
    id: "cli-tool",
    title: "Build a CLI Tool",
    description:
      "Build a real command-line tool developers actually use. File processing, interactive prompts, config files.",
    stack: ["Node.js", "TypeScript"],
    difficulty: "Intermediate",
    duration: "4 hours",
    color: "#00d4ff",
    glowClass: "glow-cyan",
    chapters: [
      {
        id: "ch1",
        title: "CLI Architecture & Entry Point",
        description: "Structure a CLI tool like a real npm package.",
        content: `A professional CLI tool is:
- **Distributed as an npm package** with a \`bin\` entry point
- **Self-documenting** — \`--help\` always works
- **Composable** — subcommands (like \`git commit\`, \`git push\`)
- **Config-aware** — reads from \`~/.toolrc\` or local \`.toolrc\`

**The shebang line** (\`#!/usr/bin/env node\`) tells the OS to run the script with node. This is what makes a .js file directly executable.

**Commander.js** is the industry standard for building CLIs in Node. It handles argument parsing, help text generation, and command routing automatically.

**TypeScript + tsx:** Use \`tsx\` to run TypeScript files directly without compiling. For the published package, compile to JS first and ship the dist folder.`,
        codeExample: `#!/usr/bin/env node
// bin/index.ts
import { Command } from "commander";
import { readFileSync } from "fs";
import { join } from "path";

const pkg = JSON.parse(
  readFileSync(join(import.meta.dirname, "../package.json"), "utf8")
);

const program = new Command();

program
  .name("devtool")
  .description("A developer productivity CLI")
  .version(pkg.version)
  .addHelpText("after", \`
Examples:
  $ devtool init my-project
  $ devtool generate component Button
  $ devtool config --list
  \`);

program
  .command("init <project-name>")
  .description("Scaffold a new project from a template")
  .option("-t, --template <name>", "Template to use", "default")
  .option("--no-git", "Skip git initialization")
  .option("--no-install", "Skip npm install")
  .action(async (projectName, options) => {
    const { initCommand } = await import("../src/commands/init.js");
    await initCommand(projectName, options);
  });

program
  .command("generate <type> <name>")
  .alias("g")
  .description("Generate a component, service, or hook")
  .option("-d, --dir <path>", "Output directory", "./src")
  .action(async (type, name, options) => {
    const { generateCommand } = await import("../src/commands/generate.js");
    await generateCommand(type, name, options);
  });

program.parse();

// package.json
{
  "name": "devtool",
  "version": "1.0.0",
  "bin": { "devtool": "./dist/bin/index.js" },
  "scripts": {
    "dev":   "tsx bin/index.ts",
    "build": "tsc",
    "start": "node dist/bin/index.js"
  }
}`,
      },
      {
        id: "ch2",
        title: "Interactive Prompts with Inquirer",
        description: "Build guided flows with dropdowns, checkboxes, and confirmations.",
        content: `The best CLIs guide users through a flow — they don't just fail with an error if an argument is missing.

**Inquirer.js** is the standard library for interactive terminal prompts. It supports:
- \`input\` — text input with optional validation
- \`select\` — single-choice dropdown
- \`checkbox\` — multi-choice checkboxes
- \`confirm\` — yes/no confirmation
- \`password\` — hidden input for secrets

**Progressive disclosure:**
Ask follow-up questions based on earlier answers. Use the \`when\` property to conditionally show prompts.

**Validation:**
Each prompt can have a \`validate\` function. Return a string for the error message, or \`true\` to pass. This runs synchronously before moving to the next prompt.

**Skip prompts if flag provided:**
If the user already passed the value as a flag (\`--template react\`), skip the interactive prompt for that option. This lets both interactive and scripted usage work.`,
        codeExample: `// src/commands/init.ts
import inquirer from "inquirer";
import chalk from "chalk";
import ora from "ora";

interface InitOptions {
  template?: string;
  git: boolean;
  install: boolean;
}

export async function initCommand(projectName: string, options: InitOptions) {
  console.log(chalk.cyan(\`\\n  Creating project: \${chalk.bold(projectName)}\\n\`));

  // Only ask what wasn't provided as flags
  const answers = await inquirer.prompt([
    {
      type: "select",
      name: "template",
      message: "Choose a template:",
      choices: [
        { name: "Default (HTML/CSS/JS)",      value: "default" },
        { name: "React + TypeScript",         value: "react-ts" },
        { name: "Next.js + Tailwind",         value: "next-tailwind" },
        { name: "Express API",                value: "express-api" },
      ],
      default: "default",
      when: !options.template,
    },
    {
      type: "checkbox",
      name: "extras",
      message: "Add extras:",
      choices: [
        { name: "ESLint",   value: "eslint",   checked: true },
        { name: "Prettier", value: "prettier", checked: true },
        { name: "Husky (git hooks)", value: "husky" },
        { name: "Docker",   value: "docker" },
      ],
    },
    {
      type: "confirm",
      name: "openEditor",
      message: "Open in VS Code after creation?",
      default: true,
    },
  ]);

  const template = options.template ?? answers.template;

  // Show a spinner for async operations
  const spinner = ora("Copying template files...").start();
  try {
    await copyTemplate(template, projectName);
    spinner.succeed(chalk.green("Template copied"));

    if (answers.extras.includes("eslint")) {
      spinner.start("Setting up ESLint...");
      await setupEslint(projectName);
      spinner.succeed("ESLint configured");
    }

    if (options.install) {
      spinner.start("Installing dependencies...");
      await runCommand("npm install", { cwd: projectName });
      spinner.succeed("Dependencies installed");
    }

    if (options.git) {
      spinner.start("Initializing git...");
      await runCommand("git init && git add -A && git commit -m 'chore: initial commit'", { cwd: projectName });
      spinner.succeed("Git initialized");
    }

  } catch (err) {
    spinner.fail(chalk.red("Something went wrong"));
    throw err;
  }

  // Success summary
  console.log(chalk.green("\\n  ✓ Project created!\\n"));
  console.log("  Next steps:");
  console.log(chalk.cyan(\`  cd \${projectName}\`));
  if (!options.install) console.log(chalk.cyan("  npm install"));
  console.log(chalk.cyan("  npm run dev"));
  console.log();
}`,
      },
      {
        id: "ch3",
        title: "Config Files & User Preferences",
        description: "Persist settings across sessions with a config file.",
        content: `Great CLIs remember user preferences. The config pattern: read from a config file at startup, write back when settings change.

**Config file locations (in order of preference):**
1. \`.toolrc.json\` in the current project directory — project-level config
2. \`~/.config/devtool/config.json\` — global user config
3. Defaults built into the CLI

**The \`Conf\` package** handles the global config location and JSON parsing for you. It stores config in the OS-appropriate location (\`AppData\` on Windows, \`~/.config\` on Linux).

**Project-level config:** Walk up the directory tree looking for \`.toolrc.json\`. This is how tools like ESLint and Prettier work — they respect the nearest config file.

**Config command:**
Expose a \`config\` subcommand: \`devtool config --list\`, \`devtool config set theme dark\`, \`devtool config get theme\`.`,
        codeExample: `// src/config.ts
import Conf from "conf";
import { findUp } from "find-up";
import { readFile } from "fs/promises";

// Global user config (stored in ~/.config/devtool/config.json)
const globalConf = new Conf({
  projectName: "devtool",
  defaults: {
    theme:     "dark",
    language:  "typescript",
    packageManager: "npm",
    autoInstall: true,
  },
});

// Project-level config (.toolrc.json walk-up)
export async function getProjectConfig(): Promise<Record<string, unknown>> {
  const configPath = await findUp(".toolrc.json");
  if (!configPath) return {};
  try {
    const content = await readFile(configPath, "utf8");
    return JSON.parse(content);
  } catch {
    return {};
  }
}

// Merged config: project overrides global
export async function getConfig() {
  const projectConfig = await getProjectConfig();
  return { ...globalConf.store, ...projectConfig };
}

// Config commands
export const configCommands = {
  list: async () => {
    const config = await getConfig();
    console.table(config);
  },

  get: (key: string) => {
    const value = globalConf.get(key);
    if (value === undefined) {
      console.error(\`Unknown config key: \${key}\`);
      process.exit(1);
    }
    console.log(value);
  },

  set: (key: string, value: string) => {
    const validKeys = ["theme", "language", "packageManager", "autoInstall"];
    if (!validKeys.includes(key)) {
      console.error(\`Unknown key: \${key}. Valid keys: \${validKeys.join(", ")}\`);
      process.exit(1);
    }
    globalConf.set(key, value);
    console.log(\`✓ Set \${key} = \${value}\`);
  },

  reset: () => {
    globalConf.clear();
    console.log("✓ Config reset to defaults");
  },
};

// Register in Commander
program
  .command("config")
  .description("Manage CLI configuration")
  .option("--list",            "List all config values")
  .option("--get <key>",       "Get a config value")
  .option("--set <key=value>", "Set a config value")
  .option("--reset",           "Reset to defaults")
  .action(async (opts) => {
    if (opts.list)  return configCommands.list();
    if (opts.get)   return configCommands.get(opts.get);
    if (opts.set) {
      const [key, value] = opts.set.split("=");
      return configCommands.set(key, value);
    }
    if (opts.reset) return configCommands.reset();
    program.help();
  });`,
      },
      {
        id: "ch4",
        title: "File Generation from Templates",
        description: "Generate boilerplate files with dynamic content from templates.",
        content: `The \`generate\` command is one of the most useful CLI features. It creates files from templates, saving developers from copying and editing boilerplate.

**Template engine options:**
- **Handlebars** — simple \`{{variable}}\` syntax, logic with \`{{#if}}\`, \`{{#each}}\`
- **EJS** — use JavaScript directly in templates (\`<%= name %>\`)
- **String replace** — for simple templates, just regex replace is fine

**Template file organization:**
Store templates in a \`templates/\` directory inside your package. Each template is a directory with files. Filenames can contain variables: \`{{name}}.component.tsx\`.

**Transform the name:** developers type \`Button\` and expect the generated file to handle casing — \`ButtonComponent.tsx\`, class name \`Button\`, import path \`button.component\`. Use a utility like \`change-case\` to transform the name automatically.`,
        codeExample: `// src/commands/generate.ts
import { mkdir, writeFile, readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { pascalCase, camelCase, kebabCase } from "change-case";
import chalk from "chalk";
import ora from "ora";

const __dirname = dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = join(__dirname, "../../templates");

// templates/component/{{kebab}}.tsx.hbs
const COMPONENT_TEMPLATE = \`import React from "react";

interface {{Pascal}}Props {
  className?: string;
  children?: React.ReactNode;
}

export function {{Pascal}}({ className, children }: {{Pascal}}Props) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

export default {{Pascal}};
\`;

// templates/hook/use-{{kebab}}.ts.hbs
const HOOK_TEMPLATE = \`import { useState, useCallback } from "react";

export function use{{Pascal}}() {
  const [state, setState] = useState<unknown>(null);

  const action = useCallback(async () => {
    // TODO: implement
  }, []);

  return { state, action };
}
\`;

const TEMPLATES: Record<string, string> = {
  component: COMPONENT_TEMPLATE,
  hook:      HOOK_TEMPLATE,
};

interface GenerateOptions {
  dir: string;
}

export async function generateCommand(type: string, name: string, options: GenerateOptions) {
  const template = TEMPLATES[type];
  if (!template) {
    console.error(chalk.red(\`Unknown type: \${type}. Available: \${Object.keys(TEMPLATES).join(", ")}\`));
    process.exit(1);
  }

  const pascal = pascalCase(name);
  const kebab  = kebabCase(name);
  const camel  = camelCase(name);

  const content = template
    .replace(/\\{\\{Pascal\\}\\}/g, pascal)
    .replace(/\\{\\{kebab\\}\\}/g,  kebab)
    .replace(/\\{\\{camel\\}\\}/g,  camel);

  const filename = type === "hook"
    ? \`use-\${kebab}.ts\`
    : \`\${kebab}.\${type}.tsx\`;

  const outputPath = join(process.cwd(), options.dir, filename);

  const spinner = ora(\`Generating \${type}...\`).start();
  try {
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, content, "utf8");
    spinner.succeed(\`Created \${chalk.cyan(outputPath)}\`);
  } catch (err) {
    spinner.fail(chalk.red("Generation failed"));
    throw err;
  }
}`,
      },
      {
        id: "ch5",
        title: "Colored Output & Progress",
        description: "Make your CLI readable and professional with chalk, ora, and figures.",
        content: `Terminal output is your CLI's UI. Raw \`console.log\` strings feel amateur. Professional CLIs use color, icons, and progress indicators.

**Key libraries:**
- \`chalk\` — colors and text styling (\`chalk.green("✓")\`, \`chalk.red.bold("Error")\`)
- \`ora\` — spinner for async operations
- \`cli-progress\` — progress bars for batch operations
- \`boxen\` — bordered boxes for banners and summaries
- \`figures\` — cross-platform special characters (✓ ✗ ℹ ⚠)

**Logging levels:**
Create a \`logger\` module with \`success\`, \`error\`, \`warn\`, \`info\`, and \`debug\` methods. Debug is silent by default — enabled with \`--verbose\` flag. This is how real CLIs work.

**Respect NO_COLOR:**
Some users run CLIs in CI environments where ANSI codes break output. Check \`process.env.NO_COLOR\` and disable chalk accordingly. Chalk v5 handles this automatically.`,
        codeExample: `// src/logger.ts
import chalk from "chalk";
import figures from "figures";
import boxen from "boxen";

const IS_VERBOSE = process.argv.includes("--verbose") || process.argv.includes("-v");

export const logger = {
  success: (msg: string) =>
    console.log(\`  \${chalk.green(figures.tick)} \${chalk.green(msg)}\`),

  error: (msg: string, hint?: string) => {
    console.error(\`  \${chalk.red(figures.cross)} \${chalk.red.bold("Error:")} \${msg}\`);
    if (hint) console.error(\`    \${chalk.dim("→")} \${chalk.dim(hint)}\`);
  },

  warn: (msg: string) =>
    console.warn(\`  \${chalk.yellow(figures.warning)} \${chalk.yellow(msg)}\`),

  info: (msg: string) =>
    console.log(\`  \${chalk.blue(figures.info)} \${msg}\`),

  debug: (msg: string) => {
    if (IS_VERBOSE) console.log(\`  \${chalk.dim("[debug]")} \${chalk.dim(msg)}\`);
  },

  step: (current: number, total: number, msg: string) =>
    console.log(\`  \${chalk.dim(\`[\${current}/\${total}]\`)} \${msg}\`),

  banner: (title: string, subtitle?: string) =>
    console.log(
      boxen(\`\${chalk.bold.cyan(title)}\${subtitle ? \`\\n\${chalk.dim(subtitle)}\` : ""}\`, {
        padding: 1,
        margin: { top: 1, bottom: 1, left: 0, right: 0 },
        borderStyle: "round",
        borderColor: "cyan",
      })
    ),

  table: (data: Record<string, unknown>) => {
    const maxKey = Math.max(...Object.keys(data).map((k) => k.length));
    Object.entries(data).forEach(([key, val]) => {
      console.log(\`  \${chalk.dim(key.padEnd(maxKey + 2))}\${chalk.white(String(val))}\`);
    });
  },
};

// Usage example
logger.banner("devtool v1.0.0", "Developer productivity CLI");
logger.info("Initializing project...");
logger.step(1, 3, "Copying template files");
logger.step(2, 3, "Installing dependencies");
logger.step(3, 3, "Setting up git");
logger.success("Project created successfully!");
logger.table({ Template: "next-tailwind", Directory: "./my-app", Git: "yes" });`,
      },
      {
        id: "ch6",
        title: "Testing & Publishing to npm",
        description: "Write CLI tests and publish your tool so anyone can install it.",
        content: `Once the CLI works locally, you need to test it reliably and ship it to npm so others can install it with \`npm i -g devtool\`.

**Testing CLIs:**
Use \`execa\` to run CLI commands in tests and assert on stdout/stderr/exit code. This tests the actual behavior, not mocked internals.

**Before publishing checklist:**
1. \`npm run build\` — compile TypeScript to \`dist/\`
2. \`chmod +x dist/bin/index.js\` — make it executable
3. \`npm link\` — install locally to test as if it were installed globally
4. \`npm pack\` — preview what files will be published
5. Update \`package.json\`: \`name\`, \`version\`, \`description\`, \`keywords\`, \`repository\`
6. Add \`.npmignore\` — exclude source, tests, and config files from the published package

**Semantic versioning:**
- Patch (\`1.0.1\`): bug fixes
- Minor (\`1.1.0\`): new features, backward compatible
- Major (\`2.0.0\`): breaking changes`,
        codeExample: `// tests/cli.test.ts (using vitest + execa)
import { describe, it, expect } from "vitest";
import { execa } from "execa";
import { mkdtemp, rm } from "fs/promises";
import { tmpdir } from "os";
import { join } from "path";

const CLI = join(process.cwd(), "dist/bin/index.js");

describe("devtool CLI", () => {
  it("shows version", async () => {
    const { stdout } = await execa("node", [CLI, "--version"]);
    expect(stdout).toMatch(/\\d+\\.\\d+\\.\\d+/);
  });

  it("shows help", async () => {
    const { stdout } = await execa("node", [CLI, "--help"]);
    expect(stdout).toContain("init");
    expect(stdout).toContain("generate");
    expect(stdout).toContain("config");
  });

  it("generates a component", async () => {
    const tmpDir = await mkdtemp(join(tmpdir(), "devtool-test-"));
    try {
      await execa("node", [CLI, "generate", "component", "Button", "--dir", "."], { cwd: tmpDir });
      const files = await readdir(tmpDir);
      expect(files).toContain("button.component.tsx");
    } finally {
      await rm(tmpDir, { recursive: true });
    }
  });

  it("exits with error for unknown command", async () => {
    await expect(execa("node", [CLI, "unknown-cmd"])).rejects.toMatchObject({
      exitCode: 1,
    });
  });
});

// package.json — publish config
{
  "name": "@yourusername/devtool",
  "version": "1.0.0",
  "description": "A developer productivity CLI",
  "keywords": ["cli", "scaffold", "generator", "developer-tools"],
  "bin": { "devtool": "./dist/bin/index.js" },
  "files": ["dist", "templates", "README.md"],
  "engines": { "node": ">=18" },
  "scripts": {
    "build":     "tsc && chmod +x dist/bin/index.js",
    "prepublish": "npm run build && npm test"
  }
}

# .npmignore
src/
tests/
*.ts
tsconfig.json
.env*
node_modules/

# Publish commands
npm login                  # authenticate with npm
npm version patch          # bump version (or minor/major)
npm publish --access public  # publish scoped package publicly`,
      },
    ],
  },
];

export function getProject(id: string) {
  return projects.find((p) => p.id === id);
}
