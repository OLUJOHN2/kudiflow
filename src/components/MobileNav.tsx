import type { Page } from "../App";
import { Home, CreditCard, Landmark, PiggyBank, User } from "lucide-react";

interface Props {
  activePage: Page;
  setPage: (p: Page) => void;
}

const items = [
  { id: "home" as Page, label: "Home", icon: Home },
  { id: "payments" as Page, label: "Pay", icon: CreditCard },
  { id: "loans" as Page, label: "Loans", icon: Landmark },
  { id: "savings" as Page, label: "Savings", icon: PiggyBank },
  { id: "profile" as Page, label: "Profile", icon: User },
];

export default function MobileNav({ activePage, setPage }: Props) {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 z-50 flex">
      {items.map(({ id, label, icon: Icon }) => {
        const active = activePage === id;
        return (
          <button
            key={id}
            onClick={() => setPage(id)}
            className={`flex-1 flex flex-col items-center gap-1 py-2.5 transition-all ${active ? "text-[#27ae60]" : "text-gray-400"}`}
          >
            <Icon size={20} />
            <span className="text-[10px] font-semibold">{label}</span>
          </button>
        );
      })}
    </nav>
  );
}
