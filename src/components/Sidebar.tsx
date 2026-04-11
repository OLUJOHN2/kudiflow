import React, { useState } from "react";
import type { Page } from "../App";
import {
  Home,
  CreditCard,
  Landmark,
  PiggyBank,
  User,
  HeadphonesIcon,
  LogOut,
  Plus,
  Clock,
  LayoutGrid,
  X,
} from "lucide-react";
import AddMoneyModal from "./AddMoneyModal";

interface Props {
  activePage: Page;
  setPage: (p: Page) => void;
  open: boolean;
  onClose: () => void;
}

interface NavItem {
  id: Page;
  label: string;
  icon: React.ElementType;
}

const navItems: NavItem[] = [
  { id: "home", label: "Home", icon: Home },
  { id: "payments", label: "Payments", icon: CreditCard },
  { id: "loans", label: "Loans", icon: Landmark },
  { id: "savings", label: "Savings", icon: PiggyBank },
  { id: "history", label: "History", icon: Clock },
  { id: "cards", label: "My Cards", icon: LayoutGrid },
  { id: "profile", label: "Profile", icon: User },
  { id: "support", label: "Support", icon: HeadphonesIcon },
];

export default function Sidebar({ activePage, setPage, open, onClose }: Props) {
  const [showAddMoney, setShowAddMoney] = useState(false);

  const handleNav = (p: Page) => {
    setPage(p);
    onClose();
  };

  return (
    <>
      <aside
        className={`fixed left-0 top-0 bottom-0 w-[220px] bg-white border-r border-gray-100 flex flex-col z-50 transition-transform duration-200 ${open ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="px-5 py-[20px] border-b border-gray-100 flex items-center justify-between">
          <div>
            <p className="font-black text-[17px] text-[#0b1426] tracking-tight leading-none">
              KUDIFLOW
            </p>
            <p className="text-[9px] font-semibold tracking-[1.5px] uppercase text-gray-400 mt-0.5">
              The Sovereign Ledger
            </p>
          </div>
          <button
            onClick={onClose}
            className="lg:hidden text-gray-400 hover:text-gray-600"
          >
            <X size={18} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13px] font-medium w-full text-left transition-all duration-150 ${active ? "bg-[#e8f8f0] text-[#27ae60] font-semibold" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"}`}
              >
                {active && (
                  <span className="absolute right-0 top-[20%] bottom-[20%] w-[3px] bg-[#2ecc71] rounded-l-sm" />
                )}
                <Icon
                  size={15}
                  className={active ? "text-[#27ae60]" : "text-gray-400"}
                />
                {label}
              </button>
            );
          })}
        </nav>

        <div className="px-3 pb-4 border-t border-gray-100 pt-3 flex flex-col gap-1">
          <button
            onClick={() => setShowAddMoney(true)}
            className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-lg py-2.5 text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all mb-2"
          >
            <Plus size={14} /> Add Money
          </button>
          <button
            onClick={() => setPage("login")}
            className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-red-400 hover:bg-red-50 hover:text-red-600 transition-all w-full"
          >
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </aside>

      <AddMoneyModal
        open={showAddMoney}
        onClose={() => setShowAddMoney(false)}
      />
    </>
  );
}
