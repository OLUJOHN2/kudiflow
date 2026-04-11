import { useState } from "react";
import Modal from "./Modal";
import {
  Eye,
  EyeOff,
  TrendingUp,
  TrendingDown,
  ArrowDownLeft,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const monthlyData = [
  { month: "Jun", income: 320000, spend: 210000 },
  { month: "Jul", income: 450000, spend: 280000 },
  { month: "Aug", income: 280000, spend: 190000 },
  { month: "Sep", income: 620000, spend: 340000 },
  { month: "Oct", income: 510000, spend: 290000 },
  { month: "Nov", income: 840000, spend: 420000 },
];

export default function ViewDetailsModal({ open, onClose }: Props) {
  const [showAcct, setShowAcct] = useState(false);

  const maxVal = Math.max(...monthlyData.flatMap((d) => [d.income, d.spend]));

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Account Details"
      width="max-w-lg"
    >
      <div className="p-6 space-y-5">
        {/* Balance summary */}
        <div
          className="rounded-xl p-5"
          style={{
            background: "linear-gradient(135deg,#0b1426 0%,#1a3353 100%)",
          }}
        >
          <p className="text-[11px] uppercase tracking-[1.2px] text-white/40 mb-1">
            Total Sovereign Balance
          </p>
          <p className="text-[32px] font-black text-white tracking-tight">
            ₦1,420,500.00
          </p>
          <div className="flex gap-4 mt-3">
            <div>
              <p className="text-[10px] text-white/40 uppercase tracking-wide">
                Account No.
              </p>
              <div className="flex items-center gap-2">
                <p className="text-[13px] font-semibold text-white tracking-wider">
                  {showAcct ? "2048 3371 09" : "•••• •••• ••"}
                </p>
                <button
                  onClick={() => setShowAcct(!showAcct)}
                  className="text-white/50 hover:text-white"
                >
                  {showAcct ? <EyeOff size={13} /> : <Eye size={13} />}
                </button>
              </div>
            </div>
            <div>
              <p className="text-[10px] text-white/40 uppercase tracking-wide">
                Bank
              </p>
              <p className="text-[13px] font-semibold text-white">
                KudiFlow MFB
              </p>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              label: "Total Income",
              value: "₦2,840,000",
              icon: TrendingUp,
              color: "text-green-600",
              bg: "bg-green-50",
            },
            {
              label: "Total Spent",
              value: "₦1,419,500",
              icon: TrendingDown,
              color: "text-red-500",
              bg: "bg-red-50",
            },
            {
              label: "Inflow Today",
              value: "₦212,450",
              icon: ArrowDownLeft,
              color: "text-blue-600",
              bg: "bg-blue-50",
            },
          ].map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} className="bg-gray-50 rounded-xl p-3">
              <div
                className={`w-7 h-7 rounded-lg ${bg} flex items-center justify-center mb-2`}
              >
                <Icon size={14} className={color} />
              </div>
              <p className="text-[11px] text-gray-400">{label}</p>
              <p className="text-[14px] font-black text-[#0b1426]">{value}</p>
            </div>
          ))}
        </div>

        {/* Mini bar chart */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-[13.5px] font-bold text-[#0b1426]">
              6-Month Overview
            </p>
            <div className="flex gap-3 text-[11px]">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#2ecc71]" />
                Income
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-gray-300" />
                Spend
              </span>
            </div>
          </div>
          <div className="flex items-end gap-2 h-24">
            {monthlyData.map(({ month, income, spend }) => (
              <div
                key={month}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <div
                  className="w-full flex items-end gap-0.5"
                  style={{ height: "80px" }}
                >
                  <div
                    className="flex-1 bg-[#2ecc71] rounded-t-sm"
                    style={{ height: `${(income / maxVal) * 100}%` }}
                  />
                  <div
                    className="flex-1 bg-gray-200 rounded-t-sm"
                    style={{ height: `${(spend / maxVal) * 100}%` }}
                  />
                </div>
                <p className="text-[9px] text-gray-400 font-medium">{month}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Account tier */}
        <div className="flex items-center justify-between bg-[#e8f8f0] rounded-xl px-4 py-3">
          <div>
            <p className="text-[12px] font-bold text-green-700">
              Tier 2 Account
            </p>
            <p className="text-[11.5px] text-green-600">
              Daily limit: ₦5,000,000 · Single tx: ₦2,000,000
            </p>
          </div>
          <button className="text-[12px] font-bold text-[#27ae60] hover:underline">
            Upgrade →
          </button>
        </div>
      </div>
    </Modal>
  );
}
