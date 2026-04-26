"use client";

import Link from "next/link";
import { ArrowRight, Clock, Code2 } from "lucide-react";
import { projects } from "@/data/projects";

const difficultyStyle = {
  Beginner:     { bg: "rgba(0,255,136,0.1)",  color: "#00ff88" },
  Intermediate: { bg: "rgba(255,217,61,0.1)",  color: "#ffd93d" },
  Advanced:     { bg: "rgba(233,69,96,0.1)",   color: "#e94560" },
};

export default function ProjectsPage() {
  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div
            className="badge mb-3"
            style={{ background: "rgba(124,58,237,0.15)", color: "#7c3aed", border: "1px solid rgba(124,58,237,0.25)" }}
          >
            PROJECT COURSES
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Build Real Projects
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            End-to-end guided courses. Not toy examples — real projects you can put on your portfolio.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj) => {
            const diff = difficultyStyle[proj.difficulty];
            return (
              <Link
                key={proj.id}
                href={`/projects/${proj.id}`}
                className="rounded block transition-all duration-200"
                style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = proj.color;
                  el.style.boxShadow = `0 0 25px ${proj.color}20`;
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "#2d2d4e";
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                {/* Top bar */}
                <div
                  className="px-6 py-4"
                  style={{ borderBottom: "1px solid #2d2d4e", background: `${proj.color}08` }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded flex items-center justify-center"
                        style={{ background: `${proj.color}15`, border: `1px solid ${proj.color}35` }}
                      >
                        <Code2 size={18} style={{ color: proj.color }} />
                      </div>
                      <div>
                        <h2
                          className="text-sm font-bold"
                          style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                        >
                          {proj.title}
                        </h2>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="badge" style={{ background: diff.bg, color: diff.color }}>
                            {proj.difficulty}
                          </span>
                          <span className="flex items-center gap-1 text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                            <Clock size={10} /> {proj.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight size={15} style={{ color: "#2d2d4e" }} />
                  </div>
                </div>

                {/* Body */}
                <div className="px-6 py-4">
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "#94a3b8" }}>
                    {proj.description}
                  </p>

                  {/* Stack */}
                  <div className="flex items-center gap-2 mb-4 flex-wrap">
                    <span className="text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                      Stack:
                    </span>
                    {proj.stack.map((s) => (
                      <span
                        key={s}
                        className="badge"
                        style={{ background: "#0d0d1a", color: "#e2e8f0", border: "1px solid #2d2d4e" }}
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Chapters preview */}
                  <div
                    className="rounded p-3"
                    style={{ background: "#0d0d1a", border: "1px solid #2d2d4e" }}
                  >
                    <div className="text-xs mb-2" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                      {proj.chapters.length} chapters:
                    </div>
                    {proj.chapters.slice(0, 3).map((ch, i) => (
                      <div key={ch.id} className="flex items-center gap-2 text-xs py-1">
                        <span style={{ color: proj.color, fontFamily: "JetBrains Mono, monospace", minWidth: "1.5rem" }}>
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span style={{ color: "#94a3b8" }}>{ch.title}</span>
                      </div>
                    ))}
                    {proj.chapters.length > 3 && (
                      <div className="text-xs mt-1" style={{ color: "#2d2d4e", fontFamily: "JetBrains Mono, monospace" }}>
                        +{proj.chapters.length - 3} more chapters
                      </div>
                    )}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
