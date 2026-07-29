

// src/app/how-it-works/page.jsx
import React from "react";


export const metadata = {
  title: "The Engine | How It Works",
  description: "Explore the AI-driven backend architecture powering our platform.",
};

export default function About() {
  return (
    <>
  
      
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full relative">
        
        {/* Background Subtle Glow Effect */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl h-[400px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        {/* 1. HERO SECTION */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          
          {/* ⚡ 'System Architecture' badge has been removed from here */}

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
            The intelligent engine <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              powering your career.
            </span>
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            We replaced manual searching with an autonomous data pipeline. Discover how our AI backend continuously aggregates, cleans, and delivers opportunities in real-time.
          </p>
        </div>

        {/* 2. THE BENTO BOX GRID (CSS kept exactly the same) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          
          {/* Card 1: Data Ingestion (Spans 2 columns on desktop) */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">Omnichannel Aggregation</h3>
            <p className="text-slate-600 font-medium leading-relaxed">
              Our automated web crawlers and APIs constantly monitor the internet's largest job boards, including LinkedIn, Indeed, and company career pages. We extract thousands of raw data points every hour to ensure you never miss a newly posted role.
            </p>
          </div>

          {/* Card 2: AI Processing (Spans 1 column) */}
          <div className="md:col-span-1 bg-slate-900 text-white rounded-3xl p-8 md:p-10 border border-slate-800 shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full pointer-events-none"></div>
            <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold mb-3">AI Formatting</h3>
            <p className="text-slate-400 font-medium leading-relaxed">
              Raw web data is chaotic. Our custom AI model parses unstructured text, detects technology stacks, removes spam, and standardizes everything into clean, readable JSON formats.
            </p>
          </div>

          {/* Card 3: The Automation Loop */}
          <div className="md:col-span-1 bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group">
            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center mb-6 text-emerald-600 group-hover:rotate-180 transition-transform duration-500">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Infinite Loop</h3>
            <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
              A 24/7 background cron job executes this cycle continuously. It purges expired listings and injects fresh roles into the database autonomously.
            </p>
          </div>

          {/* Card 4: The Final Output */}
          <div className="md:col-span-2 bg-white rounded-3xl p-8 md:p-10 border border-slate-200/80 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="font-bold text-slate-900 uppercase tracking-wider text-sm">The Result</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">Zero manual effort required.</h3>
            <p className="text-slate-600 font-medium leading-relaxed max-w-xl">
              By the time you open this platform, the heavy lifting is already done. You get a curated, lightning-fast dashboard featuring the most relevant and active opportunities on the internet. Focus on your code, we'll handle the search.
            </p>
          </div>

        </div>
      </main>
    </>
  );
}