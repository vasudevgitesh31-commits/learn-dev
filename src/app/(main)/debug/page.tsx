"use client";

import { useState, useMemo } from "react";
import {
  Search,
  Bug,
  Eye,
  Wrench,
  ShieldCheck,
  Lightbulb,
  AlertTriangle,
  FileSearch,
  ChevronDown,
  Terminal,
  Target,
} from "lucide-react";
import { scenarios, scenarioCategories } from "@/data/scenarios";
import type { DebugScenario } from "@/types";

const SEVERITY_STYLE: Record<
  DebugScenario["severity"],
  { color: string; bg: string; border: string }
> = {
  "Rookie trap": {
    color: "#00ff88",
    bg: "rgba(0,255,136,0.1)",
    border: "rgba(0,255,136,0.3)",
  },
  "Mid-level": {
    color: "#ffd93d",
    bg: "rgba(255,217,61,0.1)",
    border: "rgba(255,217,61,0.3)",
  },
  "Senior catch": {
    color: "#e94560",
    bg: "rgba(233,69,96,0.1)",
    border: "rgba(233,69,96,0.3)",
  },
};

export default function DebugPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [activeSeverity, setActiveSeverity] = useState<string>("All");
  const [openId, setOpenId] = useState<string | null>(scenarios[0]?.id ?? null);

  const filtered = useMemo(() => {
    return scenarios.filter((s) => {
      const q = query.toLowerCase();
      const matchQuery =
        q === "" ||
        s.title.toLowerCase().includes(q) ||
        s.symptoms.some((x) => x.toLowerCase().includes(q)) ||
        s.rootCause.toLowerCase().includes(q) ||
        s.lesson.toLowerCase().includes(q) ||
        s.stack.some((x) => x.toLowerCase().includes(q));
      const matchCat = activeCategory === "All" || s.category === activeCategory;
      const matchSev = activeSeverity === "All" || s.severity === activeSeverity;
      return matchQuery && matchCat && matchSev;
    });
  }, [query, activeCategory, activeSeverity]);

  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div
            className="badge mb-3 inline-flex items-center gap-1.5"
            style={{
              background: "rgba(233,69,96,0.1)",
              color: "#e94560",
              border: "1px solid rgba(233,69,96,0.2)",
            }}
          >
            <Bug size={11} />
            DEBUG DESK
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Production Bugs & Where to Look
          </h1>
          <p className="text-sm leading-relaxed" style={{ color: "#94a3b8", maxWidth: "48rem" }}>
            Real mistakes engineers make in production — CORS, DNS, hydration, N+1, cookies, and
            the rest. Each case shows the symptoms, the wrong first guess, where the answer
            actually hides, and the fix. Know the patterns and debugging shrinks from hours to
            seconds.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search
            size={15}
            className="absolute left-4 top-1/2 -translate-y-1/2"
            style={{ color: "#94a3b8" }}
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by symptom, error message, or tech..."
            className="w-full pl-11 pr-4 py-3 rounded text-sm"
            style={{
              background: "#16213e",
              border: "1px solid #2d2d4e",
              color: "#e2e8f0",
              fontFamily: "Space Grotesk, sans-serif",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#e94560")}
            onBlur={(e) => (e.target.style.borderColor = "#2d2d4e")}
          />
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 mb-6">
          {/* Category filter */}
          <div className="flex items-center gap-1 flex-wrap">
            <span
              className="text-[10px] uppercase tracking-widest mr-1"
              style={{
                color: "#94a3b8",
                fontFamily: "Orbitron, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              Topic
            </span>
            {["All", ...scenarioCategories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="badge cursor-pointer transition-all"
                style={{
                  background: activeCategory === cat ? "rgba(233,69,96,0.15)" : "#16213e",
                  color: activeCategory === cat ? "#e94560" : "#94a3b8",
                  border:
                    activeCategory === cat
                      ? "1px solid rgba(233,69,96,0.4)"
                      : "1px solid #2d2d4e",
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Severity filter */}
          <div className="flex items-center gap-1 flex-wrap">
            <span
              className="text-[10px] uppercase tracking-widest mr-1"
              style={{
                color: "#94a3b8",
                fontFamily: "Orbitron, sans-serif",
                letterSpacing: "0.12em",
              }}
            >
              Level
            </span>
            {(["All", "Rookie trap", "Mid-level", "Senior catch"] as const).map((sev) => {
              const active = activeSeverity === sev;
              const style =
                sev === "All"
                  ? { color: "#00d4ff", bg: "rgba(0,212,255,0.12)", border: "rgba(0,212,255,0.35)" }
                  : SEVERITY_STYLE[sev];
              return (
                <button
                  key={sev}
                  onClick={() => setActiveSeverity(sev)}
                  className="badge cursor-pointer transition-all"
                  style={{
                    background: active ? style.bg : "#16213e",
                    color: active ? style.color : "#94a3b8",
                    border: active ? `1px solid ${style.border}` : "1px solid #2d2d4e",
                  }}
                >
                  {sev}
                </button>
              );
            })}
          </div>
        </div>

        {/* Count */}
        <div
          className="text-xs mb-4"
          style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
        >
          {filtered.length} scenario{filtered.length !== 1 ? "s" : ""}
        </div>

        {/* Scenarios */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "#94a3b8" }}>
            <FileSearch size={32} style={{ margin: "0 auto 1rem", color: "#2d2d4e" }} />
            <p className="text-sm">Nothing matches. Try a different symptom or topic.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((s, idx) => {
              const open = openId === s.id;
              const sev = SEVERITY_STYLE[s.severity];
              return (
                <article
                  key={s.id}
                  className="rounded overflow-hidden transition-all"
                  style={{
                    background: "#16213e",
                    border: open ? "1px solid rgba(233,69,96,0.4)" : "1px solid #2d2d4e",
                  }}
                >
                  {/* Header — clickable */}
                  <button
                    onClick={() => setOpenId(open ? null : s.id)}
                    className="w-full text-left p-5 flex items-start gap-4 cursor-pointer transition-colors"
                    style={{ background: "transparent" }}
                  >
                    {/* Number */}
                    <span
                      className="flex-shrink-0 w-9 h-9 rounded flex items-center justify-center text-sm font-bold"
                      style={{
                        fontFamily: "Orbitron, sans-serif",
                        color: "#e94560",
                        background: "rgba(233,69,96,0.08)",
                        border: "1px solid rgba(233,69,96,0.2)",
                      }}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>

                    {/* Title + meta */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span
                          className="badge"
                          style={{
                            background: sev.bg,
                            color: sev.color,
                            border: `1px solid ${sev.border}`,
                          }}
                        >
                          {s.severity}
                        </span>
                        <span
                          className="badge"
                          style={{
                            background: "#0d0d1a",
                            color: "#94a3b8",
                            border: "1px solid #2d2d4e",
                          }}
                        >
                          {s.category}
                        </span>
                        {s.stack.map((t) => (
                          <span
                            key={t}
                            className="text-[10px] px-1.5 py-0.5 rounded"
                            style={{
                              fontFamily: "JetBrains Mono, monospace",
                              color: "#00d4ff",
                              background: "rgba(0,212,255,0.06)",
                              border: "1px solid rgba(0,212,255,0.15)",
                            }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                      <h3
                        className="text-sm font-bold leading-snug"
                        style={{
                          fontFamily: "Orbitron, sans-serif",
                          color: "#e2e8f0",
                        }}
                      >
                        {s.title}
                      </h3>
                    </div>

                    {/* Chevron */}
                    <ChevronDown
                      size={18}
                      className="flex-shrink-0 mt-1 transition-transform"
                      style={{
                        color: "#94a3b8",
                        transform: open ? "rotate(180deg)" : "rotate(0)",
                      }}
                    />
                  </button>

                  {/* Expanded body */}
                  {open && (
                    <div
                      className="px-5 pb-5 pt-1 flex flex-col gap-4"
                      style={{ borderTop: "1px solid #2d2d4e" }}
                    >
                      {/* Symptoms */}
                      <Section
                        icon={AlertTriangle}
                        iconColor="#e94560"
                        title="What you'd see"
                      >
                        <ul className="flex flex-col gap-1.5">
                          {s.symptoms.map((sym, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed pl-4 relative"
                              style={{ color: "#e2e8f0" }}
                            >
                              <span
                                className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full"
                                style={{ background: "#e94560" }}
                              />
                              {sym}
                            </li>
                          ))}
                        </ul>
                      </Section>

                      {/* First instinct */}
                      <Section
                        icon={Target}
                        iconColor="#ffd93d"
                        title="The wrong first instinct"
                      >
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "#e2e8f0" }}
                        >
                          {s.firstInstinct}
                        </p>
                      </Section>

                      {/* Where to look */}
                      <Section
                        icon={Eye}
                        iconColor="#00d4ff"
                        title="Where to actually look"
                      >
                        <ol className="flex flex-col gap-2">
                          {s.whereToLook.map((step, i) => (
                            <li
                              key={i}
                              className="text-sm leading-relaxed flex gap-3"
                              style={{ color: "#e2e8f0" }}
                            >
                              <span
                                className="flex-shrink-0 w-5 h-5 rounded flex items-center justify-center text-[10px] font-bold mt-0.5"
                                style={{
                                  fontFamily: "JetBrains Mono, monospace",
                                  color: "#00d4ff",
                                  background: "rgba(0,212,255,0.08)",
                                  border: "1px solid rgba(0,212,255,0.2)",
                                }}
                              >
                                {i + 1}
                              </span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                      </Section>

                      {/* Root cause */}
                      <Section
                        icon={Bug}
                        iconColor="#e94560"
                        title="What's actually happening"
                      >
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "#e2e8f0" }}
                        >
                          {s.rootCause}
                        </p>
                      </Section>

                      {/* The fix */}
                      <Section icon={Wrench} iconColor="#00ff88" title="The fix">
                        <p
                          className="text-sm leading-relaxed mb-3"
                          style={{ color: "#e2e8f0" }}
                        >
                          {s.theFix}
                        </p>
                        {s.codeExample && (
                          <div
                            className="rounded overflow-hidden"
                            style={{
                              background: "#0d0d1a",
                              border: "1px solid rgba(0,255,136,0.2)",
                            }}
                          >
                            <div
                              className="px-3 py-1.5 text-[10px] flex items-center gap-1.5"
                              style={{
                                background: "rgba(0,255,136,0.05)",
                                borderBottom: "1px solid rgba(0,255,136,0.15)",
                                color: "#00ff88",
                                fontFamily: "JetBrains Mono, monospace",
                                letterSpacing: "0.08em",
                              }}
                            >
                              <Terminal size={10} />
                              CODE
                            </div>
                            <pre
                              className="p-4 text-xs overflow-x-auto"
                              style={{
                                fontFamily: "JetBrains Mono, monospace",
                                color: "#e2e8f0",
                                lineHeight: 1.6,
                              }}
                            >
                              {s.codeExample}
                            </pre>
                          </div>
                        )}
                      </Section>

                      {/* Prevention */}
                      <Section
                        icon={ShieldCheck}
                        iconColor="#7c3aed"
                        title="How to stop it happening again"
                      >
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "#e2e8f0" }}
                        >
                          {s.prevention}
                        </p>
                      </Section>

                      {/* Lesson */}
                      <div
                        className="rounded p-4 flex gap-3"
                        style={{
                          background: "rgba(233,69,96,0.06)",
                          border: "1px solid rgba(233,69,96,0.25)",
                        }}
                      >
                        <Lightbulb
                          size={16}
                          className="flex-shrink-0 mt-0.5"
                          style={{ color: "#e94560" }}
                        />
                        <div>
                          <div
                            className="text-[10px] mb-1 uppercase"
                            style={{
                              color: "#e94560",
                              fontFamily: "Orbitron, sans-serif",
                              letterSpacing: "0.12em",
                            }}
                          >
                            The lesson
                          </div>
                          <p
                            className="text-sm leading-relaxed italic"
                            style={{ color: "#e2e8f0" }}
                          >
                            {s.lesson}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function Section({
  icon: Icon,
  iconColor,
  title,
  children,
}: {
  icon: React.ComponentType<{ size?: number; style?: React.CSSProperties }>;
  iconColor: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <Icon size={13} style={{ color: iconColor }} />
        <h4
          className="text-[11px] uppercase"
          style={{
            color: iconColor,
            fontFamily: "Orbitron, sans-serif",
            letterSpacing: "0.12em",
          }}
        >
          {title}
        </h4>
      </div>
      <div className="pl-[21px]">{children}</div>
    </div>
  );
}
