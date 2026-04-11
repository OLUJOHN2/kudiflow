import { useState } from "react";
import SplashScreen from "./pages/SplashScreen";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import OtpPage from "./pages/OtpPage";
import KycPage from "./pages/KycPage";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import MobileNav from "./components/MobileNav";
import HomePage from "./pages/HomePage";
import PaymentsPage from "./pages/PaymentsPage";
import LoansPage from "./pages/LoansPage";
import SavingsPage from "./pages/SavingsPage";
import ProfilePage from "./pages/ProfilePage";
import CardsPage from "./pages/CardsPage";
import HistoryPage from "./pages/HistoryPage";
import SupportPage from "./pages/SupportPage";
import AddRecipientPage from "./pages/AddRecipientPage";

export type Page =
  | "splash"
  | "login"
  | "register"
  | "otp"
  | "kyc"
  | "home"
  | "payments"
  | "add-recipient"
  | "loans"
  | "savings"
  | "profile"
  | "cards"
  | "history"
  | "support";

const AUTH_PAGES: Page[] = ["splash", "login", "register", "otp", "kyc"];

function App() {
  const [page, setPage] = useState<Page>("splash");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isAuth = AUTH_PAGES.includes(page);

  if (isAuth) {
    return (
      <div className="min-h-screen">
        {page === "splash" && <SplashScreen setPage={setPage} />}
        {page === "login" && <LoginPage setPage={setPage} />}
        {page === "register" && <RegisterPage setPage={setPage} />}
        {page === "otp" && <OtpPage setPage={setPage} />}
        {page === "kyc" && <KycPage setPage={setPage} />}
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#f7f9fb] overflow-hidden">
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar
        activePage={page}
        setPage={setPage}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex flex-col flex-1 lg:ml-55 overflow-hidden">
        <Topbar
          activePage={page}
          setPage={setPage}
          onMenuClick={() => setSidebarOpen(true)}
        />
        {/* Extra bottom padding on mobile for the bottom nav */}
        <main className="flex-1 overflow-y-auto p-4 pb-20 md:p-6 md:pb-24 lg:p-7 lg:pb-7">
          {page === "home" && <HomePage setPage={setPage} />}
          {page === "payments" && <PaymentsPage setPage={setPage} />}
          {page === "add-recipient" && <AddRecipientPage setPage={setPage} />}
          {page === "loans" && <LoansPage setPage={setPage} />}
          {page === "savings" && <SavingsPage setPage={setPage} />}
          {page === "profile" && <ProfilePage setPage={setPage} />}
          {page === "cards" && <CardsPage />}
          {page === "history" && <HistoryPage />}
          {page === "support" && <SupportPage setPage={setPage} />}
        </main>
      </div>

      {/* Mobile bottom nav */}
      <MobileNav activePage={page} setPage={setPage} />
    </div>
  );
}

export default App;
