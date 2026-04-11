import { useState, useRef, useEffect } from "react";
import type { KeyboardEvent } from "react";
import type { Page } from "../App";
import { Lock, HelpCircle, ArrowRight, Copy, Check } from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

const MOCK_CODE = "482916";

export default function OtpPage({ setPage }: Props) {
  const [digits, setDigits] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  // countdown for resend
  useEffect(() => {
    if (resendTimer <= 0) return;
    const t = setTimeout(() => setResendTimer((n) => n - 1), 1000);
    return () => clearTimeout(t);
  }, [resendTimer]);

  const handleChange = (i: number, val: string) => {
    if (!/^\d?$/.test(val)) return;
    setError(false);
    const next = [...digits];
    next[i] = val;
    setDigits(next);
    if (val && i < 5) refs.current[i + 1]?.focus();
  };

  const handleKey = (i: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[i] && i > 0) {
      refs.current[i - 1]?.focus();
    }
  };

  // paste support
  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    const next = text.split("").concat(Array(6).fill("")).slice(0, 6);
    setDigits(next);
    refs.current[Math.min(text.length, 5)]?.focus();
  };

  const handleVerify = () => {
    const entered = digits.join("");
    if (entered !== MOCK_CODE) {
      setError(true);
      setDigits(["", "", "", "", "", ""]);
      setTimeout(() => refs.current[0]?.focus(), 50);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("kyc");
    }, 900);
  };

  const handleAutofill = () => {
    const split = MOCK_CODE.split("");
    setDigits(split);
    setError(false);
    refs.current[5]?.focus();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(MOCK_CODE);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleResend = () => {
    setResendTimer(30);
    setDigits(["", "", "", "", "", ""]);
    setError(false);
    refs.current[0]?.focus();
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
        <div className="w-full max-w-[420px] bg-white rounded-2xl shadow-lg shadow-gray-200/60 p-8 md:p-10">
          <h2 className="text-[24px] font-black text-[#0b1426] text-center mb-2">
            Verify Your Identity
          </h2>
          <p className="text-[13.5px] text-gray-500 text-center mb-3">
            We sent a 6-digit code to your email
          </p>
          <div className="flex justify-center mb-5">
            <span className="inline-flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1 text-[12px] font-semibold text-gray-600">
              ✉️ M***@KUDIFLOW.COM
            </span>
          </div>

          {/* ── Demo banner ── */}
          <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <p className="text-[11.5px] font-bold text-amber-700 mb-1.5">
              🧪 Demo mode — no real email sent
            </p>
            <p className="text-[12px] text-amber-600 mb-3">
              Use the code below to continue:
            </p>
            <div className="flex items-center justify-between bg-white border border-amber-200 rounded-lg px-4 py-2.5">
              <span className="text-[22px] font-black tracking-[6px] text-[#0b1426]">
                {MOCK_CODE}
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-[11.5px] font-semibold text-amber-700 hover:text-amber-800 transition-colors"
                >
                  {copied ? (
                    <Check size={13} className="text-green-600" />
                  ) : (
                    <Copy size={13} />
                  )}
                  {copied ? "Copied!" : "Copy"}
                </button>
                <button
                  onClick={handleAutofill}
                  className="text-[11.5px] font-bold bg-amber-100 hover:bg-amber-200 text-amber-800 px-2.5 py-1 rounded-lg transition-all"
                >
                  Auto-fill
                </button>
              </div>
            </div>
          </div>

          {/* OTP inputs */}
          <div
            className="flex gap-2 sm:gap-2.5 justify-center mb-5"
            onPaste={handlePaste}
          >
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
                className={`w-10 h-13 sm:w-12 sm:h-14 text-center text-[20px] font-bold border-2 rounded-xl outline-none transition-all
                  ${
                    error
                      ? "border-red-400 bg-red-50 text-red-600"
                      : d
                        ? "border-[#2ecc71] bg-green-50"
                        : "border-gray-200 focus:border-[#0b1426] focus:ring-2 focus:ring-[#0b1426]/10"
                  }`}
                style={{ height: "56px" }}
              />
            ))}
          </div>

          {/* Error message */}
          {error && (
            <p className="text-center text-[13px] font-semibold text-red-500 mb-4">
              Incorrect code. Please try again.
            </p>
          )}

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
            {resendTimer > 0 ? (
              <p className="text-[13px] text-gray-400 mt-0.5">
                Resend in{" "}
                <span className="font-bold text-[#0b1426]">{resendTimer}s</span>
              </p>
            ) : (
              <button
                onClick={handleResend}
                className="text-[13px] font-bold text-[#27ae60] hover:underline mt-0.5"
              >
                Resend code
              </button>
            )}
          </div>

          <div className="flex items-center justify-center gap-2 mt-6 pt-5 border-t border-gray-100">
            <Lock size={13} className="text-gray-400" />
            <p className="text-[10.5px] tracking-[2px] uppercase text-gray-400 font-semibold">
              End-to-End Encrypted
            </p>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="flex items-center justify-between px-6 pb-6 flex-wrap gap-3">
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
        © 2024 KUDIFLOW. SOVEREIGN LEDGER GROUP.
      </p>
    </div>
  );
}
