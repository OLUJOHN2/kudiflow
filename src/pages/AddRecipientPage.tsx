import { useState } from "react";
import { ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import type { Page } from "../App";

interface Props {
  setPage: (p: Page) => void;
}

export default function AddRecipientPage({ setPage }: Props) {
  const [step, setStep] = useState<"details" | "verify" | "success">("details");
  const [name, setName] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountType, setAccountType] = useState("Savings");
  const [error, setError] = useState("");

  const handleNext = () => {
    if (!name.trim()) {
      setError("Please enter recipient name");
      return;
    }
    if (!bankName.trim()) {
      setError("Please select a bank");
      return;
    }
    if (!accountNumber.trim() || accountNumber.length < 10) {
      setError("Please enter a valid account number");
      return;
    }
    setError("");
    setStep("verify");
  };

  const handleVerify = () => {
    setStep("success");
  };

  const handleDone = () => {
    setPage("payments");
  };

  const banks = [
    "Global Ledger",
    "Chase Bank",
    "Zion Bank",
    "First Bank",
    "Access Bank",
    "Zenith Bank",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f7f9fb] to-white">
      {/* Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-2xl mx-auto px-4 py-4 md:px-6 md:py-6 flex items-center gap-3">
          <button
            onClick={() => setPage("payments")}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft size={20} className="text-gray-600" />
          </button>
          <div>
            <h1 className="text-[24px] md:text-[28px] font-black text-[#0b1426] tracking-tight">
              Add New Recipient
            </h1>
            <p className="text-[12px] md:text-[13px] text-gray-400 mt-0.5">
              {step === "details"
                ? "Step 1 of 2: Enter recipient details"
                : step === "verify"
                ? "Step 2 of 2: Verify information"
                : "Recipient added successfully"}
            </p>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-2xl mx-auto px-4 py-8 md:px-6 md:py-10">
        {step === "details" && (
          <div className="space-y-6">
            {/* Recipient Name */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-3">
                Recipient Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] text-[#0b1426] placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all"
              />
              <p className="text-[11px] text-gray-400 mt-2">
                This is how the recipient's name will appear on transaction records.
              </p>
            </div>

            {/* Bank Selection */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-3">
                Select Bank
              </label>
              <select
                value={bankName}
                onChange={(e) => {
                  setBankName(e.target.value);
                  setError("");
                }}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] text-[#0b1426] outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all bg-white"
              >
                <option value="">Choose a bank...</option>
                {banks.map((bank) => (
                  <option key={bank} value={bank}>
                    {bank}
                  </option>
                ))}
              </select>
            </div>

            {/* Account Type */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-3">
                Account Type
              </label>
              <div className="flex gap-3">
                {["Savings", "Checking", "Money Market"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setAccountType(type)}
                    className={`flex-1 px-4 py-2.5 rounded-lg border transition-all text-[13px] font-semibold ${
                      accountType === type
                        ? "bg-green-50 border-green-400 text-green-700"
                        : "bg-white border-gray-200 text-gray-600 hover:border-gray-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Account Number */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-3">
                Account Number
              </label>
              <input
                type="text"
                value={accountNumber}
                onChange={(e) => {
                  setAccountNumber(e.target.value.replace(/\D/g, ""));
                  setError("");
                }}
                placeholder="e.g. 1234567890"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[14px] text-[#0b1426] placeholder-gray-400 outline-none focus:border-green-400 focus:ring-2 focus:ring-green-400/10 transition-all"
              />
              <p className="text-[11px] text-gray-400 mt-2">
                Enter the 10-digit account number (numbers only).
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                <AlertCircle size={18} className="text-red-500 shrink-0" />
                <p className="text-[13px] text-red-600">{error}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setPage("payments")}
                className="flex-1 px-4 py-3.5 border border-gray-200 rounded-xl text-[13.5px] font-bold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Cancel
              </button>
              <button
                onClick={handleNext}
                className="flex-1 px-4 py-3.5 bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-xl text-[13.5px] font-bold transition-all active:scale-[0.98]"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {step === "verify" && (
          <div className="space-y-6">
            {/* Verification Details */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-4">
              <p className="text-[13px] text-gray-600">
                Please verify the recipient details before confirming:
              </p>

              <div className="space-y-3 bg-gray-50 rounded-xl p-4">
                <div className="flex justify-between items-start">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-gray-400">
                    Name
                  </span>
                  <span className="text-[13.5px] font-bold text-[#0b1426] text-right">
                    {name}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex justify-between items-start">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-gray-400">
                    Bank
                  </span>
                  <span className="text-[13.5px] font-bold text-[#0b1426] text-right">
                    {bankName}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex justify-between items-start">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-gray-400">
                    Account Type
                  </span>
                  <span className="text-[13.5px] font-bold text-[#0b1426] text-right">
                    {accountType}
                  </span>
                </div>
                <div className="h-px bg-gray-200" />
                <div className="flex justify-between items-start">
                  <span className="text-[12px] font-semibold uppercase tracking-wide text-gray-400">
                    Account Number
                  </span>
                  <span className="text-[13.5px] font-bold text-[#0b1426] text-right">
                    ••••{accountNumber.slice(-4)}
                  </span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-[12px] text-blue-700">
                  ℹ️ We'll verify this account in real-time. Please ensure all details
                  are accurate.
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => setStep("details")}
                className="flex-1 px-4 py-3.5 border border-gray-200 rounded-xl text-[13.5px] font-bold text-gray-700 hover:bg-gray-50 transition-all"
              >
                Back
              </button>
              <button
                onClick={handleVerify}
                className="flex-1 px-4 py-3.5 bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-xl text-[13.5px] font-bold transition-all active:scale-[0.98]"
              >
                Confirm & Save
              </button>
            </div>
          </div>
        )}

        {step === "success" && (
          <div className="space-y-8 py-12">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 size={48} className="text-green-500" />
              </div>
            </div>

            {/* Success Message */}
            <div className="text-center">
              <h2 className="text-[28px] font-black text-[#0b1426] mb-2">
                Recipient Added!
              </h2>
              <p className="text-[14px] text-gray-500 mb-1">
                {name} has been saved to your recipient list.
              </p>
              <p className="text-[12px] text-gray-400">
                You can now send money to this recipient anytime.
              </p>
            </div>

            {/* Details Summary */}
            <div className="bg-white rounded-2xl border border-gray-100 p-6 space-y-3">
              <div className="flex justify-between">
                <span className="text-[12px] text-gray-400 uppercase tracking-wide">
                  Recipient Name
                </span>
                <span className="text-[13.5px] font-semibold text-[#0b1426]">
                  {name}
                </span>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex justify-between">
                <span className="text-[12px] text-gray-400 uppercase tracking-wide">
                  Bank
                </span>
                <span className="text-[13.5px] font-semibold text-[#0b1426]">
                  {bankName}
                </span>
              </div>
              <div className="h-px bg-gray-100" />
              <div className="flex justify-between">
                <span className="text-[12px] text-gray-400 uppercase tracking-wide">
                  Account Number
                </span>
                <span className="text-[13.5px] font-semibold text-[#0b1426]">
                  ••••{accountNumber.slice(-4)}
                </span>
              </div>
            </div>

            {/* Continue Button */}
            <button
              onClick={handleDone}
              className="w-full px-6 py-4 bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl text-[13.5px] font-bold transition-all active:scale-[0.98]"
            >
              Back to Payments
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
