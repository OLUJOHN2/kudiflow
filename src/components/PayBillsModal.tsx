import { useState } from "react";
import Modal from "./Modal";
import { Zap, Wifi, Tv, Phone, Droplets, CheckCircle2 } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

type Step = "category" | "form" | "success";

const categories = [
  {
    id: "electricity",
    label: "Electricity",
    sub: "PHCN, EKEDC, IKEDC...",
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-50",
  },
  {
    id: "internet",
    label: "Internet",
    sub: "MTN, Airtel, Spectranet",
    icon: Wifi,
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    id: "cable",
    label: "Cable TV",
    sub: "DSTV, GOtv, Startimes",
    icon: Tv,
    color: "text-purple-500",
    bg: "bg-purple-50",
  },
  {
    id: "airtime",
    label: "Airtime",
    sub: "MTN, Airtel, Glo, 9mobile",
    icon: Phone,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    id: "water",
    label: "Water",
    sub: "Lagos Water, FCT Water",
    icon: Droplets,
    color: "text-sky-500",
    bg: "bg-sky-50",
  },
];

export default function PayBillsModal({ open, onClose }: Props) {
  const [step, setStep] = useState<Step>("category");
  const [selected, setSelected] = useState<(typeof categories)[0] | null>(null);
  const [amount, setAmount] = useState("");
  const [acctNo, setAcctNo] = useState("");
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setStep("category");
    setSelected(null);
    setAmount("");
    setAcctNo("");
    onClose();
  };

  const handlePay = () => {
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
      title={
        step === "success"
          ? undefined
          : step === "form"
            ? `Pay ${selected?.label} Bill`
            : "Pay Bills"
      }
      width="max-w-md"
    >
      {/* Category picker */}
      {step === "category" && (
        <div className="p-6">
          <p className="text-[13px] text-gray-500 mb-4">
            Select a bill category to continue.
          </p>
          <div className="space-y-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setSelected(cat);
                  setStep("form");
                }}
                className="w-full flex items-center gap-4 p-4 border-2 border-gray-100 hover:border-[#2ecc71] rounded-xl transition-all text-left group"
              >
                <div
                  className={`w-10 h-10 rounded-xl ${cat.bg} flex items-center justify-center shrink-0`}
                >
                  <cat.icon size={18} className={cat.color} />
                </div>
                <div>
                  <p className="text-[13.5px] font-semibold text-[#0b1426]">
                    {cat.label}
                  </p>
                  <p className="text-[12px] text-gray-400">{cat.sub}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Bill form */}
      {step === "form" && selected && (
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
              {selected.id === "airtime"
                ? "Phone Number"
                : "Meter / Account Number"}
            </label>
            <input
              type="text"
              value={acctNo}
              onChange={(e) => setAcctNo(e.target.value)}
              placeholder={
                selected.id === "airtime" ? "080XXXXXXXX" : "Enter number"
              }
              className="w-full px-4 py-3 border border-gray-200 focus:border-[#0b1426] rounded-xl text-[14px] text-gray-700 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
              Amount (₦)
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full px-4 py-3 border border-gray-200 focus:border-[#0b1426] rounded-xl text-[22px] font-black text-[#0b1426] outline-none transition-all"
            />
            <div className="flex gap-2 mt-2 flex-wrap">
              {["1,000", "2,500", "5,000", "10,000"].map((a) => (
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
          {/* Summary */}
          {amount && (
            <div className="bg-gray-50 rounded-xl p-3 space-y-1.5 text-[12.5px]">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span className="font-semibold">
                  ₦{Number(amount).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">Service fee</span>
                <span className="font-semibold text-green-600">₦50.00</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-gray-200">
                <span className="font-bold text-[#0b1426]">Total</span>
                <span className="font-black text-[#0b1426]">
                  ₦{(Number(amount) + 50).toLocaleString()}
                </span>
              </div>
            </div>
          )}
          <button
            onClick={handlePay}
            disabled={!amount || !acctNo || loading}
            className="w-full bg-[#2ecc71] hover:bg-[#27ae60] disabled:opacity-50 text-white rounded-xl py-3.5 font-bold text-[13.5px] transition-all"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
          <button
            onClick={() => setStep("category")}
            className="w-full text-[13px] text-gray-500 hover:text-gray-700 py-1"
          >
            ← Back
          </button>
        </div>
      )}

      {/* Success */}
      {step === "success" && (
        <div className="p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
            <CheckCircle2 size={32} className="text-green-500" />
          </div>
          <h3 className="text-[20px] font-black text-[#0b1426] mb-1">
            Bill Paid!
          </h3>
          <p className="text-[13.5px] text-gray-500 mb-1">
            ₦{Number(amount).toLocaleString()} {selected?.label} payment
          </p>
          <p className="text-[12px] text-gray-400 mb-6">
            Ref: KF-{Math.floor(Math.random() * 90000 + 10000)}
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
