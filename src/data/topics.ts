import type { TopicContent } from "@/types";

export const topics: TopicContent[] = [
  // ─────────────────────────────────────────────────
  // FRONTEND
  // ─────────────────────────────────────────────────

  {
    id: "html-basics",
    techId: "html",
    categoryId: "frontend",
    title: "HTML — Structure & Semantics",
    theory: `HTML is the skeleton of every web page. It defines the **structure and meaning** of content — not how it looks.

Professional devs think in **semantics first**: using the right element for the right job.

**Key rules in production code:**
- Use \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\` — not just divs everywhere
- Every image needs an \`alt\` attribute (accessibility + SEO)
- Form inputs must have associated \`<label>\` elements
- Use heading hierarchy (\`h1\` → \`h2\` → \`h3\`) — never skip levels

**The DOCTYPE declaration** tells the browser which HTML version to render. Always include \`<!DOCTYPE html>\`.`,
    useCases: [
      "Landing pages, dashboards, web applications",
      "Email templates (a special subset of HTML)",
      "Progressive Web Apps (PWA) shells",
      "Server-rendered pages from any backend framework",
    ],
    codeExample: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Product Dashboard</title>
  <link rel="stylesheet" href="styles.css" />
</head>
<body>
  <header>
    <nav aria-label="Main navigation">
      <a href="/" aria-current="page">Home</a>
      <a href="/products">Products</a>
    </nav>
  </header>

  <main>
    <section aria-labelledby="featured-heading">
      <h1 id="featured-heading">Featured Products</h1>

      <article class="product-card">
        <img
          src="/product.webp"
          alt="Wireless headphones in matte black"
          width="400" height="300"
          loading="lazy"
        />
        <h2>Wireless Pro Headphones</h2>
        <p>40-hour battery · ANC · Hi-Res Audio</p>
        <a href="/products/1" class="btn">View Details</a>
      </article>
    </section>
  </main>

  <footer>
    <p>&copy; 2026 Company Inc.</p>
  </footer>
</body>
</html>`,
    nextTopics: ["CSS Layouts", "JavaScript DOM", "Accessibility"],
  },

  {
    id: "css-layouts",
    techId: "css",
    categoryId: "frontend",
    title: "CSS — Layouts, Variables & Animations",
    theory: `CSS controls everything visual on the web. Modern CSS is powerful enough to build any layout without JavaScript.

**The two layout tools every dev must master:**
- **Flexbox** — one-dimensional layouts (rows or columns). Nav bars, card rows, centering.
- **CSS Grid** — two-dimensional layouts (rows AND columns). Page structure, dashboards.

**CSS Custom Properties (variables):**
Define colors, spacing, and fonts once in \`:root\` and reference them everywhere. Changing a theme means changing one value, not hunting through 500 lines of CSS.

**\`clamp()\` for fluid typography:**
\`font-size: clamp(1rem, 2.5vw, 2rem)\` scales smoothly between the min and max based on viewport width. No media query breakpoints needed.

**Transitions vs Animations:**
- \`transition\`: simple A → B on state change (hover, focus)
- \`@keyframes\`: multi-step, looping, or auto-playing animations`,
    useCases: [
      "Responsive dashboards with CSS Grid areas",
      "Smooth micro-interactions with transitions on hover/focus",
      "Dark mode toggling using CSS variables and a data attribute",
      "Skeleton loading screens with CSS animations",
    ],
    codeExample: `/* ── Variables ──────────────────────────────── */
:root {
  --color-bg:      #0d0d1a;
  --color-primary: #e94560;
  --color-text:    #e2e8f0;
  --color-muted:   #94a3b8;
  --radius:        8px;
  --transition:    0.2s ease;
}

/* ── Flexbox: nav bar ───────────────────────── */
.nav {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem 2rem;
}

.nav__links {
  display: flex;
  list-style: none;
  gap: 1.5rem;
}

/* ── CSS Grid: dashboard layout ─────────────── */
.dashboard {
  display: grid;
  grid-template-areas:
    "sidebar header"
    "sidebar main"
    "sidebar footer";
  grid-template-columns: 240px 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.sidebar { grid-area: sidebar; }
.header  { grid-area: header; }
.main    { grid-area: main; }

/* ── Fluid typography ───────────────────────── */
.hero__title {
  font-size: clamp(1.75rem, 4vw, 3.5rem);
  line-height: 1.1;
  font-weight: 800;
}

/* ── Transition on hover ────────────────────── */
.card {
  background: #16213e;
  border: 1px solid #2d2d4e;
  border-radius: var(--radius);
  padding: 1.5rem;
  transition: transform var(--transition), box-shadow var(--transition);
}

.card:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 32px rgba(233, 69, 96, 0.2);
}

/* ── Keyframe animation ─────────────────────── */
@keyframes pulse-glow {
  0%, 100% { opacity: 1; box-shadow: 0 0 8px var(--color-primary); }
  50%       { opacity: 0.6; box-shadow: 0 0 24px var(--color-primary); }
}

.badge--live {
  animation: pulse-glow 2s ease-in-out infinite;
}

/* ── Dark mode via CSS variable swap ────────── */
[data-theme="light"] {
  --color-bg:   #ffffff;
  --color-text: #1a1a2e;
}`,
    nextTopics: ["JavaScript DOM", "React Components", "Tailwind CSS"],
  },

  {
    id: "javascript-functions",
    techId: "javascript",
    categoryId: "frontend",
    title: "JavaScript — Functions, Closures & Async",
    theory: `Functions are the core unit of JavaScript. Understanding how they work — especially **closures** and **async patterns** — separates junior devs from senior ones.

**A closure** is when an inner function retains access to its outer function's variables even after the outer function has returned. This is the basis of module patterns, factory functions, and memoization.

**Arrow functions vs regular functions:**
- Arrow functions don't have their own \`this\` — they inherit from the enclosing scope
- Regular functions have their own \`this\` — critical for object methods

**Async/Await:**
Built on top of Promises. \`async\` functions always return a Promise. \`await\` pauses execution until the Promise resolves. Always wrap in try/catch — unhandled rejections crash Node processes.`,
    useCases: [
      "API call debouncing (search bars, form submissions)",
      "Module pattern for encapsulating private state",
      "Memoizing expensive pure functions (sorting, filtering large datasets)",
      "Async data fetching from REST APIs or GraphQL",
    ],
    codeExample: `// ── Closure: counter factory ─────────────────────
function createCounter(initial = 0) {
  let count = initial; // private — closure captures this

  return {
    increment: () => ++count,
    decrement: () => --count,
    reset:     () => { count = initial; },
    value:     () => count,
  };
}

const cart = createCounter(0);
cart.increment(); // 1
cart.increment(); // 2
console.log(cart.value()); // 2

// ── Memoization ───────────────────────────────────
function memoize(fn) {
  const cache = new Map();
  return function (...args) {
    const key = JSON.stringify(args);
    if (cache.has(key)) return cache.get(key);
    const result = fn.apply(this, args);
    cache.set(key, result);
    return result;
  };
}

const expensiveCalc = memoize((n) => n * n * n);
expensiveCalc(10); // computed
expensiveCalc(10); // from cache

// ── Debounce ─────────────────────────────────────
function debounce(fn, delay) {
  let timerId;
  return (...args) => {
    clearTimeout(timerId);
    timerId = setTimeout(() => fn(...args), delay);
  };
}

const handleSearch = debounce(async (query) => {
  const res  = await fetch(\`/api/search?q=\${encodeURIComponent(query)}\`);
  const data = await res.json();
  renderResults(data);
}, 300);

// ── Async/Await with error handling ──────────────
async function fetchUser(id) {
  try {
    const res = await fetch(\`/api/users/\${id}\`);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    return await res.json();
  } catch (err) {
    console.error("Failed to fetch user:", err.message);
    return null;
  }
}

// ── Promise.all for parallel fetches ─────────────
async function loadDashboard(userId) {
  const [user, posts, notifications] = await Promise.all([
    fetchUser(userId),
    fetch(\`/api/posts?author=\${userId}\`).then(r => r.json()),
    fetch(\`/api/notifications?user=\${userId}\`).then(r => r.json()),
  ]);
  return { user, posts, notifications };
}`,
    nextTopics: ["TypeScript", "React", "Node.js APIs"],
  },

  {
    id: "typescript-types",
    techId: "typescript",
    categoryId: "frontend",
    title: "TypeScript — Types, Interfaces & Generics",
    theory: `TypeScript adds static types to JavaScript. The goal is to **catch bugs at compile time** instead of at runtime in production.

**Type vs Interface:**
Both describe object shapes. Use \`interface\` for objects you'll extend or implement in a class. Use \`type\` for unions, intersections, and mapped types.

**Generics:**
Write one function that works with any type safely. \`Array<T>\`, \`Promise<T>\`, \`useState<T>\` are all generics. You write them when one implementation should work with multiple types.

**Type narrowing:**
TypeScript tracks what type something is inside conditional blocks. Use \`typeof\`, \`instanceof\`, or a custom type guard to narrow a union type to a specific member.

**Key utility types:**
- \`Partial<T>\` — all properties optional
- \`Required<T>\` — all properties required
- \`Pick<T, K>\` — keep only specified keys
- \`Omit<T, K>\` — remove specified keys`,
    useCases: [
      "React component props — catch wrong prop types at compile time",
      "API response types — know exactly what shape data has",
      "Generic utility functions — sort, filter, paginate any typed array",
      "Redux/Zustand state — fully typed stores with no runtime surprises",
    ],
    codeExample: `// ── Interface vs Type ────────────────────────────
interface User {
  id:        string;
  name:      string;
  email:     string;
  role:      "admin" | "user";
  createdAt: Date;
}

// Extend interfaces
interface AdminUser extends User {
  permissions: string[];
}

// Type aliases for unions
type ApiStatus = "idle" | "loading" | "success" | "error";

type ApiResponse<T> =
  | { status: "success"; data: T }
  | { status: "error";   error: string };

// ── Generics ──────────────────────────────────────
function paginate<T>(items: T[], page: number, limit: number) {
  const start = (page - 1) * limit;
  return {
    data:  items.slice(start, start + limit),
    total: items.length,
    pages: Math.ceil(items.length / limit),
    page,
  };
}

// TypeScript infers T from the call site
const userPage   = paginate(users,    1, 10); // paginate<User>
const productPage = paginate(products, 2, 20); // paginate<Product>

// ── Utility types ────────────────────────────────
type CreateUserInput = Omit<User, "id" | "createdAt">;
type UpdateUserInput = Partial<Pick<User, "name" | "email">>;

// ── Type narrowing ────────────────────────────────
function processResponse<T>(response: ApiResponse<T>): T | null {
  if (response.status === "success") {
    return response.data; // TypeScript knows data exists here
  }
  console.error(response.error); // TypeScript knows error exists here
  return null;
}

// ── Custom type guard ─────────────────────────────
function isAdminUser(user: User): user is AdminUser {
  return user.role === "admin" && "permissions" in user;
}

function renderDashboard(user: User) {
  if (isAdminUser(user)) {
    // user is AdminUser here — .permissions is accessible
    console.log("Admin permissions:", user.permissions);
  }
}

// ── Mapped types ─────────────────────────────────
type FormState<T> = {
  [K in keyof T]: {
    value:   T[K];
    error:   string | null;
    touched: boolean;
  };
};

type UserForm = FormState<CreateUserInput>;`,
    nextTopics: ["React with TypeScript", "Zod validation", "Next.js"],
  },

  {
    id: "react-components",
    techId: "react",
    categoryId: "frontend",
    title: "React — Components, Hooks & State",
    theory: `React is a UI library built around one idea: **UI is a function of state**. Change the state, the UI updates automatically.

**Hooks you must know:**
- \`useState\` — local component state
- \`useEffect\` — side effects (fetch, subscriptions, DOM manipulation)
- \`useRef\` — mutable value that doesn't trigger re-renders; DOM refs
- \`useMemo\` — memoize expensive computations
- \`useCallback\` — memoize functions (prevent child re-renders)
- \`useContext\` — read from a React context without prop drilling

**The rules of hooks:**
1. Only call hooks at the top level — no conditionals, no loops
2. Only call hooks from React functions — not regular JS

**Key mental model:**
Each render is a snapshot. \`state\` inside a render always has the value from when that render happened. Closures capture the snapshot.`,
    useCases: [
      "Interactive forms with real-time validation",
      "Data fetching with loading and error states",
      "Global state (auth, theme) via Context + useReducer",
      "Infinite scroll lists with IntersectionObserver",
    ],
    codeExample: `import React, { useState, useEffect, useCallback, useMemo } from "react";

// ── Basic component with typed props ──────────────
interface ProductCardProps {
  product: { id: string; name: string; price: number; inStock: boolean };
  onAddToCart: (id: string) => void;
}

function ProductCard({ product, onAddToCart }: ProductCardProps) {
  return (
    <div className="card">
      <h3>{product.name}</h3>
      <p>\${(product.price / 100).toFixed(2)}</p>
      <button
        onClick={() => onAddToCart(product.id)}
        disabled={!product.inStock}
      >
        {product.inStock ? "Add to Cart" : "Out of Stock"}
      </button>
    </div>
  );
}

// ── Data fetching with useEffect ──────────────────
function useProducts(category: string) {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;          // prevent stale state on unmount

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res  = await fetch(\`/api/products?category=\${category}\`);
        const data = await res.json();
        if (!cancelled) setProducts(data);
      } catch (err) {
        if (!cancelled) setError("Failed to load products");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => { cancelled = true; }; // cleanup
  }, [category]); // re-run when category changes

  return { products, loading, error };
}

// ── Cart state with useReducer ────────────────────
type CartAction =
  | { type: "ADD";    id: string }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" };

function cartReducer(state: string[], action: CartAction): string[] {
  switch (action.type) {
    case "ADD":    return [...state, action.id];
    case "REMOVE": return state.filter((id) => id !== action.id);
    case "CLEAR":  return [];
  }
}

function CartPage() {
  const [cartIds, dispatch] = React.useReducer(cartReducer, []);
  const total = useMemo(() =>
    cartIds.reduce((sum, id) => sum + getPrice(id), 0),
    [cartIds]
  );

  const handleAdd = useCallback((id: string) => {
    dispatch({ type: "ADD", id });
  }, []);

  return (
    <div>
      <p>Total: \${(total / 100).toFixed(2)}</p>
      <button onClick={() => dispatch({ type: "CLEAR" })}>Clear Cart</button>
    </div>
  );
}`,
    nextTopics: ["Next.js", "React Query", "Zustand"],
  },

  // ─────────────────────────────────────────────────
  // BACKEND
  // ─────────────────────────────────────────────────

  {
    id: "nodejs-api",
    techId: "nodejs",
    categoryId: "backend",
    title: "Node.js — Building REST APIs",
    theory: `Node.js runs JavaScript on the server using the V8 engine. Its event-driven, non-blocking I/O model makes it excellent for **I/O-heavy services** like APIs, real-time apps, and microservices.

**Key concepts:**
- **Event loop**: Single-threaded but handles concurrency via callbacks, promises, and async/await
- **Streams**: Handle large data without loading it all into memory
- **Worker threads**: CPU-intensive tasks (since Node is single-threaded by default)

**When to use Node:**
- REST / GraphQL APIs
- Real-time services (WebSockets, SSE)
- BFF (Backend for Frontend) layers
- CLI tools and build scripts

**When NOT to use Node:**
- Heavy CPU computation (use Go, Rust, or Python with workers instead)`,
    useCases: [
      "REST APIs consumed by mobile/web frontends",
      "Real-time chat with Socket.io",
      "Streaming file processing (CSV, video)",
      "Webhook handlers and event-driven microservices",
    ],
    codeExample: `import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

const CreateUserSchema = z.object({
  name:  z.string().min(2).max(50),
  email: z.string().email(),
  role:  z.enum(["admin", "user"]).default("user"),
});

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

const users = new Map();

app.get("/users", asyncHandler(async (req, res) => {
  res.json({ data: [...users.values()], total: users.size });
}));

app.post("/users", asyncHandler(async (req, res) => {
  const parsed = CreateUserSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten() });
  }
  const user = { id: crypto.randomUUID(), ...parsed.data, createdAt: new Date() };
  users.set(user.id, user);
  res.status(201).json({ data: user });
}));

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

app.listen(3000, () => console.log("API running on :3000"));`,
    nextTopics: ["Database Integration", "JWT Auth", "Rate Limiting"],
  },

  {
    id: "python-fundamentals",
    techId: "python",
    categoryId: "backend",
    title: "Python — Functions, Classes & Async",
    theory: `Python's philosophy: **readable code is better than clever code**. It's the most popular language for backends, data science, and automation.

**Key Python features:**
- **List/dict comprehensions** — concise, readable data transformations
- **Context managers (\`with\`)** — guaranteed resource cleanup (files, DB connections)
- **Decorators** — wrap functions to add behavior (logging, auth, caching) without modifying them
- **Type hints (PEP 484)** — optional but strongly recommended in production code

**asyncio:**
Python's async model uses an event loop just like Node.js. Use \`async def\` and \`await\` for I/O-bound work. FastAPI and aiohttp are built on asyncio.

**Virtual environments:** Always use \`venv\` or \`uv\`. Never install packages globally — it causes version conflicts across projects.`,
    useCases: [
      "REST APIs with FastAPI or Django REST Framework",
      "Data pipelines and ETL scripts",
      "ML model serving with FastAPI + TensorFlow/PyTorch",
      "Task automation and cron jobs",
    ],
    codeExample: `from __future__ import annotations
from dataclasses import dataclass, field
from datetime import datetime
from typing import Optional
import asyncio
import httpx

# ── Dataclass — clean data containers ────────────
@dataclass
class User:
    id:         str
    name:       str
    email:      str
    role:       str = "user"
    created_at: datetime = field(default_factory=datetime.utcnow)

    def is_admin(self) -> bool:
        return self.role == "admin"

# ── Decorator — reusable behavior ────────────────
import functools
import time

def timer(fn):
    @functools.wraps(fn)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = fn(*args, **kwargs)
        elapsed = time.perf_counter() - start
        print(f"{fn.__name__} took {elapsed:.3f}s")
        return result
    return wrapper

@timer
def process_users(users: list[User]) -> list[User]:
    return [u for u in users if u.is_admin()]

# ── Context manager — safe resource handling ──────
class DatabaseConnection:
    def __enter__(self):
        self.conn = connect_to_db()
        return self.conn

    def __exit__(self, exc_type, exc_val, exc_tb):
        self.conn.close()
        return False  # don't suppress exceptions

with DatabaseConnection() as db:
    results = db.query("SELECT * FROM users")

# ── Async / Await ─────────────────────────────────
async def fetch_user(client: httpx.AsyncClient, user_id: str) -> dict:
    response = await client.get(f"https://api.example.com/users/{user_id}")
    response.raise_for_status()
    return response.json()

async def fetch_all_users(user_ids: list[str]) -> list[dict]:
    async with httpx.AsyncClient() as client:
        tasks = [fetch_user(client, uid) for uid in user_ids]
        return await asyncio.gather(*tasks)

# ── Comprehensions ────────────────────────────────
users = [User(id=str(i), name=f"User {i}", email=f"user{i}@x.com") for i in range(10)]
admin_emails = {u.email for u in users if u.is_admin()}
user_map = {u.id: u for u in users}`,
    nextTopics: ["FastAPI", "Django", "Async Python"],
  },

  {
    id: "java-oop",
    techId: "java",
    categoryId: "backend",
    title: "Java — OOP, Generics & Streams",
    theory: `Java is the backbone of enterprise software. It's strongly typed, compiled to bytecode (runs on JVM), and built around **Object-Oriented Programming**.

**Core OOP pillars in Java:**
- **Encapsulation** — private fields, public getters/setters (or records in modern Java)
- **Inheritance** — \`extends\` for subclasses, \`implements\` for interfaces
- **Polymorphism** — one interface, multiple implementations
- **Abstraction** — abstract classes and interfaces define contracts

**Modern Java (17+):**
- **Records** — immutable data classes in one line
- **Sealed classes** — restrict which classes can extend a type (algebraic data types)
- **Pattern matching** — \`instanceof\` with variable binding
- **Text blocks** — multiline strings with \`"""\`

**Streams API:**
Process collections declaratively. \`filter\`, \`map\`, \`collect\`, \`reduce\` — no for-loops needed for data transformations.`,
    useCases: [
      "Enterprise microservices with Spring Boot",
      "Android application development",
      "Large-scale distributed systems (Kafka, Hadoop are written in Java)",
      "High-performance trading systems and fintech backends",
    ],
    codeExample: `import java.util.*;
import java.util.stream.*;
import java.time.Instant;

// ── Record — immutable data class ─────────────────
public record User(
    String id,
    String name,
    String email,
    Role role,
    Instant createdAt
) {
    public boolean isAdmin() { return role == Role.ADMIN; }
}

public enum Role { ADMIN, USER }

// ── Generic repository interface ──────────────────
public interface Repository<T, ID> {
    Optional<T> findById(ID id);
    List<T> findAll();
    T save(T entity);
    void deleteById(ID id);
}

// ── In-memory implementation ──────────────────────
public class UserRepository implements Repository<User, String> {
    private final Map<String, User> store = new HashMap<>();

    @Override
    public Optional<User> findById(String id) {
        return Optional.ofNullable(store.get(id));
    }

    @Override
    public List<User> findAll() {
        return List.copyOf(store.values());
    }

    @Override
    public User save(User user) {
        store.put(user.id(), user);
        return user;
    }

    @Override
    public void deleteById(String id) { store.remove(id); }
}

// ── Streams API ───────────────────────────────────
public class UserService {
    private final UserRepository repo;

    public List<User> getAdmins() {
        return repo.findAll().stream()
            .filter(User::isAdmin)
            .sorted(Comparator.comparing(User::name))
            .collect(Collectors.toList());
    }

    public Map<Role, Long> countByRole() {
        return repo.findAll().stream()
            .collect(Collectors.groupingBy(User::role, Collectors.counting()));
    }

    public Optional<User> findByEmail(String email) {
        return repo.findAll().stream()
            .filter(u -> u.email().equalsIgnoreCase(email))
            .findFirst();
    }
}

// ── Pattern matching ──────────────────────────────
sealed interface Shape permits Circle, Rectangle {}
record Circle(double radius) implements Shape {}
record Rectangle(double width, double height) implements Shape {}

double area(Shape shape) {
    return switch (shape) {
        case Circle c    -> Math.PI * c.radius() * c.radius();
        case Rectangle r -> r.width() * r.height();
    };
}`,
    nextTopics: ["Spring Boot", "Maven/Gradle", "JPA & Hibernate"],
  },

  {
    id: "go-concurrency",
    techId: "go",
    categoryId: "backend",
    title: "Go — Goroutines, Interfaces & Error Handling",
    theory: `Go (Golang) was designed at Google for building fast, reliable networked services. It compiles to a single static binary with no runtime dependencies.

**What makes Go different:**
- **Goroutines** — lightweight threads. Spawn thousands with \`go\`. Communicate via channels.
- **Interfaces** — satisfied implicitly. No \`implements\` keyword needed.
- **Error handling** — errors are values, not exceptions. Every function returns \`(result, error)\`.
- **No classes** — only structs with methods. Composition over inheritance.

**The channel model:**
Goroutines communicate via channels (\`chan\`). Sending blocks until someone receives; receiving blocks until someone sends. This prevents data races without mutexes for many patterns.

**\`defer\`:**
Runs a statement when the function returns — guaranteed, even on panic. The idiomatic way to close files, unlock mutexes, and clean up resources.`,
    useCases: [
      "High-performance HTTP APIs and microservices",
      "CLI tools and DevOps utilities (Docker and Kubernetes are written in Go)",
      "Network proxies and load balancers",
      "Concurrent data processing pipelines",
    ],
    codeExample: `package main

import (
  "context"
  "encoding/json"
  "fmt"
  "net/http"
  "sync"
  "time"
)

// ── Struct with methods ───────────────────────────
type User struct {
  ID        string    \`json:"id"\`
  Name      string    \`json:"name"\`
  Email     string    \`json:"email"\`
  CreatedAt time.Time \`json:"created_at"\`
}

// ── Interface — satisfied implicitly ──────────────
type UserRepo interface {
  FindByID(ctx context.Context, id string) (*User, error)
  Create(ctx context.Context, u *User) error
}

// ── Error handling ────────────────────────────────
type NotFoundError struct{ ID string }

func (e *NotFoundError) Error() string {
  return fmt.Sprintf("user %s not found", e.ID)
}

// ── In-memory repo ────────────────────────────────
type memRepo struct {
  mu    sync.RWMutex
  users map[string]*User
}

func (r *memRepo) FindByID(_ context.Context, id string) (*User, error) {
  r.mu.RLock()
  defer r.mu.RUnlock()            // guaranteed to run on return
  u, ok := r.users[id]
  if !ok {
    return nil, &NotFoundError{ID: id}
  }
  return u, nil
}

// ── Goroutines + channels ─────────────────────────
func fetchUsersParallel(ids []string, repo UserRepo) []*User {
  results := make(chan *User, len(ids))

  var wg sync.WaitGroup
  for _, id := range ids {
    wg.Add(1)
    go func(uid string) {
      defer wg.Done()
      u, err := repo.FindByID(context.Background(), uid)
      if err == nil {
        results <- u
      }
    }(id)
  }

  go func() { wg.Wait(); close(results) }()

  var users []*User
  for u := range results {
    users = append(users, u)
  }
  return users
}

// ── HTTP handler ──────────────────────────────────
func userHandler(repo UserRepo) http.HandlerFunc {
  return func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    user, err := repo.FindByID(r.Context(), id)
    if err != nil {
      var nfe *NotFoundError
      if errors.As(err, &nfe) {
        http.Error(w, "not found", http.StatusNotFound)
        return
      }
      http.Error(w, "internal error", http.StatusInternalServerError)
      return
    }
    w.Header().Set("Content-Type", "application/json")
    json.NewEncoder(w).Encode(user)
  }
}`,
    nextTopics: ["Go HTTP servers", "Database with pgx", "Go modules"],
  },

  {
    id: "rust-ownership",
    techId: "rust",
    categoryId: "backend",
    title: "Rust — Ownership, Pattern Matching & Error Handling",
    theory: `Rust gives you C-level performance with memory safety — **no garbage collector, no null pointer crashes, no data races** — enforced at compile time by the borrow checker.

**Ownership rules (the core of Rust):**
1. Every value has exactly one owner
2. When the owner goes out of scope, the value is dropped (freed)
3. You can either have one mutable reference OR any number of immutable references — never both

**Why this matters:** These rules eliminate the entire category of memory bugs (use-after-free, double-free, data races) that plague C/C++ programs.

**\`Result<T, E>\` and \`Option<T>\`:**
No null, no exceptions. Functions that can fail return \`Result\`. Functions that might return nothing return \`Option\`. The \`?\` operator propagates errors up the call stack cleanly.

**Pattern matching:**
\`match\` is exhaustive — the compiler forces you to handle every case. This is how Rust replaces null checks and exception handlers.`,
    useCases: [
      "WebAssembly modules that run in the browser at near-native speed",
      "High-performance CLI tools (ripgrep, fd, bat are all Rust)",
      "Network services where latency and memory matter",
      "Embedded systems and game engines",
    ],
    codeExample: `use std::collections::HashMap;
use serde::{Deserialize, Serialize};

// ── Structs and enums ─────────────────────────────
#[derive(Debug, Clone, Serialize, Deserialize)]
pub struct User {
    pub id:    String,
    pub name:  String,
    pub email: String,
    pub role:  Role,
}

#[derive(Debug, Clone, Serialize, Deserialize, PartialEq)]
pub enum Role { Admin, User }

// ── Custom error type ─────────────────────────────
#[derive(Debug)]
pub enum AppError {
    NotFound(String),
    Database(String),
}

impl std::fmt::Display for AppError {
    fn fmt(&self, f: &mut std::fmt::Formatter<'_>) -> std::fmt::Result {
        match self {
            AppError::NotFound(id) => write!(f, "User {id} not found"),
            AppError::Database(msg) => write!(f, "DB error: {msg}"),
        }
    }
}

// ── Repository with Result ────────────────────────
pub struct UserRepository {
    store: HashMap<String, User>,
}

impl UserRepository {
    pub fn new() -> Self {
        Self { store: HashMap::new() }
    }

    pub fn find_by_id(&self, id: &str) -> Result<&User, AppError> {
        self.store
            .get(id)
            .ok_or_else(|| AppError::NotFound(id.to_string()))
    }

    pub fn create(&mut self, user: User) -> Result<&User, AppError> {
        self.store.insert(user.id.clone(), user);
        let id = self.store.keys().last().unwrap();
        self.find_by_id(id)
    }
}

// ── Pattern matching ──────────────────────────────
fn describe_user(user: &User) -> &'static str {
    match user.role {
        Role::Admin => "Administrator with full access",
        Role::User  => "Standard user with read access",
    }
}

// ── The ? operator for error propagation ──────────
async fn get_user_name(repo: &UserRepository, id: &str) -> Result<String, AppError> {
    let user = repo.find_by_id(id)?;  // returns early with Err if not found
    Ok(user.name.clone())
}

// ── Option: safe nullable values ──────────────────
fn find_admin(users: &[User]) -> Option<&User> {
    users.iter().find(|u| u.role == Role::Admin)
}

fn main() {
    let mut repo = UserRepository::new();
    match repo.find_by_id("123") {
        Ok(user)               => println!("Found: {}", user.name),
        Err(AppError::NotFound(id)) => println!("No user with id {id}"),
        Err(e)                 => eprintln!("Error: {e}"),
    }
}`,
    nextTopics: ["Axum web framework", "Tokio async runtime", "SQLx"],
  },

  {
    id: "php-modern",
    techId: "php",
    categoryId: "backend",
    title: "PHP — Modern PHP 8, OOP & Composer",
    theory: `PHP powers 80% of the web (WordPress, Laravel, Symfony). Modern PHP 8+ is a mature, typed language — far removed from the spaghetti-code reputation of early PHP.

**Modern PHP 8 features:**
- **Named arguments** — \`array_slice(array: $arr, offset: 2)\`
- **Union types** — \`function foo(int|string $val)\`
- **Match expressions** — like switch but returns a value, strict comparison
- **Nullsafe operator** — \`$user?->address?->city\` (no null checks)
- **Enums** — first-class enums (not just constants)
- **Fibers** — cooperative concurrency (similar to goroutines, used by async frameworks)

**Composer:**
PHP's package manager. Like npm for Node. \`composer.json\` defines dependencies. \`composer install\` installs them. PSR-4 autoloading maps namespaces to directories.

**PSR standards:** PHP Standard Recommendations define coding standards (PSR-12), autoloading (PSR-4), logging (PSR-3), and HTTP interfaces (PSR-7). Following them means your code works with any framework.`,
    useCases: [
      "Laravel APIs and full-stack web applications",
      "WordPress plugins and themes",
      "E-commerce backends with Magento or WooCommerce",
      "Legacy system maintenance and modernization",
    ],
    codeExample: `<?php

declare(strict_types=1);

namespace App\Models;

use DateTime;
use InvalidArgumentException;

// ── Enum (PHP 8.1) ────────────────────────────────
enum Role: string {
    case Admin = 'admin';
    case User  = 'user';

    public function label(): string {
        return match($this) {
            Role::Admin => 'Administrator',
            Role::User  => 'Standard User',
        };
    }
}

// ── Readonly class (PHP 8.2) ──────────────────────
readonly class User {
    public function __construct(
        public string   $id,
        public string   $name,
        public string   $email,
        public Role     $role       = Role::User,
        public DateTime $createdAt  = new DateTime(),
    ) {}

    public function isAdmin(): bool {
        return $this->role === Role::Admin;
    }
}

// ── Repository with union types ───────────────────
class UserRepository {
    private array $store = [];

    public function findById(string $id): User|null {
        return $this->store[$id] ?? null;
    }

    public function findByEmail(string $email): User|null {
        foreach ($this->store as $user) {
            if (strtolower($user->email) === strtolower($email)) {
                return $user;
            }
        }
        return null;
    }

    public function save(User $user): User {
        $this->store[$user->id] = $user;
        return $user;
    }

    public function findAll(Role|null $role = null): array {
        if ($role === null) return array_values($this->store);
        return array_values(
            array_filter($this->store, fn(User $u) => $u->role === $role)
        );
    }
}

// ── Service layer ─────────────────────────────────
class UserService {
    public function __construct(private UserRepository $repo) {}

    public function register(string $name, string $email): User {
        if ($this->repo->findByEmail($email) !== null) {
            throw new InvalidArgumentException("Email already registered");
        }
        $user = new User(
            id:    bin2hex(random_bytes(16)),
            name:  $name,
            email: $email,
        );
        return $this->repo->save($user);
    }

    public function getAdmins(): array {
        return $this->repo->findAll(Role::Admin);
    }
}

// ── Nullsafe operator ─────────────────────────────
$city = $user?->address?->city ?? 'Unknown';`,
    nextTopics: ["Laravel", "Symfony", "PHP ORM (Eloquent)"],
  },

  {
    id: "ruby-blocks",
    techId: "ruby",
    categoryId: "backend",
    title: "Ruby — Blocks, Procs & Metaprogramming",
    theory: `Ruby was designed for developer happiness. It's expressive, readable, and the foundation of Ruby on Rails — which defined the modern web framework.

**Blocks, Procs, and Lambdas:**
Ruby's key abstraction. A block is a chunk of code you pass to a method: \`[1,2,3].each { |n| puts n }\`. Procs and lambdas let you store blocks in variables.

**Everything is an object:**
Even \`nil\`, \`true\`, and integers are objects with methods: \`42.to_s\`, \`nil.nil?\`, \`"hello".upcase\`.

**Metaprogramming:**
Ruby lets you write code that writes code. \`method_missing\`, \`define_method\`, \`include\`, and \`extend\` power Rails' \`has_many :posts\`, \`validates :email\`, and other DSL-style APIs.

**Symbols vs Strings:**
Symbols (\`:name\`) are immutable identifiers. Use them for hash keys and method names — they're faster than strings because they're interned (same object in memory for the same symbol name).`,
    useCases: [
      "Ruby on Rails web applications (GitHub, Shopify, Airbnb all started with Rails)",
      "DSLs (domain-specific languages) for configuration and testing (RSpec)",
      "Scripting and automation",
      "Rapid prototyping and startups needing fast iteration",
    ],
    codeExample: `# ── Basic class ───────────────────────────────────
class User
  attr_reader :id, :name, :email, :role

  VALID_ROLES = %w[admin user].freeze

  def initialize(name:, email:, role: "user")
    @id    = SecureRandom.uuid
    @name  = name
    @email = email.downcase
    @role  = role.tap { validate_role(_1) }
  end

  def admin? = role == "admin"

  def to_h
    { id:, name:, email:, role: }
  end

  private

  def validate_role(r)
    raise ArgumentError, "Invalid role: #{r}" unless VALID_ROLES.include?(r)
  end
end

# ── Blocks and Enumerable ─────────────────────────
users = [
  User.new(name: "Alice", email: "alice@x.com", role: "admin"),
  User.new(name: "Bob",   email: "bob@x.com"),
  User.new(name: "Carol", email: "carol@x.com"),
]

admins         = users.select(&:admin?)
names          = users.map(&:name)
sorted         = users.sort_by(&:name)
grouped        = users.group_by(&:role)
emails_by_name = users.each_with_object({}) { |u, h| h[u.name] = u.email }

# ── Proc vs Lambda ────────────────────────────────
double  = ->(n) { n * 2 }                # lambda: strict arity
triple  = proc { |n| n * 3 }             # proc: lenient arity

[1, 2, 3].map(&double)  # [2, 4, 6]

# ── Metaprogramming: dynamic attribute builder ────
module Validatable
  def validates(attr, presence: false, format: nil)
    define_method(:"validate_#{attr}!") do
      val = send(attr)
      raise "#{attr} is blank"              if presence && val.to_s.strip.empty?
      raise "#{attr} has invalid format"    if format && val !~ format
    end
  end
end

class Product
  extend Validatable

  attr_accessor :name, :sku
  validates :name, presence: true
  validates :sku,  format: /\A[A-Z]{2}-\d{4}\z/
end

# ── Method missing for a simple DSL ───────────────
class QueryBuilder
  def initialize = @conditions = []

  def method_missing(name, *args)
    @conditions << "#{name} = '#{args.first}'"
    self  # return self for chaining
  end

  def to_sql = "WHERE #{@conditions.join(' AND ')}"
end

QueryBuilder.new.role("admin").active("true").to_sql
# => "WHERE role = 'admin' AND active = 'true'"`,
    nextTopics: ["Ruby on Rails", "ActiveRecord", "RSpec testing"],
  },

  {
    id: "cpp-memory",
    techId: "cpp",
    categoryId: "backend",
    title: "C++ — Pointers, RAII & the STL",
    theory: `C++ gives you direct control over memory and hardware. It's used where performance is non-negotiable: game engines, real-time systems, operating systems, and high-frequency trading.

**Modern C++ (C++17/20):**
The old C++ of raw pointers and manual memory management is gone in modern codebases. Today: smart pointers, range-based for loops, structured bindings, concepts, and modules.

**RAII (Resource Acquisition Is Initialization):**
The core C++ resource management pattern. Resources (memory, files, mutexes) are acquired in a constructor and released in the destructor. When the object goes out of scope, cleanup happens automatically — even if an exception is thrown.

**Smart pointers:**
- \`unique_ptr\` — one owner, auto-deletes when scope ends
- \`shared_ptr\` — multiple owners, deleted when last owner is gone
- \`weak_ptr\` — non-owning reference to a \`shared_ptr\` (breaks cycles)

**The STL:**
\`std::vector\`, \`std::map\`, \`std::unordered_map\`, \`std::string\`, \`std::optional\`, \`std::span\` — use these instead of raw arrays and pointers.`,
    useCases: [
      "Game engines (Unreal Engine is C++)",
      "Operating systems and device drivers",
      "High-frequency trading systems requiring nanosecond latency",
      "WebAssembly modules compiled from C++ via Emscripten",
    ],
    codeExample: `#include <algorithm>
#include <memory>
#include <optional>
#include <string>
#include <unordered_map>
#include <vector>
#include <stdexcept>

// ── RAII: database connection ─────────────────────
class DbConnection {
public:
    explicit DbConnection(const std::string& url) {
        conn_ = open_connection(url);  // acquire
        if (!conn_) throw std::runtime_error("Connection failed");
    }

    ~DbConnection() {
        if (conn_) close_connection(conn_);  // guaranteed cleanup
    }

    // Non-copyable, movable
    DbConnection(const DbConnection&)            = delete;
    DbConnection& operator=(const DbConnection&) = delete;
    DbConnection(DbConnection&&)                 = default;

    void* get() const { return conn_; }
private:
    void* conn_ = nullptr;
};

// ── Struct + optional ─────────────────────────────
struct User {
    std::string id;
    std::string name;
    std::string email;
    bool        is_admin = false;
};

// ── Repository with smart pointers ───────────────
class UserRepository {
public:
    using UserPtr = std::shared_ptr<User>;

    UserPtr create(std::string name, std::string email) {
        auto user = std::make_shared<User>(
            User{ .id = generate_uuid(), .name = std::move(name), .email = std::move(email) }
        );
        store_[user->id] = user;
        return user;
    }

    std::optional<UserPtr> find_by_id(const std::string& id) const {
        auto it = store_.find(id);
        if (it == store_.end()) return std::nullopt;
        return it->second;
    }

    std::vector<UserPtr> find_admins() const {
        std::vector<UserPtr> result;
        for (const auto& [id, user] : store_) {  // structured binding
            if (user->is_admin) result.push_back(user);
        }
        return result;
    }

    std::vector<UserPtr> all_sorted_by_name() const {
        std::vector<UserPtr> users;
        for (const auto& [_, u] : store_) users.push_back(u);
        std::ranges::sort(users, {}, [](const UserPtr& u) { return u->name; });
        return users;
    }

private:
    std::unordered_map<std::string, UserPtr> store_;
};

// ── Usage ─────────────────────────────────────────
int main() {
    auto repo = std::make_unique<UserRepository>();
    auto user = repo->create("Alice", "alice@x.com");

    if (auto found = repo->find_by_id(user->id)) {
        std::cout << "Found: " << (*found)->name << "\n";
    } else {
        std::cout << "Not found\n";
    }
}`,
    nextTopics: ["CMake build system", "Boost libraries", "WASM with Emscripten"],
  },

  // ─────────────────────────────────────────────────
  // DATABASE
  // ─────────────────────────────────────────────────

  {
    id: "postgresql-queries",
    techId: "postgresql",
    categoryId: "database",
    title: "PostgreSQL — Queries, Indexing & RLS",
    theory: `PostgreSQL is the most advanced open-source relational database. Beyond basic CRUD, real-world usage involves **query optimization, indexing strategy, and Row Level Security**.

**Indexing — the most impactful optimization:**
- B-tree index: default, great for equality and range queries
- GIN index: full-text search, JSONB queries
- Partial index: index only rows matching a condition (tiny and fast)
- Composite index: covers queries on multiple columns

**EXPLAIN ANALYZE** is your best friend. Always check query plans before shipping any query that runs frequently.

**Row Level Security (RLS):**
Postgres policies that restrict which rows a user can read/write. This is how Supabase achieves multi-tenancy — each user can only see their own rows, enforced at the database level, not the application level.`,
    useCases: [
      "Analytics dashboards with aggregations and window functions",
      "Full-text search over user-generated content",
      "Multi-tenant SaaS apps with Row Level Security",
      "Audit logs using JSONB columns for flexible event data",
    ],
    codeExample: `-- ── Schema with real-world considerations ─────────
CREATE TABLE users (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email      TEXT NOT NULL UNIQUE,
  name       TEXT NOT NULL,
  role       TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  metadata   JSONB DEFAULT '{}',
  created_at TIMESTAMPTZ DEFAULT now(),
  deleted_at TIMESTAMPTZ
);

-- Partial index: only active users (much smaller + faster)
CREATE INDEX idx_users_active ON users(created_at DESC)
  WHERE deleted_at IS NULL;

-- GIN index for JSONB queries
CREATE INDEX idx_users_metadata ON users USING GIN (metadata);

-- ── Window function (no subquery needed) ──────────
SELECT
  name,
  salary,
  department,
  RANK()       OVER (PARTITION BY department ORDER BY salary DESC) AS dept_rank,
  AVG(salary)  OVER (PARTITION BY department)                      AS dept_avg,
  SUM(salary)  OVER ()                                             AS company_total
FROM employees;

-- ── Row Level Security ────────────────────────────
ALTER TABLE notes ENABLE ROW LEVEL SECURITY;

CREATE POLICY "users see own notes"
  ON notes FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "users insert own notes"
  ON notes FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ── Full-text search ──────────────────────────────
ALTER TABLE articles ADD COLUMN search_vec TSVECTOR
  GENERATED ALWAYS AS (
    to_tsvector('english', coalesce(title,'') || ' ' || coalesce(body,''))
  ) STORED;

CREATE INDEX idx_articles_fts ON articles USING GIN(search_vec);

SELECT title, ts_rank(search_vec, query) AS rank
FROM articles, to_tsquery('english', 'database & performance') query
WHERE search_vec @@ query
ORDER BY rank DESC LIMIT 10;`,
    nextTopics: ["Supabase", "Connection Pooling", "Transactions & Locking"],
  },

  {
    id: "mysql-queries",
    techId: "mysql",
    categoryId: "database",
    title: "MySQL — Queries, Joins & Stored Procedures",
    theory: `MySQL is the world's most popular open-source SQL database. It powers WordPress, GitHub (historically), Twitter, Facebook at scale.

**Key MySQL features:**
- **InnoDB engine**: default, supports transactions, foreign keys, ACID compliance
- **EXPLAIN**: shows the query execution plan — use it before optimizing
- **Stored procedures**: reusable SQL logic stored in the database
- **Views**: virtual tables — simplify complex queries and restrict column access

**JOIN types:**
- \`INNER JOIN\` — only rows that match in both tables
- \`LEFT JOIN\` — all rows from left, matching from right (NULL if no match)
- \`RIGHT JOIN\` — all from right, matching from left
- \`FULL OUTER JOIN\` — all rows from both (MySQL: emulate with UNION)

**Indexes in MySQL:**
- Primary key is always indexed
- Add indexes on columns used in WHERE, JOIN ON, and ORDER BY
- Composite index column order matters — leftmost prefix rule`,
    useCases: [
      "WordPress and PHP web applications",
      "E-commerce backends with complex product relationships",
      "Analytics reporting with GROUP BY and aggregations",
      "Multi-table reporting with JOINs and views",
    ],
    codeExample: `-- ── Schema ────────────────────────────────────────
CREATE TABLE products (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name        VARCHAR(255) NOT NULL,
  price_cents INT UNSIGNED NOT NULL,
  category_id INT UNSIGNED NOT NULL,
  seller_id   INT UNSIGNED NOT NULL,
  stock       INT NOT NULL DEFAULT 0,
  created_at  DATETIME DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_category (category_id),
  INDEX idx_seller   (seller_id),
  INDEX idx_price    (price_cents)
);

-- ── JOIN: products with seller info ───────────────
SELECT
  p.id,
  p.name,
  p.price_cents / 100.0   AS price_usd,
  u.name                  AS seller_name,
  c.name                  AS category
FROM products p
INNER JOIN users      u ON p.seller_id   = u.id
INNER JOIN categories c ON p.category_id = c.id
WHERE p.stock > 0
  AND p.price_cents BETWEEN 1000 AND 10000
ORDER BY p.created_at DESC
LIMIT 20 OFFSET 0;

-- ── Aggregation ───────────────────────────────────
SELECT
  c.name                   AS category,
  COUNT(p.id)              AS product_count,
  AVG(p.price_cents) / 100 AS avg_price_usd,
  SUM(p.stock)             AS total_stock
FROM categories c
LEFT JOIN products p ON c.id = p.category_id
GROUP BY c.id, c.name
HAVING product_count > 0
ORDER BY avg_price_usd DESC;

-- ── Stored procedure: safe stock update ───────────
DELIMITER //

CREATE PROCEDURE purchase_product(
  IN  p_product_id INT,
  IN  p_quantity   INT,
  OUT p_success    BOOLEAN
)
BEGIN
  DECLARE v_stock INT;

  START TRANSACTION;
    SELECT stock INTO v_stock FROM products WHERE id = p_product_id FOR UPDATE;

    IF v_stock >= p_quantity THEN
      UPDATE products SET stock = stock - p_quantity WHERE id = p_product_id;
      SET p_success = TRUE;
      COMMIT;
    ELSE
      SET p_success = FALSE;
      ROLLBACK;
    END IF;
END //

DELIMITER ;

-- Call it:
CALL purchase_product(42, 2, @ok);
SELECT @ok;

-- ── EXPLAIN ───────────────────────────────────────
EXPLAIN SELECT * FROM products WHERE category_id = 5 ORDER BY price_cents;`,
    nextTopics: ["MySQL transactions", "Replication", "Laravel Eloquent"],
  },

  {
    id: "mongodb-documents",
    techId: "mongodb",
    categoryId: "database",
    title: "MongoDB — Documents, CRUD & Aggregation",
    theory: `MongoDB stores data as BSON documents (like JSON objects) in collections. No schema required — each document can have different fields.

**When MongoDB wins over SQL:**
- Highly variable or nested data (product catalogs, content management)
- Rapid prototyping where the schema is still evolving
- Horizontal scaling at massive document volume

**When SQL wins:**
- Related data with many joins
- Strong consistency requirements (financial transactions)
- Complex ad-hoc queries

**The aggregation pipeline:**
The real power of MongoDB. Chain stages: \`$match\` → \`$group\` → \`$sort\` → \`$limit\`. Each stage transforms the document stream.

**Indexes in MongoDB:**
Without indexes, every query does a full collection scan. Add indexes with \`createIndex()\`. Use \`explain("executionStats")\` to verify index usage.`,
    useCases: [
      "Product catalogs with varied attributes per category",
      "Content management systems (blogs, news, user-generated content)",
      "Event logging and time-series data",
      "Real-time analytics with the aggregation pipeline",
    ],
    codeExample: `// ── Connect with Mongoose ─────────────────────────
import mongoose from "mongoose";

await mongoose.connect(process.env.MONGODB_URI);

// ── Schema + Model ────────────────────────────────
const productSchema = new mongoose.Schema({
  name:       { type: String, required: true, trim: true },
  price:      { type: Number, required: true, min: 0 },
  category:   { type: String, required: true, index: true },
  tags:       [String],
  attributes: { type: Map, of: mongoose.Schema.Types.Mixed },
  inStock:    { type: Boolean, default: true, index: true },
  createdAt:  { type: Date,    default: Date.now },
}, { timestamps: true });

productSchema.index({ name: "text", category: "text" }); // text search

const Product = mongoose.model("Product", productSchema);

// ── CRUD ──────────────────────────────────────────
// Create
const product = await Product.create({
  name: "Wireless Headphones",
  price: 149.99,
  category: "electronics",
  tags: ["audio", "wireless", "premium"],
  attributes: { brand: "SoundCo", warranty: "2 years" },
});

// Read
const electronics = await Product
  .find({ category: "electronics", inStock: true })
  .select("name price tags")
  .sort({ price: 1 })
  .limit(20)
  .lean();   // returns plain JS objects, faster

// Update
await Product.findByIdAndUpdate(
  product._id,
  { $set: { price: 129.99 }, $push: { tags: "sale" } },
  { new: true, runValidators: true }
);

// Delete (soft delete pattern)
await Product.findByIdAndUpdate(product._id, { $set: { deletedAt: new Date() } });

// ── Aggregation pipeline ──────────────────────────
const stats = await Product.aggregate([
  { $match: { deletedAt: { $exists: false }, inStock: true } },
  { $group: {
      _id:       "$category",
      count:     { $sum: 1 },
      avgPrice:  { $avg: "$price" },
      minPrice:  { $min: "$price" },
      maxPrice:  { $max: "$price" },
  }},
  { $sort: { count: -1 } },
  { $project: {
      category: "$_id",
      count:    1,
      avgPrice: { $round: ["$avgPrice", 2] },
      _id:      0,
  }},
]);

// ── Text search ───────────────────────────────────
const results = await Product
  .find({ $text: { $search: "wireless premium" } })
  .select({ score: { $meta: "textScore" } })
  .sort({ score: { $meta: "textScore" } });`,
    nextTopics: ["MongoDB Atlas", "Aggregation pipelines", "Mongoose vs native driver"],
  },

  {
    id: "redis-caching",
    techId: "redis",
    categoryId: "database",
    title: "Redis — Caching, Pub/Sub & Data Structures",
    theory: `Redis is an in-memory data structure store. It's not a primary database — it's a **speed layer** in front of your main DB. Sub-millisecond reads make it ideal for caching, sessions, rate limiting, and real-time features.

**Key data structures:**
- **String** — simple key-value, counters (\`INCR\`, \`DECR\`)
- **Hash** — like a JS object, field-level operations (\`HSET\`, \`HGET\`, \`HGETALL\`)
- **List** — ordered, push/pop from either end — great for queues
- **Set** — unique items, O(1) membership check
- **Sorted Set** — items with a score — leaderboards, rate limiters
- **Stream** — append-only log — event sourcing, message queues

**Cache-aside pattern:**
1. Check Redis for the key
2. Cache miss → query the database
3. Store result in Redis with a TTL
4. Return result

**Pub/Sub:**
Redis can act as a message broker. Publishers send messages to channels; subscribers receive them. Use for real-time notifications, chat, and event broadcasting.`,
    useCases: [
      "API response caching to reduce database load by 90%+",
      "Session storage for horizontally scaled servers",
      "Real-time leaderboards with sorted sets",
      "Rate limiting with sliding window using sorted sets",
    ],
    codeExample: `import { createClient } from "redis";

const redis = createClient({ url: process.env.REDIS_URL });
await redis.connect();

// ── Cache-aside ───────────────────────────────────
async function getCachedUser(id: string) {
  const cacheKey = \`user:\${id}\`;

  // 1. Check cache
  const cached = await redis.get(cacheKey);
  if (cached) return JSON.parse(cached);

  // 2. Cache miss — query DB
  const user = await db.users.findById(id);
  if (!user) return null;

  // 3. Store with 5-minute TTL
  await redis.setEx(cacheKey, 300, JSON.stringify(user));
  return user;
}

async function invalidateUser(id: string) {
  await redis.del(\`user:\${id}\`);
}

// ── Rate limiting: sliding window ─────────────────
async function isRateLimited(userId: string, limit = 100, windowSec = 60) {
  const key = \`ratelimit:\${userId}\`;
  const now  = Date.now();
  const windowStart = now - windowSec * 1000;

  const pipeline = redis.multi();
  pipeline.zRemRangeByScore(key, 0, windowStart);  // remove old entries
  pipeline.zAdd(key, { score: now, value: String(now) });
  pipeline.zCard(key);
  pipeline.expire(key, windowSec);

  const results = await pipeline.exec() as any[];
  const count   = results[2] as number;
  return count > limit;
}

// ── Session storage ───────────────────────────────
async function createSession(userId: string) {
  const sessionId = crypto.randomUUID();
  await redis.hSet(\`session:\${sessionId}\`, {
    userId,
    createdAt: Date.now().toString(),
  });
  await redis.expire(\`session:\${sessionId}\`, 7 * 24 * 60 * 60); // 7 days
  return sessionId;
}

// ── Pub/Sub: real-time notifications ─────────────
const publisher  = redis.duplicate();
const subscriber = redis.duplicate();
await Promise.all([publisher.connect(), subscriber.connect()]);

// Subscriber
await subscriber.subscribe("notifications", (message) => {
  const event = JSON.parse(message);
  broadcastToUser(event.userId, event.payload);
});

// Publisher (from any service)
await publisher.publish("notifications", JSON.stringify({
  userId:  "user_123",
  payload: { type: "new_message", from: "Alice" },
}));

// ── Leaderboard with sorted set ───────────────────
await redis.zAdd("game:leaderboard", { score: 9850, value: "alice" });
await redis.zAdd("game:leaderboard", { score: 8200, value: "bob" });

const top10 = await redis.zRangeWithScores("game:leaderboard", 0, 9, { REV: true });`,
    nextTopics: ["Redis Streams", "RedisJSON", "Bull job queue"],
  },

  {
    id: "sqlite-basics",
    techId: "sqlite",
    categoryId: "database",
    title: "SQLite — Embedded Database & WAL Mode",
    theory: `SQLite is a self-contained, serverless database stored in a single file. It's the most widely deployed database engine in the world — every smartphone, browser, and desktop app uses it.

**When SQLite is the right choice:**
- Single-user applications (desktop apps, mobile apps)
- Low-write-concurrency servers (< 100 writes/sec)
- Development and testing (replace Postgres with SQLite locally)
- Edge computing and embedded systems

**WAL mode (Write-Ahead Logging):**
By default, SQLite uses a rollback journal. WAL mode is almost always better for servers:
- Readers don't block writers
- Writers don't block readers
- Faster writes in most workloads

Enable it with \`PRAGMA journal_mode=WAL;\`

**SQLite in modern backends:**
Turso (distributed SQLite), LiteFS (replication), and Cloudflare D1 (edge SQLite) have made SQLite a serious production option — not just for hobby apps.`,
    useCases: [
      "Electron desktop applications (VS Code uses SQLite)",
      "Mobile apps (every iOS and Android app has SQLite)",
      "Edge functions and Cloudflare Workers with D1",
      "Local development database (no Docker needed)",
    ],
    codeExample: `// ── Using better-sqlite3 (sync, fastest Node driver) ──
import Database from "better-sqlite3";

const db = new Database("app.db");

// ── Pragmas: enable WAL and foreign keys ───────────
db.pragma("journal_mode = WAL");
db.pragma("foreign_keys = ON");
db.pragma("synchronous = NORMAL"); // faster, still safe with WAL

// ── Schema ────────────────────────────────────────
db.exec(\`
  CREATE TABLE IF NOT EXISTS users (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    name       TEXT NOT NULL,
    email      TEXT NOT NULL UNIQUE,
    role       TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('admin','user')),
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS posts (
    id         TEXT PRIMARY KEY DEFAULT (lower(hex(randomblob(16)))),
    user_id    TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    title      TEXT NOT NULL,
    body       TEXT NOT NULL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE INDEX IF NOT EXISTS idx_posts_user ON posts(user_id);
\`);

// ── Prepared statements (fast + safe) ─────────────
const insertUser = db.prepare(
  "INSERT INTO users (name, email) VALUES (?, ?) RETURNING *"
);
const findUser = db.prepare("SELECT * FROM users WHERE id = ?");
const listUsers = db.prepare("SELECT * FROM users WHERE role = ? ORDER BY created_at DESC LIMIT ?");

// ── Synchronous API (no async/await needed) ────────
const newUser = insertUser.get("Alice", "alice@x.com");
const found   = findUser.get(newUser.id);
const admins  = listUsers.all("admin", 20);

// ── Transaction: batch insert ─────────────────────
const insertMany = db.transaction((users) => {
  for (const user of users) {
    insertUser.run(user.name, user.email);
  }
});

insertMany([
  { name: "Bob",   email: "bob@x.com" },
  { name: "Carol", email: "carol@x.com" },
]);`,
    nextTopics: ["Turso (distributed SQLite)", "Drizzle ORM", "Cloudflare D1"],
  },

  {
    id: "supabase-basics",
    techId: "supabase",
    categoryId: "database",
    title: "Supabase — Auth, Database & Realtime",
    theory: `Supabase is an open-source Firebase alternative built on PostgreSQL. You get a full backend — database, auth, file storage, and realtime — without writing a server.

**Core services:**
- **Database** — managed Postgres with a REST API (PostgREST) and JavaScript client
- **Auth** — email/password, OAuth (Google, GitHub), magic links, phone
- **Storage** — S3-compatible file storage with access policies
- **Realtime** — subscribe to database changes over WebSockets
- **Edge Functions** — Deno-based serverless functions at the edge

**Row Level Security is mandatory:**
Never disable RLS in production. Every table should have policies. The Supabase client respects RLS — queries automatically filter to what the authenticated user can see.

**Two clients:**
- Browser client (\`@supabase/ssr\` with \`createBrowserClient\`) — for client components
- Server client (\`createServerClient\`) — for Server Components and Route Handlers in Next.js`,
    useCases: [
      "SaaS apps needing auth + database without a custom backend",
      "Realtime collaborative features (live comments, presence, cursors)",
      "User-uploaded file storage with public/private buckets",
      "Next.js or React apps that need a backend without managing servers",
    ],
    codeExample: `import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

// ── Auth ──────────────────────────────────────────
// Sign up
const { data, error } = await supabase.auth.signUp({
  email: "alice@x.com",
  password: "securepassword",
  options: { emailRedirectTo: "https://yourapp.com/auth/callback" },
});

// Sign in
const { data: session } = await supabase.auth.signInWithPassword({
  email: "alice@x.com", password: "securepassword",
});

// OAuth (Google)
await supabase.auth.signInWithOAuth({ provider: "google" });

// Get current user
const { data: { user } } = await supabase.auth.getUser();

// ── Database CRUD ─────────────────────────────────
// Insert
const { data: note } = await supabase
  .from("notes")
  .insert({ title: "Meeting notes", content: "...", user_id: user!.id })
  .select()
  .single();

// Select with filter
const { data: notes } = await supabase
  .from("notes")
  .select("id, title, created_at")
  .eq("user_id", user!.id)
  .order("created_at", { ascending: false })
  .limit(20);

// Update
await supabase
  .from("notes")
  .update({ content: "Updated content" })
  .eq("id", note.id)
  .eq("user_id", user!.id);

// Delete
await supabase.from("notes").delete().eq("id", note.id);

// ── Realtime: subscribe to changes ────────────────
const channel = supabase
  .channel("notes-changes")
  .on(
    "postgres_changes",
    { event: "*", schema: "public", table: "notes", filter: \`user_id=eq.\${user!.id}\` },
    (payload) => {
      if (payload.eventType === "INSERT") addNote(payload.new);
      if (payload.eventType === "DELETE") removeNote(payload.old.id);
      if (payload.eventType === "UPDATE") updateNote(payload.new);
    }
  )
  .subscribe();

// Unsubscribe when done
supabase.removeChannel(channel);

// ── Storage ───────────────────────────────────────
const { data: uploadData } = await supabase.storage
  .from("avatars")
  .upload(\`\${user!.id}/avatar.webp\`, file, { upsert: true });

const { data: { publicUrl } } = supabase.storage
  .from("avatars")
  .getPublicUrl(\`\${user!.id}/avatar.webp\`);`,
    nextTopics: ["Next.js with Supabase", "Supabase Edge Functions", "Row Level Security"],
  },

  // ─────────────────────────────────────────────────
  // FRAMEWORKS
  // ─────────────────────────────────────────────────

  {
    id: "nextjs-app-router",
    techId: "nextjs",
    categoryId: "frameworks",
    title: "Next.js — App Router & Server Components",
    theory: `Next.js App Router fundamentally changes how you think about React. Instead of fetching data client-side, **Server Components fetch data on the server** — zero JS sent to the browser for those components.

**The mental model:**
- Server Components: default. Can \`async/await\`, access DB directly, no useState/useEffect
- Client Components: add \`"use client"\` directive. Needed for interactivity and browser APIs

**Caching hierarchy:**
1. Full Route Cache (static HTML at build time)
2. Router Cache (client-side, short-lived)
3. Data Cache (fetch() results, can be tagged and revalidated)

**When to reach for each:**
- Static data → \`fetch(url, { next: { revalidate: 3600 } })\`
- User-specific data → \`{ cache: "no-store" }\`
- On-demand revalidation → \`revalidatePath()\` or \`revalidateTag()\``,
    useCases: [
      "Dashboards with real-time data fetched server-side",
      "E-commerce with ISR (Incremental Static Regeneration) for product pages",
      "Auth-gated apps using proxy.ts + Supabase SSR",
      "Blog/CMS with MDX content and static generation",
    ],
    codeExample: `// app/products/page.tsx — Server Component (no "use client")
import { createClient } from "@/lib/supabase-server";

export default async function ProductsPage() {
  const supabase = await createClient();

  const { data: products } = await supabase
    .from("products")
    .select("id, name, price_cents, category")
    .is("deleted_at", null)
    .order("created_at", { ascending: false })
    .limit(20);

  return (
    <main className="grid grid-cols-3 gap-6 p-8">
      {products?.map((p) => (
        <div key={p.id} className="card">
          <h3>{p.name}</h3>
          <p>\${(p.price_cents / 100).toFixed(2)}</p>
        </div>
      ))}
    </main>
  );
}

// app/products/[id]/page.tsx — dynamic route with metadata
export async function generateMetadata({ params }) {
  const { id } = await params;
  const supabase = await createClient();
  const { data } = await supabase.from("products").select("name").eq("id", id).single();
  return { title: data?.name ?? "Product" };
}

// app/actions/products.ts — Server Action
"use server";
import { revalidatePath } from "next/cache";

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  await supabase.from("products").update({ deleted_at: new Date().toISOString() }).eq("id", id);
  revalidatePath("/products");
}

// Client Component calling the action
"use client";
import { deleteProduct } from "@/app/actions/products";

export function DeleteButton({ id }: { id: string }) {
  return (
    <button onClick={() => deleteProduct(id)} className="btn-danger">
      Delete
    </button>
  );
}`,
    nextTopics: ["Supabase SSR", "Server Actions", "Streaming & Suspense"],
  },

  {
    id: "express-middleware",
    techId: "express",
    categoryId: "frameworks",
    title: "Express.js — Middleware, Routing & Error Handling",
    theory: `Express is the most popular Node.js web framework. It's intentionally minimal — you compose it with middleware.

**The middleware chain:**
Every request flows through an ordered list of middleware functions. Each has \`(req, res, next)\`. Call \`next()\` to pass to the next middleware, \`next(err)\` to skip to the error handler.

**Router:**
\`express.Router()\` creates a mini-app you can mount at a path. Keeps route files small and focused. Mount multiple routers in \`app.js\`.

**Error handling middleware:**
A 4-argument middleware \`(err, req, res, next)\` catches any error passed to \`next(err)\` anywhere upstream. Register it last — after all routes.

**Security middleware stack:**
- \`helmet\` — sets secure HTTP headers
- \`cors\` — configures cross-origin rules
- \`express-rate-limit\` — prevents brute force
- \`express.json({ limit: "10kb" })\` — prevents payload attacks`,
    useCases: [
      "REST APIs as a backend for React/Vue/mobile apps",
      "BFF (Backend for Frontend) that aggregates multiple microservices",
      "Webhook receivers for Stripe, GitHub, and other services",
      "Proxy servers and API gateways",
    ],
    codeExample: `import express, { Router } from "express";
import helmet from "helmet";
import cors from "cors";

const app = express();

// ── Global middleware ─────────────────────────────
app.use(helmet());
app.use(cors({ origin: process.env.ALLOWED_ORIGIN }));
app.use(express.json({ limit: "10kb" }));

// Request logger
app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    console.log(\`\${req.method} \${req.path} \${res.statusCode} \${Date.now() - start}ms\`);
  });
  next();
});

// ── Router ────────────────────────────────────────
const usersRouter = Router();

usersRouter.get("/",    asyncHandler(listUsers));
usersRouter.post("/",   validate(CreateUserSchema), asyncHandler(createUser));
usersRouter.get("/:id", asyncHandler(getUser));
usersRouter.patch("/:id", authenticate, validate(UpdateUserSchema), asyncHandler(updateUser));
usersRouter.delete("/:id", authenticate, asyncHandler(deleteUser));

app.use("/api/v1/users", usersRouter);

// ── Async wrapper ─────────────────────────────────
function asyncHandler(fn) {
  return (req, res, next) =>
    Promise.resolve(fn(req, res, next)).catch(next);
}

// ── Auth middleware ───────────────────────────────
async function authenticate(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "No token" });
  try {
    req.user = verifyToken(token);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

// ── Central error handler (always last) ───────────
app.use((err, req, res, _next) => {
  if (err.code === "23505") return res.status(409).json({ error: "Already exists" });
  console.error(err);
  res.status(err.status ?? 500).json({
    error: process.env.NODE_ENV === "production" ? "Server error" : err.message,
  });
});

app.listen(3000);`,
    nextTopics: ["JWT Auth", "Rate Limiting", "PostgreSQL with pg"],
  },

  {
    id: "django-models",
    techId: "django",
    categoryId: "frameworks",
    title: "Django — Models, Views & the ORM",
    theory: `Django is Python's "batteries-included" web framework. It ships with an ORM, admin panel, auth, form handling, migrations, and a template engine — no choices needed.

**The MTV pattern (Model-Template-View):**
- **Model** — defines database schema as Python classes
- **Template** — HTML with Django template language (or use DRF for JSON APIs)
- **View** — handles requests, calls models, returns responses

**Django ORM:**
Write Python — Django translates it to SQL. Supports complex queries: \`filter()\`, \`exclude()\`, \`annotate()\`, \`aggregate()\`, \`select_related()\` (JOIN), \`prefetch_related()\` (separate query, avoids N+1).

**Django REST Framework (DRF):**
The standard for building JSON APIs with Django. Serializers validate input and serialize output. ViewSets + Routers give you CRUD with minimal code.

**Migrations:**
\`makemigrations\` generates migration files from model changes. \`migrate\` applies them. Never modify migration files manually.`,
    useCases: [
      "Full-stack web apps with server-rendered templates",
      "REST APIs with Django REST Framework",
      "Admin dashboards using Django Admin (zero code for CRUD UI)",
      "Content management systems and news sites",
    ],
    codeExample: `# ── models.py ─────────────────────────────────────
from django.db import models
from django.contrib.auth.models import AbstractUser
import uuid

class User(AbstractUser):
    id   = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    role = models.CharField(max_length=10, choices=[("admin","Admin"),("user","User")], default="user")

    def is_admin_role(self):
        return self.role == "admin"

class Product(models.Model):
    id          = models.UUIDField(primary_key=True, default=uuid.uuid4, editable=False)
    name        = models.CharField(max_length=255)
    price_cents = models.PositiveIntegerField()
    category    = models.CharField(max_length=100, db_index=True)
    seller      = models.ForeignKey(User, on_delete=models.CASCADE, related_name="products")
    in_stock    = models.BooleanField(default=True)
    created_at  = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        indexes  = [models.Index(fields=["category", "-price_cents"])]

    def __str__(self):
        return self.name

# ── ORM queries ───────────────────────────────────
from django.db.models import Avg, Count, Q

# Select related (avoids N+1)
products = Product.objects.select_related("seller").filter(in_stock=True)

# Annotate with aggregation
from django.db.models.functions import Round
categories = (Product.objects
  .values("category")
  .annotate(count=Count("id"), avg_price=Round(Avg("price_cents") / 100, 2))
  .filter(count__gt=0)
  .order_by("-count"))

# Complex filter with Q objects (OR logic)
results = Product.objects.filter(
    Q(category="electronics") | Q(price_cents__lt=1000),
    in_stock=True,
)

# ── serializers.py (DRF) ──────────────────────────
from rest_framework import serializers

class ProductSerializer(serializers.ModelSerializer):
    seller_name = serializers.CharField(source="seller.get_full_name", read_only=True)
    price_usd   = serializers.SerializerMethodField()

    class Meta:
        model  = Product
        fields = ["id", "name", "price_cents", "price_usd", "category", "seller_name", "in_stock"]

    def get_price_usd(self, obj):
        return obj.price_cents / 100

# ── views.py (DRF ViewSet) ────────────────────────
from rest_framework import viewsets, permissions, filters

class ProductViewSet(viewsets.ModelViewSet):
    queryset           = Product.objects.select_related("seller").filter(in_stock=True)
    serializer_class   = ProductSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]
    filter_backends    = [filters.SearchFilter, filters.OrderingFilter]
    search_fields      = ["name", "category"]
    ordering_fields    = ["price_cents", "created_at"]

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)`,
    nextTopics: ["Django REST Framework", "Celery tasks", "Django channels"],
  },

  {
    id: "rails-mvc",
    techId: "rails",
    categoryId: "frameworks",
    title: "Rails — MVC, Active Record & Convention over Configuration",
    theory: `Rails made web development fast by replacing configuration with conventions. If you follow the conventions, you write dramatically less code.

**The key conventions:**
- Model \`User\` → table \`users\` (automatic)
- Controller \`UsersController\` → routes \`/users\` (via \`resources :users\`)
- View \`app/views/users/index.html.erb\` → rendered by \`users#index\` (automatic)

**Active Record:**
Rails' ORM. Models inherit from \`ApplicationRecord\`. Associations (\`has_many\`, \`belongs_to\`) generate the JOIN queries. Validations run before save. Callbacks (\`before_create\`, \`after_save\`) hook into the lifecycle.

**Rails API mode:**
\`rails new myapp --api\` skips views and browser middleware. Returns JSON. Use with a React/Vue frontend.

**The asset pipeline / Importmap:**
Modern Rails uses Importmap for JavaScript — no webpack, no bundler needed for most apps.`,
    useCases: [
      "Rapid MVP development for startups",
      "JSON APIs with Rails API mode + React frontend",
      "E-commerce (Shopify's core is Rails)",
      "Admin-heavy internal tools using Rails Admin or ActiveAdmin",
    ],
    codeExample: `# ── Model with validations and associations ────────
class User < ApplicationRecord
  has_many :posts, dependent: :destroy
  has_one  :profile, dependent: :destroy

  validates :email,    presence: true, uniqueness: true, format: { with: URI::MailTo::EMAIL_REGEXP }
  validates :name,     presence: true, length: { minimum: 2, maximum: 50 }
  validates :role,     inclusion: { in: %w[admin user] }

  before_save :normalize_email

  enum role: { user: "user", admin: "admin" }

  scope :admins,  -> { where(role: :admin) }
  scope :recent,  -> { order(created_at: :desc) }

  private

  def normalize_email
    self.email = email.downcase.strip
  end
end

class Post < ApplicationRecord
  belongs_to :user
  has_many   :comments, dependent: :destroy

  validates :title,   presence: true, length: { maximum: 100 }
  validates :content, presence: true

  scope :published, -> { where(published: true) }
  scope :by_user,   ->(user) { where(user: user) }
end

# ── Active Record queries ─────────────────────────
# All admins with their posts, eager loaded
admins = User.admins.includes(:posts).recent.limit(10)

# Aggregation
stats = Post.group(:user_id).count
top_authors = User.joins(:posts).group("users.id").order("COUNT(posts.id) DESC").limit(5)

# ── Controller (API mode) ─────────────────────────
class Api::V1::PostsController < ApplicationController
  before_action :authenticate_user!
  before_action :set_post, only: [:show, :update, :destroy]

  def index
    posts = Post.published.includes(:user).page(params[:page]).per(20)
    render json: { data: posts, meta: { total: posts.total_count } }
  end

  def create
    post = current_user.posts.build(post_params)
    if post.save
      render json: post, status: :created
    else
      render json: { errors: post.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def set_post
    @post = Post.find(params[:id])
  end

  def post_params
    params.require(:post).permit(:title, :content, :published)
  end
end

# ── Routes ────────────────────────────────────────
Rails.application.routes.draw do
  namespace :api do
    namespace :v1 do
      resources :users, only: [:index, :show]
      resources :posts
    end
  end
end`,
    nextTopics: ["Rails API mode", "Hotwire/Turbo", "Sidekiq background jobs"],
  },

  {
    id: "angular-components",
    techId: "angular",
    categoryId: "frameworks",
    title: "Angular — Components, Services & RxJS",
    theory: `Angular is a full MVC framework by Google. Unlike React (a library), Angular ships everything: routing, HTTP client, forms, i18n, testing — no external packages needed.

**Core building blocks:**
- **Component** — UI unit with template, styles, and logic. Decorated with \`@Component\`.
- **Service** — shared logic and state. Decorated with \`@Injectable\`. Injected via the DI system.
- **Module** — groups related components and services (in older Angular; standalone components remove this need in Angular 17+)
- **Directive** — extends HTML behavior (\`*ngIf\`, \`*ngFor\`, custom directives)

**RxJS & Observables:**
Angular's HTTP client returns Observables, not Promises. RxJS operators (\`map\`, \`switchMap\`, \`debounceTime\`, \`catchError\`) let you compose async streams declaratively. This is Angular's superpower for complex async workflows.

**Change detection:**
Angular re-renders components when data changes. Use \`ChangeDetectionStrategy.OnPush\` to opt into manual change detection — components only update when @Input references change. Critical for performance.`,
    useCases: [
      "Large enterprise applications with many teams (opinionated structure scales well)",
      "Complex forms with reactive validation (Angular Reactive Forms)",
      "Real-time dashboards with RxJS streams",
      "Google products (Google Maps platform, Workspace use Angular)",
    ],
    codeExample: `// ── Standalone component (Angular 17+) ───────────
import { Component, inject, OnInit, signal } from "@angular/core";
import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { catchError, of, switchMap } from "rxjs";
import { toSignal } from "@angular/core/rxjs-interop";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
}

// ── Service ───────────────────────────────────────
@Injectable({ providedIn: "root" })
export class UserService {
  private http = inject(HttpClient);

  getUsers() {
    return this.http.get<User[]>("/api/users");
  }

  createUser(data: Partial<User>) {
    return this.http.post<User>("/api/users", data);
  }

  deleteUser(id: string) {
    return this.http.delete(\`/api/users/\${id}\`);
  }
}

// ── Component with signals ────────────────────────
@Component({
  selector: "app-user-list",
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <div *ngIf="loading()">Loading...</div>
    <div *ngIf="error()" class="error">{{ error() }}</div>

    <ul>
      <li *ngFor="let user of users(); trackBy: trackById">
        <span>{{ user.name }}</span>
        <span class="badge">{{ user.role }}</span>
        <button (click)="delete(user.id)">Delete</button>
      </li>
    </ul>

    <form [formGroup]="form" (ngSubmit)="create()">
      <input formControlName="name"  placeholder="Name" />
      <input formControlName="email" placeholder="Email" type="email" />
      <button type="submit" [disabled]="form.invalid">Add User</button>
    </form>
  \`,
})
export class UserListComponent implements OnInit {
  private userSvc = inject(UserService);
  private fb      = inject(FormBuilder);

  users   = signal<User[]>([]);
  loading = signal(false);
  error   = signal<string | null>(null);

  form = this.fb.group({
    name:  ["", [Validators.required, Validators.minLength(2)]],
    email: ["", [Validators.required, Validators.email]],
  });

  ngOnInit() {
    this.loading.set(true);
    this.userSvc.getUsers().pipe(
      catchError((err) => { this.error.set(err.message); return of([]); })
    ).subscribe((users) => {
      this.users.set(users);
      this.loading.set(false);
    });
  }

  create() {
    if (this.form.invalid) return;
    this.userSvc.createUser(this.form.value as Partial<User>).subscribe((user) => {
      this.users.update((prev) => [...prev, user]);
      this.form.reset();
    });
  }

  delete(id: string) {
    this.userSvc.deleteUser(id).subscribe(() => {
      this.users.update((prev) => prev.filter((u) => u.id !== id));
    });
  }

  trackById = (_: number, user: User) => user.id;
}`,
    nextTopics: ["Angular Router", "NgRx state management", "Angular Material"],
  },

  {
    id: "fastapi-routes",
    techId: "fastapi",
    categoryId: "frameworks",
    title: "FastAPI — Routes, Pydantic & Async Python",
    theory: `FastAPI is the fastest-growing Python API framework. It's built on Starlette (async web server) and Pydantic (data validation) — the result is an async-first, auto-documented API.

**What makes FastAPI special:**
- **Automatic docs** — Swagger UI at \`/docs\` and ReDoc at \`/redoc\` generated from your code
- **Pydantic models** — declare input/output shapes as Python classes. FastAPI validates, coerces, and serializes automatically.
- **Dependency injection** — \`Depends()\` injects shared logic (DB sessions, current user, rate limits) into route functions
- **Type hints drive everything** — route params, query params, request bodies — all inferred from type annotations

**Async vs sync routes:**
Declare \`async def\` for I/O-bound routes (DB calls, external APIs). FastAPI runs them in the event loop. Use regular \`def\` for CPU-bound routes — FastAPI runs them in a thread pool.

**Performance:**
FastAPI is among the fastest Python frameworks — comparable to Node.js and Go for I/O-bound workloads.`,
    useCases: [
      "ML model serving APIs (the #1 use case — easy async + Pydantic)",
      "Microservices with auto-generated OpenAPI specs",
      "Replacing Flask APIs that need async and better validation",
      "Internal tools that need quick JSON APIs with instant documentation",
    ],
    codeExample: `from fastapi import FastAPI, Depends, HTTPException, status, Query
from pydantic import BaseModel, EmailStr, field_validator
from sqlalchemy.ext.asyncio import AsyncSession
from typing import Annotated
import uuid

app = FastAPI(title="My API", version="1.0.0")

# ── Pydantic models ───────────────────────────────
class UserCreate(BaseModel):
    name:  str
    email: EmailStr
    role:  str = "user"

    @field_validator("name")
    @classmethod
    def name_must_be_valid(cls, v: str) -> str:
        if len(v.strip()) < 2:
            raise ValueError("Name must be at least 2 characters")
        return v.strip()

    @field_validator("role")
    @classmethod
    def role_must_be_valid(cls, v: str) -> str:
        if v not in ("admin", "user"):
            raise ValueError("Role must be 'admin' or 'user'")
        return v

class UserResponse(BaseModel):
    id:    str
    name:  str
    email: str
    role:  str

    model_config = {"from_attributes": True}

# ── Dependency injection ──────────────────────────
async def get_db() -> AsyncSession:
    async with AsyncSessionLocal() as session:
        try:
            yield session
            await session.commit()
        except Exception:
            await session.rollback()
            raise

async def get_current_user(token: str = Depends(oauth2_scheme), db: AsyncSession = Depends(get_db)) -> User:
    user = await verify_token(token, db)
    if not user:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
    return user

DbDep      = Annotated[AsyncSession, Depends(get_db)]
CurrentUser = Annotated[User, Depends(get_current_user)]

# ── Routes ────────────────────────────────────────
@app.get("/users", response_model=list[UserResponse])
async def list_users(
    db:   DbDep,
    page: int = Query(1, ge=1),
    limit: int = Query(20, ge=1, le=100),
    role: str | None = None,
):
    return await UserRepository(db).find_all(page=page, limit=limit, role=role)

@app.post("/users", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def create_user(body: UserCreate, db: DbDep):
    existing = await UserRepository(db).find_by_email(body.email)
    if existing:
        raise HTTPException(status.HTTP_409_CONFLICT, detail="Email already registered")
    return await UserRepository(db).create(body)

@app.get("/users/{user_id}", response_model=UserResponse)
async def get_user(user_id: str, db: DbDep):
    user = await UserRepository(db).find_by_id(user_id)
    if not user:
        raise HTTPException(status.HTTP_404_NOT_FOUND, detail=f"User {user_id} not found")
    return user

@app.delete("/users/{user_id}", status_code=status.HTTP_204_NO_CONTENT)
async def delete_user(user_id: str, current_user: CurrentUser, db: DbDep):
    if not current_user.is_admin:
        raise HTTPException(status.HTTP_403_FORBIDDEN, detail="Admins only")
    await UserRepository(db).delete(user_id)

# ── Background tasks ──────────────────────────────
from fastapi import BackgroundTasks

@app.post("/send-welcome")
async def send_welcome(email: str, background_tasks: BackgroundTasks):
    background_tasks.add_task(send_email, email, subject="Welcome!")
    return {"message": "Email queued"}`,
    nextTopics: ["SQLAlchemy async", "FastAPI auth (OAuth2)", "Alembic migrations"],
  },

  {
    id: "springboot-rest",
    techId: "springboot",
    categoryId: "frameworks",
    title: "Spring Boot — REST APIs, JPA & Dependency Injection",
    theory: `Spring Boot is the dominant Java framework for building enterprise REST APIs and microservices. It uses Spring's dependency injection container and adds auto-configuration — no XML config needed.

**Core annotations:**
- \`@RestController\` — marks a class as a REST endpoint handler
- \`@Service\` — marks a class as a service (business logic)
- \`@Repository\` — marks a class as a data layer component
- \`@Autowired\` / constructor injection — Spring injects the dependency

**Spring Data JPA:**
Write interfaces that extend \`JpaRepository<Entity, ID>\`. Spring implements them automatically. Declare query methods like \`findByEmailAndRole\` — Spring parses the name into SQL.

**Validation:**
\`@Valid\` on a controller parameter + Bean Validation annotations (\`@NotBlank\`, \`@Email\`, \`@Size\`) on DTOs. Spring validates automatically and returns 400 on failure.

**Exception handling:**
\`@ControllerAdvice\` with \`@ExceptionHandler\` methods centralizes error responses — no try/catch in controllers.`,
    useCases: [
      "Enterprise microservices at banks, insurance companies, and large corporations",
      "High-throughput REST APIs requiring the Java ecosystem (libraries, monitoring)",
      "Systems that need Spring Security for complex auth (LDAP, SAML, OAuth2)",
      "Services that integrate with JVM-based messaging (Kafka, RabbitMQ)",
    ],
    codeExample: `// ── Entity ────────────────────────────────────────
@Entity
@Table(name = "users")
public class User {
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Role role = Role.USER;

    @CreationTimestamp
    private Instant createdAt;

    // getters/setters or use Lombok @Data
}

// ── Repository ────────────────────────────────────
public interface UserRepository extends JpaRepository<User, UUID> {
    Optional<User> findByEmail(String email);
    List<User> findByRoleOrderByCreatedAtDesc(Role role);
    boolean existsByEmail(String email);
}

// ── DTOs ──────────────────────────────────────────
public record CreateUserRequest(
    @NotBlank @Size(min = 2, max = 50) String name,
    @NotBlank @Email                   String email,
    @Pattern(regexp = "admin|user")    String role
) {}

public record UserResponse(UUID id, String name, String email, String role) {
    public static UserResponse from(User u) {
        return new UserResponse(u.getId(), u.getName(), u.getEmail(), u.getRole().name().toLowerCase());
    }
}

// ── Service ───────────────────────────────────────
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository repo;

    public UserResponse create(CreateUserRequest req) {
        if (repo.existsByEmail(req.email())) {
            throw new ConflictException("Email already registered");
        }
        var user = new User();
        user.setName(req.name());
        user.setEmail(req.email().toLowerCase());
        user.setRole(Role.valueOf(req.role().toUpperCase()));
        return UserResponse.from(repo.save(user));
    }

    public UserResponse findById(UUID id) {
        return repo.findById(id).map(UserResponse::from)
            .orElseThrow(() -> new NotFoundException("User " + id + " not found"));
    }

    public Page<UserResponse> findAll(Pageable pageable) {
        return repo.findAll(pageable).map(UserResponse::from);
    }
}

// ── Controller ────────────────────────────────────
@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;

    @GetMapping
    public ResponseEntity<Page<UserResponse>> list(Pageable pageable) {
        return ResponseEntity.ok(userService.findAll(pageable));
    }

    @PostMapping
    public ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(userService.create(req));
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> getOne(@PathVariable UUID id) {
        return ResponseEntity.ok(userService.findById(id));
    }
}

// ── Global exception handler ──────────────────────
@ControllerAdvice
public class GlobalExceptionHandler {
    @ExceptionHandler(NotFoundException.class)
    public ResponseEntity<Map<String,String>> handleNotFound(NotFoundException ex) {
        return ResponseEntity.status(404).body(Map.of("error", ex.getMessage()));
    }
}`,
    nextTopics: ["Spring Security", "Spring Data JPA advanced", "Docker + Spring Boot"],
  },
];

export function getTopicsByTech(techId: string) {
  return topics.filter((t) => t.techId === techId);
}

export function getTopic(id: string) {
  return topics.find((t) => t.id === id);
}
