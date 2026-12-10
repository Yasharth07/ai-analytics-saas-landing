import React, { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';

export default function Pricing() {
  const [annual, setAnnual] = useState(true);

  const plans = [
    {
      name: 'Starter',
      description: 'Ideal for small teams and early-stage startups exploring AI analytics.',
      priceMonthly: 49,
      priceAnnual: 39,
      popular: false,
      features: [
        'Up to 5 team members',
        '1 Million data points / mo',
        'Natural Language BI',
        'Standard chart templates',
        'Email & community support',
      ],
    },
    {
      name: 'Pro Enterprise',
      description: 'Designed for growing companies requiring advanced predictive ML models.',
      priceMonthly: 149,
      priceAnnual: 119,
      popular: true,
      features: [
        'Up to 25 team members',
        '50 Million data points / mo',
        'Predictive Time-Series Forecasting',
        'Real-time WebGL streaming',
        'Custom SQL & Snowflake connectors',
        'Priority 24/7 support',
      ],
    },
    {
      name: 'Global Ultimate',
      description: 'Customized artificial intelligence infrastructure for large enterprises.',
      priceMonthly: 499,
      priceAnnual: 399,
      popular: false,
      features: [
        'Unlimited team members',
        'Unlimited data ingestion',
        'Custom Fine-Trained LLM Agents',
        'Military-grade security & audit logs',
        'Dedicated Customer Success Manager',
        '99.99% Uptime SLA',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-gradient-to-b from-[#0B0F19] via-[#0F172A] to-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Flexible Plans</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Transparent Pricing, No Hidden Fees
          </h2>
          <p className="text-base sm:text-lg text-slate-400 mb-8">
            Choose the perfect plan for your data scale. Upgrade or downgrade anytime.
          </p>

          {/* Monthly / Annual Toggle */}
          <div className="inline-flex items-center gap-3 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 shadow-lg">
            <button
              onClick={() => setAnnual(false)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition ${
                !annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition flex items-center gap-2 ${
                annual ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full font-bold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => {
            const price = annual ? plan.priceAnnual : plan.priceMonthly;
            return (
              <div 
                key={index}
                className={`bg-slate-900 rounded-3xl p-8 flex flex-col justify-between border transition-all relative ${
                  plan.popular 
                    ? 'border-indigo-500 shadow-2xl shadow-indigo-600/20 ring-2 ring-indigo-500/40 scale-105 z-10' 
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-violet-600 text-white text-xs font-bold px-4 py-1.5 rounded-full shadow-lg">
                    Most Popular Choice
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-sm text-slate-400 min-h-[40px] mb-6">{plan.description}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl sm:text-5xl font-extrabold text-white">
                      ${price}
                    </span>
                    <span className="text-slate-400 text-sm">
                      /month {annual ? 'billed annually' : ''}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat, idx) => (
                      <li key={idx} className="flex items-center gap-3 text-sm text-slate-300">
                        <div className="w-5 h-5 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                          <Check className="w-3.5 h-3.5" />
                        </div>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button 
                  className={`w-full py-4 rounded-xl font-semibold text-sm transition flex items-center justify-center gap-2 shadow-lg ${
                    plan.popular 
                      ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30' 
                      : 'bg-slate-800 hover:bg-slate-700 text-white'
                  }`}
                >
                  <span>Get Started Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}