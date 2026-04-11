import { useEffect, useState } from "react";
import type { Page } from "../App";
import { Landmark } from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

export default function SplashScreen({ setPage }: Props) {
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("SYSTEM INITIALIZING");

  useEffect(() => {
    const messages = [
      { at: 20, msg: "LOADING LEDGER MODULES" },
      { at: 50, msg: "ESTABLISHING SECURE CONNECTION" },
      { at: 75, msg: "SYNCING SOVEREIGN DATA" },
      { at: 90, msg: "FINALIZING ENCRYPTION" },
    ];
    const timer = setInterval(() => {
      setProgress((p) => {
        const next = Math.min(p + 1, 100);
        const m = messages.find((x) => x.at === next);
        if (m) setStatus(m.msg);
        if (next === 100) {
          clearInterval(timer);
          setTimeout(() => setPage("login"), 400);
        }
        return next;
      });
    }, 30);
    return () => clearInterval(timer);
  }, [setPage]);

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #0a1f4e 0%, #0d2a5e 40%, #0e3068 100%)",
      }}
    >
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Top label */}
      <p className="absolute top-8 left-8 text-[10px] tracking-[3px] text-white/30 font-medium uppercase">
        Institutional Grade Precision
      </p>

      {/* Logo mark */}
      <div className="relative mb-6">
        <div className="w-[88px] h-[88px] border border-white/25 rounded-xl flex items-center justify-center">
          <Landmark size={40} className="text-white" />
        </div>
        <div className="absolute -bottom-2 -right-2 w-7 h-7 bg-[#2ecc71] rounded-lg" />
      </div>

      {/* Name */}
      <h1 className="text-[52px] md:text-[64px] font-black text-white tracking-tight leading-none mb-3">
        KUDIFLOW
      </h1>

      {/* Tagline */}
      <div className="flex items-center gap-4 mb-20">
        <div className="h-px w-12 bg-white/25" />
        <p className="text-[11px] tracking-[4px] text-white/50 uppercase font-medium">
          The Sovereign Ledger
        </p>
        <div className="h-px w-12 bg-white/25" />
      </div>

      {/* Progress */}
      <div className="w-[340px] max-w-[85vw]">
        <div className="w-full h-[2px] bg-white/15 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#2ecc71] rounded-full transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between items-center">
          <p className="text-[10px] tracking-[2px] text-white/40 uppercase">
            {status}
          </p>
          <p className="text-[11px] font-bold text-[#2ecc71]">{progress}%</p>
        </div>
      </div>

      {/* Bottom note */}
      <p className="absolute bottom-10 text-[11px] text-white/25 text-center px-4">
        Encryption standard v4.2 active. Secure ledger synchronization in
        progress...
      </p>
    </div>
  );
}
