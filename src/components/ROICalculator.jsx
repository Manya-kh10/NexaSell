import React, { useState } from 'react';

const ROICalculator = () => {
  const [leads, setLeads] = useState(500);
  const [rate, setRate] = useState(5);
  const [dealValue, setDealValue] = useState(1000);
  
  const [calculated, setCalculated] = useState(true);
  const [currentRev, setCurrentRev] = useState(25000);
  const [projectedRev, setProjectedRev] = useState(150000);
  const [difference, setDifference] = useState(125000);

  const handleCalculate = () => {
    const l = parseFloat(leads) || 0;
    const r = parseFloat(rate) || 0;
    const d = parseFloat(dealValue) || 0;

    const current = l * (r / 100) * d;
    const projected = l * ((r + 25) / 100) * d;
    const diff = projected - current;

    setCurrentRev(current);
    setProjectedRev(projected);
    setDifference(diff);
    setCalculated(true);
  };

  return (
    <section id="roi-calculator" className="px-6 md:px-12 py-24 bg-surface-container-low/40 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Architectural Value Pitch */}
        <div className="lg:col-span-5 text-left reveal-on-scroll">
          <p className="font-label-sm text-primary uppercase tracking-[0.2em] mb-3 font-bold text-xs">
            Estimator
          </p>
          <h2 className="font-plus text-on-surface font-bold text-3xl md:text-5xl leading-tight mb-6 tracking-tight">
            Calculate Your <br />
            <span className="ai-gradient-text">AI Sales Impact</span>
          </h2>
          <p className="font-body-md text-on-surface-variant text-sm md:text-base leading-relaxed mb-8">
            See the direct financial returns of automating your lead validation, WhatsApp nurtures, and calendar bookings. Our models average a 25% absolute conversion increase.
          </p>
        </div>

        {/* Right Column: Premium Calculator Glass Card */}
        <div className="lg:col-span-7 reveal-on-scroll delay-200">
          <div className="w-full max-w-xl mx-auto lg:ml-auto bg-surface-container/70 backdrop-blur-xl border border-outline-variant/30 p-8 md:p-10 rounded-3xl shadow-2xl relative">
            <div className="space-y-6 mb-8">
              <div>
                <label className="font-plus block mb-2 text-xs uppercase tracking-wider text-on-surface-variant font-bold">Monthly Leads</label>
                <input 
                  className="w-full bg-[#071012] border border-outline-variant/30 rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 font-plus text-base font-medium" 
                  id="leads-input" 
                  type="number" 
                  value={leads}
                  onChange={(e) => setLeads(e.target.value)}
                />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="font-plus block mb-2 text-xs uppercase tracking-wider text-on-surface-variant font-bold">Conv Rate %</label>
                  <input 
                    className="w-full bg-[#071012] border border-outline-variant/30 rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 font-plus text-base font-medium" 
                    id="conv-input" 
                    type="number" 
                    value={rate}
                    onChange={(e) => setRate(e.target.value)}
                  />
                </div>
                <div>
                  <label className="font-plus block mb-2 text-xs uppercase tracking-wider text-on-surface-variant font-bold">Avg. Deal Value ($)</label>
                  <input 
                    className="w-full bg-[#071012] border border-outline-variant/30 rounded-xl p-4 text-on-surface focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all duration-300 font-plus text-base font-medium" 
                    id="deal-input" 
                    type="number" 
                    value={dealValue}
                    onChange={(e) => setDealValue(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Calculate Button */}
            <button
              onClick={handleCalculate}
              className="w-full mb-8 bg-primary-container text-on-primary-container py-4 rounded-xl font-label-md glow-button font-bold tracking-wider hover:scale-[1.02] transition-transform duration-300"
            >
              Calculate ROI
            </button>

            {/* Results Panel */}
            {calculated && (
              <div className="space-y-6 animate-reveal-up">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div className="bg-[#071012] p-4 rounded-xl border border-outline-variant/10">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1 font-bold">Current Monthly Revenue</p>
                    <p className="text-xl font-bold text-on-surface font-plus">${Math.round(currentRev).toLocaleString()}</p>
                  </div>
                  <div className="bg-[#071012] p-4 rounded-xl border border-outline-variant/10">
                    <p className="text-[10px] text-on-surface-variant uppercase tracking-wider mb-1 font-bold">Projected Revenue</p>
                    <p className="text-xl font-bold text-primary font-plus">${Math.round(projectedRev).toLocaleString()}</p>
                  </div>
                </div>

                <div className="bg-primary/5 rounded-2xl p-6 border border-primary/20 text-center">
                  <p className="font-plus uppercase tracking-widest mb-1 text-primary font-bold text-xs">
                    Estimated Net Growth
                  </p>
                  <p className="font-plus text-emerald-400 font-bold text-4xl" id="roi-result">
                    +${Math.round(difference).toLocaleString()}
                  </p>
                  <p className="text-xs text-on-surface-variant mt-2">
                    Annualized Impact: <span className="text-emerald-400 font-bold font-plus">+${Math.round(difference * 12).toLocaleString()}</span>
                  </p>
                </div>

                <button
                  onClick={() => {
                    window.dispatchEvent(new CustomEvent('open-chat-roi', {
                      detail: { leads, rate, dealValue, difference }
                    }));
                  }}
                  className="w-full bg-[#182123] hover:bg-surface-variant/40 text-primary border border-primary/30 py-3.5 rounded-xl font-label-md font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 hover:scale-[1.01]"
                >
                  <span className="material-symbols-outlined text-lg">forum</span>
                  Discuss these results with an Agent
                </button>
              </div>
            )}
          </div>
        </div>

      </div>
    </section>
  );
};

export default ROICalculator;
