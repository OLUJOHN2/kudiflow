import { useState } from "react";
import Modal from "./Modal";
import { Copy, Check, Share2, QrCode } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ReceiveModal({ open, onClose }: Props) {
  const [copied, setCopied] = useState<string | null>(null);

  const details = [
    { label: "Account Number", value: "2048337109", display: "2048 3371 09" },
    { label: "Bank Name", value: "KudiFlow MFB", display: "KudiFlow MFB" },
    { label: "Account Name", value: "John Okeke", display: "John Okeke" },
    { label: "Sort Code", value: "058152052", display: "058-152-052" },
  ];

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleCopyAll = () => {
    const text = details.map((d) => `${d.label}: ${d.display}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied("all");
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <Modal open={open} onClose={onClose} title="Receive Money" width="max-w-md">
      <div className="p-6">
        <p className="text-[13px] text-gray-500 mb-5">
          Share your account details with anyone to receive money instantly.
        </p>

        {/* QR placeholder */}
        <div className="flex flex-col items-center bg-gray-50 rounded-2xl p-6 mb-5">
          <div className="w-28 h-28 bg-white border-2 border-gray-200 rounded-xl flex items-center justify-center mb-3">
            <QrCode size={56} className="text-[#0b1426]" />
          </div>
          <p className="text-[12px] text-gray-500">Scan QR to pay</p>
        </div>

        {/* Account details */}
        <div className="space-y-2 mb-4">
          {details.map(({ label, value, display }) => (
            <div
              key={label}
              className="flex items-center justify-between bg-gray-50 rounded-xl px-4 py-3"
            >
              <div>
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-gray-400">
                  {label}
                </p>
                <p className="text-[14px] font-bold text-[#0b1426] tracking-wide">
                  {display}
                </p>
              </div>
              <button
                onClick={() => handleCopy(label, value)}
                className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-all shrink-0"
              >
                {copied === label ? (
                  <Check size={13} className="text-green-600" />
                ) : (
                  <Copy size={13} className="text-gray-500" />
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleCopyAll}
            className="flex items-center justify-center gap-2 border border-gray-200 hover:bg-gray-50 text-[#0b1426] rounded-xl py-3 text-[13px] font-semibold transition-all"
          >
            {copied === "all" ? (
              <Check size={14} className="text-green-600" />
            ) : (
              <Copy size={14} />
            )}
            {copied === "all" ? "Copied!" : "Copy All"}
          </button>
          <button
            onClick={() => {
              if (navigator.share)
                navigator.share({
                  title: "KudiFlow Account",
                  text: details
                    .map((d) => `${d.label}: ${d.display}`)
                    .join("\n"),
                });
            }}
            className="flex items-center justify-center gap-2 bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 text-[13px] font-semibold transition-all"
          >
            <Share2 size={14} /> Share Details
          </button>
        </div>
      </div>
    </Modal>
  );
}
