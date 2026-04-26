"use client";

import { useState } from "react";
import Link from "next/link";
import { use } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Code2, Lightbulb, ChevronRight, RotateCcw, Copy, Check } from "lucide-react";
import { categories } from "@/data/categories";
import { getTopicsByTech } from "@/data/topics";

export default function TopicPage({ params }: { params: Promise<{ category: string; topic: string }> }) {
  const { category, topic: techId } = use(params);

  const cat = categories.find((c) => c.id === category);
  if (!cat) notFound();

  const tech = cat.techs.find((t) => t.id === techId);
  if (!tech) notFound();

  const topicList = getTopicsByTech(techId);
  const [activeTopicIdx, setActiveTopicIdx] = useState(0);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const activeTopic = topicList[activeTopicIdx];

  function loadExample() {
    if (activeTopic) setCode(activeTopic.codeExample);
  }

  function resetCode() {
    setCode("");
  }

  function copyCode() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  if (topicList.length === 0) {
    return (
      <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
        <div className="max-w-2xl mx-auto text-center pt-20">
          <Link href={`/learn/${category}`} className="flex items-center gap-1.5 text-xs mb-8 w-fit mx-auto" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
            <ArrowLeft size={12} /> Back
          </Link>
          <div className="text-4xl mb-4">{tech.icon}</div>
          <h1 className="text-xl font-bold mb-3" style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}>{tech.label}</h1>
          <p style={{ color: "#94a3b8" }}>Topics for this technology are being written. Check back soon.</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-3"
        style={{ background: "#1a1a2e", borderBottom: "1px solid #2d2d4e" }}
      >
        <div className="flex items-center gap-3">
          <Link
            href={`/learn/${category}`}
            className="flex items-center gap-1.5 text-xs"
            style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
          >
            <ArrowLeft size={12} /> {cat.label}
          </Link>
          <ChevronRight size={12} style={{ color: "#2d2d4e" }} />
          <span className="text-xs" style={{ fontFamily: "JetBrains Mono, monospace", color: "#e2e8f0" }}>
            {tech.icon} {tech.label}
          </span>
        </div>

        {/* Topic selector */}
        {topicList.length > 1 && (
          <div className="flex items-center gap-2">
            {topicList.map((t, i) => (
              <button
                key={t.id}
                onClick={() => { setActiveTopicIdx(i); setCode(""); }}
                className="text-xs px-3 py-1 rounded transition-all"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  background: i === activeTopicIdx ? "rgba(233,69,96,0.15)" : "transparent",
                  color: i === activeTopicIdx ? "#e94560" : "#94a3b8",
                  border: i === activeTopicIdx ? "1px solid rgba(233,69,96,0.4)" : "1px solid transparent",
                }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Split screen */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", overflow: "hidden" }}>
        {/* LEFT — Learning content */}
        <div
          className="overflow-y-auto p-6"
          style={{ borderRight: "1px solid #2d2d4e" }}
        >
          {/* Topic title */}
          <div className="mb-6">
            <div
              className="badge mb-2"
              style={{ background: `${cat.color}15`, color: cat.color }}
            >
              LESSON
            </div>
            <h1
              className="text-lg font-bold leading-snug"
              style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
            >
              {activeTopic?.title}
            </h1>
          </div>

          {/* Theory */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-3">
              <BookOpen size={13} style={{ color: "#e94560" }} />
              <span className="text-xs font-bold tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}>
                THEORY
              </span>
            </div>
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap rounded p-4"
              style={{
                color: "#e2e8f0",
                background: "#16213e",
                border: "1px solid #2d2d4e",
                fontFamily: "Space Grotesk, sans-serif",
                lineHeight: 1.8,
              }}
              dangerouslySetInnerHTML={{
                __html: (activeTopic?.theory ?? "")
                  .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e94560">$1</strong>')
                  .replace(/`([^`]+)`/g, '<code style="background:#080812;color:#00ff88;padding:0.1rem 0.4rem;border-radius:3px;font-family:JetBrains Mono,monospace;font-size:0.85em">$1</code>'),
              }}
            />
          </div>

          {/* Use cases */}
          {activeTopic?.useCases && (
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Lightbulb size={13} style={{ color: "#ffd93d" }} />
                <span className="text-xs font-bold tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}>
                  REAL-WORLD USE CASES
                </span>
              </div>
              <div className="flex flex-col gap-2">
                {activeTopic.useCases.map((uc, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 rounded p-3 text-sm"
                    style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
                  >
                    <span style={{ color: "#ffd93d", fontFamily: "JetBrains Mono, monospace", fontSize: "0.7rem", marginTop: "0.1rem" }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: "#94a3b8" }}>{uc}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Next topics */}
          {activeTopic?.nextTopics && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <ChevronRight size={13} style={{ color: "#00ff88" }} />
                <span className="text-xs font-bold tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}>
                  WHAT TO LEARN NEXT
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {activeTopic.nextTopics.map((nt) => (
                  <span
                    key={nt}
                    className="badge"
                    style={{ background: "rgba(0,255,136,0.08)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}
                  >
                    {nt}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT — Code editor */}
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {/* Editor toolbar */}
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{ background: "#080812", borderBottom: "1px solid #2d2d4e" }}
          >
            <div className="flex items-center gap-2">
              <Code2 size={13} style={{ color: "#00ff88" }} />
              <span
                className="text-xs"
                style={{ fontFamily: "JetBrains Mono, monospace", color: "#00ff88" }}
              >
                code_editor.js
              </span>
              <span
                className="badge"
                style={{ background: "rgba(0,255,136,0.1)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}
              >
                LIVE
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={loadExample}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#ffd93d", background: "rgba(255,217,61,0.08)", border: "1px solid rgba(255,217,61,0.2)" }}
                title="Load example"
              >
                <BookOpen size={11} /> Example
              </button>
              <button
                onClick={copyCode}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#94a3b8", background: "transparent", border: "1px solid #2d2d4e" }}
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
                {copied ? "Copied" : "Copy"}
              </button>
              <button
                onClick={resetCode}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#94a3b8", background: "transparent", border: "1px solid #2d2d4e" }}
              >
                <RotateCcw size={11} /> Reset
              </button>
            </div>
          </div>

          {/* Hint banner */}
          <div
            className="px-4 py-2 text-xs"
            style={{ background: "rgba(0,212,255,0.05)", borderBottom: "1px solid rgba(0,212,255,0.1)", color: "#00d4ff", fontFamily: "JetBrains Mono, monospace" }}
          >
            &gt; Write professional-grade code. Click &apos;Example&apos; to see a production-level snippet.
          </div>

          {/* Textarea editor */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            <textarea
              className="code-area w-full h-full p-4 text-sm"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder={`// Start writing ${tech.label} code here...\n// Click 'Example' to load a professional snippet\n\n`}
              spellCheck={false}
              style={{ borderRadius: 0, border: "none", borderTop: "1px solid #2d2d4e" }}
            />
          </div>

          {/* Bottom hint */}
          <div
            className="px-4 py-2 flex items-center justify-between"
            style={{ background: "#080812", borderTop: "1px solid #2d2d4e" }}
          >
            <span className="text-xs" style={{ color: "#2d2d4e", fontFamily: "JetBrains Mono, monospace" }}>
              {code.split("\n").length} lines · {code.length} chars
            </span>
            <span className="text-xs" style={{ color: "#2d2d4e", fontFamily: "JetBrains Mono, monospace" }}>
              {tech.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
