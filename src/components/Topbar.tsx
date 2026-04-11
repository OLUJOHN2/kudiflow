import { Search, Bell, Settings } from "lucide-react";
import type { Page } from "../App";

const searchPlaceholders: Record<Page, string> = {
  home: "Search transactions, bills, or people",
  payments: "Search transactions, accounts...",
  loans: "Search transactions...",
  savings: "Search accounts or goals...",
  profile: "Search...",
};

interface Props {
  activePage: Page;
  setActivePage: (p: Page) => void;
}

export default function Topbar({ activePage, setActivePage }: Props) {
  return (
    <header className="h-16 bg-white border-b border-gray-100 flex items-center px-7 gap-3 shrink-0">
      {/* Search */}
      <div className="relative flex-1 max-w-[400px]">
        <Search
          size={14}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
        />
        <input
          type="text"
          placeholder={searchPlaceholders[activePage]}
          className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[13px] text-gray-700 placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:bg-white focus:ring-2 focus:ring-[#2ecc71]/10 transition-all"
        />
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2 ml-auto">
        {/* Bell */}
        <button className="relative w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-all">
          <Bell size={15} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
        </button>

        {/* Settings */}
        <button className="w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-all">
          <Settings size={15} />
        </button>

        {/* Send Money */}
        <button
          onClick={() => setActivePage("payments")}
          className="bg-[#0b1426] hover:bg-[#112240] text-white rounded-lg px-4 py-2 text-[13px] font-semibold transition-all"
        >
          Send Money
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#0b1426] to-[#1a3353] flex items-center justify-center text-white text-[12px] font-bold cursor-pointer">
          JO
        </div>
      </div>
    </header>
  );
}
