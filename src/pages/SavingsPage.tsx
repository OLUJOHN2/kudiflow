import { useState } from "react";
import type { Page } from "../App";
import AddMoneyModal from "../components/AddMoneyModal";
import { Lock, Waves, Rocket, History, TrendingUp } from "lucide-react";

const months = ["JAN", "MAR", "MAY", "JUL", "SEP", "NOV"];
const barHeights = [18, 25, 30, 42, 55, 80];

const tabs = ["Growth Chart", "Allocation", "Interest Yield"] as const;
type Tab = (typeof tabs)[number];

interface Props {
  setPage: (p: Page) => void;
}
export default function SavingsPage({ setPage: _setPage }: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Growth Chart");
  const [showAddFunds, setShowAddFunds] = useState(false);
  const [autoSave, setAutoSave] = useState(true);

  return (
    <>
      <div className="space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-gray-400">
              Financial Overview
            </p>
            <h1 className="text-[28px] font-black text-[#0b1426] tracking-tight leading-tight mt-0.5">
              Savings Module
            </h1>
          </div>
          {/* Auto-save toggle */}
          <div className="flex items-center gap-3 bg-white border border-gray-100 rounded-xl px-4 py-2.5">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">
                Auto-Save Status
              </p>
              <p className="text-[12.5px] font-bold text-green-600">
                {autoSave ? "Active • 12% Monthly" : "Inactive"}
              </p>
            </div>
            <button
              onClick={() => setAutoSave(!autoSave)}
              className={`relative w-11 h-6 rounded-full transition-all duration-200 ${autoSave ? "bg-green-500" : "bg-gray-300"}`}
            >
              <span
                className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all duration-200 ${autoSave ? "left-5" : "left-0.5"}`}
              />
            </button>
          </div>
        </div>

        {/* Top grid: Savings balance + Targeted growth */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
          {/* Aggregate Savings Chart */}
          <div
            className="rounded-2xl p-7 relative overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, #0b1426 0%, #0d2340 55%, #1a3353 100%)",
            }}
          >
            <div className="absolute -top-10 -right-8 w-48 h-48 rounded-full bg-[#2ecc71]/10 blur-2xl pointer-events-none" />

            <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-white/40 mb-2">
              Aggregate Savings Balance
            </p>
            <div className="flex items-end gap-4 mb-6">
              <p className="text-[36px] font-black text-white tracking-tight leading-none">
                ₦42,108,000<span className="text-[24px]">.50</span>
              </p>
              <div className="bg-[#2ecc71]/20 border border-[#2ecc71]/30 rounded-lg px-3 py-1.5 mb-1">
                <p className="text-[11px] font-bold text-green-400">+ 4.2%</p>
                <p className="text-[9.5px] text-green-400/70">APY Average</p>
              </div>
            </div>

            {/* Bar chart */}
            <div className="flex items-end gap-2 h-16">
              {barHeights.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <div
                    className={`w-full rounded-t-sm transition-all ${i === barHeights.length - 1 ? "bg-[#2ecc71]" : i >= barHeights.length - 2 ? "bg-[#2ecc71]/60" : "bg-white/15"}`}
                    style={{ height: `${h}%` }}
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-1.5">
              {months.map((m) => (
                <p
                  key={m}
                  className="text-[9.5px] font-medium text-white/30 flex-1 text-center"
                >
                  {m}
                </p>
              ))}
            </div>
          </div>

          {/* Targeted Growth */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col">
            <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center mb-4">
              <TrendingUp size={18} className="text-green-600" />
            </div>
            <p className="text-[17px] font-bold text-[#0b1426] mb-2">
              Targeted Growth
            </p>
            <p className="text-[13px] text-gray-500 leading-relaxed flex-1">
              Automate your path to financial sovereignty. Define goals, set
              timelines, and let KudiFlow handle the heavy lifting.
            </p>
            <button
              onClick={() => setShowAddFunds(true)}
              className="mt-5 bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 text-[13px] font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Rocket size={14} />
              Create Savings Plan
            </button>
          </div>
        </div>

        {/* Fixed + Flexible savings */}
        <div className="grid grid-cols-2 gap-5">
          {/* Fixed Savings */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 relative overflow-hidden">
            <Lock
              size={80}
              className="absolute -right-4 -bottom-4 text-gray-100"
              strokeWidth={1}
            />
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-gray-800" />
              <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                Fixed Savings
              </p>
            </div>
            <p className="text-[30px] font-black text-[#0b1426] tracking-tight leading-none mb-1">
              ₦28,500,000
            </p>
            <p className="text-[12.5px] text-gray-500 mb-6">
              Locked until Dec 2024 • 8.5% p.a.
            </p>
            <div className="flex gap-2">
              <button className="bg-white border border-gray-200 hover:border-gray-400 text-[#0b1426] rounded-lg px-4 py-2 text-[12.5px] font-semibold transition-all">
                View Details
              </button>
              <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0b1426] hover:text-green-600 transition-colors px-2 py-2">
                Withdraw →
              </button>
            </div>
          </div>

          {/* Flexible Savings */}
          <div className="rounded-2xl border border-green-200 bg-[#f0fdf6] p-6 relative overflow-hidden">
            <Waves
              size={80}
              className="absolute -right-4 -bottom-4 text-green-200"
              strokeWidth={1}
            />
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 rounded-full bg-green-500" />
              <p className="text-[11px] font-semibold uppercase tracking-wide text-green-600">
                Flexible Savings
              </p>
            </div>
            <p className="text-[30px] font-black text-[#0b1426] tracking-tight leading-none mb-1">
              ₦13,608,000
            </p>
            <p className="text-[12.5px] text-gray-500 mb-6">
              Instant access anytime • 3.2% p.a.
            </p>
            <div className="flex gap-2">
              <button
                onClick={() => setShowAddFunds(true)}
                className="bg-[#0b1426] hover:bg-[#112240] text-white rounded-lg px-4 py-2 text-[12.5px] font-bold transition-all"
              >
                Add Funds
              </button>
              <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-green-700 hover:text-green-800 transition-colors px-2 py-2">
                <History size={13} />
                Transaction History
              </button>
            </div>
          </div>
        </div>

        {/* Projection & Analysis */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <p className="text-[16px] font-bold text-[#0b1426]">
                Projection & Analysis
              </p>
              <p className="text-[12px] text-gray-400 mt-0.5">
                Estimated trajectory based on current deposit frequency.
              </p>
            </div>
            <div className="flex gap-2">
              {tabs.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTab(t)}
                  className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold border transition-all ${
                    activeTab === t
                      ? "bg-[#0b1426] text-white border-[#0b1426]"
                      : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              {
                label: "Monthly Avg",
                value: "₦850,000",
                sub: null,
                bar: 0.65,
                color: "bg-green-500",
              },
              {
                label: "Interest Earned",
                value: "₦2,104,800",
                sub: "YTD Earnings • Updated 1h ago",
                bar: null,
                color: "",
              },
              {
                label: "Savings Rate",
                value: "34%",
                sub: "+ 2% from last month",
                bar: null,
                color: "",
              },
              {
                label: "Goal Completion",
                value: "68.2%",
                sub: null,
                bar: 0.682,
                color: "bg-[#0b1426]",
              },
            ].map(({ label, value, sub, bar, color }) => (
              <div key={label} className="bg-gray-50 rounded-xl p-4">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">
                  {label}
                </p>
                <p className="text-[22px] font-black text-[#0b1426] tracking-tight leading-tight">
                  {value}
                </p>
                {sub && (
                  <p className="text-[11px] text-gray-400 mt-1 leading-snug">
                    {sub}
                  </p>
                )}
                {bar && (
                  <div className="mt-3 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${color} rounded-full`}
                      style={{ width: `${bar * 100}%` }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <AddMoneyModal
        open={showAddFunds}
        onClose={() => setShowAddFunds(false)}
      />
    </>
  );
}
