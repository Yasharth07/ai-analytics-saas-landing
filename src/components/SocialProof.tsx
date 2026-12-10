import React from 'react';
import { TrendingUp, Users, Zap, Globe } from 'lucide-react';

export default function SocialProof() {
  const metrics = [
    { label: 'Data Points Processed / Sec', value: '4.8 Billion', icon: TrendingUp, color: 'text-indigo-400' },
    { label: 'Enterprise Customers', value: '1,400+', icon: Users, color: 'text-violet-400' },
    { label: 'Query Latency Reduction', value: '94%', icon: Zap, color: 'text-amber-400' },
    { label: 'Global Data Regions', value: '32', icon: Globe, color: 'text-emerald-400' },
  ];

  const logos = [
    { name: 'Acme Corp', symbol: '⚡ ACME' },
    { name: 'Globex', symbol: '🌐 GLOBEX' },
    { name: 'Soylent', symbol: '🧬 SOYLENT' },
    { name: 'Initech', symbol: '💼 INITECH' },
    { name: 'Umbrella', symbol: '🛡️ UMBRELLA' },
  ];

  return (
    <section className="py-16 bg-[#0B0F19] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Logos Title */}
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-8">
          Trusted by analytics leaders and data pioneers at world-class companies
        </p>

        {/* Company Logos Grid */}
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-75 mb-16">
          {logos.map((logo, idx) => (
            <div key={idx} className="text-lg md:text-xl font-bold tracking-tight text-slate-400 hover:text-white transition cursor-pointer">
              {logo.symbol}
            </div>
          ))}
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {metrics.map((item, index) => {
            const Icon = item.icon;
            return (
              <div 
                key={index} 
                className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800/80 shadow-lg hover:border-slate-700 transition flex flex-col items-center text-center group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition">
                  <Icon className={`w-5 h-5 ${item.color}`} />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-1">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm text-slate-400 font-medium">
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}