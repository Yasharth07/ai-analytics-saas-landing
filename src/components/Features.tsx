import React, { useState } from 'react';
import { MessageSquare, Cpu, BarChart2, Shield, Zap, Sparkles } from 'lucide-react';

export default function Features() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: 'Natural Language BI',
      icon: MessageSquare,
      headline: 'Ask questions in plain English, get instant visual charts.',
      description: 'No SQL knowledge required. Type &quot;Show me top churn risks in Q3 by region&quot; and NexusAI instantly constructs complex relational queries and generates production-grade charts.',
      image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
      tag: 'AI Query Engine'
    },
    {
      title: 'Predictive Forecasting',
      icon: Cpu,
      headline: 'Anticipate market shifts with neural time-series models.',
      description: 'Our proprietary deep learning models analyze historical seasonality, macroeconomic indicators, and pipeline velocity to predict future revenue with 98.4% accuracy.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
      tag: 'Machine Learning'
    },
    {
      title: 'Real-Time Streaming',
      icon: Zap,
      headline: 'Process millions of event streams with zero latency.',
      description: 'Built on WebGL and distributed in-memory clusters, NexusAI renders 1,000,000+ streaming data points in real time without lagging your browser or database.',
      image: 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&w=800&q=80',
      tag: 'High Performance'
    },
    {
      title: 'Enterprise Governance',
      icon: Shield,
      headline: 'Military-grade encryption and granular access control.',
      description: 'Maintain strict compliance with GDPR, HIPAA, and SOC-2. Set row-level and column-level permissions so every team member only sees what they are authorized to view.',
      image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
      tag: 'Security & Compliance'
    },
  ];

  return (
    <section id="features" className="py-24 bg-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Advanced Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for Modern Data Teams
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Everything you need to transform static spreadsheets into a living, breathing autonomous analytics powerhouse.
          </p>
        </div>

        {/* Interactive Tabs Navigation */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {tabs.map((tab, idx) => {
            const Icon = tab.icon;
            const isActive = activeTab === idx;
            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`p-5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                  isActive 
                    ? 'bg-slate-900 border-indigo-500/60 shadow-xl shadow-indigo-600/10 ring-1 ring-indigo-500/30' 
                    : 'bg-slate-900/40 border-slate-800 hover:bg-slate-900/80 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                    isActive ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-mono text-slate-400">0{idx + 1}</span>
                </div>
                <div>
                  <h3 className={`font-bold text-base mb-1 ${isActive ? 'text-white' : 'text-slate-300'}`}>
                    {tab.title}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-1">
                    {tab.tag}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Tab Content Showcase */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl backdrop-blur-xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-indigo-500/10 text-indigo-400 text-xs font-semibold mb-4 w-fit">
              {tabs[activeTab].tag}
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
              {tabs[activeTab].headline}
            </h3>
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              {tabs[activeTab].description}
            </p>
            <div className="flex items-center gap-4">
              <a 
                href="#pricing" 
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold shadow-lg shadow-indigo-600/30 transition"
              >
                <span>Explore {tabs[activeTab].title}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-2xl bg-slate-950">
              <img 
                src={tabs[activeTab].image} 
                alt={tabs[activeTab].title} 
                className="w-full h-[360px] sm:h-[420px] object-cover hover:scale-105 transition duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}