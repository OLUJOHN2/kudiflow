import { useState } from "react";
import type { Page } from "../App";
import {
  Download,
  FileText,
  Search,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  Wallet,
  Users,
  AlertTriangle,
} from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

type Filter = "All" | "Credit" | "Debit" | "Pending";

const allTx = [
  {
    id: 1,
    date: "Oct 24, 2023",
    time: "14:20 PM",
    name: "Amazon Web Services",
    sub: "Ref: KD-90210-AWS",
    cat: "INFRASTRUCTURE",
    status: "Settled",
    positive: false,
    amount: "-₦450,000.00",
    icon: ShoppingBag,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    id: 2,
    date: "Oct 23, 2023",
    time: "09:15 AM",
    name: "Inbound Wire Transfer",
    sub: "From: Sovereign Hedge Ltd",
    cat: "INVESTMENT",
    status: "Settled",
    positive: true,
    amount: "+₦12,500,000.00",
    icon: Wallet,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    id: 3,
    date: "Oct 22, 2023",
    time: "16:45 PM",
    name: "Employee Payroll",
    sub: "Batch: Q4-PAYROLL-01",
    cat: "OPERATIONS",
    status: "Pending",
    positive: false,
    amount: "-₦2,840,000.00",
    icon: Users,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    id: 4,
    date: "Oct 21, 2023",
    time: "11:05 AM",
    name: "Tax Remittance (VAT)",
    sub: "To: FIRS Authority",
    cat: "COMPLIANCE",
    status: "Settled",
    positive: false,
    amount: "-₦1,120,500.00",
    icon: AlertTriangle,
    iconBg: "bg-red-50",
    iconColor: "text-red-500",
  },
  {
    id: 5,
    date: "Oct 20, 2023",
    time: "09:30 AM",
    name: "Google Cloud Services",
    sub: "Ref: GCS-8821-KF",
    cat: "INFRASTRUCTURE",
    status: "Settled",
    positive: false,
    amount: "-₦220,000.00",
    icon: ShoppingBag,
    iconBg: "bg-gray-50",
    iconColor: "text-gray-500",
  },
  {
    id: 6,
    date: "Oct 19, 2023",
    time: "14:00 PM",
    name: "Inbound Transfer",
    sub: "From: Alpha Capital",
    cat: "INVESTMENT",
    status: "Settled",
    positive: true,
    amount: "+₦5,000,000.00",
    icon: Wallet,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
  {
    id: 7,
    date: "Oct 18, 2023",
    time: "10:15 AM",
    name: "Staff Bonuses",
    sub: "Batch: Q3-BONUS-01",
    cat: "OPERATIONS",
    status: "Settled",
    positive: false,
    amount: "-₦980,000.00",
    icon: Users,
    iconBg: "bg-orange-50",
    iconColor: "text-orange-500",
  },
  {
    id: 8,
    date: "Oct 17, 2023",
    time: "16:30 PM",
    name: "VAT Refund",
    sub: "From: FIRS Authority",
    cat: "COMPLIANCE",
    status: "Settled",
    positive: true,
    amount: "+₦340,500.00",
    icon: Wallet,
    iconBg: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    id: 9,
    date: "Oct 16, 2023",
    time: "11:45 AM",
    name: "Microsoft Azure",
    sub: "Ref: AZ-KF-2023-10",
    cat: "INFRASTRUCTURE",
    status: "Pending",
    positive: false,
    amount: "-₦185,000.00",
    icon: ShoppingBag,
    iconBg: "bg-gray-50",
    iconColor: "text-gray-500",
  },
  {
    id: 10,
    date: "Oct 15, 2023",
    time: "09:00 AM",
    name: "Dividend Payout",
    sub: "From: KudiFlow Savings",
    cat: "INVESTMENT",
    status: "Settled",
    positive: true,
    amount: "+₦412,800.00",
    icon: Wallet,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-500",
  },
];

export default function HistoryPage({ setPage }: Props) {
  const [filter, setFilter] = useState<Filter>("All");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const PER_PAGE = 10;

  const filtered = allTx.filter((tx) => {
    if (filter === "Credit" && !tx.positive) return false;
    if (filter === "Debit" && tx.positive) return false;
    if (filter === "Pending" && tx.status !== "Pending") return false;
    if (
      search &&
      !tx.name.toLowerCase().includes(search.toLowerCase()) &&
      !tx.sub.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  const totalPages = Math.max(1, Math.ceil(248 / PER_PAGE));

  return (
    <div className="space-y-5 pb-8">
      <div className="flex items-start justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-[24px] md:text-[28px] font-black text-[#0b1426] tracking-tight">
            Transaction Ledger
          </h1>
          <p className="text-[13px] text-gray-500 mt-1 max-w-lg">
            A comprehensive overview of your institutional movements and settled
            liquidity across all managed accounts.
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <button className="flex items-center gap-2 border border-gray-200 bg-white hover:bg-gray-50 text-[#0b1426] rounded-xl px-4 py-2.5 text-[12.5px] font-semibold transition-all">
            <Download size={14} /> Export CSV
          </button>
          <button className="flex items-center gap-2 bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl px-4 py-2.5 text-[12.5px] font-semibold transition-all">
            <FileText size={14} /> PDF Report
          </button>
        </div>
      </div>

      {/* Search & filters */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              size={14}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by recipient, ID, or reference..."
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-xl text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:ring-2 focus:ring-[#2ecc71]/10 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-[11px] font-bold uppercase tracking-wide text-gray-400">
              Filter by:
            </span>
            {(["All", "Credit", "Debit", "Pending"] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold border transition-all ${filter === f ? "bg-[#0b1426] text-white border-[#0b1426]" : "bg-white text-gray-600 border-gray-200 hover:border-gray-400"}`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {/* Header */}
        <div className="hidden md:grid grid-cols-[1.4fr_2.2fr_1.2fr_1fr_1.2fr] gap-4 px-6 py-3 border-b border-gray-100 bg-gray-50/50">
          {[
            "Date & Time",
            "Description",
            "Category",
            "Status",
            "Amount (NGN)",
          ].map((h) => (
            <p
              key={h}
              className="text-[10px] font-bold tracking-[1.2px] uppercase text-gray-400"
            >
              {h}
            </p>
          ))}
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map((tx) => (
            <div
              key={tx.id}
              className="flex flex-col md:grid md:grid-cols-[1.4fr_2.2fr_1.2fr_1fr_1.2fr] gap-2 md:gap-4 items-start md:items-center px-6 py-4 hover:bg-gray-50/50 transition-colors"
            >
              <div>
                <p className="text-[13px] font-semibold text-[#0b1426]">
                  {tx.date}
                </p>
                <p className="text-[11.5px] text-gray-400">{tx.time}</p>
              </div>
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${tx.iconBg}`}
                >
                  <tx.icon size={15} className={tx.iconColor} />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    {tx.name}
                  </p>
                  <p className="text-[11.5px] text-gray-400">{tx.sub}</p>
                </div>
              </div>
              <div>
                <span className="text-[10.5px] font-bold tracking-wide bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                  {tx.cat}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${tx.status === "Settled" ? "bg-green-500" : "bg-amber-400"}`}
                />
                <span className="text-[12.5px] text-gray-600">{tx.status}</span>
              </div>
              <p
                className={`text-[13.5px] font-bold ${tx.positive ? "text-green-600" : "text-[#0b1426]"}`}
              >
                {tx.amount}
              </p>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-6 py-4 border-t border-gray-100 flex-wrap gap-3">
          <p className="text-[12.5px] text-gray-500">
            Showing {(currentPage - 1) * PER_PAGE + 1} to{" "}
            {Math.min(currentPage * PER_PAGE, 248)} of 248 entries
          </p>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              <ChevronLeft size={14} />
            </button>
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                onClick={() => setCurrentPage(n)}
                className={`w-8 h-8 rounded-lg text-[13px] font-semibold transition-all ${currentPage === n ? "bg-[#0b1426] text-white" : "border border-gray-200 text-gray-600 hover:bg-gray-50"}`}
              >
                {n}
              </button>
            ))}
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-40 transition-all"
            >
              <ChevronRight size={14} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
