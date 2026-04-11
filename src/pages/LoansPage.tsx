import { useState } from 'react'
import type { Page } from '../App'
import Modal from '../components/Modal'
import { CheckCircle2 } from 'lucide-react'
import { ArrowRight, Download, Monitor, ChevronRight, Lightbulb } from 'lucide-react'

const loanHistory = [
  { id: 'KF-92841', name: 'SME Growth Capital',     date: 'Aug 12, 2023', principal: '₦2,500,000', status: 'SETTLED',   icon: Monitor,    iconBg: 'bg-green-50',  iconColor: 'text-green-600' },
  { id: 'KF-88210', name: 'Inventory Refill Loan',  date: 'May 05, 2023', principal: '₦850,000',   status: 'SETTLED',   icon: Monitor,    iconBg: 'bg-blue-50',   iconColor: 'text-blue-500'  },
  { id: 'KF-77102', name: 'Emergency Utility Credit',date: 'Jan 20, 2023', principal: '₦120,000',   status: 'SETTLED',   icon: Monitor,    iconBg: 'bg-amber-50',  iconColor: 'text-amber-500' },
]

const tenureOptions = ['Short', 'Medium', 'Long'] as const
type Tenure = typeof tenureOptions[number]

interface Props { setPage: (p: Page) => void }
export default function LoansPage({ setPage: _setPage }: Props) {
  const [loanAmount, setLoanAmount]   = useState(500000)
  const [showApply, setShowApply] = useState(false)
  const [applied, setApplied] = useState(false)
  const [tenure, setTenure]           = useState<Tenure>('Short')

  const monthlyPayment = tenure === 'Short' ? 88500 : tenure === 'Medium' ? 52000 : 34000

  return (
    <>
    <div className="space-y-5">
      {/* Top grid: Eligibility + Active loan */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">

        {/* Eligibility Banner */}
        <div
          className="rounded-2xl p-7 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0b1426 0%, #0d2340 55%, #1a3353 100%)' }}
        >
          <div className="absolute -top-10 -right-8 w-48 h-48 rounded-full bg-[#2ecc71]/10 blur-2xl pointer-events-none" />
          <p className="text-[10px] font-semibold tracking-[1.4px] uppercase text-white/45 mb-2">Eligibility Balance</p>
          <p className="text-[38px] font-black text-white tracking-tight leading-none mb-3">₦4,250,000.00</p>
          <p className="text-[13px] text-white/55 leading-relaxed mb-6 max-w-md">
            Based on your Sovereign Ledger activity, you are eligible for an immediate liquidity injection with zero collateral required.
          </p>
          <div className="flex gap-3">
            <button onClick={() => setShowApply(true)}
              className="bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-lg px-5 py-2.5 text-[13px] font-bold flex items-center gap-1.5 transition-all">
              Apply for New Loan <ArrowRight size={14} />
            </button>
            <button className="bg-white/10 hover:bg-white/18 text-white border border-white/20 rounded-lg px-5 py-2.5 text-[13px] font-semibold transition-all">
              View Offers
            </button>
          </div>
        </div>

        {/* Active Loan */}
        <div className="bg-white rounded-2xl border border-gray-100 p-5">
          <div className="flex items-center justify-between mb-1">
            <p className="text-[14px] font-bold text-[#0b1426]">Active Loan</p>
            <span className="text-[10px] font-bold tracking-wide bg-green-100 text-green-700 px-2.5 py-1 rounded-full uppercase">Repaying</span>
          </div>
          <p className="text-[12px] text-gray-400 mb-4">Business Expansion Credit</p>

          <div className="flex items-baseline gap-2 mb-1">
            <p className="text-[28px] font-black text-[#0b1426] tracking-tight">₦842,000</p>
            <p className="text-[12px] text-gray-400 font-medium">Remaining of ₦1.2M</p>
          </div>

          {/* Progress bar */}
          <div className="w-full h-2 bg-gray-100 rounded-full mb-5">
            <div className="h-full bg-[#2ecc71] rounded-full" style={{ width: '70%' }} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Next Payment</p>
              <p className="text-[13.5px] font-bold text-[#0b1426]">Oct 24, 2023</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Interest Rate</p>
              <p className="text-[13.5px] font-bold text-[#0b1426]">4.2% Fixed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom grid: Loan history + Right widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-5">

        {/* Loan History */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-5">
            <p className="text-[16px] font-bold text-[#0b1426]">Loan History</p>
            <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-green-600 hover:text-green-700 transition-colors">
              <Download size={13} />
              Export Ledger
            </button>
          </div>

          {/* Table header */}
          <div className="hidden md:grid grid-cols-[2fr_1.4fr_1.4fr_1fr] gap-3 px-2 mb-3">
            {['Description', 'Date', 'Principal', 'Status'].map(h => (
              <p key={h} className="text-[10px] font-semibold uppercase tracking-[1.2px] text-gray-400">{h}</p>
            ))}
          </div>

          <div className="divide-y divide-gray-50">
            {loanHistory.map(loan => (
              <div key={loan.id} className="flex flex-col md:grid md:grid-cols-[2fr_1.4fr_1.4fr_1fr] gap-3 items-start md:items-center px-2 py-4">
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${loan.iconBg}`}>
                    <loan.icon size={15} className={loan.iconColor} />
                  </div>
                  <div>
                    <p className="text-[13px] font-semibold text-[#0b1426]">{loan.name}</p>
                    <p className="text-[11px] text-gray-400">LID: #{loan.id}</p>
                  </div>
                </div>
                <p className="text-[12.5px] text-gray-600">{loan.date}</p>
                <p className="text-[13px] font-semibold text-[#0b1426]">{loan.principal}</p>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-green-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
                  {loan.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right widgets */}
        <div className="space-y-4">
          {/* Build sovereign credit */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center mb-3">
              <Lightbulb size={15} className="text-green-600" />
            </div>
            <p className="text-[14px] font-bold text-[#0b1426] mb-1.5">Build Your Sovereign Credit</p>
            <p className="text-[12.5px] text-gray-500 leading-relaxed mb-3">
              Frequent use of KudiFlow for payments and early loan repayments increases your eligibility by up to 25% monthly.
            </p>
            <button className="flex items-center gap-1.5 text-[12.5px] font-semibold text-green-600 hover:text-green-700 transition-colors">
              Learn about KudiScore <ChevronRight size={14} />
            </button>
          </div>

          {/* Liquidity Planner */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <p className="text-[14px] font-bold text-[#0b1426] mb-4">Liquidity Planner</p>

            {/* Slider */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <p className="text-[10.5px] font-semibold uppercase tracking-wide text-gray-400">Amount Needed</p>
                <p className="text-[13px] font-bold text-[#0b1426]">₦{loanAmount.toLocaleString()}</p>
              </div>
              <input
                type="range"
                min={50000}
                max={4250000}
                step={50000}
                value={loanAmount}
                onChange={e => setLoanAmount(+e.target.value)}
                className="w-full accent-green-500"
              />
            </div>

            {/* Tenure */}
            <div className="mb-4">
              <p className="text-[10.5px] font-semibold uppercase tracking-wide text-gray-400 mb-2">Tenure</p>
              <div className="flex gap-2">
                {tenureOptions.map(t => (
                  <button
                    key={t}
                    onClick={() => setTenure(t)}
                    className={`flex-1 py-1.5 rounded-lg text-[12px] font-semibold border transition-all ${
                      tenure === t
                        ? 'bg-[#0b1426] text-white border-[#0b1426]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Est monthly */}
            <div className="flex items-center justify-between bg-gray-50 rounded-xl p-3">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400">Est. Monthly</p>
                <p className="text-[20px] font-black text-[#0b1426] tracking-tight mt-0.5">₦{monthlyPayment.toLocaleString()}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#0b1426] flex items-center justify-center">
                <Monitor size={16} className="text-white" />
              </div>
            </div>
          </div>

          {/* Enterprise Loans Banner */}
          <div
            className="rounded-2xl p-5 relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #0b1426 0%, #1a3353 100%)' }}
          >
            <div className="flex justify-center mb-3">
              <div className="flex -space-x-3">
                <div className="w-12 h-16 rounded-t-full bg-gradient-to-b from-amber-300 to-amber-500 flex items-end justify-center pb-1">
                  <div className="w-6 h-6 rounded-full bg-amber-200" />
                </div>
                <div className="w-12 h-16 rounded-t-full bg-gradient-to-b from-blue-300 to-blue-500 flex items-end justify-center pb-1">
                  <div className="w-6 h-6 rounded-full bg-blue-200" />
                </div>
              </div>
            </div>
            <p className="text-[14px] font-bold text-white text-center">New: Enterprise Loans</p>
            <p className="text-[11.5px] text-white/50 text-center mt-1">For established businesses over 2 years.</p>
          </div>
        </div>
      </div>
    </div>

      <Modal open={showApply} onClose={() => { setShowApply(false); setApplied(false) }} title={applied ? undefined : 'Apply for Loan'} width="max-w-sm">
        {!applied ? (
          <div className="p-6 space-y-4">
            <p className="text-[13px] text-gray-500">Eligible for up to <span className="font-bold text-[#0b1426]">&#8358;4,250,000</span> with zero collateral.</p>
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">Loan Amount</label>
              <p className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[16px] font-black text-[#0b1426]">&#8358;{loanAmount.toLocaleString()}</p>
            </div>
            <div>
              <label className="block text-[10.5px] font-bold tracking-[1.2px] uppercase text-gray-400 mb-1.5">Purpose</label>
              <select className="w-full px-4 py-3 border border-gray-200 rounded-xl text-[13.5px] text-gray-700 outline-none focus:border-[#0b1426] transition-all bg-white">
                <option>Business Expansion</option>
                <option>Inventory</option>
                <option>Equipment</option>
                <option>Working Capital</option>
              </select>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-[12.5px] space-y-1.5">
              <div className="flex justify-between"><span className="text-gray-500">Interest Rate</span><span className="font-semibold">4.2% Fixed</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Est. Monthly</span><span className="font-semibold">&#8358;{monthlyPayment.toLocaleString()}</span></div>
              <div className="flex justify-between"><span className="text-gray-500">Tenure</span><span className="font-semibold">{tenure}</span></div>
            </div>
            <button onClick={() => setApplied(true)} className="w-full bg-[#2ecc71] hover:bg-[#27ae60] text-white rounded-xl py-3.5 font-bold text-[13.5px] transition-all">
              Submit Application
            </button>
          </div>
        ) : (
          <div className="p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
              <CheckCircle2 size={32} className="text-green-500" />
            </div>
            <h3 className="text-[20px] font-black text-[#0b1426] mb-2">Application Submitted!</h3>
            <p className="text-[13.5px] text-gray-500 mb-6">Under review. You'll be notified within 5 minutes.</p>
            <button onClick={() => { setShowApply(false); setApplied(false) }} className="w-full bg-[#0b1426] hover:bg-[#112240] text-white rounded-xl py-3 font-bold text-[13.5px] transition-all">
              Back to Loans
            </button>
          </div>
        )}
      </Modal>
    </>
  )
}