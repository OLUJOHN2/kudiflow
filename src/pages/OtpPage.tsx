import { useState, useRef, KeyboardEvent } from "react";
import type { Page } from "../App";
import { Lock, HelpCircle, ArrowRight } from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

export default function OtpPage({ setPage }: Props) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i: number, e: KeyboardEvent) => {
    if (e.key === "Backspace" && !digits[i] && i > 0)
      refs.current[i - 1]?.focus();
  };

  const handleVerify = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("kyc");
    }, 900);
  };

  const allFilled = digits.every((d) => d !== "");

  return (
    <div className="min-h-screen bg-[#f3f4f6] flex flex-col relative overflow-hidden">
      {/* Top logo */}
      <div className="flex justify-center pt-8 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 bg-[#0b1426] rounded-xl flex items-center justify-center">
            <Lock size={16} className="text-white" />
          </div>
          <span className="text-[15px] font-black text-[#0b1426]">
            KudiFlow
          </span>
        </div>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-6">
        <div className="w-full max-w-[400px] bg-white rounded-2xl shadow-lg shadow-gray-200/60 p-8 md:p-10">
          <h2 className="text-[24px] font-black text-[#0b1426] text-center mb-2">
            Verify Your Identity
          </h2>
          <p className="text-[13.5px] text-gray-500 text-center mb-3">
            We sent a 6-digit code to your email
          </p>
          <div className="flex justify-center mb-6">
            <span className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1 text-[12px] font-semibold text-gray-600">
              ✉️ M***@KUDIFLOW.COM
            </span>
          </div>

          {/* OTP inputs */}
          <div className="flex gap-2.5 justify-center mb-6">
            {digits.map((d, i) => (
              <input
                key={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={d}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKey(i, e)}
                className={`w-11 h-14 text-center text-[20px] font-bold border-2 rounded-xl outline-none transition-all
                  ${i === 0 && !d ? "border-[#0b1426]" : d ? "border-[#2ecc71] bg-green-50" : "border-gray-200"}
                  focus:border-[#0b1426] focus:ring-2 focus:ring-[#0b1426]/10`}
              />
            ))}
          </div>

          <button
            onClick={handleVerify}
            disabled={!allFilled || loading}
            className="w-full bg-[#0b1426] hover:bg-[#112240] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            {loading ? (
              "Verifying..."
            ) : (
              <>
                Verify & Continue <ArrowRight size={16} />
              </>
            )}
          </button>

          <div className="text-center mt-5">
            <p className="text-[13px] text-gray-500">
              Didn't receive the code?
            </p>
            <button className="text-[13px] font-bold text-[#27ae60] hover:underline mt-0.5">
              Resend code
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 mt-6 pt-5 border-t border-gray-100">
            <Lock size={13} className="text-gray-400" />
            <p className="text-[10.5px] tracking-[2px] uppercase text-gray-400 font-semibold">
              End-to-End Encrypted
            </p>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="flex items-center justify-between px-6 pb-6">
        <button className="flex items-center gap-1.5 text-[12px] text-gray-400 hover:text-gray-600 transition-colors">
          <HelpCircle size={13} /> Having trouble? Contact Institutional Support
        </button>
        <div className="flex gap-4">
          {["Privacy", "Security"].map((l) => (
            <button
              key={l}
              className="text-[11px] text-gray-400 hover:text-gray-600"
            >
              {l}
            </button>
          ))}
        </div>
      </div>

      {/* Watermark */}
      <p className="absolute bottom-16 right-0 text-[80px] md:text-[120px] font-black text-gray-200/60 select-none pointer-events-none leading-none">
        SECURE
      </p>

      <p className="text-center text-[11px] text-gray-400 pb-4">
        © 2026 KUDIFLOW. SOVEREIGN LEDGER GROUP.
      </p>
    </div>
  );
}
