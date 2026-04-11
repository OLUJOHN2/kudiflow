import { useState } from "react";
import type { Page } from "../App";
import {
  Pencil,
  MapPin,
  Mail,
  Phone,
  CheckCircle,
  Landmark,
  CreditCard,
  Lock,
  Shield,
  Monitor,
  LogOut,
  Plus,
} from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

const liqBars = [35, 50, 45, 60, 70, 85];

export default function ProfilePage({ setPage }: Props) {
  const [twoFa, setTwoFa] = useState(true);

  return (
    <div className="space-y-5 pb-8">
      {/* Header */}
      <div>
        <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-gray-400">
          Account Settings
        </p>
        <h1 className="text-[24px] md:text-[28px] font-black text-[#0b1426] tracking-tight mt-0.5">
          Your Profile
        </h1>
        <p className="text-[13px] text-gray-500 mt-1">
          Manage your personal information, security preferences, and connected
          financial institutions from one sovereign ledger.
        </p>
      </div>

      {/* Top grid: Profile info + KYC + Liquidity */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-4">
        {/* Profile info */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-start gap-4 mb-6 flex-wrap">
            <div className="relative">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-teal-400 to-blue-600 overflow-hidden flex items-center justify-center">
                <span className="text-2xl font-black text-white">AS</span>
              </div>
              <button className="absolute -bottom-1 -right-1 w-7 h-7 bg-white border border-gray-200 rounded-full flex items-center justify-center shadow-sm hover:bg-gray-50 transition-all">
                <Pencil size={12} className="text-gray-600" />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-[20px] font-black text-[#0b1426]">
                Alexander Sterling
              </h2>
              <div className="flex items-center gap-1.5 text-gray-400 text-[12.5px] mb-2">
                <MapPin size={12} /> Member since October 2021
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-[11px] font-bold bg-[#0b1426] text-white px-3 py-1 rounded-full">
                  TIER 2 VERIFIED
                </span>
                <span className="text-[11px] font-bold bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                  PERSONAL ACCOUNT
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div>
              <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
                Email Address
              </p>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
                <Mail size={13} className="text-gray-400 flex-shrink-0" />
                <p className="text-[13px] text-gray-700 truncate">
                  a.sterling@example.com
                </p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
                Phone Number
              </p>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
                <Phone size={13} className="text-gray-400 flex-shrink-0" />
                <p className="text-[13px] text-gray-700">+1 (555) 012-3456</p>
              </div>
            </div>
          </div>

          <div className="mb-5">
            <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">
              Legal Residential Address
            </p>
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2.5">
              <MapPin size={13} className="text-gray-400 flex-shrink-0" />
              <p className="text-[13px] text-gray-700">
                221B Baker St, London, NW1 6XE
              </p>
            </div>
          </div>

          <button className="text-[12.5px] font-semibold text-[#0b1426] border-b border-[#0b1426] hover:text-green-600 hover:border-green-600 transition-colors">
            Update Personal Details
          </button>
        </div>

        {/* Right: KYC + Liquidity */}
        <div className="space-y-4">
          {/* KYC */}
          <div
            className="rounded-2xl p-5"
            style={{
              background: "linear-gradient(135deg,#0b1426 0%,#112240 100%)",
            }}
          >
            <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-white/40 mb-3">
              KYC Verification
            </p>
            <p className="text-[20px] font-black text-white mb-3">
              Fully Verified
            </p>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#2ecc71] flex items-center justify-center flex-shrink-0">
                <CheckCircle size={18} className="text-white" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-white">
                  Identity & Documents
                </p>
                <p className="text-[11px] text-white/45">
                  Verified on Nov 12, 2023
                </p>
              </div>
            </div>
            <button
              onClick={() => setPage("kyc")}
              className="w-full border border-white/20 hover:bg-white/10 text-white rounded-xl py-2.5 text-[12.5px] font-bold tracking-wide uppercase transition-all"
            >
              View Limits
            </button>
          </div>

          {/* Account Liquidity */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <p className="text-[10px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-2">
              Account Liquidity
            </p>
            <p className="text-[12px] text-gray-500 mb-1">
              Total Sovereign Balance
            </p>
            <p className="text-[24px] font-black text-[#0b1426] tracking-tight mb-3">
              $142,850.00
            </p>
            <div className="flex items-end gap-1 h-10">
              {liqBars.map((h, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-sm ${i === liqBars.length - 1 ? "bg-[#2ecc71]" : i >= liqBars.length - 2 ? "bg-[#2ecc71]/60" : "bg-gray-200"}`}
                  style={{ height: `${h}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom grid: Linked Accounts + Security */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Linked Accounts */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <p className="text-[16px] font-bold text-[#0b1426]">
              Linked Accounts
            </p>
            <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-[#0b1426] hover:text-green-600 transition-colors">
              <Plus size={13} /> Link Bank
            </button>
          </div>
          <div className="space-y-3">
            {[
              {
                name: "Chase Sapphire Preferred",
                sub: "Checking ••••8829",
                icon: Landmark,
              },
              {
                name: "Apple Card",
                sub: "Titanium ••••4410",
                icon: CreditCard,
              },
            ].map(({ name, sub, icon: Icon }) => (
              <div
                key={name}
                className="flex items-center gap-3 bg-gray-50 rounded-xl p-3.5"
              >
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                  <Icon size={16} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    {name}
                  </p>
                  <p className="text-[11.5px] text-gray-400">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security Architecture */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <p className="text-[16px] font-bold text-[#0b1426] mb-4">
            Security Architecture
          </p>
          <div className="divide-y divide-gray-50">
            {/* Password */}
            <div className="flex items-center justify-between py-3 first:pt-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-red-50 flex items-center justify-center">
                  <Lock size={14} className="text-red-500" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    Account Password
                  </p>
                  <p className="text-[11.5px] text-gray-400">
                    Last changed 4 months ago
                  </p>
                </div>
              </div>
              <button className="text-[11px] font-bold tracking-wide bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1.5 rounded-lg transition-all">
                CHANGE
              </button>
            </div>

            {/* 2FA */}
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-green-50 flex items-center justify-center">
                  <Shield size={14} className="text-green-600" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    Two-Factor Auth
                  </p>
                  <p className="text-[11.5px] text-gray-400">
                    SMS & Authenticator App
                  </p>
                </div>
              </div>
              <button
                onClick={() => setTwoFa(!twoFa)}
                className={`relative w-11 h-6 rounded-full transition-all ${twoFa ? "bg-green-500" : "bg-gray-300"}`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-all ${twoFa ? "left-5" : "left-0.5"}`}
                />
              </button>
            </div>

            {/* Sessions */}
            <div className="flex items-center justify-between py-3 last:pb-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-gray-100 flex items-center justify-center">
                  <Monitor size={14} className="text-gray-600" />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0b1426]">
                    Active Sessions
                  </p>
                  <p className="text-[11.5px] text-gray-400">
                    3 devices currently signed in
                  </p>
                </div>
              </div>
              <button className="text-[12.5px] font-semibold text-[#0b1426] hover:text-green-600 transition-colors">
                Manage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Sign out */}
      <div className="flex flex-col items-center gap-3 pt-2">
        <button
          onClick={() => setPage("login")}
          className="flex items-center gap-2 border border-gray-200 hover:border-red-300 hover:bg-red-50 text-gray-600 hover:text-red-600 rounded-xl px-6 py-3 text-[13.5px] font-semibold transition-all"
        >
          <LogOut size={15} /> Sign Out of KudiFlow Ledger
        </button>
        <p className="text-[11px] text-gray-400">
          Session ID: KF-9021-X3A2 • Your data is secured with AES-256
          encryption.
        </p>
      </div>
    </div>
  );
}
