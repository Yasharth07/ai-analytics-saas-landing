import React, { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Users, RefreshCw, Send, CheckCircle2, Sparkles } from 'lucide-react';

export default function LiveDemo() {
  const [query, setQuery] = useState('Show Q3 Revenue breakdown by customer segment');
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeMetric, setActiveMetric] = useState('revenue');

  const handleRunQuery = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
    }, 800);
  };

  return (
    <section id="demo" className="py-24 bg-gradient-to-b from-[#0B0F19] via-[#0F172A] to-[#0B0F19] border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Playground</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Test Drive NexusAI in Real Time
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Type any analytical prompt below or click preset queries to test our natural language intelligence engine.
          </p>
        </div>

        {/* Dashboard Mockup Container */}
        <div className="max-w-5xl mx-auto bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl">
          {/* Top Bar */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-semibold text-white">Live Production Workspace</span>
              <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded-md font-mono">v4.2-enterprise</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setActiveMetric('revenue')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeMetric === 'revenue' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Revenue
              </button>
              <button 
                onClick={() => setActiveMetric('users')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeMetric === 'users' ? 'bg-indigo-600 text-white' : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                Active Users
              </button>
            </div>
          </div>

          {/* AI Query Bar */}
          <div className="p-6 bg-slate-900/90 border-b border-slate-800">
            <form onSubmit={handleRunQuery} className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Sparkles className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask anything about your business data..."
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl pl-12 pr-4 py-3.5 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-indigo-500 transition"
                />
              </div>
              <button
                type="submit"
                disabled={isGenerating}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/30 transition"
              >
                {isGenerating ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>Generate AI Chart</span>
              </button>
            </form>
            {/* Preset Query Chips */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              <span className="text-xs text-slate-400">Suggestions:</span>
              {[
                'Show Q3 Revenue breakdown by customer segment',
                'Predict user churn rate for next quarter',
                'Compare regional sales performance'
              ].map((preset, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setQuery(preset);
                    setIsGenerating(true);
                    setTimeout(() => setIsGenerating(false), 600);
                  }}
                  className="text-xs bg-slate-800/80 hover:bg-slate-800 text-slate-300 px-3 py-1 rounded-full border border-slate-700/50 transition"
                >
                  {preset}
                </button>
              ))}
            </div>
          </div>

          {/* Analytics Display Area */}
          <div className="p-6 sm:p-8">
            {/* KPI Cards Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 font-medium">Total Annualized Run Rate</span>
                  <DollarSign className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">$24,850,000</div>
                <div className="text-xs text-emerald-400 mt-1 flex items-center gap-1 font-semibold">
                  <TrendingUp className="w-3.5 h-3.5" /> +34.2% vs last year
                </div>
              </div>
              <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 font-medium">Active Enterprise Seats</span>
                  <Users className="w-4 h-4 text-indigo-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">1,420 / 2,000</div>
                <div className="text-xs text-indigo-400 mt-1 flex items-center gap-1 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> 99.8% Retention
                </div>
              </div>
              <div className="bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-slate-400 font-medium">AI Query Accuracy</span>
                  <BarChart3 className="w-4 h-4 text-violet-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white">99.4%</div>
                <div className="text-xs text-violet-400 mt-1 flex items-center gap-1 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" /> Autonomous Model v4
                </div>
              </div>
            </div>

            {/* Main Interactive Chart Mockup */}
            <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 relative">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h4 className="font-bold text-white text-base">Revenue Forecast & Actuals (USD Millions)</h4>
                  <p className="text-xs text-slate-400">Generated autonomously by NexusAI Agent in 0.24 seconds</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
                  <span className="text-xs text-slate-300">Actual</span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 ml-3" />
                  <span className="text-xs text-slate-300">AI Forecast</span>
                </div>
              </div>

              {/* Simulated Chart Visual Bars */}
              <div className="h-56 flex items-end justify-between gap-2 sm:gap-4 pt-8 px-2">
                {[
                  { month: 'Jan', val1: 45, val2: 48 },
                  { month: 'Feb', val1: 52, val2: 55 },
                  { month: 'Mar', val1: 61, val2: 60 },
                  { month: 'Apr', val1: 58, val2: 65 },
                  { month: 'May', val1: 72, val2: 78 },
                  { month: 'Jun', val1: 85, val2: 90 },
                  { month: 'Jul', val1: 90, val2: 98 },
                  { month: 'Aug', val1: 95, val2: 104 },
                  { month: 'Sep', val1: 110, val2: 120 },
                ].map((item, idx) => (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                    <div className="w-full flex items-end justify-center gap-1.5 h-48">
                      <div 
                        className="w-full max-w-[20px] bg-indigo-600 rounded-t-md transition-all duration-500 hover:bg-indigo-500"
                        style={{ height: `${item.val1}%` }}
                      />
                      <div 
                        className="w-full max-w-[20px] bg-emerald-500/80 rounded-t-md transition-all duration-500 hover:bg-emerald-400"
                        style={{ height: `${item.val2}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 font-mono">{item.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
</div>
</div>
</section>
  );
}