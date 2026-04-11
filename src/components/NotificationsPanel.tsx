import Modal from "./Modal";
import { TrendingUp, ArrowDownLeft, Zap, Shield, Bell } from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const notifications = [
  {
    id: 1,
    title: "Dividend Credited",
    body: "₦12,450 interest earned from KudiFlow Savings.",
    time: "2 min ago",
    icon: TrendingUp,
    bg: "bg-green-50",
    color: "text-green-600",
    unread: true,
  },
  {
    id: 2,
    title: "Inflow Received",
    body: "₦200,000 bank transfer received successfully.",
    time: "1 hr ago",
    icon: ArrowDownLeft,
    bg: "bg-blue-50",
    color: "text-blue-500",
    unread: true,
  },
  {
    id: 3,
    title: "Bill Payment Successful",
    body: "PHCN Utility Bill of ₦25,000 paid.",
    time: "Yesterday",
    icon: Zap,
    bg: "bg-amber-50",
    color: "text-amber-500",
    unread: false,
  },
  {
    id: 4,
    title: "Security Alert",
    body: "New login from Chrome on Windows — London, UK.",
    time: "2 days ago",
    icon: Shield,
    bg: "bg-red-50",
    color: "text-red-500",
    unread: false,
  },
  {
    id: 5,
    title: "Loan Repayment Due",
    body: "Your next loan repayment of ₦88,500 is due Oct 24.",
    time: "3 days ago",
    icon: Bell,
    bg: "bg-purple-50",
    color: "text-purple-500",
    unread: false,
  },
];

export default function NotificationsPanel({ open, onClose }: Props) {
  return (
    <Modal open={open} onClose={onClose} title="Notifications" width="max-w-sm">
      <div className="pb-4">
        <div className="flex items-center justify-between px-6 py-2 border-b border-gray-100">
          <p className="text-[12px] text-gray-500">
            <span className="font-bold text-[#0b1426]">2</span> unread
          </p>
          <button className="text-[12px] font-semibold text-[#27ae60] hover:underline">
            Mark all read
          </button>
        </div>

        <div className="divide-y divide-gray-50">
          {notifications.map((n) => (
            <div
              key={n.id}
              className={`flex gap-3 px-5 py-4 ${n.unread ? "bg-green-50/40" : ""}`}
            >
              <div
                className={`w-9 h-9 rounded-xl ${n.bg} flex items-center justify-center shrink-0 mt-0.5`}
              >
                <n.icon size={16} className={n.color} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p
                    className={`text-[13px] font-semibold text-[#0b1426] ${n.unread ? "font-bold" : ""}`}
                  >
                    {n.title}
                  </p>
                  {n.unread && (
                    <span className="w-2 h-2 rounded-full bg-green-500 shrink-0 mt-1.5" />
                  )}
                </div>
                <p className="text-[12px] text-gray-500 mt-0.5 leading-snug">
                  {n.body}
                </p>
                <p className="text-[11px] text-gray-400 mt-1">{n.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="px-5 pt-3">
          <button
            onClick={onClose}
            className="w-full border border-gray-200 hover:bg-gray-50 text-[#0b1426] rounded-xl py-2.5 text-[13px] font-semibold transition-all"
          >
            View All Activity
          </button>
        </div>
      </div>
    </Modal>
  );
}
