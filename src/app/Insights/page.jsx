// src/app/company-insights/page.jsx
import React from "react";

import Link from "next/link";

export const metadata = {
  title: "Company Insights | The Engine",
  description: "Discover top hiring companies, salary trends, and market insights.",
};

// ⚡ MOCK DATA: Isko baad me API se replace kar denge
const TOP_COMPANIES = [
  { id: 1, name: "Stripe", industry: "FinTech", jobs: 142, remote: "80%", color: "bg-indigo-50 text-indigo-600", border: "border-indigo-100", skills: ["React", "Ruby", "AWS"] },
  { id: 2, name: "Vercel", industry: "Cloud Infrastructure", jobs: 85, remote: "100%", color: "bg-slate-900 text-white", border: "border-slate-800", skills: ["Next.js", "TypeScript", "Rust"] },
  { id: 3, name: "Notion", industry: "Productivity SaaS", jobs: 56, remote: "60%", color: "bg-orange-50 text-orange-600", border: "border-orange-100", skills: ["React", "Node.js", "PostgreSQL"] },
  { id: 4, name: "OpenAI", industry: "Artificial Intelligence", jobs: 210, remote: "40%", color: "bg-emerald-50 text-emerald-600", border: "border-emerald-100", skills: ["Python", "PyTorch", "C++"] },
];

export default function CompanyInsightsPage() {
  return (
    <>     
      {/* ⚡ transform-gpu for smooth rendering */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 w-full relative transform-gpu">
        
        {/* Background Glow */}
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-3xl h-[500px] bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10 will-change-transform"></div>

        {/* --- 1. HERO SECTION --- */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 font-bold text-xs uppercase tracking-wider mb-6">
            Market Intelligence
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight mb-6">
            Inside the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              Top Tech Employers.
            </span>
          </h1>
          <p className="text-lg text-slate-500 font-medium leading-relaxed">
            Data-driven insights into who is hiring, what tech stacks they use, and where the market is moving. Updated in real-time.
          </p>
        </div>

        {/* --- 2. MARKET STATS (Bento Box Style) --- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16 max-w-5xl mx-auto">
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Total Companies Tracked</p>
            <h3 className="text-4xl font-black text-slate-900">2,450+</h3>
            <p className="text-sm font-medium text-emerald-600 mt-2 flex items-center gap-1">
              <span className="text-lg leading-none">&uarr;</span> 12% this month
            </p>
          </div>
          <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 shadow-md relative overflow-hidden">
            <div className="absolute -right-4 -top-4 w-24 h-24 bg-indigo-500/30 blur-[30px] rounded-full pointer-events-none"></div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-2">Remote Opportunities</p>
            <h3 className="text-4xl font-black text-white">45%</h3>
            <p className="text-sm font-medium text-indigo-400 mt-2">
              Of all new tech roles are fully remote
            </p>
          </div>
          <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-2">Top Tech Stack</p>
            <h3 className="text-3xl font-black text-slate-900">React & Node</h3>
            <p className="text-sm font-medium text-blue-600 mt-2">
              Found in 68% of frontend requirements
            </p>
          </div>
        </div>

        {/* --- 3. TOP HIRING COMPANIES GRID --- */}
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">Actively Hiring Now</h2>
            <Link href="/explore" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors">
              View all jobs &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOP_COMPANIES.map((company) => (
              <div key={company.id} className="bg-white rounded-[24px] p-6 border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group">
                
                {/* Company Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    {/* Fake Logo Icon */}
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl border ${company.color} ${company.border}`}>
                      {company.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{company.name}</h3>
                      <p className="text-sm font-medium text-slate-500">{company.industry}</p>
                    </div>
                  </div>
                  <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-full text-xs font-bold border border-slate-200">
                    {company.jobs} Jobs
                  </span>
                </div>

                {/* Tags & Skills */}
                <div className="pt-4 border-t border-slate-100">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm font-bold text-slate-700">Top Skills Required:</span>
                    <span className="text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">{company.remote} Remote</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {company.skills.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-600">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>

      </main>
    </>
  );
}