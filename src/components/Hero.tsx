import React from 'react';
import { ArrowRight, Sparkles, Play, ShieldCheck, Zap, BarChart3 } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-gradient-to-b from-[#0B0F19] via-[#0F172A] to-[#0B0F19]">
      {/* Ambient glowing background orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-violet-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-300 text-xs sm:text-sm font-medium shadow-inner">
            <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" />
            <span>Introducing Nexus v4.0 with Predictive LLM Agents</span>
            <span className="bg-indigo-500/25 text-indigo-200 px-2 py-0.5 rounded-full text-xs font-semibold">New</span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white text-center max-w-5xl mx-auto leading-[1.1] mb-6">
          Turn Raw Data Into <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Predictive Intelligence</span> Instantly
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-slate-300 text-center max-w-3xl mx-auto mb-10 leading-relaxed">
          Empower your team with autonomous AI analytics. Query your business data in plain English, forecast market trends, and automate strategic decisions in real-time.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <a 
            href="#pricing" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-base shadow-xl shadow-indigo-600/30 transition hover:scale-105"
          >
            <span>Start 14-Day Free Trial</span>
            <ArrowRight className="w-5 h-5" />
          </a>
          <a 
            href="#demo" 
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-200 font-semibold text-base transition backdrop-blur-sm"
          >
            <Play className="w-4 h-4 text-indigo-400 fill-indigo-400" />
            <span>Watch Interactive Demo</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-xs sm:text-sm text-slate-400 mb-16">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>SOC-2 Type II Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Zero-latency WebGL Engine</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-indigo-400" />
            <span>Connects in 1-Click</span>
          </div>
        </div>

        {/* Hero Dashboard Preview Card */}
        <div className="relative max-w-5xl mx-auto rounded-2xl border border-slate-700/80 bg-slate-900/90 shadow-2xl overflow-hidden p-2 sm:p-4 backdrop-blur-xl">
          <div className="absolute top-0 left-0 right-0 h-10 bg-slate-900/90 border-b border-slate-800 flex items-center px-4 gap-2">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <div className="mx-auto text-xs text-slate-400 font-mono bg-slate-950 px-4 py-1 rounded-md border border-slate-800">
              nexus-ai.app/workspace/enterprise-analytics
            </div>
          </div>
          <div className="pt-10">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80" 
              alt="AI Analytics Dashboard Preview" 
              className="w-full h-auto rounded-lg shadow-inner object-cover max-h-[480px]"
            />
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