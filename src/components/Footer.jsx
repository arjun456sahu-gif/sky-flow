"use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-slate-100 pt-12 md:pt-16 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= MAIN SECTION ================= */}
        {/* ⚡ FIX: Mobile par 'grid-cols-3' lagaya aur gap-x kam kiya taaki 3 columns fit ho jayein */}
        <div className="grid grid-cols-3 lg:grid-cols-5 gap-y-10 gap-x-2 sm:gap-x-6 lg:gap-8 pb-10 md:pb-12">
          
          {/* Column 1: Brand & Description */}
          {/* Mobile par ye puri 3 columns ki width lega */}
          <div className="col-span-3 lg:col-span-2 pr-2 lg:pr-8">
            <Link href="/" className="text-2xl font-black tracking-tighter text-slate-900 group">
              skyflow<span className="text-sky-500 group-hover:text-sky-600 transition-colors">_ui</span>
            </Link>
            <p className="mt-4 text-[14px] sm:text-sm text-slate-500 leading-relaxed max-w-sm font-medium">
              Aggregated, verified, and premium tech opportunities for freshers and professionals. Start your tech journey today without the noise.
            </p>
            
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">
              <a href="#" aria-label="Twitter" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-500 hover:border-sky-300 hover:bg-sky-50 transition-all duration-200">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="https://linkedin.com/in/arjun-kumar-a0730a305" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition-all duration-200">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2v-8.37H6.46M7.83 6.7a1.68 1.68 0 0 0-1.68 1.68c0 .93.75 1.69 1.68 1.69a1.69 1.69 0 0 0 1.69-1.69c0-.93-.76-1.68-1.69-1.68Z"/></svg>
              </a>
              <a href="https://github.com/" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="w-9 h-9 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-900 hover:border-slate-300 hover:bg-slate-100 transition-all duration-200">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>
              </a>
            </div>
          </div>

          {/* Column 2: Candidates (Takes 1 mobile column) */}
          <div className="col-span-1">
            <h4 className="text-[11px] sm:text-[13px] font-bold text-slate-900 uppercase tracking-wider mb-4 sm:mb-5">
              Candidates
            </h4>
            <ul className="space-y-3 text-[12px] sm:text-[15px] font-medium text-slate-500">
              <li><Link href="/explore" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Internships</Link></li>
              <li><Link href="/jobs" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Tech Jobs</Link></li>
              <li>
                <Link href="/jobs" className="hover:text-sky-600 hover:translate-x-1 inline-flex items-center gap-1.5 transition-all duration-200">
                  Remote <span className="hidden sm:inline">Only</span> <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
                </Link>
              </li>
              <li><Link href="/profile" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Profile</Link></li>
            </ul>
          </div>

          {/* Column 3: Employers (Takes 1 mobile column) */}
          <div className="col-span-1">
            <h4 className="text-[11px] sm:text-[13px] font-bold text-slate-900 uppercase tracking-wider mb-4 sm:mb-5">
              Employers
            </h4>
            <ul className="space-y-3 text-[12px] sm:text-[15px] font-medium text-slate-500">
              <li>
                <Link href="/post-job" className="text-sky-600 font-bold hover:text-sky-700 hover:translate-x-1 inline-block transition-all duration-200">
                  Post Job &rarr;
                </Link>
              </li>
              <li><Link href="/coming-soon" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Pricing</Link></li>
              <li><Link href="/coming-soon" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Hire Talent</Link></li>
            </ul>
          </div>

          {/* Column 4: Platform (Takes 1 mobile column) */}
          <div className="col-span-1">
            <h4 className="text-[11px] sm:text-[13px] font-bold text-slate-900 uppercase tracking-wider mb-4 sm:mb-5">
              Platform
            </h4>
            <ul className="space-y-3 text-[12px] sm:text-[15px] font-medium text-slate-500">
              <li><Link href="/About" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">About Us</Link></li>
              <li><Link href="/Terms" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Terms</Link></li>
              <li><Link href="/privacy" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Privacy</Link></li>
              <li><a href="mailto:arjun456sahu@gmail.com" className="hover:text-sky-600 hover:translate-x-1 inline-block transition-all duration-200">Feedback</a></li>
            </ul>
          </div>

        </div>

        {/* ================= BOTTOM SECTION ================= */}
        <div className="pt-6 sm:pt-8 border-t border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 md:gap-4">
          <p className="text-[13px] sm:text-sm font-medium text-slate-500 text-left">
            &copy; {currentYear} <span className="font-bold text-slate-800">skyflow_ui</span>. All rights reserved.
          </p>
          <p className="text-[12px] sm:text-[13px] font-medium text-slate-400 text-left md:text-right md:bg-slate-50 md:px-3 md:py-1.5 md:rounded-full md:border md:border-slate-100 leading-relaxed">
            Automated aggregation engine. Trademarks belong to original publishers.
          </p>
        </div>

      </div>
    </footer>
  );
}