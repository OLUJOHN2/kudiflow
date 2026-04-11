import { useState } from "react";
import type { Page } from "../App";
import {
  Eye,
  Snowflake,
  SlidersHorizontal,
  ShoppingBag,
  Utensils,
  Wallet,
  Plane,
  Download,
} from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

const activity = [
  {
    id: 1,
    name: "Apple Store Soho",
    sub: "Electronics • Oct 24, 14:20",
    amount: "-$1,299.00",
    status: "COMPLETED",
    positive: false,
    icon: ShoppingBag,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    id: 2,
    name: "The Delaunay",
    sub: "Dining • Oct 23, 20:45",
    amount: "-$184.50",
    status: "COMPLETED",
    positive: false,
    icon: Utensils,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    id: 3,
    name: "Wallet Top-up",
    sub: "Internal Transfer • Oct 22",
    amount: "+$5,000.00",
    status: "RECEIVED",
    positive: true,
    icon: Wallet,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    id: 4,
    name: "British Airways",
    sub: "Travel • Oct 21, 11:30",
    amount: "-$842.10",
    status: "PENDING",
    positive: false,
    icon: Plane,
    iconBg: "bg-sky-50",
    iconColor: "text-sky-500",
  },
];

export default function CardsPage({ setPage }: Props) {
  const [onlineTx, setOnlineTx] = useState(true);
  const [intlUsage, setIntlUsage] = useState(false);
  const [pinVisible, setPinVisible] = useState(false);

  return (
    <div className="space-y-5 pb-8">
      <div>
        <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-gray-400">
          Card Management
        </p>
        <h1 className="text-[24px] md:text-[28px] font-black text-[#0b1426] tracking-tight mt-0.5">
          Your Digital Vault
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-5">
        {/* Left: Card + controls */}
        <div className="space-y-4">
          {/* Card visual */}
          <div
            className="rounded-2xl p-6 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg,#0b1426 0%,#0d2340 55%,#1a3353 100%)",
              aspectRatio: "1.6/1",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div className="flex items-start justify-between">
              <p className="text-white font-bold text-[14px] italic">
                KudiFlow Platinum
              </p>
              <div className="w-10 h-7 bg-gradient-to-br from-amber-300 to-yellow-500 rounded-sm" />
            </div>
            <div>
              <div className="flex gap-2 mb-2">
                {[0, 1, 2, 3].map((g) => (
                  <div key={g} className="flex gap-1">
                    {[0, 1, 2, 3].map((d) => (
                      <div
                        key={d}
                        className="w-1.5 h-1.5 rounded-full bg-white/40"
                      />
                    ))}
                  </div>
                ))}
              </div>
              <p className="text-white text-[20px] font-bold tracking-widest mb-4">
                8 8 4 2
              </p>
              <div className="flex items-end justify-between">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-white/40 text-[9px] tracking-wide uppercase">
                      Expiry
                    </p>
                    <p className="text-white text-[13px] font-semibold">
                      08/28
                    </p>
                  </div>
                  <div>
                    <p className="text-white/40 text-[9px] tracking-wide uppercase">
                      CVV
                    </p>
                    <p className="text-white text-[13px] font-semibold">
                      {pinVisible ? "392" : "•••"}
                    </p>
                  </div>
                </div>
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-red-500/90" />
                  <div className="w-8 h-8 rounded-full bg-amber-400/90" />
                </div>
              </div>
              <p className="text-white/70 text-[11px] font-semibold tracking-widest mt-3 uppercase">
                Alexander J. Sterling
              </p>
            </div>
          </div>

          {/* Card actions */}
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: "View Pin",
                icon: Eye,
                onClick: () => setPinVisible(!pinVisible),
              },
              { label: "Freeze", icon: Snowflake, onClick: () => {} },
              { label: "Limits", icon: SlidersHorizontal, onClick: () => {} },
            ].map(({ label, icon: Icon, onClick }) => (
              <button
                key={label}
                onClick={onClick}
                className="bg-white border border-gray-100 rounded-xl py-4 flex flex-col items-center gap-2 hover:border-gray-300 hover:shadow-sm transition-all"
              >
                <Icon
                  size={18}
                  className={
                    label === "Freeze" ? "text-red-400" : "text-gray-600"
                  }
                />
                <p className="text-[11px] font-semibold text-gray-600 uppercase tracking-wide">
                  {label}
                </p>
              </button>
            ))}
          </div>

          {/* Card security & controls */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center gap-2 mb-4">
              <SlidersHorizontal size={14} className="text-gray-500" />
              <p className="text-[13.5px] font-bold text-[#0b1426]">
                Card Security & Controls
              </p>
            </div>
            <div className="space-y-4">
              {[
                {
                  label: "Online Transactions",
                  sub: "Enable e-commerce payments",
                  val: onlineTx,
                  set: setOnlineTx,
                },
                {
                  label: "International Usage",
                  sub: "Global payments & ATM",
                  val: intlUsage,
                  set: setIntlUsage,
                },
              ].map(({ label, sub, val, set }) => (
                <div key={label} className="flex items-center justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-[#0b1426]">
                      {label}
                    </p>
                    <p className="text-[11.5px] text-gray-400">{sub}</p>
                  </div>
                  <button
                    onClick={() => set(!val)}
                    className={`relative w-11 h-6 rounded-full transition-all ${val ? "bg-green-500" : "bg-gray-300"}`}
                  >
                    <span
                      className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${val ? "left-5" : "left-0.5"}`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Recent activity */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-6">
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <p className="text-[16px] font-bold text-[#0b1426]">
                Recent Activity
              </p>
              <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#27ae60] hover:text-green-700 transition-colors">
                <Download size={13} /> Download Statements
              </button>
            </div>
            <div className="divide-y divide-gray-50">
              {activity.map((tx) => (
                <div
                  key={tx.id}
                  className="flex items-center gap-3 py-3.5 first:pt-0 last:pb-0"
                >
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.iconBg}`}
                  >
                    <tx.icon size={16} className={tx.iconColor} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-[#0b1426] truncate">
                      {tx.name}
                    </p>
                    <p className="text-[11.5px] text-gray-400">{tx.sub}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p
                      className={`text-[13.5px] font-bold ${tx.positive ? "text-green-600" : "text-[#0b1426]"}`}
                    >
                      {tx.amount}
                    </p>
                    <p
                      className={`text-[10px] font-bold tracking-wide uppercase mt-0.5 ${tx.status === "PENDING" ? "text-amber-500" : tx.positive ? "text-green-500" : "text-gray-400"}`}
                    >
                      {tx.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Monthly spending limit */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "linear-gradient(135deg,#0b1426 0%,#112240 100%)",
            }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-[15px] font-bold text-white mb-1">
                  Monthly Spending Limit
                </p>
                <p className="text-[12.5px] text-white/50">
                  You have used 42% of your monthly global limit.
                </p>
              </div>
              <p className="text-[20px] font-black text-white whitespace-nowrap">
                $4,200{" "}
                <span className="text-[14px] text-white/40">/ $10,000</span>
              </p>
            </div>
            <div className="w-full h-2 bg-white/15 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#2ecc71] rounded-full"
                style={{ width: "42%" }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
