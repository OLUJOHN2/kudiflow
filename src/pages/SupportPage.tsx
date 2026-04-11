import { useState } from "react";
import type { Page } from "../App";
import {
  Search,
  Wallet,
  Shield,
  Landmark,
  PiggyBank,
  Download,
  MessageSquare,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

const categories = [
  {
    icon: Wallet,
    label: "Account",
    desc: "Management of your institutional profiles, verification tiers, and global access.",
    page: "profile" as const,
  },
  {
    icon: Shield,
    label: "Security",
    desc: "Encryption standards and two-factor protocols.",
    page: "profile" as const,
  },
  {
    icon: Landmark,
    label: "Loans",
    desc: "Credit lines and asset-backed financing.",
    page: "loans" as const,
  },
  {
    icon: PiggyBank,
    label: "Savings",
    desc: "Yield-optimized interest accounts.",
    page: "savings" as const,
  },
];

const faqs = [
  {
    q: "How do I upgrade to Institutional Tier?",
    a: 'Upgrading requires a verified corporate entity status and a minimum liquidity threshold. You can initiate the process from your "KYC Status" dashboard under the Institutional Onboarding section.',
  },
  {
    q: "Are my assets insured?",
    a: "All KudiFlow accounts are covered under our Sovereign Protection Protocol, which provides institutional-grade coverage up to ₦50,000,000 per account through our partner insurance consortium.",
  },
  {
    q: "What are the international transfer fees?",
    a: "International transfers incur a 0.5% processing fee and a flat ₦450 network charge. Premium Tier members receive reduced rates of 0.3% with no network charge.",
  },
  {
    q: "Can I manage multiple business accounts?",
    a: "Yes. Enterprise and Institutional Tier accounts support multi-ledger management from a single dashboard. Contact support to enable the multi-account module.",
  },
];

export default function SupportPage({ setPage }: Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="space-y-8 pb-10">
      {/* Hero search */}
      <div className="text-center py-6 md:py-10">
        <p className="text-[10px] font-bold tracking-[1.8px] uppercase text-gray-400 mb-3">
          Help Center
        </p>
        <h1 className="text-[24px] md:text-[36px] font-black text-[#0b1426] tracking-tight mb-6 leading-tight">
          How can we assist your
          <br className="hidden sm:block" /> wealth journey today?
        </h1>
        <div className="relative max-w-[540px] mx-auto">
          <Search
            size={16}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for help, features, or security protocols..."
            className="w-full pl-11 pr-4 py-3.5 bg-white border border-gray-200 rounded-xl text-[13.5px] text-gray-700 placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2ecc71]/10 shadow-sm transition-all"
          />
        </div>
        <div className="flex items-center justify-center gap-3 mt-3 flex-wrap">
          <span className="text-[12px] text-gray-400">Popular:</span>
          {["Resetting Pin", "Transfer Limits", "Loan Eligibility"].map((t) => (
            <button
              key={t}
              className="text-[12px] font-semibold text-[#27ae60] hover:underline"
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {categories.map(({ icon: Icon, label, desc, page }) => (
          <button
            key={label}
            onClick={() => setPage(page)}
            className="bg-white border border-gray-100 rounded-2xl p-5 text-left hover:border-green-200 hover:shadow-md transition-all group"
          >
            <div
              className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${label === "Account" ? "bg-[#0b1426]" : label === "Security" ? "bg-green-50" : "bg-orange-50"}`}
            >
              <Icon
                size={18}
                className={
                  label === "Account"
                    ? "text-white"
                    : label === "Security"
                      ? "text-green-600"
                      : "text-orange-500"
                }
              />
            </div>
            <p className="text-[15px] font-bold text-[#0b1426] mb-1">{label}</p>
            <p className="text-[12px] text-gray-500 leading-relaxed">{desc}</p>
          </button>
        ))}
      </div>

      {/* Institutional Whitepaper CTA */}
      <div
        className="rounded-2xl p-6 md:p-8 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg,#0b1426 0%,#112240 60%,#1a3353 100%)",
        }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 50%, rgba(46,204,113,0.4) 0%, transparent 60%)",
          }}
        />
        <div className="relative max-w-lg">
          <h2 className="text-[20px] md:text-[24px] font-black text-white mb-2">
            Institutional Whitepaper
          </h2>
          <p className="text-[13.5px] text-white/60 mb-5 leading-relaxed">
            Deep dive into KudiFlow's ledger architecture and sovereign security
            standards.
          </p>
          <button className="flex items-center gap-2 bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-xl px-5 py-2.5 text-[13px] font-bold transition-all">
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>

      {/* FAQ */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 items-start">
        <div>
          <h2 className="text-[20px] font-black text-[#0b1426] mb-1">
            Common Inquiries
          </h2>
          <p className="text-[13px] text-gray-500 mb-5">
            Can't find what you're looking for? Browse our most frequently asked
            questions from the KudiFlow community.
          </p>

          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`bg-white border rounded-xl overflow-hidden transition-all ${openFaq === i ? "border-gray-200 shadow-sm" : "border-gray-100"}`}
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                >
                  <p className="text-[13.5px] font-semibold text-[#0b1426] pr-4">
                    {faq.q}
                  </p>
                  {openFaq === i ? (
                    <ChevronUp
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  ) : (
                    <ChevronDown
                      size={16}
                      className="text-gray-400 flex-shrink-0"
                    />
                  )}
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-4 border-l-2 border-[#2ecc71] ml-5 mb-2">
                    <p className="text-[13px] text-gray-600 leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Plant / decorative image placeholder */}
        <div className="hidden lg:block bg-gray-100 rounded-2xl aspect-[4/3] overflow-hidden">
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
            <p className="text-gray-400 text-[12px]">🌿</p>
          </div>
        </div>
      </div>

      {/* Still need clarity */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-6 items-center">
          <div>
            <h2 className="text-[20px] font-black text-[#0b1426] mb-2">
              Still need clarity?
            </h2>
            <p className="text-[13.5px] text-gray-500 mb-5 max-w-md">
              Our dedicated support concierge is available 24/7 to handle
              complex institutional requests.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center mb-2">
                  <MessageSquare size={15} className="text-green-600" />
                </div>
                <p className="text-[13.5px] font-bold text-[#0b1426] mb-0.5">
                  Live Chat
                </p>
                <p className="text-[11.5px] text-gray-500 mb-3">
                  Typical response time: 2 mins
                </p>
                <button className="text-[12.5px] font-bold text-[#27ae60] hover:underline flex items-center gap-1">
                  Start Session →
                </button>
              </div>
              <div className="bg-gray-50 rounded-xl p-4">
                <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center mb-2">
                  <Mail size={15} className="text-blue-500" />
                </div>
                <p className="text-[13.5px] font-bold text-[#0b1426] mb-0.5">
                  Email Support
                </p>
                <p className="text-[11.5px] text-gray-500 mb-3">
                  Priority for premium members
                </p>
                <button className="text-[12.5px] font-semibold text-gray-600 hover:text-gray-800">
                  support@kudiflow.com ↗
                </button>
              </div>
            </div>
          </div>

          {/* Agent badge */}
          <div className="relative flex-shrink-0">
            <div className="w-28 h-36 rounded-2xl bg-gradient-to-b from-green-100 to-green-200 flex items-end justify-center overflow-hidden">
              <div className="text-[48px] pb-2">👨‍💼</div>
            </div>
            <div className="absolute -top-2 -right-2 flex items-center gap-1.5 bg-white border border-gray-100 rounded-full px-2.5 py-1 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wide">
                Agents Online
              </span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-[11px] text-gray-400">
        © 2024 KudiFlow. Member of the Sovereign Ledger Group.
      </p>
    </div>
  );
}
