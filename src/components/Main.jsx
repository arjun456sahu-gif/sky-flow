// src/app/page.jsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "The Engine | AI Powered Job Aggregator",
  description: "Find your next role with our automated AI job fetcher.",
};

export default function HomePage() {
  return (
    <>

      
      {/* 2. THE MAIN CONTENT (BODY) */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full relative">
        
        {/* Subtle Background Glow */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl h-[400px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* --- SECTION A: HERO (Main Intro) --- */}
        <div className="text-center max-w-4xl mx-auto mb-20 md:mb-32">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 border border-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider mb-8 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            100% Automated • 24/7 Live Data
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 tracking-tight mb-8 leading-tight">
            Stop searching for internship. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Let the AI do it.
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto mb-10">
            Our autonomous pipeline fetches, cleans, and organizes thousands of live opportunities from LinkedIn, Indeed, and more—all in one lightning-fast dashboard.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/explore" 
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-slate-900 text-white font-bold hover:bg-slate-800 active:scale-95 transition-all shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex items-center justify-center gap-2"
            >
              Explore Live Jobs
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link 
              href="/About" 
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 active:scale-95 transition-all flex items-center justify-center"
            >
              How it works
            </Link>
          </div>
        </div>

        {/* --- SECTION B: QUICK FEATURES (Simple CSS Grid) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto border-t border-slate-200/60 pt-16 md:pt-24">
          
          <div className="p-6">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 border border-blue-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Lightning Fast</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              No multiple tabs, no slow loading pages. Browse through thousands of formatted job cards instantly.
            </p>
          </div>

          <div className="p-6">
            <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mb-6 border border-indigo-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Verified & Clean</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Our AI automatically detects and removes spam or fake job postings, bringing you only verified opportunities.
            </p>
          </div>

          <div className="p-6">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 border border-emerald-100">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Always Updated</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              The database automatically refreshes every 30 minutes, ensuring you are always the first to apply.
            </p>
          </div>

        </div>

      </main>
    </>
  );
}