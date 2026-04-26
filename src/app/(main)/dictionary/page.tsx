"use client";

import { useState, useMemo } from "react";
import { Search, BookMarked, Tag } from "lucide-react";
import { dictionary, categories } from "@/data/dictionary";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export default function DictionaryPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeLetter, setActiveLetter] = useState("All");

  const filtered = useMemo(() => {
    return dictionary.filter((entry) => {
      const matchQuery =
        query === "" ||
        entry.term.toLowerCase().includes(query.toLowerCase()) ||
        entry.definition.toLowerCase().includes(query.toLowerCase());
      const matchCat = activeCategory === "All" || entry.category === activeCategory;
      const matchLetter = activeLetter === "All" || entry.term.toUpperCase().startsWith(activeLetter);
      return matchQuery && matchCat && matchLetter;
    });
  }, [query, activeCategory, activeLetter]);

  const usedLetters = new Set(dictionary.map((e) => e.term[0].toUpperCase()));

  return (
    <div style={{ background: "#0d0d1a", minHeight: "100vh", padding: "2rem" }}>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div
            className="badge mb-3"
            style={{ background: "rgba(0,255,136,0.1)", color: "#00ff88", border: "1px solid rgba(0,255,136,0.2)" }}
          >
            CS DICTIONARY
          </div>
          <h1
            className="text-2xl font-bold mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Computer Science Glossary
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            {dictionary.length} terms across {categories.length} categories. Look up anything from closures to CAP theorem.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-6">
          <Search size={15} className="absolute left-4 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search terms or definitions..."
            className="w-full pl-11 pr-4 py-3 rounded text-sm"
            style={{
              background: "#16213e",
              border: "1px solid #2d2d4e",
              color: "#e2e8f0",
              fontFamily: "Space Grotesk, sans-serif",
              outline: "none",
            }}
            onFocus={(e) => (e.target.style.borderColor = "#00ff88")}
            onBlur={(e) => (e.target.style.borderColor = "#2d2d4e")}
          />
        </div>

        {/* Filters row */}
        <div className="flex flex-wrap gap-2 mb-6">
          {/* Category filter */}
          <div className="flex items-center gap-1 flex-wrap">
            <Tag size={12} style={{ color: "#94a3b8" }} />
            {["All", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="badge cursor-pointer transition-all"
                style={{
                  background: activeCategory === cat ? "rgba(0,255,136,0.15)" : "#16213e",
                  color: activeCategory === cat ? "#00ff88" : "#94a3b8",
                  border: activeCategory === cat ? "1px solid rgba(0,255,136,0.4)" : "1px solid #2d2d4e",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Alphabet nav */}
        <div className="flex flex-wrap gap-1 mb-8">
          <button
            onClick={() => setActiveLetter("All")}
            className="w-7 h-7 text-xs rounded flex items-center justify-center transition-all"
            style={{
              fontFamily: "JetBrains Mono, monospace",
              background: activeLetter === "All" ? "rgba(233,69,96,0.15)" : "#16213e",
              color: activeLetter === "All" ? "#e94560" : "#94a3b8",
              border: activeLetter === "All" ? "1px solid rgba(233,69,96,0.4)" : "1px solid #2d2d4e",
            }}
          >
            *
          </button>
          {ALPHABET.map((letter) => {
            const has = usedLetters.has(letter);
            return (
              <button
                key={letter}
                onClick={() => has && setActiveLetter(activeLetter === letter ? "All" : letter)}
                disabled={!has}
                className="w-7 h-7 text-xs rounded flex items-center justify-center transition-all"
                style={{
                  fontFamily: "JetBrains Mono, monospace",
                  background: activeLetter === letter ? "rgba(233,69,96,0.15)" : has ? "#16213e" : "transparent",
                  color: activeLetter === letter ? "#e94560" : has ? "#94a3b8" : "#2d2d4e",
                  border: activeLetter === letter ? "1px solid rgba(233,69,96,0.4)" : has ? "1px solid #2d2d4e" : "1px solid transparent",
                  cursor: has ? "pointer" : "not-allowed",
                }}
              >
                {letter}
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="text-xs mb-4" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
          {filtered.length} term{filtered.length !== 1 ? "s" : ""} found
        </div>

        {/* Dictionary entries */}
        {filtered.length === 0 ? (
          <div className="text-center py-20" style={{ color: "#94a3b8" }}>
            <BookMarked size={32} style={{ margin: "0 auto 1rem", color: "#2d2d4e" }} />
            <p className="text-sm">No terms match your search.</p>
          </div>
        ) : (
          <div className="flex flex-col gap-3">
            {filtered.map((entry) => (
              <div
                key={entry.term}
                className="rounded p-5"
                style={{ background: "#16213e", border: "1px solid #2d2d4e" }}
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex items-center gap-3">
                    <span
                      className="text-lg font-bold w-9 h-9 rounded flex items-center justify-center flex-shrink-0"
                      style={{
                        fontFamily: "Orbitron, sans-serif",
                        color: "#e94560",
                        background: "rgba(233,69,96,0.08)",
                        border: "1px solid rgba(233,69,96,0.2)",
                        fontSize: "0.9rem",
                      }}
                    >
                      {entry.term[0]}
                    </span>
                    <h3
                      className="text-sm font-bold"
                      style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
                    >
                      {entry.term}
                    </h3>
                  </div>
                  <span
                    className="badge flex-shrink-0"
                    style={{ background: "#0d0d1a", color: "#94a3b8", border: "1px solid #2d2d4e" }}
                  >
                    {entry.category}
                  </span>
                </div>

                <p className="text-sm leading-relaxed mb-2 pl-12" style={{ color: "#e2e8f0" }}>
                  {entry.definition}
                </p>

                {entry.example && (
                  <div
                    className="ml-12 rounded p-3 text-xs leading-relaxed"
                    style={{
                      background: "#0d0d1a",
                      border: "1px solid rgba(0,255,136,0.15)",
                      color: "#94a3b8",
                      fontFamily: "JetBrains Mono, monospace",
                    }}
                  >
                    <span style={{ color: "#00ff88" }}>example:</span> {entry.example}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
