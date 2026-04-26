"use client";

import { useState } from "react";
import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, BookOpen, Code2, ChevronRight, ChevronLeft, Copy, Check, RotateCcw, Clock } from "lucide-react";
import { getProject } from "@/data/projects";

export default function ProjectCoursePage({ params }: { params: Promise<{ projectId: string }> }) {
  const { projectId } = use(params);
  const project = getProject(projectId);
  if (!project) notFound();

  const [activeChapter, setActiveChapter] = useState(0);
  const [code, setCode] = useState("");
  const [copied, setCopied] = useState(false);

  const chapter = project.chapters[activeChapter];

  function loadExample() {
    setCode(chapter.codeExample);
  }

  function copyCode() {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  const diffColor =
    project.difficulty === "Beginner" ? "#00ff88"
    : project.difficulty === "Intermediate" ? "#ffd93d"
    : "#e94560";

  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {/* Top bar */}
      <div
        className="flex items-center justify-between px-6 py-3"
        style={{ background: "#1a1a2e", borderBottom: "1px solid #2d2d4e" }}
      >
        <div className="flex items-center gap-3">
          <Link
            href="/projects"
            className="flex items-center gap-1.5 text-xs"
            style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
          >
            <ArrowLeft size={12} /> Projects
          </Link>
          <ChevronRight size={12} style={{ color: "#2d2d4e" }} />
          <span className="text-xs font-bold" style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}>
            {project.title}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="badge" style={{ background: `${diffColor}12`, color: diffColor }}>
            {project.difficulty}
          </span>
          <span className="flex items-center gap-1 text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
            <Clock size={10} /> {project.duration}
          </span>
        </div>
      </div>

      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "220px 1fr 1fr", overflow: "hidden" }}>
        {/* Sidebar — chapters */}
        <div
          className="overflow-y-auto p-4"
          style={{ background: "#1a1a2e", borderRight: "1px solid #2d2d4e" }}
        >
          <div
            className="text-xs font-bold tracking-widest mb-4"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}
          >
            CHAPTERS
          </div>
          <div className="flex flex-col gap-1">
            {project.chapters.map((ch, i) => (
              <button
                key={ch.id}
                onClick={() => { setActiveChapter(i); setCode(""); }}
                className="text-left rounded p-3 transition-all w-full"
                style={{
                  background: i === activeChapter ? `${project.color}12` : "transparent",
                  border: i === activeChapter ? `1px solid ${project.color}35` : "1px solid transparent",
                }}
              >
                <div
                  className="text-xs font-bold mb-1"
                  style={{ fontFamily: "JetBrains Mono, monospace", color: i === activeChapter ? project.color : "#94a3b8" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div
                  className="text-xs leading-tight"
                  style={{ color: i === activeChapter ? "#e2e8f0" : "#94a3b8" }}
                >
                  {ch.title}
                </div>
              </button>
            ))}
          </div>

          {/* Stack */}
          <div className="mt-6 pt-6" style={{ borderTop: "1px solid #2d2d4e" }}>
            <div className="text-xs mb-2" style={{ color: "#94a3b8", fontFamily: "Orbitron, sans-serif" }}>
              STACK
            </div>
            <div className="flex flex-wrap gap-1">
              {project.stack.map((s) => (
                <span key={s} className="badge" style={{ background: "#0d0d1a", color: "#e2e8f0", border: "1px solid #2d2d4e" }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Content panel */}
        <div className="overflow-y-auto p-6" style={{ borderRight: "1px solid #2d2d4e" }}>
          <div className="badge mb-3" style={{ background: `${project.color}12`, color: project.color }}>
            CHAPTER {String(activeChapter + 1).padStart(2, "0")}
          </div>
          <h1
            className="text-base font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            {chapter.title}
          </h1>
          <p className="text-xs mb-5" style={{ color: "#94a3b8" }}>{chapter.description}</p>

          <div className="flex items-center gap-2 mb-3">
            <BookOpen size={13} style={{ color: "#e94560" }} />
            <span className="text-xs font-bold tracking-widest" style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}>
              LESSON
            </span>
          </div>

          <div
            className="rounded p-4 text-sm leading-relaxed whitespace-pre-wrap"
            style={{ background: "#16213e", border: "1px solid #2d2d4e", color: "#e2e8f0", lineHeight: 1.8 }}
            dangerouslySetInnerHTML={{
              __html: chapter.content
                .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#e94560">$1</strong>')
                .replace(/`([^`]+)`/g, '<code style="background:#080812;color:#00ff88;padding:0.1rem 0.4rem;border-radius:3px;font-family:JetBrains Mono,monospace;font-size:0.85em">$1</code>'),
            }}
          />

          {/* Chapter nav */}
          <div className="flex items-center justify-between mt-6">
            <button
              onClick={() => { if (activeChapter > 0) { setActiveChapter(activeChapter - 1); setCode(""); } }}
              disabled={activeChapter === 0}
              className="flex items-center gap-1 text-xs px-3 py-2 rounded"
              style={{
                color: activeChapter === 0 ? "#2d2d4e" : "#94a3b8",
                border: `1px solid ${activeChapter === 0 ? "#2d2d4e" : "#2d2d4e"}`,
                background: "transparent",
              }}
            >
              <ChevronLeft size={12} /> Prev
            </button>
            <span className="text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
              {activeChapter + 1} / {project.chapters.length}
            </span>
            <button
              onClick={() => { if (activeChapter < project.chapters.length - 1) { setActiveChapter(activeChapter + 1); setCode(""); } }}
              disabled={activeChapter === project.chapters.length - 1}
              className="flex items-center gap-1 text-xs px-3 py-2 rounded"
              style={{
                color: activeChapter === project.chapters.length - 1 ? "#2d2d4e" : project.color,
                border: `1px solid ${activeChapter === project.chapters.length - 1 ? "#2d2d4e" : project.color}`,
                background: "transparent",
              }}
            >
              Next <ChevronRight size={12} />
            </button>
          </div>
        </div>

        {/* Code editor */}
        <div style={{ display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div
            className="flex items-center justify-between px-4 py-2"
            style={{ background: "#080812", borderBottom: "1px solid #2d2d4e" }}
          >
            <div className="flex items-center gap-2">
              <Code2 size={13} style={{ color: "#00ff88" }} />
              <span className="text-xs" style={{ fontFamily: "JetBrains Mono, monospace", color: "#00ff88" }}>
                chapter_{String(activeChapter + 1).padStart(2, "0")}.{project.stack[0]?.toLowerCase().replace(".js","") ?? "code"}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={loadExample}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#ffd93d", background: "rgba(255,217,61,0.08)", border: "1px solid rgba(255,217,61,0.2)" }}
              >
                <BookOpen size={11} /> Example
              </button>
              <button
                onClick={copyCode}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#94a3b8", background: "transparent", border: "1px solid #2d2d4e" }}
              >
                {copied ? <Check size={11} /> : <Copy size={11} />}
              </button>
              <button
                onClick={() => setCode("")}
                className="flex items-center gap-1 text-xs px-2 py-1 rounded"
                style={{ color: "#94a3b8", background: "transparent", border: "1px solid #2d2d4e" }}
              >
                <RotateCcw size={11} />
              </button>
            </div>
          </div>

          <div
            className="px-4 py-2 text-xs"
            style={{ background: "rgba(0,212,255,0.04)", borderBottom: "1px solid rgba(0,212,255,0.1)", color: "#00d4ff", fontFamily: "JetBrains Mono, monospace" }}
          >
            &gt; Implement the chapter concept. Click &apos;Example&apos; when you need a reference.
          </div>

          <textarea
            className="code-area w-full flex-1 p-4 text-sm"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={`// Chapter ${activeChapter + 1}: ${chapter.title}\n// Write your implementation here...\n\n`}
            spellCheck={false}
            style={{ borderRadius: 0, border: "none", borderTop: "1px solid #2d2d4e" }}
          />

          <div
            className="px-4 py-1.5 flex items-center justify-between"
            style={{ background: "#080812", borderTop: "1px solid #2d2d4e" }}
          >
            <span className="text-xs" style={{ color: "#2d2d4e", fontFamily: "JetBrains Mono, monospace" }}>
              {code.split("\n").length} lines
            </span>
            <span className="text-xs" style={{ color: project.color, fontFamily: "JetBrains Mono, monospace" }}>
              {project.title}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
