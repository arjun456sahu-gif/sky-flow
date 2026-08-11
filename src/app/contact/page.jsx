// src/app/contact/page.jsx
"use client";

import React, { useState } from "react";

const faqs = [
  {
    question: "Is Skyflow completely free for students?",
    answer: "Yes, 100% free! We built Skyflow to help students find genuine opportunities without hitting paywalls. We do not charge any placement fees or hidden charges."
  },
  {
    question: "How do you ensure the internships are not scams?",
    answer: "Every internship listed on Skyflow goes through a manual and automated verification process. We filter out 'pay-to-work' schemes, fake certificates, and only list roles from verified company career pages and trusted portals."
  },
  {
    question: "Why am I redirected to another website when I click Apply?",
    answer: "To keep the process transparent and secure, we redirect you to the company's official career portal (like LinkedIn, Wellfound, or their own site) so your application goes directly to the employer."
  },
  {
    question: "I am a startup/company. Can I post an internship here?",
    answer: "Absolutely! We love partnering with genuine companies. Please reach out to us via email, and our team will help you list your open roles."
  },
  {
    question: "How often is the job feed updated?",
    answer: "Our API feed auto-refreshes every 30 minutes to ensure you get the freshest and most active roles before they get crowded."
  }
];

export default function ContactPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-slate-50 py-16 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-sky-100 border border-sky-200 text-sky-700 font-bold text-xs uppercase tracking-wider mb-4">
            Support & FAQs
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight mb-6">
            How can we <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">help you?</span>
          </h1>
          <p className="text-lg text-slate-500 font-medium">
            Have questions about internships, reporting a suspicious listing, or just want to say hi? We're here for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* LEFT COLUMN: Contact Info */}
          <div className="lg:col-span-5 bg-white rounded-[2rem] p-8 sm:p-10 shadow-sm border border-slate-200/80 sticky top-24">
            <h2 className="text-2xl font-black text-slate-900 mb-2">Reach Out</h2>
            <p className="text-slate-500 font-medium mb-8 text-sm">
              We usually respond within 24 hours. Feel free to drop us an email for any queries or partnerships.
            </p>

            <div className="space-y-6">
              {/* Email Block */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-sky-50 rounded-2xl flex items-center justify-center shrink-0 border border-sky-100 text-sky-600">
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-900 mb-1">Email Us</h3>
                  <p className="text-sm text-slate-500 mb-3">For general queries and support.</p>
                  {/* ⚡ PUT YOUR ACTUAL EMAIL HERE */}
                  <a 
                    href="mailto:support@skyflowui.com" 
                    className="inline-block px-5 py-2.5 bg-slate-900 hover:bg-sky-600 text-white text-sm font-bold rounded-xl transition-colors shadow-sm active:scale-95"
                  >
                    Send an Email &rarr;
                  </a>
                </div>
              </div>
            </div>

            {/* Social Proof / Trust Badge */}
            <div className="mt-10 pt-8 border-t border-slate-100">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-sky-200 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-indigo-200 border-2 border-white flex items-center justify-center text-[10px] font-bold text-indigo-700">+</div>
                </div>
                <p className="text-xs font-bold text-slate-600">Built by student , for students.</p>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: FAQs Accordion */}
          <div className="lg:col-span-7">
            <h2 className="text-2xl font-black text-slate-900 mb-6">Frequently Asked Questions</h2>
            
            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaqIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`bg-white border rounded-2xl transition-all duration-300 ${isOpen ? 'border-sky-300 shadow-md' : 'border-slate-200 shadow-sm hover:border-slate-300'}`}
                  >
                    <button
                      onClick={() => toggleFaq(index)}
                      className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none cursor-pointer"
                    >
                      <span className={`font-bold text-base sm:text-lg pr-4 ${isOpen ? 'text-sky-700' : 'text-slate-800'}`}>
                        {faq.question}
                      </span>
                      <span className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'bg-sky-100 text-sky-600 rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                        </svg>
                      </span>
                    </button>
                    
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <p className="px-6 pb-6 text-slate-500 font-medium text-sm sm:text-base leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}