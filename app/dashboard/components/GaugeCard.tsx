"use client";

export default function GaugeCard({
  value = 75,
}) {
  return (
    <div className="bg-black rounded-3xl p-6 text-white shadow-lg h-full flex flex-col justify-between relative overflow-hidden">

      {/* BACKGROUND ACCENT */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gray-800 rounded-full blur-3xl opacity-20 -mr-10 -mt-10 pointer-events-none"></div>

      <div>
        <h3 className="font-bold text-lg mb-1">Membership Target</h3>
        <p className="text-gray-400 text-xs">Gold Tier</p>
      </div>

      {/* PROGRESS BAR */}
      <div className="mt-6 mb-4">
        {/* Semi-circle Gauge Appearance using CSS or just a bar for now to keep style consistent with 'no design changes' policy - but updated context */}
        <div className="relative h-32 flex items-center justify-center">
          {/* Simple SVG Gauge for visual match */}
          <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
            <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#374151" strokeWidth="8" strokeLinecap="round" />
            <path d="M 10 50 A 40 40 0 0 1 75 14" fill="none" stroke="url(#grade)" strokeWidth="8" strokeLinecap="round" />
            <defs>
              <linearGradient id="grade" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CEFF05" />
                <stop offset="100%" stopColor="#ffffff" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute top-12 text-center">
            <span className="text-3xl font-bold">75.55%</span>
            <span className="block text-[10px] bg-white text-black px-1 rounded font-bold mx-auto w-max mt-1">+10%</span>
          </div>
        </div>


        <div className="mt-2 text-center">
          <p className="text-xs text-gray-500 mb-2">It's higher than yesterday</p>
          <div className="flex justify-between text-xs px-2">
            <div className="text-gray-400">Target <br /><span className="text-white font-bold">200 ↓</span></div>
            <div className="text-gray-400">Today <br /><span className="text-white font-bold">250 ↑</span></div>
          </div>
        </div>
      </div>

      <button className="w-full py-3 bg-white text-brand-dark font-bold rounded-xl text-sm hover:bg-brand-primary transition">
        View status
      </button>
    </div>
  );
}
