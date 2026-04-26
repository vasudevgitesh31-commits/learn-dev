"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react";
import { createClient } from "@/lib/supabase";

export default function SignupPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${location.origin}/auth/callback` },
    });
    setLoading(false);
    if (error) { setError(error.message); return; }
    setSuccess(true);
  }

  if (success) {
    return (
      <div
        className="min-h-screen flex items-center justify-center retro-grid px-4"
        style={{ background: "#0d0d1a" }}
      >
        <div className="text-center max-w-sm">
          <CheckCircle2 size={40} style={{ color: "#00ff88", margin: "0 auto 1rem" }} />
          <h1
            className="text-lg font-bold mb-3"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            Check your email
          </h1>
          <p className="text-sm" style={{ color: "#94a3b8" }}>
            We sent a confirmation link to <span style={{ color: "#00ff88" }}>{email}</span>.
            Click it to activate your account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center retro-grid px-4"
      style={{ background: "#0d0d1a" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="text-2xl font-bold tracking-widest mb-2"
            style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
          >
            LEARN<span style={{ color: "#e94560" }}>DEV</span>
          </div>
          <p className="text-xs" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
            &gt; create new account_
          </p>
        </div>

        <div
          className="rounded p-8"
          style={{ background: "#1a1a2e", border: "1px solid #2d2d4e" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <UserPlus size={16} style={{ color: "#00ff88" }} />
            <h1
              className="text-sm font-bold"
              style={{ fontFamily: "Orbitron, sans-serif", color: "#e2e8f0" }}
            >
              Create Account
            </h1>
          </div>

          <form onSubmit={handleSignup} className="flex flex-col gap-4">
            <div>
              <label className="block text-xs mb-1.5" style={{ fontFamily: "JetBrains Mono, monospace", color: "#94a3b8" }}>
                EMAIL
              </label>
              <div className="relative">
                <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }} />
                <input
                  type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="dev@company.com"
                  className="w-full pl-9 pr-3 py-2.5 rounded text-sm"
                  style={{ background: "#080812", border: "1px solid #2d2d4e", color: "#e2e8f0", fontFamily: "JetBrains Mono, monospace", outline: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "#00ff88")}
                  onBlur={(e) => (e.target.style.borderColor = "#2d2d4e")}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs mb-1.5" style={{ fontFamily: "JetBrains Mono, monospace", color: "#94a3b8" }}>
                PASSWORD
              </label>
              <div className="relative">
                <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }} />
                <input
                  type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="min 6 characters"
                  className="w-full pl-9 pr-3 py-2.5 rounded text-sm"
                  style={{ background: "#080812", border: "1px solid #2d2d4e", color: "#e2e8f0", fontFamily: "JetBrains Mono, monospace", outline: "none" }}
                  onFocus={(e) => (e.target.style.borderColor = "#00ff88")}
                  onBlur={(e) => (e.target.style.borderColor = "#2d2d4e")}
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 rounded p-3 text-xs" style={{ background: "rgba(233,69,96,0.1)", border: "1px solid rgba(233,69,96,0.3)", color: "#e94560" }}>
                <AlertCircle size={13} /> {error}
              </div>
            )}

            <button type="submit" disabled={loading} className="btn-accent w-full mt-2 text-center" style={{ opacity: loading ? 0.6 : 1 }}>
              {loading ? "CREATING ACCOUNT..." : "GET STARTED"}
            </button>
          </form>

          <p className="text-center text-xs mt-6" style={{ color: "#94a3b8", fontFamily: "JetBrains Mono, monospace" }}>
            Already have an account?{" "}
            <Link href="/auth/login" style={{ color: "#e94560" }}>Sign in</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
