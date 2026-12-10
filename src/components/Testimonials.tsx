import React from 'react';
import { Star, Quote, Sparkles } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      quote: &quot;NexusAI completely transformed how our executive team reviews operational metrics. We cut our weekly reporting cycle from 3 days down to 10 seconds.&quot;,
      author: &quot;Sarah Jenkins&quot;,
      role: &quot;Chief Data Officer&quot;,
      company: &quot;FinScale Global&quot;,
      avatar: &quot;https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80&quot;,
      rating: 5,
    },
    {
      quote: &quot;The natural language querying is supernatural. Anyone in marketing or sales can now ask complex SQL-level questions without writing a single line of code.&quot;,
      author: &quot;Marcus Chen&quot;,
      role: &quot;VP of Growth&quot;,
      company: &quot;SaaSify Inc&quot;,
      avatar: &quot;https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80&quot;,
      rating: 5,
    },
    {
      quote: &quot;The predictive forecasting models saved us during Q3 supply chain crunches. We were able to anticipate inventory shortfalls two weeks before they occurred.&quot;,
      author: &quot;Elena Rostova&quot;,
      role: &quot;Head of Supply Chain&quot;,
      company: &quot;LogiCorp&quot;,
      avatar: &quot;https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80&quot;,
      rating: 5,
    },
  ];

  return (
    <section id="testimonials" className="py-24 bg-[#0B0F19] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Customer Success Stories</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Loved By Data Leaders Worldwide
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            See how high-growth startups and Fortune 500 enterprises scale decisions with NexusAI.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((item, index) => (
            <div 
              key={index}
              className="bg-slate-900/80 p-8 rounded-3xl border border-slate-800 shadow-xl hover:border-slate-700 transition flex flex-col justify-between relative group"
            >
              <div className="absolute top-6 right-6 text-indigo-500/20 group-hover:text-indigo-500/40 transition">
                <Quote className="w-10 h-10" />
              </div>
              <div>
                {/* Star Rating */}
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                {/* Quote Text */}
                <p className="text-slate-200 text-base leading-relaxed mb-8 relative z-10">
                  {item.quote}
                </p>
              </div>
              {/* Author Info */}
              <div className="flex items-center gap-4 pt-4 border-t border-slate-800/80">
                <img 
                  src={item.avatar} 
                  alt={item.author} 
                  className="w-12 h-12 rounded-full object-cover border-2 border-indigo-500/30"
                />
                <div>
                  <h4 className="font-bold text-white text-sm">{item.author}</h4>
                  <p className="text-xs text-slate-400">{item.role}, <span className="text-indigo-400">{item.company}</span></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}