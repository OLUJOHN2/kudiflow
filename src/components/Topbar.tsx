import { useState } from "react";
import { Search, Bell, Settings, Menu } from "lucide-react";
import type { Page } from "../App";
import NotificationsPanel from "./NotificationsPanel";
import SettingsPanel from "./SettingsPanel";
import AddMoneyModal from "./AddMoneyModal";

const placeholders: Partial<Record<Page, string>> = {
  home: "Search transactions, bills, or people",
  payments: "Search transactions, accounts...",
  loans: "Search transactions...",
  savings: "Search accounts or goals...",
  profile: "Search...",
  cards: "Search transactions...",
  history: "Search by recipient, ID, or reference...",
  support: "Search for help, features, or security protocols...",
};

interface Props {
  activePage: Page;
  setPage: (p: Page) => void;
  onMenuClick: () => void;
}

export default function Topbar({ activePage, setPage, onMenuClick }: Props) {
  const [showNotifs, setShowNotifs] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAddMoney, setShowAddMoney] = useState(false);

  return (
    <>
      <header className="h-16 bg-white border-b border-gray-100 flex items-center px-4 md:px-7 gap-3 shrink-0 z-30 relative">
        <button
          onClick={onMenuClick}
          className="lg:hidden w-9 h-9 flex items-center justify-center text-gray-500 hover:bg-gray-50 rounded-lg"
        >
          <Menu size={18} />
        </button>

        <div className="relative flex-1 max-w-100">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
          />
          <input
            type="text"
            placeholder={placeholders[activePage] || "Search..."}
            className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-[13px] placeholder-gray-400 outline-none focus:border-[#2ecc71] focus:bg-white focus:ring-2 focus:ring-[#2ecc71]/10 transition-all"
          />
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {/* Notifications */}
          <button
            onClick={() => setShowNotifs(true)}
            className="relative w-9 h-9 rounded-lg border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-all"
          >
            <Bell size={15} />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
          </button>

          {/* Settings */}
          <button
            onClick={() => setShowSettings(true)}
            className="hidden sm:flex w-9 h-9 rounded-lg border border-gray-200 items-center justify-center text-gray-500 hover:bg-gray-50 transition-all"
          >
            <Settings size={15} />
          </button>

          {/* Send Money */}
          <button
            onClick={() => setPage("payments")}
            className="bg-[#0b1426] hover:bg-[#112240] text-white rounded-lg px-3 md:px-4 py-2 text-[12px] md:text-[13px] font-semibold transition-all whitespace-nowrap"
          >
            Send Money
          </button>

          {/* Avatar */}
          <button
            onClick={() => setPage("profile")}
            className="w-9 h-9 rounded-full bg-linear-to-br from-[#0b1426] to-[#1a3353] flex items-center justify-center text-white text-[12px] font-bold hover:ring-2 hover:ring-[#2ecc71] transition-all"
          >
            AS
          </button>
        </div>
      </header>

      <NotificationsPanel
        open={showNotifs}
        onClose={() => setShowNotifs(false)}
      />
      <SettingsPanel
        open={showSettings}
        onClose={() => setShowSettings(false)}
        setPage={setPage}
      />
      <AddMoneyModal
        open={showAddMoney}
        onClose={() => setShowAddMoney(false)}
      />
    </>
  );
}
