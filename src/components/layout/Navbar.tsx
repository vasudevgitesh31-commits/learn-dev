"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { BookOpen, Code2, FolderGit2, Cpu, BookMarked, LayoutDashboard, LogOut, Bug } from "lucide-react";
import { createClient } from "@/lib/supabase";

const navLinks = [
  { href: "/dashboard",     label: "Dashboard",     icon: LayoutDashboard },
  { href: "/learn",         label: "Learn",         icon: BookOpen },
  { href: "/projects",      label: "Projects",      icon: FolderGit2 },
  { href: "/system-design", label: "System Design", icon: Cpu },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/auth/login");
  }

  return (
    <nav
      style={{ background: "#1a1a2e", borderBottom: "1px solid #2d2d4e" }}
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-3"
    >
      {/* Logo */}
      <Link href="/dashboard" className="flex items-center gap-2 group">
        <div
          className="w-8 h-8 flex items-center justify-center text-sm font-bold"
          style={{
            background: "#e94560",
            clipPath: "polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))",
            color: "#fff",
            fontFamily: "Orbitron, sans-serif",
          }}
        >
          LD
        </div>
        <span
          className="text-sm font-bold tracking-widest hidden sm:block"
          style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
        >
          LEARN<span style={{ color: "#e94560" }}>DEV</span>
        </span>
      </Link>

      {/* Nav links */}
      <div className="flex items-center gap-1">
        {navLinks.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-1.5 px-3 py-2 rounded text-xs transition-all"
              style={{
                fontFamily: "Orbitron, sans-serif",
                letterSpacing: "0.08em",
                color: active ? "#e94560" : "#94a3b8",
                background: active ? "rgba(233,69,96,0.08)" : "transparent",
                borderBottom: active ? "1px solid #e94560" : "1px solid transparent",
              }}
            >
              <Icon size={13} />
              <span className="hidden md:block">{label}</span>
            </Link>
          );
        })}
      </div>

      {/* Right: Debug + Dictionary + Logout */}
      <div className="flex items-center gap-2">
        <Link
          href="/debug"
          className="flex items-center gap-1.5 px-3 py-2 rounded text-xs transition-all"
          style={{
            fontFamily: "Orbitron, sans-serif",
            letterSpacing: "0.08em",
            color: pathname === "/debug" ? "#e94560" : "#94a3b8",
            background: pathname === "/debug" ? "rgba(233,69,96,0.08)" : "transparent",
            border: pathname === "/debug" ? "1px solid rgba(233,69,96,0.3)" : "1px solid transparent",
          }}
        >
          <Bug size={13} />
          <span className="hidden md:block">Debug</span>
        </Link>

        <Link
          href="/dictionary"
          className="flex items-center gap-1.5 px-3 py-2 rounded text-xs transition-all"
          style={{
            fontFamily: "Orbitron, sans-serif",
            letterSpacing: "0.08em",
            color: pathname === "/dictionary" ? "#00ff88" : "#94a3b8",
            background: pathname === "/dictionary" ? "rgba(0,255,136,0.08)" : "transparent",
            border: pathname === "/dictionary" ? "1px solid rgba(0,255,136,0.3)" : "1px solid transparent",
          }}
        >
          <BookMarked size={13} />
          <span className="hidden md:block">Dictionary</span>
        </Link>

        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 px-3 py-2 rounded text-xs transition-all cursor-pointer"
          style={{
            fontFamily: "Orbitron, sans-serif",
            letterSpacing: "0.08em",
            color: "#94a3b8",
            border: "1px solid transparent",
          }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#e94560"; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#94a3b8"; }}
        >
          <LogOut size={13} />
          <span className="hidden md:block">Logout</span>
        </button>
      </div>
    </nav>
  );
}
