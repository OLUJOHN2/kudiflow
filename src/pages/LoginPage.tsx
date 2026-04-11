import { useState } from "react";
import type { Page } from "../App";
import { Eye, EyeOff } from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

export default function LoginPage({ setPage }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("otp");
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative bg-gradient-to-br from-green-50/60 via-white to-gray-50 px-4">
      {/* Glow blob */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-green-100/60 rounded-full blur-3xl pointer-events-none" />

      {/* Card */}
      <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-xl shadow-gray-200/60 p-8 md:p-10 z-10">
        <p className="text-[13px] font-black text-[#0b1426] tracking-tight mb-6">
          KUDIFLOW
        </p>

        <h1 className="text-[28px] md:text-[32px] font-black text-[#0b1426] leading-tight mb-2">
          Welcome back to the sanctuary.
        </h1>
        <p className="text-[14px] text-gray-500 mb-7">
          Access your sovereign ledger with security and precision.
        </p>

        <form onSubmit={handleSignIn} className="space-y-4">
          <div>
            <label className="block text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-500 mb-1.5">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              required
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[14px] text-gray-800 placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2ecc71]/15 transition-all"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5">
              <label className="text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-500">
                Password
              </label>
              <button
                type="button"
                className="text-[11.5px] font-bold text-[#27ae60] hover:text-[#2ecc71] tracking-wide uppercase transition-colors"
              >
                Forgot Password?
              </button>
            </div>
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-[14px] text-gray-800 placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2ecc71]/15 transition-all pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPw(!showPw)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#27ae60] hover:bg-[#219a52] text-white rounded-xl py-3.5 font-bold text-[14px] transition-all active:scale-[0.98] disabled:opacity-70 mt-2"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-100" />
          <p className="text-[11px] tracking-[1.5px] text-gray-400 uppercase font-medium">
            Or continue with
          </p>
          <div className="flex-1 h-px bg-gray-100" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { label: "Google", icon: "🔴" },
            { label: "Apple", icon: "🍎" },
          ].map(({ label, icon }) => (
            <button
              key={label}
              className="flex items-center justify-center gap-2 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[13px] font-semibold text-gray-700 hover:bg-gray-100 transition-all"
            >
              <span>{icon}</span> {label}
            </button>
          ))}
        </div>

        <p className="text-center text-[13px] text-gray-500 mt-6">
          New to the ledger?{" "}
          <button
            onClick={() => setPage("register")}
            className="font-bold text-[#27ae60] hover:underline"
          >
            Create an Account
          </button>
        </p>
      </div>

      {/* Bottom sovereign ledger mark */}
      <div className="absolute bottom-8 left-8 z-10">
        <div className="flex flex-col gap-0.5 mb-1">
          <div className="w-8 h-0.5 bg-gray-400 rounded" />
          <div className="w-5 h-0.5 bg-gray-300 rounded" />
        </div>
        <p className="text-[9px] tracking-[2px] uppercase text-gray-400 font-medium">
          The Sovereign Ledger
        </p>
      </div>

      {/* Footer links */}
      <div className="flex gap-6 mt-6 z-10">
        {["Security", "Privacy", "Terms"].map((l) => (
          <button
            key={l}
            className="text-[11px] tracking-[1.5px] uppercase text-gray-400 hover:text-gray-600 transition-colors font-medium"
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  );
}
