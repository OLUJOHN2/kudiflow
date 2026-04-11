import { useState } from "react";
import type { Page } from "../App";
import { User, Mail, Phone } from "lucide-react";

interface Props {
  setPage: (p: Page) => void;
}

export default function RegisterPage({ setPage }: Props) {
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [loading, setLoading] = useState(false);

  const set =
    (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setPage("otp");
    }, 900);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#f7f9fb]">
      {/* Left panel */}
      <div className="lg:flex-1 bg-[#f7f9fb] flex flex-col justify-between px-8 md:px-14 py-10 lg:py-16">
        <div>
          <p className="text-[13px] font-black text-[#0b1426] tracking-tight">
            KUDIFLOW
          </p>
          <p className="text-[9px] tracking-[2px] uppercase text-gray-400 font-medium mt-0.5">
            The Sovereign Ledger
          </p>
        </div>

        <div className="my-12 lg:my-0">
          <h1 className="text-[36px] md:text-[48px] font-black text-[#0b1426] leading-tight mb-5">
            Architecture for
            <br />
            your{" "}
            <span className="italic text-[#27ae60]">
              financial
              <br />
              legacy.
            </span>
          </h1>
          <p className="text-[14px] text-gray-500 leading-relaxed max-w-sm mb-8">
            Experience a sanctuary of precision. KudiFlow bridges institutional
            security with the effortless flow of modern design. Join the
            collective of sovereign wealth managers.
          </p>
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {[
                "from-pink-400 to-red-400",
                "from-blue-400 to-indigo-500",
                "from-amber-400 to-orange-500",
              ].map((g, i) => (
                <div
                  key={i}
                  className={`w-9 h-9 rounded-full bg-gradient-to-br ${g} border-2 border-white`}
                />
              ))}
            </div>
            <div>
              <p className="text-[13px] font-bold text-[#0b1426]">
                Join 50k+ ledgers
              </p>
              <p className="text-[12px] text-gray-500">
                Managing assets with KudiFlow
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-6">
          {["Precision", "Security", "Sovereignty"].map((t) => (
            <p
              key={t}
              className="text-[10px] tracking-[1.8px] uppercase text-gray-400 font-semibold"
            >
              {t}
            </p>
          ))}
        </div>
      </div>

      {/* Right panel */}
      <div className="lg:w-[500px] bg-white border-l border-gray-100 flex flex-col justify-between px-8 md:px-12 py-10 lg:py-16">
        <div>
          <h2 className="text-[26px] font-black text-[#0b1426] mb-1">
            Create an Account
          </h2>
          <p className="text-[13.5px] text-gray-500 mb-8">
            Begin your journey toward architectural wealth management.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {[
              {
                key: "name",
                label: "Full Name",
                icon: User,
                placeholder: "Alexander Sterling",
                type: "text",
              },
              {
                key: "email",
                label: "Email Address",
                icon: Mail,
                placeholder: "alex@sovereign.com",
                type: "email",
              },
              {
                key: "phone",
                label: "Phone Number",
                icon: Phone,
                placeholder: "+1 (555) 000-0000",
                type: "tel",
              },
            ].map(({ key, label, icon: Icon, placeholder, type }) => (
              <div key={key}>
                <label className="block text-[10.5px] font-bold tracking-[1.3px] uppercase text-gray-500 mb-1.5">
                  {label}
                </label>
                <div className="relative">
                  <Icon
                    size={15}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type={type}
                    value={form[key as keyof typeof form]}
                    onChange={set(key as keyof typeof form)}
                    placeholder={placeholder}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-[13.5px] text-gray-800 placeholder-gray-400 outline-none focus:border-[#0b1426] focus:ring-2 focus:ring-[#0b1426]/10 transition-all bg-gray-50 focus:bg-white"
                  />
                </div>
              </div>
            ))}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3.5 font-bold text-[14px] transition-all active:scale-[0.98] disabled:opacity-70 mt-1"
            >
              {loading ? "Creating..." : "Create My Ledger"}
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-gray-100" />
            <p className="text-[10.5px] tracking-[1.5px] text-gray-400 uppercase">
              Or securely connect with
            </p>
            <div className="flex-1 h-px bg-gray-100" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "GOOGLE", icon: "🔴" },
              { label: "APPLE", icon: "🍎" },
            ].map(({ label, icon }) => (
              <button
                key={label}
                className="flex items-center justify-center gap-2 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-[12px] font-bold text-gray-700 hover:bg-gray-100 tracking-wide transition-all"
              >
                <span>{icon}</span> {label}
              </button>
            ))}
          </div>

          <p className="text-center text-[13px] text-gray-500 mt-5">
            Already have a ledger?{" "}
            <button
              onClick={() => setPage("login")}
              className="font-bold text-[#27ae60] hover:underline"
            >
              Sign in here
            </button>
          </p>
        </div>

        <p className="text-[10px] text-gray-400 text-center mt-8">
          By creating a ledger, you agree to the KudiFlow Institutional Terms
          and Sovereign Privacy Protocol.
        </p>
      </div>
    </div>
  );
}
