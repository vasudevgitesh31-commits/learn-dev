import Link from "next/link";
import { BookOpen, FolderGit2, Cpu, BookMarked, ArrowRight, Code2, Bug } from "lucide-react";
import { scenarios } from "@/data/scenarios";
import { dictionary } from "@/data/dictionary";
import { categories } from "@/data/categories";
import { projects } from "@/data/projects";

export default function DashboardPage() {
  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <div
            className="badge mb-3"
            style={{ background: "rgba(0,255,136,0.1)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}
          >
            DASHBOARD
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Welcome back, Dev
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            Pick up where you left off.
          </p>
        </div>

        {/* Quick access grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-12">
          {[
            { href: "/learn",         label: "Learn",         sub: "50+ topics",                     icon: BookOpen,    color: "#e94560" },
            { href: "/projects",      label: "Projects",      sub: "4 courses",                      icon: FolderGit2,  color: "#7c3aed" },
            { href: "/system-design", label: "System Design", sub: "Resources",                      icon: Cpu,         color: "#00d4ff" },
            { href: "/debug",         label: "Debug Desk",    sub: `${scenarios.length} scenarios`,  icon: Bug,         color: "#ffd93d" },
            { href: "/dictionary",    label: "Dictionary",    sub: `${dictionary.length} terms`,     icon: BookMarked,  color: "#00ff88" },
          ].map(({ href, label, sub, icon: Icon, color }) => (
            <Link
              key={href}
              href={href}
              className="retro-card rounded p-5 flex flex-col gap-3 group"
            >
              <div
                className="w-9 h-9 rounded flex items-center justify-center"
                style={{ background: `${color}15`, border: `1px solid ${color}35` }}
              >
                <Icon size={17} style={{ color }} />
              </div>
              <div>
                <div
                  className="text-xs font-bold"
                  style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                >
                  {label}
                </div>
                <div className="text-xs mt-0.5" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                  {sub}
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Categories */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-xs font-bold tracking-widest"
                style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}
              >
                EXPLORE TOPICS
              </h2>
              <Link
                href="/learn"
                className="flex items-center gap-1 text-xs"
                style={{ color: "#e94560", fontFamily: "Orbitron, sans-serif" }}
              >
                All topics <ArrowRight size={11} />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/learn/${cat.id}`}
                  className="retro-card rounded p-4 flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded text-xl flex items-center justify-center"
                    style={{ background: `${cat.color}12`, border: `1px solid ${cat.color}30` }}
                  >
                    {cat.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-xs font-bold"
                      style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                    >
                      {cat.label}
                    </div>
                    <div className="text-xs mt-0.5 truncate" style={{ color: "#94a3b8" }}>
                      {cat.techs.length} technologies
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "#2d2d4e" }} className="group-hover:text-primary transition-colors flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-xs font-bold tracking-widest"
                style={{ fontFamily: "Orbitron, sans-serif", color: "#94a3b8" }}
              >
                PROJECT COURSES
              </h2>
              <Link
                href="/projects"
                className="flex items-center gap-1 text-xs"
                style={{ color: "#e94560", fontFamily: "Orbitron, sans-serif" }}
              >
                All projects <ArrowRight size={11} />
              </Link>
            </div>
            <div className="flex flex-col gap-3">
              {projects.map((proj) => (
                <Link
                  key={proj.id}
                  href={`/projects/${proj.id}`}
                  className="retro-card rounded p-4 flex items-start gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: `${proj.color}12`, border: `1px solid ${proj.color}30` }}
                  >
                    <Code2 size={17} style={{ color: proj.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="text-xs font-bold mb-1"
                      style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                    >
                      {proj.title}
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span
                        className="badge"
                        style={{
                          background: proj.difficulty === "Beginner" ? "rgba(0,255,136,0.1)" : proj.difficulty === "Intermediate" ? "rgba(255,217,61,0.1)" : "rgba(233,69,96,0.1)",
                          color: proj.difficulty === "Beginner" ? "#00ff88" : proj.difficulty === "Intermediate" ? "#ffd93d" : "#e94560",
                        }}
                      >
                        {proj.difficulty}
                      </span>
                      <span className="text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
                        {proj.duration}
                      </span>
                    </div>
                  </div>
                  <ArrowRight size={14} style={{ color: "#2d2d4e" }} className="flex-shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
