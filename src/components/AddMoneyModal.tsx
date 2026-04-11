import { useState } from "react";
import Modal from "./Modal";
import {
  Landmark,
  CreditCard,
  Wallet,
  CheckCircle2,
  Copy,
  Check,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Step = "method" | "bank" | "card" | "success";

const methods = [
  {
    id: "bank",
    label: "Bank Transfer",
    sub: "Transfer from any bank account",
    icon: Landmark,
    time: "Instant",
  },
  {
    id: "card",
    label: "Debit/Credit Card",
    sub: "Visa, Mastercard, Verve",
    icon: CreditCard,
    time: "Instant",
  },
  {
    id: "ussd",
    label: "USSD",
    sub: "Dial from your mobile phone",
    icon: Wallet,
    time: "~1 min",
  },
];

export default function AddMoneyModal({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>("method");
  const [method, setMethod] = useState("");
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  const acctNo = "2048 3371 09";

  const handleClose = () => {
    setStep("method");
    setMethod("");
    setAmount("");
    onClose();
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(acctNo.replace(/\s/g, ""));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleProceed = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("success");
    }, 1200);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={step === "success" ? undefined : "Add Money"}
      width="max-w-md"
    >
      {/* Step 1 — pick method */}
      {step === "method" && (
        <div className="p-6 space-y-3">
          <p className="text-[13px] text-gray-500 mb-4">
            Choose how you'd like to fund your sovereign ledger.
          </p>
          {methods.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                setMethod(m.id);
                setStep(m.id === "bank" ? "bank" : "card");
              }}
              className="w-full flex items-center gap-4 p-4 border-2 border-gray-100 hover:border-[#2ecc71] rounded-xl transition-all text-left group"
            >
              <div className="w-10 h-10 rounded-xl bg-gray-50 group-hover:bg-green-50 flex items-center justify-center shrink-0 transition-all">
                <m.icon
                  size={18}
                  className="text-gray-600 group-hover:text-green-600"
                />
              </div>
              <div className="flex-1">
                <p className="text-[13.5px] font-semibold text-[#0b1426]">
                  {m.label}
                </p>
                <p className="text-[12px] text-gray-400">{m.sub}</p>
              </div>
              <span className="text-[11px] font-semibold bg-green-50 text-green-700 px-2 py-0.5 rounded-full">
                {m.time}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* Step 2a — bank transfer details */}
      {step === "bank" && (
        <div className="p-6">
          <p className="text-[13px] text-gray-500 mb-5">
            Transfer to the account details below. Your balance updates
            instantly.
          </p>
          <div className="bg-gray-50 rounded-xl p-4 space-y-3 mb-5">
            {[
              { label: "Bank Name", value: "KudiFlow MFB" },
              { label: "Account Name", value: "John Okeke" },
            ].map(({ label, value }) => (
              <div key={label} className="flex justify-between items-center">
                <span className="text-[12px] text-gray-500">{label}</span>
                <span className="text-[13px] font-semibold text-[#0b1426]">
                  {value}
                </span>
              </div>
            ))}
            <div className="flex justify-between items-center pt-2 border-t border-gray-200">
              <span className="text-[12px] text-gray-500">Account Number</span>
              <div className="flex items-center gap-2">
                <span className="text-[15px] font-black text-[#0b1426] tracking-wider">
                  {acctNo}
                </span>
                <button
                  onClick={handleCopy}
                  className="w-7 h-7 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-all"
                >
                  {copied ? (
                    <Check size={13} className="text-green-600" />
                  ) : (
                    <Copy size={13} className="text-gray-500" />
                  )}
                </button>
              </div>
            </div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-5">
            <p className="text-[12px] text-amber-700">
              ⚡ This account number is unique to you. Any transfer to this
              account reflects immediately on your ledger.
            </p>
          </div>
          <button
            onClick={handleClose}
            className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 font-bold text-[13.5px] transition-all"
          >
            Done — I've transferred
          </button>
        </div>
      )}

      {/* Step 2b — card deposit */}
      {step === "card" && (
        <div className="p-6 space-y-4">
          <p className="text-[13px] text-gray-500 mb-2">
            Enter the amount you want to add.
          </p>
          <div>
            <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
              Amount (₦)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 border-2 border-gray-200 focus:border-[#2ecc71] rounded-xl text-[22px] font-black text-[#0b1426] outline-none transition-all"
            />
            <div className="flex gap-2 mt-2 flex-wrap">
              {["5,000", "10,000", "50,000", "100,000"].map((a) => (
                <button
                  key={a}
                  onClick={() => setAmount(a.replace(",", ""))}
                  className="text-[12px] font-semibold bg-gray-100 hover:bg-[#0b1426] hover:text-white text-gray-600 px-3 py-1.5 rounded-full transition-all"
                >
                  ₦{a}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
              Card Number
            </label>
            <input
              type="text"
              placeholder="0000 0000 0000 0000"
              maxLength={19}
              className="w-full px-4 py-3 border border-gray-200 focus:border-[#0b1426] rounded-xl text-[14px] text-gray-700 outline-none transition-all"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
                Expiry
              </label>
              <input
                type="text"
                placeholder="MM / YY"
                className="w-full px-4 py-3 border border-gray-200 focus:border-[#0b1426] rounded-xl text-[14px] text-gray-700 outline-none transition-all"
              />
            </div>
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
                CVV
              </label>
              <input
                type="password"
                placeholder="•••"
                maxLength={3}
                className="w-full px-4 py-3 border border-gray-200 focus:border-[#0b1426] rounded-xl text-[14px] text-gray-700 outline-none transition-all"
              />
            </div>
          </div>
          <button
            onClick={handleProceed}
            disabled={!amount || loading}
            className="w-full bg-[#2ecc71] hover:bg-[#27ae60] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold text-[13.5px] transition-all"
          >
            {loading ? "Processing..." : `Add ₦${amount || "0"}`}
          </button>
        </div>
      )}

      {/* Step 3 — success */}
      {step === "success" && (
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle2 size={32} className="text-green-500" />
          </div>
          <h3 className="text-[20px] font-black text-[#0b1426] mb-2">
            Money Added!
          </h3>
          <p className="text-[13.5px] text-gray-500 mb-6">
            ₦{amount || "0"} has been credited to your sovereign ledger.
          </p>
          <button
            onClick={handleClose}
            className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 font-bold text-[13.5px] transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </Modal>
  );
}
