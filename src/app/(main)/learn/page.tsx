"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";

export default function LearnPage() {
  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div
            className="badge mb-3"
            style={{ background: "rgba(233,69,96,0.1)", color: "#e94560", border: "1px solid rgba(233,69,96,0.2)" }}
          >
            LEARNING HUB
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Choose a Category
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            Click a category to explore technologies. Every topic comes with theory + a live code editor.
          </p>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/learn/${cat.id}`}
              className="rounded p-6 group transition-all duration-200 block"
              style={{
                background: "#16213e",
                border: `1px solid #2d2d4e`,
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = cat.color;
                el.style.boxShadow = `0 0 25px ${cat.color}22`;
                el.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLAnchorElement;
                el.style.borderColor = "#2d2d4e";
                el.style.boxShadow = "none";
                el.style.transform = "translateY(0)";
              }}
            >
              {/* Icon + title */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="text-2xl w-12 h-12 rounded flex items-center justify-center"
                    style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}30` }}
                  >
                    {cat.icon}
                  </div>
                  <div>
                    <h2
                      className="text-sm font-bold"
                      style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                    >
                      {cat.label}
                    </h2>
                    <span
                      className="badge mt-1 inline-block"
                      style={{ background: `${cat.color}15`, color: cat.color }}
                    >
                      {cat.techs.length} TECHS
                    </span>
                  </div>
                </div>
                <ArrowRight size={16} style={{ color: "#2d2d4e" }} />
              </div>

              <p className="text-sm mb-5 leading-relaxed" style={{ color: "#94a3b8" }}>
                {cat.description}
              </p>

              {/* Tech chips */}
              <div className="flex flex-wrap gap-2">
                {cat.techs.slice(0, 4).map((tech) => (
                  <span
                    key={tech.id}
                    className="badge"
                    style={{ background: "#0d0d1a", color: "#94a3b8", border: "1px solid #2d2d4e" }}
                  >
                    {tech.icon} {tech.label}
                  </span>
                ))}
                {cat.techs.length > 4 && (
                  <span className="badge" style={{ background: "#0d0d1a", color: "#94a3b8", border: "1px solid #2d2d4e" }}>
                    +{cat.techs.length - 4} more
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
