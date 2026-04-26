"use client";

import { ExternalLink, Cpu, Server, Database, Network, Shield, Zap } from "lucide-react";

const sections = [
  {
    icon: Server,
    color: "#e94560",
    title: "Fundamentals",
    resources: [
      { label: "Scalability for Dummies", desc: "Part 1-4 series — the best intro to scaling web apps.", tag: "Blog" },
      { label: "System Design Primer (GitHub)", desc: "47k⭐ repo. The most comprehensive free resource.", tag: "Repo" },
      { label: "Designing Data-Intensive Applications", desc: "Martin Kleppmann's book. Industry bible.", tag: "Book" },
      { label: "CAP Theorem Explained", desc: "Consistency, Availability, Partition Tolerance tradeoffs.", tag: "Concept" },
    ],
  },
  {
    icon: Database,
    color: "#00d4ff",
    title: "Databases & Storage",
    resources: [
      { label: "SQL vs NoSQL — When to choose", desc: "Decision framework with real-world scenarios.", tag: "Guide" },
      { label: "Database Sharding Strategies", desc: "Horizontal vs vertical sharding, shard keys.", tag: "Concept" },
      { label: "Redis Deep Dive", desc: "Caching patterns, pub/sub, data structures.", tag: "Tutorial" },
      { label: "Event Sourcing & CQRS", desc: "Why your audit log is actually a first-class DB.", tag: "Pattern" },
    ],
  },
  {
    icon: Network,
    color: "#7c3aed",
    title: "Networking & APIs",
    resources: [
      { label: "HTTP/2 vs HTTP/3 — What changed", desc: "Multiplexing, QUIC, header compression.", tag: "Concept" },
      { label: "REST vs GraphQL vs gRPC", desc: "When to use each. Tradeoffs table.", tag: "Comparison" },
      { label: "WebSockets at Scale", desc: "Sticky sessions, pub/sub, Redis adapter.", tag: "Tutorial" },
      { label: "Rate Limiting Algorithms", desc: "Token bucket vs sliding window vs leaky bucket.", tag: "Pattern" },
    ],
  },
  {
    icon: Shield,
    color: "#ffd93d",
    title: "Security",
    resources: [
      { label: "OWASP Top 10", desc: "The 10 most critical web application security risks.", tag: "Standard" },
      { label: "JWT vs Session Auth", desc: "Tradeoffs, refresh token rotation, storage.", tag: "Concept" },
      { label: "Zero Trust Architecture", desc: "Never trust, always verify — modern security model.", tag: "Architecture" },
      { label: "SQL Injection Prevention", desc: "Parameterized queries, ORM safety, audit tools.", tag: "Security" },
    ],
  },
  {
    icon: Zap,
    color: "#00ff88",
    title: "Performance",
    resources: [
      { label: "CDN Explained", desc: "Edge networks, cache invalidation, origin servers.", tag: "Concept" },
      { label: "Web Vitals — Core Metrics", desc: "LCP, CLS, FID/INP — measure and optimize.", tag: "Guide" },
      { label: "Database Query Optimization", desc: "EXPLAIN ANALYZE, indexes, N+1 queries.", tag: "Tutorial" },
      { label: "Async Processing with Queues", desc: "Bull, SQS, RabbitMQ — offload heavy work.", tag: "Pattern" },
    ],
  },
  {
    icon: Cpu,
    color: "#00d4ff",
    title: "Architecture Patterns",
    resources: [
      { label: "Microservices vs Monolith", desc: "Start monolith, extract services when needed.", tag: "Pattern" },
      { label: "Saga Pattern", desc: "Distributed transactions without 2PC.", tag: "Pattern" },
      { label: "Circuit Breaker", desc: "Fail fast, recover gracefully in distributed systems.", tag: "Pattern" },
      { label: "SOLID Principles in Practice", desc: "Real code examples, not abstract theory.", tag: "Guide" },
    ],
  },
];

const interviewCases = [
  { title: "Design URL Shortener", companies: ["Google", "Facebook"], difficulty: "Medium" },
  { title: "Design Twitter/X Feed", companies: ["Twitter", "Instagram"], difficulty: "Hard" },
  { title: "Design a Chat System", companies: ["Slack", "WhatsApp"], difficulty: "Hard" },
  { title: "Design a Ride-Sharing App", companies: ["Uber", "Lyft"], difficulty: "Hard" },
  { title: "Design a Key-Value Store", companies: ["Amazon", "Google"], difficulty: "Medium" },
  { title: "Design a Notification System", companies: ["Any"], difficulty: "Medium" },
];

const diffColor = { Medium: "#ffd93d", Hard: "#e94560", Easy: "#00ff88" };

export default function SystemDesignPage() {
  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div
            className="badge mb-3"
            style={{ background: "rgba(0,212,255,0.1)", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)" }}
          >
            SYSTEM DESIGN
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            System Architecture & Design
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            Everything you need to design scalable systems — curated resources, patterns, and interview cases.
          </p>
        </div>

        {/* Resource sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {sections.map(({ icon: Icon, color, title, resources }) => (
            <div
              key={title}
              className="rounded p-5"
              style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
            >
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-8 h-8 rounded flex items-center justify-center"
                  style={{ background: `${color}12`, border: `1px solid ${color}30` }}
                >
                  <Icon size={15} style={{ color }} />
                </div>
                <h2
                  className="text-xs font-bold"
                  style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                >
                  {title}
                </h2>
              </div>

              <div className="flex flex-col gap-2">
                {resources.map((res) => (
                  <div
                    key={res.label}
                    className="rounded p-3 cursor-pointer transition-all"
                    style={{ background: "#0d0d1a", border: "1px solid #2d2d4e" }}
                    onMouseEnter={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = color;
                    }}
                    onMouseLeave={(e) => {
                      const el = e.currentTarget as HTMLDivElement;
                      el.style.borderColor = "#2d2d4e";
                    }}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <span
                        className="text-xs font-bold"
                        style={{ color: "#e2e8f0", fontFamily: "Space Grotesk, sans-serif" }}
                      >
                        {res.label}
                      </span>
                      <ExternalLink size={10} style={{ color: "#2d2d4e", flexShrink: 0, marginTop: "2px" }} />
                    </div>
                    <p className="text-xs mb-1.5" style={{ color: "#94a3b8" }}>{res.desc}</p>
                    <span className="badge" style={{ background: `${color}10`, color }}>
                      {res.tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Interview design cases */}
        <div>
          <div className="flex items-center gap-2 mb-5">
            <div className="text-xs font-bold tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}>
              CLASSIC INTERVIEW DESIGN PROBLEMS
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {interviewCases.map((c) => {
              const dc = diffColor[c.difficulty as keyof typeof diffColor] ?? "#94a3b8";
              return (
                <div
                  key={c.title}
                  className="rounded p-4"
                  style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span
                      className="badge"
                      style={{ background: `${dc}12`, color: dc }}
                    >
                      {c.difficulty}
                    </span>
                  </div>
                  <h3
                    className="text-xs font-bold mb-2"
                    style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                  >
                    {c.title}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    {c.companies.map((co) => (
                      <span
                        key={co}
                        className="badge"
                        style={{ background: "#0d0d1a", color: "#94a3b8", border: "1px solid #2d2d4e" }}
                      >
                        {co}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom note */}
        <div
          className="mt-10 rounded p-4 text-sm"
          style={{ background: "rgba(0,212,255,0.04)", border: "1px solid rgba(0,212,255,0.15)", color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
        >
          <span style={{ color: "#00d4ff" }}>&gt; Pro tip:</span> For any system design interview, start with clarifying requirements, estimate scale (QPS, storage), then draw the high-level architecture before diving into components.
        </div>
      </div>
    </div>
  );
}
