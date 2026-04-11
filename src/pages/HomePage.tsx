import { useState } from "react";
import {
  Eye,
  EyeOff,
  Wallet,
  Plus,
  Send,
  Download,
  Landmark,
  Receipt,
  ShoppingBag,
  TrendingUp,
  Zap,
  Users,
  ArrowDownLeft,
} from "lucide-react";
import type { Page } from "../App";
import AddMoneyModal from "../components/AddMoneyModal";
import ReceiveModal from "../components/ReceiveModal";
import ViewDetailsModal from "../components/ViewDetailsModal";
import PayBillsModal from "../components/PayBillsModal";

interface Props {
  setPage: (p: Page) => void;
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

const insightBars = [30, 45, 20, 60, 35, 75];

export default function HomePage({ setPage }: Props) {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [showAddMoney, setShowAddMoney] = useState(false);
  const [showReceive, setShowReceive] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [showBills, setShowBills] = useState(false);

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div>
          <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-gray-400">
            Account Overview
          </p>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-0.5 gap-1">
            <h1 className="text-[22px] md:text-[28px] font-black text-[#0b1426] tracking-tight">
              Good evening, John
            </h1>
            <p className="text-[12px] text-gray-400">
              Last login: Today, 5:42 PM
            </p>
          </div>
        </div>

        {/* Top grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-4">
          {/* Balance Card */}
          <div
            className="rounded-2xl p-6 md:p-7 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg,#0b1426 0%,#0d2340 55%,#1a3353 100%)",
            }}
          >
            <div className="absolute -top-14 -right-10 w-52 h-52 rounded-full bg-[#2ecc71]/10 blur-2xl pointer-events-none" />

            <button
              onClick={() => setShowDetails(true)}
              className="absolute top-5 right-5 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all"
              title="View wallet details"
            >
              <Wallet size={16} />
            </button>

            <p className="text-[11px] font-medium tracking-[1px] uppercase text-white/50 mb-2">
              Available Balance
            </p>
            <div className="flex items-center gap-3 flex-wrap">
              <p className="text-[28px] md:text-[38px] font-black text-white tracking-tight leading-none">
                {balanceVisible ? "₦1,420,500.00" : "₦ ••••••••"}
              </p>
              <button
                onClick={() => setBalanceVisible(!balanceVisible)}
                className="w-7 h-7 rounded-md bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 transition-all"
              >
                {balanceVisible ? <EyeOff size={13} /> : <Eye size={13} />}
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mt-6">
              <button
                onClick={() => setShowAddMoney(true)}
                className="bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-lg px-5 py-2.5 text-[13px] font-semibold flex items-center gap-1.5 transition-all active:scale-95"
              >
                <Plus size={14} /> Add Money
              </button>
              <button
                onClick={() => setShowDetails(true)}
                className="bg-white/10 hover:bg-white/18 text-white border border-white/20 rounded-lg px-5 py-2.5 text-[13px] font-semibold transition-all active:scale-95"
              >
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
              <span className="font-semibold text-green-600">12% lower</span>{" "}
              than last week.
            </p>
            <div className="flex items-end gap-1 h-12 my-4">
              {insightBars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm ${i >= 3 ? "bg-[#2ecc71]" : "bg-gray-200"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
            <button className="flex items-center gap-2 mt-auto group">
              <div className="flex -space-x-2">
                <div className="w-7 h-7 rounded-full bg-linear-to-br from-pink-400 to-orange-400 border-2 border-white" />
                <div className="w-7 h-7 rounded-full bg-linear-to-br from-blue-400 to-purple-500 border-2 border-white" />
              </div>
              <span className="text-[12.5px] font-semibold text-[#27ae60] group-hover:underline">
                Compare with peers
              </span>
            </button>
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <p className="text-[15px] font-bold text-[#0b1426] mb-3">
            Quick Actions
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "Send", icon: Send, onClick: () => setPage("payments") },
              {
                label: "Receive",
                icon: Download,
                onClick: () => setShowReceive(true),
              },
              {
                label: "Loan",
                icon: Landmark,
                onClick: () => setPage("loans"),
              },
              {
                label: "Pay Bills",
                icon: Receipt,
                onClick: () => setShowBills(true),
              },
            ].map(({ label, icon: Icon, onClick }) => (
              <button
                key={label}
                onClick={onClick}
                className="bg-white border border-gray-100 rounded-xl py-5 flex flex-col items-center gap-2.5 hover:border-green-400 hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 active:scale-95"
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
        <div className="bg-white rounded-2xl border border-gray-100 p-5 md:p-6">
          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <div>
              <p className="text-[15px] font-bold text-[#0b1426]">
                Recent Transactions
              </p>
              <p className="text-[12px] text-gray-400 mt-0.5">
                Updates in real-time from your sovereign ledger.
              </p>
            </div>
            <button
              onClick={() => setPage("history")}
              className="text-[12.5px] font-semibold text-[#0b1426] border-b border-[#0b1426] hover:text-green-600 hover:border-green-600 transition-colors pb-0.5"
            >
              View All History
            </button>
          </div>
          <div className="mt-5 divide-y divide-gray-50">
            {transactions.map((tx) => (
              <div
                key={tx.id}
                className="flex items-center gap-3 md:gap-3.5 py-3.5 first:pt-0 last:pb-0"
              >
                <div
                  className={`w-9 h-9 md:w-10 md:h-10 rounded-lg flex items-center justify-center shrink-0 ${tx.iconBg}`}
                >
                  <tx.icon size={15} className={tx.iconColor} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[13px] font-semibold text-[#0b1426] truncate">
                    {tx.name}
                  </p>
                  <p className="text-[11px] text-gray-400 mt-0.5 truncate">
                    {tx.meta}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <p
                    className={`text-[13px] md:text-[14px] font-bold ${tx.positive ? "text-green-600" : "text-[#0b1426]"}`}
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

      {/* Modals */}
      <AddMoneyModal
        open={showAddMoney}
        onClose={() => setShowAddMoney(false)}
      />
      <ReceiveModal open={showReceive} onClose={() => setShowReceive(false)} />
      <ViewDetailsModal
        open={showDetails}
        onClose={() => setShowDetails(false)}
      />
      <PayBillsModal open={showBills} onClose={() => setShowBills(false)} />
    </>
  );
}
