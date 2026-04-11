import { useState } from "react";
import type { Page } from "../App";
import {
  Fingerprint,
  CreditCard,
  MapPin,
  Shield,
  Info,
  ArrowRight,
} from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

export default function KycPage({ setPage }: Props) {
  const [docType, setDocType] = useState<"BVN" | "NIN">("BVN");
  const [idNumber, setIdNumber] = useState("");
  const [loading, setLoading] = useState(false);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("home");
    }, 1000);
  };

  const steps = [
    {
      n: 1,
      label: "IDENTITY",
      sub: "Verify your BVN or NIN",
      icon: Fingerprint,
      active: true,
    },
    {
      n: 2,
      label: "ADDRESS",
      sub: "Confirm your residency",
      icon: MapPin,
      active: false,
    },
    {
      n: 3,
      label: "SELFIE",
      sub: "Biometric facial scan",
      icon: CreditCard,
      active: false,
    },
  ];

  return (
    <div className="min-h-screen bg-[#f7f9fb] flex flex-col">
      {/* Top nav */}
      <header className="bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between">
        <p className="text-[14px] font-black text-[#0b1426]">KudiFlow</p>
        <div className="flex gap-5">
          {["Dashboard", "Transactions", "Cards", "Support"].map((l) => (
            <button
              key={l}
              className="text-[13px] text-gray-500 hover:text-gray-800 transition-colors hidden md:block"
            >
              {l}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button className="text-gray-400 hover:text-gray-600">
            <span className="text-lg">🔔</span>
          </button>
          <div className="w-8 h-8 rounded-full bg-[#0b1426] flex items-center justify-center text-white text-[12px] font-bold">
            A
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row gap-0 max-w-5xl mx-auto w-full px-4 py-10">
        {/* Left: Steps */}
        <div className="lg:w-[320px] lg:pr-10 mb-8 lg:mb-0">
          <h1 className="text-[26px] font-black text-[#0b1426] mb-1">
            Identity Setup
          </h1>
          <p className="text-[13px] text-gray-500 mb-8">
            Step 1 of 3: Verification
          </p>

          <div className="space-y-5 mb-8">
            {steps.map(({ n, label, sub, active }) => (
              <div key={n} className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-bold flex-shrink-0 mt-0.5
                  ${active ? "bg-[#2ecc71] text-white" : "bg-gray-200 text-gray-500"}`}
                >
                  {n}
                </div>
                <div>
                  <p
                    className={`text-[10.5px] font-bold tracking-[1.2px] uppercase ${active ? "text-[#2ecc71]" : "text-gray-400"}`}
                  >
                    {label}
                  </p>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    {sub}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Security notice */}
          <div className="bg-gray-100 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Shield size={14} className="text-gray-500" />
              <p className="text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-600">
                Institutional Security
              </p>
            </div>
            <p className="text-[12px] text-gray-500 leading-relaxed">
              Your data is encrypted using military-grade AES-256 protocols.
              KudiFlow never shares your personal identifiers with third-party
              marketers.
            </p>
          </div>
        </div>

        {/* Right: Form */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-7 md:p-10">
          <h2 className="text-[22px] font-black text-[#0b1426] mb-2">
            Verify Identity
          </h2>
          <p className="text-[13.5px] text-gray-500 leading-relaxed mb-7">
            To ensure the security of the Sovereign Ledger, we require a valid
            Government ID number. This process is instant and does not affect
            your credit score.
          </p>

          <form onSubmit={handleVerify} className="space-y-6">
            {/* Doc type */}
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-500 mb-2">
                Document Type
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(["BVN", "NIN"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setDocType(t)}
                    className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 font-bold text-[13px] transition-all
                      ${docType === t ? "border-[#2ecc71] bg-green-50 text-[#0b1426]" : "border-gray-200 text-gray-600 hover:border-gray-300"}`}
                  >
                    {t === "BVN" ? (
                      <Fingerprint size={16} />
                    ) : (
                      <CreditCard size={16} />
                    )}
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* ID number */}
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-500 mb-2">
                Identity Number
              </label>
              <input
                type="text"
                value={idNumber}
                onChange={(e) => setIdNumber(e.target.value)}
                placeholder="Enter 11-digit number"
                maxLength={11}
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] text-gray-800 placeholder-gray-400 outline-none focus:border-[#0b1426] focus:ring-2 focus:ring-[#0b1426]/10 transition-all"
              />
              <p className="text-[11px] text-gray-400 mt-1.5">
                Dial *565*0# on your registered mobile to retrieve your BVN
              </p>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0b1426] hover:bg-[#112240] disabled:opacity-60 text-white rounded-xl py-3.5 font-bold text-[14px] flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              {loading ? (
                "Verifying..."
              ) : (
                <>
                  Verify Identity <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Why required */}
          <div className="mt-6 bg-gray-50 rounded-xl p-4 flex gap-3">
            <div className="w-7 h-7 rounded-full bg-[#0b1426] flex items-center justify-center flex-shrink-0 mt-0.5">
              <Info size={13} className="text-white" />
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#0b1426] mb-1">
                Why is this required?
              </p>
              <p className="text-[12.5px] text-gray-500 leading-relaxed">
                Regulatory compliance (KYC) helps us prevent financial fraud and
                identity theft, maintaining the integrity of our private banking
                ecosystem.
              </p>
            </div>
          </div>
        </div>
      </div>

      <footer className="px-6 py-4 flex items-center justify-between border-t border-gray-100">
        <p className="text-[11px] text-gray-400">
          © 2024 KudiFlow. Member of the Sovereign Ledger Group.
        </p>
        <div className="flex gap-4">
          {["Privacy Policy", "Terms of Service", "Security Disclosure"].map(
            (l) => (
              <button
                key={l}
                className="text-[11px] text-gray-400 hover:text-gray-600 hidden sm:block"
              >
                {l}
              </button>
            ),
          )}
        </div>
      </footer>
    </div>
  );
}
