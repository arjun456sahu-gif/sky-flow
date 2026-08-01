// src/components/ResumePromo.jsx
import React from 'react';

export default function ResumePromo({ affiliateLink = "YOUR_IMPACT_AFFILIATE_LINK_HERE" }) {
  return (
    <div className="w-full bg-gradient-to-br from-blue-50 via-white to-indigo-50 rounded-[24px] p-6 sm:p-8 border border-blue-100/50 shadow-[0_4px_20px_rgba(37,99,235,0.05)] relative overflow-hidden group my-8">
      
      {/* Subtle Background Glow Animation */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[40px] rounded-full pointer-events-none transform group-hover:scale-150 transition-transform duration-700 ease-out"></div>
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-indigo-500/10 blur-[30px] rounded-full pointer-events-none"></div>

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        
        {/* Left Side: Copy & Hook */}
        <div className="flex-1">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100/70 text-blue-700 font-bold text-[10px] uppercase tracking-wider mb-3">
            <span className="text-sm leading-none">✨</span> Pro Tip for Freshers
          </div>
          
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-2">
            Is your resume passing the <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">ATS Test?</span>
          </h3>
          
          <p className="text-slate-500 text-sm font-medium leading-relaxed max-w-lg">
            Stop getting auto-rejected by bots. Use AI to build a professional, ATS-optimized resume in just 5 minutes and double your interview chances.
          </p>
        </div>

        {/* Right Side: Call to Action (Affiliate Link) */}
        <div className="w-full md:w-auto shrink-0 mt-2 md:mt-0">
          <a
            href={affiliateLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn relative overflow-hidden block w-full text-center px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-[#0A1128] hover:bg-slate-800 hover:shadow-lg hover:shadow-slate-900/20 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <span className="relative z-10">Build My Resume</span>
            <svg className="w-4 h-4 relative z-10 transform group-hover/btn:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <p className="text-[10px] text-slate-400 font-medium text-center mt-2">
            Powered by Career.io
          </p>
        </div>

      </div>
    </div>
  );
}