"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Code2 } from "lucide-react";
import { categories } from "@/data/categories";
import { getTopicsByTech } from "@/data/topics";

export default function CategoryPage() {
  const params = useParams<{ category: string }>();
  const category = params.category;
  const cat = categories.find((c) => c.id === category);
  if (!cat) notFound();

  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <Link
          href="/learn"
          className="flex items-center gap-1.5 text-xs mb-6 w-fit"
          style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
        >
          <ArrowLeft size={12} /> Back to categories
        </Link>

        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <div
            className="text-3xl w-14 h-14 rounded flex items-center justify-center"
            style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}30` }}
          >
            {cat.icon}
          </div>
          <div>
            <div className="badge mb-1" style={{ background: `${cat.color}15`, color: cat.color }}>
              {cat.label.toUpperCase()}
            </div>
            <h1
              className="text-xl font-bold"
              style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
            >
              {cat.label} Technologies
            </h1>
            <p className="text-sm mt-1" style={{ color: "#94a3b8" }}>
              {cat.description}
            </p>
          </div>
        </div>

        {/* Technologies grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cat.techs.map((tech) => {
            const topicCount = getTopicsByTech(tech.id).length;
            return (
              <Link
                key={tech.id}
                href={`/learn/${cat.id}/${tech.id}`}
                className="rounded p-5 block transition-all duration-200 group"
                style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = cat.color;
                  el.style.boxShadow = `0 0 18px ${cat.color}20`;
                  el.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = "#2d2d4e";
                  el.style.boxShadow = "none";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{tech.icon}</span>
                    <div>
                      <h2
                        className="text-sm font-bold"
                        style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                      >
                        {tech.label}
                      </h2>
                      <span
                        className="badge mt-0.5 inline-block"
                        style={{ background: `${cat.color}15`, color: cat.color }}
                      >
                        {tech.badge}
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "#2d2d4e" }} />
                </div>

                <p className="text-xs leading-relaxed mb-4" style={{ color: "#94a3b8" }}>
                  {tech.description}
                </p>

                <div className="flex items-center gap-2">
                  <Code2 size={11} style={{ color: "#94a3b8" }} />
                  <span
                    className="text-xs"
                    style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}
                  >
                    {topicCount > 0 ? `${topicCount} topic${topicCount > 1 ? "s" : ""} available` : "Topics coming soon"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
