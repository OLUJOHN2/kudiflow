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
} from "lucide-react";

interface Props {
  activePage: Page;
  setActivePage: (p: Page) => void;
}

const navItems = [
  { id: "home" as Page, label: "Home", icon: Home },
  { id: "payments" as Page, label: "Payments", icon: CreditCard },
  { id: "loans" as Page, label: "Loans", icon: Landmark },
  { id: "savings" as Page, label: "Savings", icon: PiggyBank },
  { id: "profile" as Page, label: "Profile", icon: User },
];

export default function Sidebar({ activePage, setActivePage }: Props) {
  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[220px] bg-white border-r border-gray-100 flex flex-col z-50">
      {/* Logo */}
      <div className="px-5 py-[22px] border-b border-gray-100">
        <p className="font-black text-[18px] text-[#0b1426] tracking-tight leading-none">
          KUDIFLOW
        </p>
        <p className="text-[9px] font-semibold tracking-[1.5px] uppercase text-gray-400 mt-1">
          The Sovereign Ledger
        </p>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-3 flex flex-col gap-0.5">
        {navItems.map(({ id, label, icon: Icon }) => {
          const active = activePage === id;
          return (
            <button
              key={id}
              onClick={() => setActivePage(id)}
              className={`relative flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-[13.5px] font-medium w-full text-left transition-all duration-150
                ${
                  active
                    ? "bg-[#e8f8f0] text-[#27ae60] font-semibold"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
                }`}
            >
              {active && (
                <span className="absolute right-0 top-[20%] bottom-[20%] w-[3px] bg-[#2ecc71] rounded-l-sm" />
              )}
              <Icon
                size={16}
                className={active ? "text-[#27ae60]" : "text-gray-400"}
              />
              {label}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-3 pb-4 border-t border-gray-100 pt-3 flex flex-col gap-1">
        <button className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-lg py-2.5 text-[13px] font-semibold flex items-center justify-center gap-1.5 transition-all duration-150 mb-2">
          <Plus size={14} />
          Add Money
        </button>
        <button className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-all w-full">
          <HeadphonesIcon size={15} className="text-gray-400" />
          Support
        </button>
        <button className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-[13px] font-medium text-gray-500 hover:bg-gray-50 hover:text-gray-800 transition-all w-full">
          <LogOut size={15} className="text-gray-400" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
