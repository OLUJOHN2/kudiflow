import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import HomePage from "./pages/HomePage";
import PaymentsPage from "./pages/PaymentsPage";
import LoansPage from "./pages/LoansPage";
import SavingsPage from "./pages/SavingsPage";

export type Page = "home" | "payments" | "loans" | "savings" | "profile";

function App() {
  const [activePage, setActivePage] = useState<Page>("home");

  const renderPage = () => {
    switch (activePage) {
      case "home":
        return <HomePage setActivePage={setActivePage} />;
      case "payments":
        return <PaymentsPage />;
      case "loans":
        return <LoansPage />;
      case "savings":
        return <SavingsPage />;
      default:
        return <HomePage setActivePage={setActivePage} />;
    }
  };

  return (
    <div className="flex h-screen bg-[#f7f9fb] overflow-hidden">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <div className="flex flex-col flex-1 ml-55 overflow-hidden">
        <Topbar activePage={activePage} setActivePage={setActivePage} />
        <main className="flex-1 overflow-y-auto p-7">{renderPage()}</main>
      </div>
    </div>
  );
}

export default App;
