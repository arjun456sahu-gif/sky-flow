// src/app/about/page.jsx
import Link from "next/link";
import React from "react";

export const metadata = {
  title: "About Us | Custom Internship Matcher",
  description: "Learn why we built the skill-based internship matchmaking platform and how our AI engine works.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-100 selection:text-indigo-900 overflow-x-hidden">
      
      {/* 🌟 HERO SECTION */}
      <section className="relative pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="relative max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-4">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            Our Story & Technology
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Engineering a better way to <br className="hidden sm:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-500">
              hire and get hired.
            </span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
            We are replacing the traditional "apply-and-pray" method with a deterministic, skill-based matchmaking engine. No noise, just 100% fit opportunities.
          </p>
        </div>
      </section>

      {/* 🚀 WHAT WE DO */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="p-2.5 bg-blue-50 text-blue-600 rounded-xl">🛠️</span>
            What We Do
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            Most job boards are flooded with generic listings and thousands of irrelevant resumes. We fix that by focusing on the one thing that actually matters in tech: <strong>The Tech Stack.</strong>
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">1. Build Profile</h3>
              <p className="text-sm text-slate-500">Developers add their exact active tech stack (React, Next.js, Postgres).</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">2. Smart Match</h3>
              <p className="text-sm text-slate-500">Our engine instantly filters opportunities that require those exact skills.</p>
            </div>
            <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="font-bold text-slate-900 mb-2">3. Connect</h3>
              <p className="text-sm text-slate-500">CTOs and HRs get pre-verified, highly relevant candidates instantly.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ⚙️ HOW IT WORKS (THE ENGINE - INTEGRATED SECTION) */}
      <section className="w-full relative py-16 border-y border-slate-200/60 bg-white">
        {/* Background Subtle Glow Effect */}
        <div className="absolute top-20 left-1/2 transform -translate-x-1/2 w-full max-w-2xl h-[400px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight mb-6">
              The intelligent engine <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                powering your career.
              </span>
            </h2>
            <p className="text-lg text-slate-500 font-medium leading-relaxed">
              We replaced manual searching with an autonomous data pipeline. Discover how our AI backend continuously aggregates, cleans, and delivers opportunities in real-time.
            </p>
          </div>

          {/* THE BENTO BOX GRID */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Data Ingestion */}
            <div className="md:col-span-2 bg-slate-50 rounded-3xl p-8 border border-slate-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 text-blue-600 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Omnichannel Aggregation</h3>
              <p className="text-slate-600 font-medium leading-relaxed text-sm">
                Our automated web crawlers and APIs constantly monitor the internet's largest job boards, including LinkedIn, Indeed, and company career pages. We extract thousands of raw data points every hour to ensure you never miss a newly posted role.
              </p>
            </div>

            {/* Card 2: AI Processing */}
            <div className="md:col-span-1 bg-slate-900 text-white rounded-3xl p-8 border border-slate-800 shadow-xl hover:-translate-y-1 transition-all duration-300 group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 blur-[50px] rounded-full pointer-events-none"></div>
              <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-xl flex items-center justify-center mb-6 text-indigo-400 group-hover:scale-110 transition-transform duration-300">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-3">AI Formatting</h3>
              <p className="text-slate-400 font-medium leading-relaxed text-sm">
                Raw web data is chaotic. Our custom AI model parses unstructured text, detects technology stacks, removes spam, and standardizes everything into clean, readable JSON formats.
              </p>
            </div>

            {/* Card 3: The Automation Loop */}
            <div className="md:col-span-1 bg-slate-50 rounded-3xl p-8 border border-slate-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-6 text-emerald-600 group-hover:rotate-180 transition-transform duration-500">
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Infinite Loop</h3>
              <p className="text-slate-600 font-medium leading-relaxed text-sm">
                A 24/7 background cron job executes this cycle continuously. It purges expired listings and injects fresh roles into the database autonomously.
              </p>
            </div>

            {/* Card 4: The Final Output */}
            <div className="md:col-span-2 bg-slate-50 rounded-3xl p-8 border border-slate-200/80 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="font-bold text-slate-900 uppercase tracking-wider text-xs">The Result</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-3">Zero manual effort required.</h3>
              <p className="text-slate-600 font-medium leading-relaxed text-sm max-w-xl">
                By the time you open this platform, the heavy lifting is already done. You get a curated, lightning-fast dashboard featuring the most relevant and active opportunities on the internet. Focus on your code, we'll handle the search.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 🎯 THE MOTIVE & GOALS CONTAINER */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-16 pb-24 space-y-12">
        
        {/* 🎯 THE MOTIVE */}
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-black rounded-3xl p-8 sm:p-10 shadow-lg text-white">
          <h2 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="p-2.5 bg-white/10 text-yellow-400 rounded-xl">🔥</span>
            The Motive (Why we built this)
          </h2>
          <div className="space-y-4 text-slate-300 leading-relaxed text-sm sm:text-base">
            <p>
              This platform was born out of pure frustration. As a developer, I was tired of scrolling through hundreds of internships on generic job boards, only to find out my skills didn't match the requirements. 
            </p>
            <p>
              I saw talented engineering students (especially 3rd-year devs) sending out 100+ resumes and getting ghosted because their applications were lost in a sea of irrelevant noise. At the same time, founders and CTOs were complaining about receiving thousands of applications from candidates who didn't even know their core tech stack.
            </p>
            <p className="font-medium text-white border-l-4 border-indigo-500 pl-4 py-1">
              "The hiring system wasn't broken; it was just using the wrong filters. So, I decided to code a solution."
            </p>
          </div>
        </div>

        {/* 🏔️ THE GOAL */}
        <div className="bg-white rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl">🎯</span>
            Our Ultimate Goal
          </h2>
          <p className="text-slate-600 leading-relaxed mb-6">
            We are on a mission to build the most efficient tech-hiring pipeline on the internet. Our goals for the next 12 months are clear:
          </p>
          <ul className="space-y-4">
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">✓</div>
              <p className="text-slate-700"><strong>Eliminate the "Apply Blackhole":</strong> Ensure every developer only sees jobs they are actually qualified for, increasing the response rate from 2% to 80%.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">✓</div>
              <p className="text-slate-700"><strong>Empower 3rd-Year Tech Talent:</strong> Give active engineering students a platform where their skills speak louder than their college tier.</p>
            </li>
            <li className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">✓</div>
              <p className="text-slate-700"><strong>Save CTOs Time:</strong> Provide engineering leaders with a curated pool of candidates ready to execute from Day 1.</p>
            </li>
          </ul>
        </div>

        {/* 📝 SIGNATURE & CTA */}
        <div className="text-center pt-8 border-t border-slate-200">
          <p className="text-slate-500 mb-6">Ready to experience skill-based matchmaking?</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/login" 
              className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md transition-all active:scale-95 w-full sm:w-auto"
            >
              Join the Beta as a Developer
            </Link>
            <Link 
              href="/post-job" 
              className="px-8 py-3.5 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold rounded-xl shadow-sm transition-all active:scale-95 w-full sm:w-auto"
            >
              Hire Tech Talent
            </Link>
          </div>
          <div className="mt-12 text-sm text-slate-400 font-medium">
            <p>Built by Arjun</p>
          </div>
        </div>

      </div>
    </div>
  );
}