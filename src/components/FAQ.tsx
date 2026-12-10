import React, { useState } from 'react';
import { ChevronDown, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'How does NexusAI connect to our existing databases?',
      a: 'NexusAI offers secure 1-click connectors for PostgreSQL, Snowflake, BigQuery, MySQL, MongoDB, and Redshift. We also provide a REST API and SDKs for custom data pipelines.'
    },
    {
      q: 'Is my company data secure and private?',
      a: 'Absolute data privacy is our top priority. We are SOC-2 Type II certified and GDPR compliant. Your data is encrypted at rest and in transit. We never train public foundation models on your proprietary business data.'
    },
    {
      q: 'Do team members need SQL experience to use NexusAI?',
      a: 'Not at all! NexusAI was built specifically so anyone from marketing, finance, or executive leadership can type plain English prompts and receive fully interactive charts and reports instantly.'
    },
    {
      q: 'Can I try NexusAI before purchasing a subscription?',
      a: 'Yes! We offer a full-featured 14-day free trial on all plans with no credit card required. You can connect your live database and start querying immediately.'
    },
    {
      q: 'What kind of support is available if we need help?',
      a: 'All plans include community and email support. Pro Enterprise and Global Ultimate plans feature 24/7 priority chat support and dedicated Customer Success Engineers.'
    },
  ];

  return (
    <section id="faq" className="py-24 bg-[#0B0F19] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Got Questions?</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Everything you need to know about NexusAI security, setup, and billing.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-white hover:text-indigo-400 transition"
                >
                  <span className="text-base sm:text-lg">{faq.q}</span>
                  <div className={`w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-indigo-600 text-white' : 'text-slate-400'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>
                {isOpen && (
                  <div className="px-6 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-slate-800/60 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}