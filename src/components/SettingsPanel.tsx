import { useState } from "react";
import Modal from "./Modal";
import {
  Moon,
  Bell,
  Globe,
  Shield,
  Smartphone,
  ChevronRight,
} from "lucide-react";

interface Props {
  open: boolean;
  onClose: () => void;
  setPage: (p: any) => void;
}

export default function SettingsPanel({ open, onClose, setPage }: Props) {
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifs, setPushNotifs] = useState(true);
  const [biometric, setBiometric] = useState(true);

  const toggles = [
    {
      label: "Dark Mode",
      sub: "Switch to dark theme",
      icon: Moon,
      val: darkMode,
      set: setDarkMode,
    },
    {
      label: "Push Notifications",
      sub: "Transaction alerts & updates",
      icon: Bell,
      val: pushNotifs,
      set: setPushNotifs,
    },
    {
      label: "Biometric Login",
      sub: "Face ID / Fingerprint unlock",
      icon: Smartphone,
      val: biometric,
      set: setBiometric,
    },
  ];

  const links = [
    {
      label: "Language & Region",
      sub: "English (Nigeria) · NGN",
      icon: Globe,
      onClick: () => {},
    },
    {
      label: "Security Settings",
      sub: "Password, 2FA, sessions",
      icon: Shield,
      onClick: () => {
        onClose();
        setPage("profile");
      },
    },
  ];

  return (
    <Modal open={open} onClose={onClose} title="Settings" width="max-w-sm">
      <div className="p-5 space-y-2 pb-6">
        {/* Toggles */}
        <p className="text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-400 px-1 pt-1">
          Preferences
        </p>
        <div className="bg-gray-50 rounded-xl divide-y divide-gray-200 overflow-hidden">
          {toggles.map(({ label, sub, icon: Icon, val, set }) => (
            <div key={label} className="flex items-center gap-3 px-4 py-3.5">
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                <Icon size={15} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-[#0b1426]">
                  {label}
                </p>
                <p className="text-[11.5px] text-gray-400">{sub}</p>
              </div>
              <button
                onClick={() => set(!val)}
                className={`relative w-10 h-5.5 rounded-full transition-all shrink-0 ${val ? "bg-green-500" : "bg-gray-300"}`}
                style={{ width: "40px", height: "22px" }}
              >
                <span
                  className={`absolute top-0.5 w-4.5 h-4.5 rounded-full bg-white shadow-sm transition-all`}
                  style={{
                    width: "18px",
                    height: "18px",
                    left: val ? "20px" : "2px",
                  }}
                />
              </button>
            </div>
          ))}
        </div>

        {/* Link rows */}
        <p className="text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-400 px-1 pt-3">
          Account
        </p>
        <div className="bg-gray-50 rounded-xl divide-y divide-gray-200 overflow-hidden">
          {links.map(({ label, sub, icon: Icon, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-gray-100 transition-all text-left"
            >
              <div className="w-8 h-8 rounded-lg bg-white border border-gray-200 flex items-center justify-center shrink-0">
                <Icon size={15} className="text-gray-600" />
              </div>
              <div className="flex-1">
                <p className="text-[13px] font-semibold text-[#0b1426]">
                  {label}
                </p>
                <p className="text-[11.5px] text-gray-400">{sub}</p>
              </div>
              <ChevronRight size={15} className="text-gray-400" />
            </button>
          ))}
        </div>

        {/* App info */}
        <div className="pt-3 text-center">
          <p className="text-[11px] text-gray-400">
            KudiFlow v2.4.1 · Sovereign Ledger Group
          </p>
        </div>
      </div>
    </Modal>
  );
}
