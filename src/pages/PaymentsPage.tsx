import { useState } from "react";
import {
  CheckCircle2,
  Plus,
  FileText,
  ShieldCheck,
  Zap,
  ClipboardList,
} from "lucide-react";
import type { Page } from "../App";
import Modal from "../components/Modal";

const recipients = [
  {
    id: 1,
    name: "Marcus Chen",
    bank: "Global Ledger · ••••8821",
    initials: "MC",
    bg: "from-slate-600 to-slate-800",
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    bank: "Chase Bank · ••••4490",
    initials: "SJ",
    bg: "from-rose-400 to-pink-600",
    photo: true,
  },
  {
    id: 3,
    name: "Abebe Mokonen",
    bank: "Zion Bank · ••••1102",
    initials: "AM",
    bg: "from-blue-600 to-indigo-700",
  },
];

const presets = ["$100", "$500", "$1,000", "Max"];

interface Props {
  setPage: (p: Page) => void;
}
export default function PaymentsPage({ setPage }: Props) {
  const [selectedRecipient, setSelectedRecipient] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);
  const [amount, setAmount] = useState("1,200.00");
  const [note, setNote] = useState("");

  const subtotal = 1200;
  const processing = +(subtotal * 0.005).toFixed(2);
  const network = 0.45;
  const total = (subtotal + processing + network).toFixed(2);

  const handlePreset = (p: string) => {
    if (p === "Max") setAmount("42,950.00");
    else setAmount(p.replace("$", "") + ".00");
  };

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <span className="inline-block text-[10px] font-bold tracking-[1.4px] uppercase bg-green-100 text-green-700 px-3 py-1 rounded-full mb-2">
              New Transaction
            </span>
            <h1 className="text-[28px] font-black text-[#0b1426] tracking-tight leading-none">
              Send Money
            </h1>
            <p className="text-[13px] text-gray-500 mt-1.5">
              Transfer funds securely across borders or to local ledgers with
              institutional-grade speed.
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-semibold tracking-[1.2px] uppercase text-gray-400">
              Available Liquidity
            </p>
            <p className="text-[26px] font-black text-[#0b1426] tracking-tight mt-0.5">
              $42,950.00
            </p>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">
          {/* Left: Amount + Note */}
          <div className="space-y-4">
            {/* Amount input */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <p className="text-[10.5px] font-semibold tracking-[1.2px] uppercase text-gray-400 mb-4">
                Enter Amount
              </p>
              <div className="flex items-baseline gap-3 mb-5">
                <span className="text-[16px] font-semibold text-gray-400">
                  USD
                </span>
                <input
                  type="text"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-[46px] font-black text-[#0b1426] tracking-tight outline-none border-none bg-transparent w-full leading-none"
                  style={{ fontFamily: "inherit" }}
                />
              </div>
              <div className="flex gap-2">
                {presets.map((p) => (
                  <button
                    key={p}
                    onClick={() => handlePreset(p)}
                    className="bg-gray-50 border border-gray-200 rounded-full px-4 py-1.5 text-[12.5px] font-semibold text-gray-600 hover:bg-[#0b1426] hover:text-white hover:border-[#0b1426] transition-all"
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            {/* Transaction note */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center gap-2 mb-3">
                <FileText size={15} className="text-gray-400" />
                <p className="text-[13.5px] font-semibold text-gray-700">
                  Transaction Note
                </p>
              </div>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="What is this payment for? (Optional)"
                rows={3}
                className="w-full text-[13px] text-gray-700 placeholder-gray-400 outline-none resize-none border border-gray-200 rounded-lg p-3 focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all"
              />
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Encrypted Transit",
                  desc: "Your funds are moved through multi-signature vaults with end-to-end TLS 1.3 encryption.",
                },
                {
                  icon: Zap,
                  title: "Liquidity Guard",
                  desc: "Real-time balancing ensures that your transfer is processed instantly even during peak volatility.",
                },
                {
                  icon: ClipboardList,
                  title: "Audit Trail",
                  desc: "Every transaction generates an immutable ledger entry accessible for your tax compliance.",
                },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-white rounded-xl border border-gray-100 p-4"
                >
                  <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center mb-2">
                    <Icon size={15} className="text-green-600" />
                  </div>
                  <p className="text-[12.5px] font-bold text-[#0b1426] mb-1">
                    {title}
                  </p>
                  <p className="text-[11.5px] text-gray-500 leading-relaxed">
                    {desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Recipients + Summary */}
          <div className="space-y-4">
            {/* Choose Recipient */}
            <div className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[14px] font-bold text-[#0b1426]">
                  Choose Recipient
                </p>
                <button
                  onClick={() => setPage("add-recipient")}
                  className="flex items-center gap-1 text-[12px] font-semibold text-green-600 hover:text-green-700 transition-colors"
                >
                  <Plus size={13} />
                  Add New
                </button>
              </div>
              <div className="space-y-2">
                {recipients.map((r) => (
                  <button
                    key={r.id}
                    onClick={() => setSelectedRecipient(r.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-[1.5px] transition-all text-left ${
                      selectedRecipient === r.id
                        ? "border-green-400 bg-green-50"
                        : "border-gray-200 hover:border-gray-300"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full bg-linear-to-br ${r.bg} flex items-center justify-center text-white text-[12px] font-bold shrink-0`}
                    >
                      {r.initials}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-[13px] font-semibold text-[#0b1426]">
                        {r.name}
                      </p>
                      <p className="text-[11px] text-gray-400">{r.bank}</p>
                    </div>
                    {selectedRecipient === r.id && (
                      <CheckCircle2
                        size={18}
                        className="text-green-500 shrink-0"
                      />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div
              className="rounded-2xl p-5"
              style={{
                background: "linear-gradient(135deg, #0b1426 0%, #112240 100%)",
              }}
            >
              <p className="text-[9.5px] font-bold tracking-[1.5px] uppercase text-white/40 mb-4">
                Financial Summary
              </p>

              <div className="space-y-2.5 pb-4 border-b border-white/10">
                {[
                  {
                    label: "Subtotal",
                    value: `$${subtotal.toLocaleString()}.00`,
                    accent: false,
                  },
                  {
                    label: "Processing Fee (0.5%)",
                    value: `$${processing.toFixed(2)}`,
                    accent: true,
                  },
                  {
                    label: "Network Charge",
                    value: `$${network.toFixed(2)}`,
                    accent: true,
                  },
                ].map(({ label, value, accent }) => (
                  <div
                    key={label}
                    className="flex justify-between items-center"
                  >
                    <span className="text-[12.5px] text-white/55">{label}</span>
                    <span
                      className={`text-[12.5px] font-semibold ${accent ? "text-green-400" : "text-white/85"}`}
                    >
                      {value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-end pt-4 mb-5">
                <div>
                  <p className="text-[9px] font-bold tracking-[1.2px] uppercase text-white/35 mb-1">
                    Total to Debit
                  </p>
                  <p className="text-[28px] font-black text-white tracking-tight leading-none">
                    ${total}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[9px] uppercase tracking-[1px] text-white/35 mb-1">
                    Est. Arrival
                  </p>
                  <p className="text-[13px] font-bold text-green-400">
                    Instant
                  </p>
                </div>
              </div>

              <button
                onClick={() => setShowSuccess(true)}
                className="w-full bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-xl py-3.5 text-[13.5px] font-bold transition-all active:scale-[0.98]"
              >
                Continue to Verification
              </button>

              <p className="text-[10.5px] text-white/30 text-center mt-3 leading-relaxed">
                By continuing, you agree to KudiFlow's{" "}
                <span className="text-white/50 underline cursor-pointer">
                  Ledger Protocols
                </span>{" "}
                and understand that transaction reversals are governed by
                institutional policy.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Success modal */}
      <Modal
        open={showSuccess}
        onClose={() => setShowSuccess(false)}
        width="max-w-sm"
      >
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle2 size={32} className="text-green-500" />
          </div>
          <h3 className="text-[20px] font-black text-[#0b1426] mb-1">
            Transfer Initiated!
          </h3>
          <p className="text-[13.5px] text-gray-500 mb-1">
            ${total} sent to{" "}
            {recipients.find((r) => r.id === selectedRecipient)?.name}
          </p>
          <p className="text-[12px] text-gray-400 mb-2">
            Ref: KF-{Math.floor(Math.random() * 90000 + 10000)}
          </p>
          <p className="text-[12px] font-semibold text-green-600 mb-6">
            ⚡ Instant arrival
          </p>
          <button
            onClick={() => setShowSuccess(false)}
            className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 font-bold text-[13.5px] transition-all"
          >
            Done
          </button>
        </div>
      </Modal>
    </>
  );
}
