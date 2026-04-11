import { useState } from "react";
import {
  Eye,
  EyeOff,
  Wallet,
  Plus,
  ChevronRight,
  Send,
  Download,
  Landmark,
  Receipt,
  ShoppingBag,
  TrendingUp,
  Zap,
  Users,
  ArrowDownLeft,
  Users2,
} from "lucide-react";
import type { Page } from "../App";

interface Props {
  setActivePage: (p: Page) => void;
}

const transactions = [
  {
    id: 1,
    name: "Apple Store - Marina",
    meta: "Gadgets & Tech • 2:30 PM",
    amount: "-₦150,000.00",
    status: "SUCCESSFUL",
    positive: false,
    icon: ShoppingBag,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    id: 2,
    name: "Dividend: KudiFlow Savings",
    meta: "Interest Earned • 11:15 AM",
    amount: "+₦12,450.00",
    status: "CREDITED",
    positive: true,
    icon: TrendingUp,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    id: 3,
    name: "PHCN Utility Bill",
    meta: "Utilities • Yesterday",
    amount: "-₦25,000.00",
    status: "SUCCESSFUL",
    positive: false,
    icon: Zap,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-500",
  },
  {
    id: 4,
    name: "Transfer to Sarah O.",
    meta: "Peer-to-Peer • 2 days ago",
    amount: "-₦45,000.00",
    status: "SUCCESSFUL",
    positive: false,
    icon: Users,
    iconBg: "bg-gray-100",
    iconColor: "text-gray-500",
  },
  {
    id: 5,
    name: "External Bank Inflow",
    meta: "Bank Transfer • 2 days ago",
    amount: "+₦200,000.00",
    status: "CREDITED",
    positive: true,
    icon: ArrowDownLeft,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
];

const insightBars = [
  { h: 30, active: false },
  { h: 45, active: false },
  { h: 20, active: false },
  { h: 60, active: true },
  { h: 35, active: false },
  { h: 75, active: true },
];

export default function HomePage({ setActivePage }: Props) {
  const [balanceVisible, setBalanceVisible] = useState(true);

  return (
    <div className="space-y-6">
      {/* Label */}
      <div>
        <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-gray-400">
          Account Overview
        </p>
        <div className="flex items-center justify-between mt-0.5">
          <h1 className="text-[28px] font-black text-[#0b1426] tracking-tight">
            Good evening, John
          </h1>
          <p className="text-[12px] text-gray-400">
            Last login: Today, 5:42 PM
          </p>
        </div>
      </div>

      {/* Top grid: Balance card + Weekly insights */}
      <div className="grid grid-cols-[1fr_300px] gap-5">
        {/* Balance Card */}
        <div
          className="rounded-2xl p-7 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, #0b1426 0%, #0d2340 55%, #1a3353 100%)",
          }}
        >
          {/* Glow blobs */}
          <div className="absolute -top-14 -right-10 w-52 h-52 rounded-full bg-[#2ecc71]/10 blur-2xl pointer-events-none" />
          <div className="absolute bottom-[-70px] left-[30%] w-72 h-40 rounded-full bg-[#2ecc71]/5 blur-2xl pointer-events-none" />

          {/* Wallet btn */}
          <button className="absolute top-6 right-6 w-11 h-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all">
            <Wallet size={18} />
          </button>

          {/* Balance */}
          <p className="text-[11px] font-medium tracking-[1px] uppercase text-white/50 mb-2">
            Available Balance
          </p>
          <div className="flex items-center gap-3">
            <p className="text-[38px] font-black text-white tracking-tight leading-none">
              {balanceVisible ? "₦1,420,500.00" : "₦ ••••••••"}
            </p>
            <button
              onClick={() => setBalanceVisible(!balanceVisible)}
              className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 transition-all"
            >
              {balanceVisible ? <EyeOff size={13} /> : <Eye size={13} />}
            </button>
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-7">
            <button className="bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-lg px-5 py-2.5 text-[13px] font-semibold flex items-center gap-1.5 transition-all">
              <Plus size={14} />
              Add Money
            </button>
            <button className="bg-white/10 hover:bg-white/18 text-white border border-white/20 rounded-lg px-5 py-2.5 text-[13px] font-semibold transition-all">
              View Details
            </button>
          </div>
        </div>

        {/* Weekly Insights */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[14px] font-bold text-[#0b1426]">
              Weekly Insights
            </p>
            <span className="text-[10.5px] font-semibold bg-green-100 text-green-700 px-2.5 py-0.5 rounded-full">
              Healthy
            </span>
          </div>
          <p className="text-[12.5px] text-gray-500 leading-relaxed">
            Your spending is{" "}
            <span className="font-semibold text-green-600">12% lower</span> than
            last week. Great job managing your liquidity.
          </p>
          {/* Mini bar chart */}
          <div className="flex items-end gap-1 h-12 my-4">
            {insightBars.map((bar, i) => (
              <div
                key={i}
                className={`flex-1 rounded-t-sm ${bar.active ? "bg-[#2ecc71]" : "bg-gray-200"}`}
                style={{ height: `${bar.h}%` }}
              />
            ))}
          </div>
          <button className="flex items-center gap-2 mt-auto group">
            <div className="flex -space-x-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 border-2 border-white" />
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white" />
            </div>
            <span className="text-[12.5px] font-semibold text-[#27ae60] group-hover:underline">
              Compare with peers
            </span>
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div>
        <p className="text-[16px] font-bold text-[#0b1426] mb-3">
          Quick Actions
        </p>
        <div className="grid grid-cols-4 gap-3">
          {[
            {
              label: "Send",
              icon: Send,
              onClick: () => setActivePage("payments"),
            },
            { label: "Receive", icon: Download, onClick: () => {} },
            {
              label: "Loan",
              icon: Landmark,
              onClick: () => setActivePage("loans"),
            },
            { label: "Pay Bills", icon: Receipt, onClick: () => {} },
          ].map(({ label, icon: Icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="bg-white border border-gray-100 rounded-xl py-5 flex flex-col items-center gap-2.5 hover:border-green-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150"
            >
              <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-600">
                <Icon size={18} />
              </div>
              <span className="text-[12.5px] font-medium text-gray-600">
                {label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-2xl border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-[16px] font-bold text-[#0b1426]">
              Recent Transactions
            </p>
            <p className="text-[12px] text-gray-400 mt-0.5">
              Updates in real-time from your sovereign ledger.
            </p>
          </div>
          <button className="text-[12.5px] font-semibold text-[#0b1426] border-b border-[#0b1426] hover:text-green-600 hover:border-green-600 transition-colors pb-0.5">
            View All History
          </button>
        </div>

        <div className="mt-5 divide-y divide-gray-50">
          {transactions.map((tx) => (
            <div
              key={tx.id}
              className="flex items-center gap-3.5 py-3.5 first:pt-0 last:pb-0"
            >
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${tx.iconBg}`}
              >
                <tx.icon size={16} className={tx.iconColor} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[13.5px] font-semibold text-[#0b1426] truncate">
                  {tx.name}
                </p>
                <p className="text-[11.5px] text-gray-400 mt-0.5">{tx.meta}</p>
              </div>
              <div className="text-right shrink-0">
                <p
                  className={`text-[14px] font-bold ${tx.positive ? "text-green-600" : "text-[#0b1426]"}`}
                >
                  {tx.amount}
                </p>
                <p className="text-[10px] font-semibold tracking-wide text-gray-400 mt-0.5 uppercase">
                  {tx.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
