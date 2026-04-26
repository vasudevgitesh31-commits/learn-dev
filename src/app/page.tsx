import Link from "next/link";
import { ArrowRight, Code2, Zap, BookOpen, FolderGit2 } from "lucide-react";

export default function LandingPage() {
  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh" }} className="retro-grid">
      {/* Minimal top nav */}
      <header
        className="flex items-center justify-between px-8 py-4"
        style={{ borderBottom: "1px solid #2d2d4e" }}
      >
        <span
          className="text-lg font-bold tracking-widest"
          style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
        >
          LEARN<span style={{ color: "#e94560" }}>DEV</span>
        </span>
        <div className="flex items-center gap-3">
          <Link href="/auth/login" className="btn-outline text-xs">Login</Link>
          <Link href="/auth/signup" className="btn-primary text-xs">Get Started</Link>
        </div>
      </header>

      {/* Hero */}
      <main className="flex flex-col items-center text-center px-6 pt-24 pb-16">
        {/* Eyebrow */}
        <div
          className="badge mb-6"
          style={{ background: "rgba(233,69,96,0.12)", color: "#e94560", border: "1px solid rgba(233,69,96,0.3)" }}
        >
          LEARN · BUILD · SHIP
        </div>

        <h1
          className="text-4xl md:text-6xl font-bold leading-tight mb-6 max-w-4xl cursor-blink"
          style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
        >
          The moment you{" "}
          <span className="text-glow-primary" style={{ color: "#e94560" }}>learn</span>{" "}
          something
          <br />
          is the moment you{" "}
          <span className="text-glow-accent" style={{ color: "#00ff88" }}>build</span> it.
        </h1>

        <p
          className="text-lg max-w-2xl mb-10 leading-relaxed"
          style={{ color: "#94a3b8", fontFamily: "Space Grotesk, sans-serif" }}
        >
          Not another tutorial platform. LearnDev integrates learning with a live code editor
          at every step — so you write code like a developer at a company, not a student at a university.
        </p>

        <div className="flex items-center gap-4 flex-wrap justify-center">
          <Link href="/auth/signup" className="btn-primary flex items-center gap-2">
            Start Learning Free <ArrowRight size={14} />
          </Link>
          <Link href="/auth/login" className="btn-outline">
            Sign In
          </Link>
        </div>

        {/* Stats row */}
        <div
          className="grid grid-cols-3 gap-8 mt-20 max-w-lg w-full"
          style={{ borderTop: "1px solid #2d2d4e", paddingTop: "2rem" }}
        >
          {[
            { value: "50+", label: "Technologies" },
            { value: "4",   label: "Project Courses" },
            { value: "200+", label: "CS Terms" },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div
                className="text-2xl font-bold text-glow-primary"
                style={{ fontFamily: "Orbitron, sans-serif", color: "#e94560" }}
              >
                {value}
              </div>
              <div className="text-xs mt-1" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                {label}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Feature cards */}
      <section className="px-8 pb-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            {
              icon: BookOpen, color: "#e94560",
              title: "Category Tree Learning",
              desc: "Browse Frontend → CSS → Flexbox. Every topic comes with theory, real-world use cases, and a live code editor side by side.",
            },
            {
              icon: Code2, color: "#00ff88",
              title: "Live Code Editor",
              desc: "Write code like a senior dev — not college-level. Every lesson gives you a real-world scenario and expects production-quality output.",
            },
            {
              icon: FolderGit2, color: "#7c3aed",
              title: "Projects as Courses",
              desc: "Build a portfolio site, REST API, full-stack SaaS, or CLI tool — step by step with chapter-by-chapter guidance.",
            },
            {
              icon: Zap, color: "#00d4ff",
              title: "CS Dictionary",
              desc: "A searchable computer science glossary. Look up any term — from closures to CAP theorem — with real examples.",
            },
          ].map(({ icon: Icon, color, title, desc }) => (
            <div
              key={title}
              className="retro-card rounded p-6"
              style={{ padding: "1.5rem" }}
            >
              <div
                className="w-10 h-10 rounded flex items-center justify-center mb-4"
                style={{ background: `${color}18`, border: `1px solid ${color}40` }}
              >
                <Icon size={20} style={{ color }} />
              </div>
              <h3
                className="text-sm font-bold mb-2"
                style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
              >
                {title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: "#94a3b8" }}>
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
