import React, { useState } from 'react';

interface CalculatorTabProps {
  onOpenAI: (customPrompt?: string) => void;
}

export const CalculatorTab: React.FC<CalculatorTabProps> = ({ onOpenAI }) => {
  const [monthlyIncome, setMonthlyIncome] = useState(8000);
  const [cashCpf, setCashCpf] = useState(120000);
  const [loanType, setLoanType] = useState<'hdb' | 'bank'>('hdb');
  const [tenureYears, setTenureYears] = useState(25);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Interest rates
  const interestRate = loanType === 'hdb' ? 0.026 : 0.04;
  const ltvMax = 0.75; // 75% LTV for both HDB and Bank under current MAS rules
  const msrLimit = 0.30; // 30% MSR limit

  // Maximum monthly installment allowed under MSR
  const maxMonthlyInstallment = Math.round(monthlyIncome * msrLimit);

  // Calculate maximum loan based on MSR and tenure (annuity formula PV = PMT * (1 - (1+r)^-n) / r)
  const monthlyRate = interestRate / 12;
  const totalMonths = tenureYears * 12;
  const maxLoan = Math.round(
    maxMonthlyInstallment * ((1 - Math.pow(1 + monthlyRate, -totalMonths)) / monthlyRate)
  );

  // Max purchase price supported by loan + cash/CPF (subject to 75% LTV cap)
  const maxPurchasePriceByLtv = Math.round(maxLoan / ltvMax);
  const maxPurchasePriceByCash = Math.round(cashCpf / (1 - ltvMax));
  const estimatedMaxPurchasePrice = Math.min(maxPurchasePriceByLtv, maxPurchasePriceByCash + maxLoan);

  const minCashDownpayment = Math.round(
    loanType === 'bank' ? estimatedMaxPurchasePrice * 0.05 : 0
  );

  const handleSave = () => {
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 2500);
  };

  const handleConsultAI = () => {
    const prompt = `I have a combined monthly income of $${monthlyIncome.toLocaleString()} and $${cashCpf.toLocaleString()} in Cash & CPF OA. With a ${tenureYears}-year ${
      loanType === 'hdb' ? 'HDB Concessionary' : 'Bank'
    } loan, what are my best HDB flat type options and mature vs non-mature estate recommendations in Singapore?`;
    onOpenAI(prompt);
  };

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <section className="space-y-1">
        <h2 className="text-2xl md:text-3xl font-bold text-primary tracking-tight">
          Affordability Calculator
        </h2>
        <p className="text-xs md:text-sm text-on-surface-variant">
          Plan your mortgage with official Singapore HDB MSR (30%) & MAS loan regulations.
        </p>
      </section>

      {/* Inputs Section */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Income Card */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-xs border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">account_balance_wallet</span>
              Combined Monthly Household Income
            </label>
            <span className="font-mono text-sm font-extrabold text-primary">
              ${monthlyIncome.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min="2500"
            max="25000"
            step="500"
            value={monthlyIncome}
            onChange={(e) => setMonthlyIncome(Number(e.target.value))}
            className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between font-mono text-[11px] text-outline">
            <span>$2.5k/mo</span>
            <span>$15k/mo</span>
            <span>$25k/mo</span>
          </div>
        </div>

        {/* Cash & CPF Card */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-xs border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">savings</span>
              Available Cash & CPF OA Savings
            </label>
            <span className="font-mono text-sm font-extrabold text-primary">
              ${cashCpf.toLocaleString()}
            </span>
          </div>
          <input
            type="range"
            min="20000"
            max="400000"
            step="10000"
            value={cashCpf}
            onChange={(e) => setCashCpf(Number(e.target.value))}
            className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between font-mono text-[11px] text-outline">
            <span>$20k</span>
            <span>$200k</span>
            <span>$400k</span>
          </div>
        </div>

        {/* Loan Type Selector */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-xs border border-outline-variant/30 space-y-3">
          <label className="text-xs font-bold text-primary flex items-center gap-1.5">
            <span className="material-symbols-outlined text-[18px]">real_estate_agent</span>
            Loan Scheme
          </label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => setLoanType('hdb')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                loanType === 'hdb'
                  ? 'bg-primary-container/20 border-primary text-primary font-bold shadow-xs'
                  : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant'
              }`}
            >
              <div className="text-xs font-bold">HDB Housing Loan</div>
              <div className="font-mono text-[11px] mt-0.5">2.60% p.a. • Up to 75% LTV</div>
            </button>

            <button
              onClick={() => setLoanType('bank')}
              className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                loanType === 'bank'
                  ? 'bg-primary-container/20 border-primary text-primary font-bold shadow-xs'
                  : 'bg-surface-container-low border-outline-variant/40 text-on-surface-variant'
              }`}
            >
              <div className="text-xs font-bold">Bank Commercial Loan</div>
              <div className="font-mono text-[11px] mt-0.5">4.00% p.a. • 5% Min Cash</div>
            </button>
          </div>
        </div>

        {/* Loan Tenure */}
        <div className="bg-surface-container-lowest p-5 rounded-2xl shadow-xs border border-outline-variant/30 space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-primary flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[18px]">schedule</span>
              Loan Tenure
            </label>
            <span className="font-mono text-sm font-extrabold text-primary">
              {tenureYears} Years
            </span>
          </div>
          <input
            type="range"
            min="10"
            max="30"
            step="1"
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="w-full h-2 bg-surface-variant rounded-lg appearance-none cursor-pointer accent-primary"
          />
          <div className="flex justify-between font-mono text-[11px] text-outline">
            <span>10 yrs</span>
            <span>20 yrs</span>
            <span>30 yrs (Max)</span>
          </div>
        </div>
      </section>

      {/* AI Insight Evaluation Card */}
      <section className="glass-panel border-l-4 border-secondary-container rounded-2xl p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary-container">psychology</span>
            <h3 className="font-bold text-base text-on-surface">AI Affordability Evaluation</h3>
          </div>
          <span className="font-mono text-[11px] font-bold text-secondary bg-secondary-container/20 px-2 py-0.5 rounded">
            MSR 30% Compliant
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-surface-container-low p-3.5 rounded-xl">
            <div className="text-[11px] text-on-surface-variant font-medium">Est. Max Flat Price</div>
            <div className="text-xl md:text-2xl font-extrabold text-primary font-mono mt-0.5">
              ${estimatedMaxPurchasePrice.toLocaleString()}
            </div>
          </div>

          <div className="bg-surface-container-low p-3.5 rounded-xl">
            <div className="text-[11px] text-on-surface-variant font-medium">Est. Monthly Installment</div>
            <div className="text-xl md:text-2xl font-extrabold text-secondary font-mono mt-0.5">
              ${maxMonthlyInstallment.toLocaleString()}
            </div>
          </div>

          <div className="bg-surface-container-low p-3.5 rounded-xl">
            <div className="text-[11px] text-on-surface-variant font-medium">Est. Max Loan Amount</div>
            <div className="text-xl md:text-2xl font-extrabold text-on-surface font-mono mt-0.5">
              ${maxLoan.toLocaleString()}
            </div>
          </div>

          <div className="bg-surface-container-low p-3.5 rounded-xl">
            <div className="text-[11px] text-on-surface-variant font-medium">Min. Cash Required</div>
            <div className="text-xl md:text-2xl font-extrabold text-on-surface font-mono mt-0.5">
              ${minCashDownpayment.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <button
            onClick={handleConsultAI}
            className="flex-1 bg-primary text-on-primary font-semibold text-xs py-3 px-4 rounded-xl flex items-center justify-center gap-2 hover:bg-primary/90 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
            Ask AI Advisor for Estate Breakdown
          </button>
          <button
            onClick={handleSave}
            className="bg-surface-container-highest text-on-surface font-semibold text-xs py-3 px-4 rounded-xl border border-outline-variant/40 hover:bg-surface-variant transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">bookmark</span>
            {saveSuccess ? 'Saved to Profile! ✓' : 'Save Calculation'}
          </button>
        </div>
      </section>

      {/* Based on your budget: recommendations cards */}
      <section className="space-y-3">
        <h3 className="font-bold text-base text-on-surface">Based on Your Budget</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-lowest p-4 rounded-xl border border-primary/40 shadow-xs relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-sm text-primary">4-Room Non-Mature</span>
              <span className="bg-secondary-container text-on-secondary-container font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                Comfortable Match
              </span>
            </div>
            <p className="text-lg font-extrabold text-on-surface font-mono">$480k - $580k</p>
            <p className="text-xs text-on-surface-variant mt-1">
              e.g. Sengkang, Punggol, Woodlands. Leaves comfortable CPF buffer every month.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-sm text-primary">3-Room Mature</span>
              <span className="bg-primary-container text-on-primary-container font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                High Demand
              </span>
            </div>
            <p className="text-lg font-extrabold text-on-surface font-mono">$420k - $520k</p>
            <p className="text-xs text-on-surface-variant mt-1">
              e.g. Ang Mo Kio, Queenstown, Toa Payoh. Great city connectivity with lower quantum.
            </p>
          </div>

          <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/30 shadow-xs opacity-90">
            <div className="flex justify-between items-start mb-2">
              <span className="font-bold text-sm text-primary">5-Room Mature</span>
              <span className="bg-surface-variant text-on-surface-variant font-mono text-[10px] font-bold px-2 py-0.5 rounded">
                Stretch Budget
              </span>
            </div>
            <p className="text-lg font-extrabold text-on-surface font-mono">$750k - $950k</p>
            <p className="text-xs text-on-surface-variant mt-1">
              e.g. Bishan, Kallang. Requires higher cash reserves and maximizes MSR ceiling.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
