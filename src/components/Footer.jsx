  // "use client";

  // import Link from "next/link";

  // export default function Footer() {
  //   const currentYear = new Date().getFullYear();

  //   return (
  //     <footer className="bg-white border-t border-slate-100 text-slate-600 pt-12 pb-10 mt-auto">
  //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
  //         {/* ================= MAIN SECTION: Structured Link Columns ================= */}
  //         <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-slate-100 text-sm">
            
  //           {/* Column 1: For Job Seekers */}
  //           <div>
  //             <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
  //               Explore Roles
  //             </h4>
  //             <ul className="space-y-3 font-medium text-slate-500">
  //               <li><Link href="/jobs" className="hover:text-sky-600 transition">All Open Jobs</Link></li>
  //               <li>
  //                 <Link href="/remote" className="hover:text-sky-600 transition inline-flex items-center gap-1.5">
  //                   Remote Only <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
  //                 </Link>
  //               </li>
  //               <li><Link href="/companies" className="hover:text-sky-600 transition">Top Companies</Link></li>
  //               <li><Link href="/salary-guide" className="hover:text-sky-600 transition">Salary Guide</Link></li>
  //             </ul>
  //           </div>

  //           {/* Column 2: Aggregated Platforms */}
  //           <div>
  //             <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
  //               Indexed Sources
  //             </h4>
  //             <ul className="space-y-3 font-medium text-slate-500">
  //               <li><a href="#" className="hover:text-sky-600 transition">LinkedIn Jobs</a></li>
  //               <li><a href="#" className="hover:text-sky-600 transition">Wellfound (AngelList)</a></li>
  //               <li><a href="#" className="hover:text-sky-600 transition">WeWorkRemotely</a></li>
  //               <li><a href="#" className="hover:text-sky-600 transition">YC Startup Directory</a></li>
  //             </ul>
  //           </div>

  //           {/* Column 3: For Employers */}
  //           <div>
  //             <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
  //               Employers
  //             </h4>
  //             <ul className="space-y-3 font-medium text-slate-500">
  //               <li><Link href="/post-job" className="text-sky-600 font-bold hover:underline">Post a Job &rarr;</Link></li>
  //               <li><Link href="/pricing" className="hover:text-sky-600 transition">Pricing & Plans</Link></li>
  //               <li><Link href="/login" className="hover:text-sky-600 transition">Recruiter Portal</Link></li>
  //               <li><Link href="/ats" className="hover:text-sky-600 transition">ATS Integrations</Link></li>
  //             </ul>
  //           </div>

  //           {/* Column 4: Platform & Legal */}
  //           <div>
  //             <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
  //               Platform
  //             </h4>
  //             <ul className="space-y-3 font-medium text-slate-500">
  //               <li><Link href="/about" className="hover:text-sky-600 transition">About skyflow_ui</Link></li>
  //               <li><Link href="/api" className="hover:text-sky-600 transition">Developer API</Link></li>
  //               <li><Link href="/privacy" className="hover:text-sky-600 transition">Privacy Policy</Link></li>
  //               <li><Link href="/terms" className="hover:text-sky-600 transition">Terms of Service</Link></li>
  //             </ul>
  //           </div>

  //         </div>

  //         {/* ================= BOTTOM SECTION: Copyright & Socials ================= */}
  //         <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-normal">
            
  //           <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
  //             <p>&copy; {currentYear} <span className="font-semibold text-slate-600">skyflow_ui</span>. All rights reserved.</p>
  //             <span className="hidden sm:inline text-slate-200">|</span>
  //             <p>Automated aggregation engine. Trademarks belong to original publishers.</p>
  //           </div>

  //           {/* Sleek Minimalist Social Icons */}
  //           <div className="flex items-center gap-3">
  //             <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
  //               <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
  //             </a>
  //             <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
  //               <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2v-8.37H6.46M7.83 6.7a1.68 1.68 0 0 0-1.68 1.68c0 .93.75 1.69 1.68 1.69a1.69 1.69 0 0 0 1.69-1.69c0-.93-.76-1.68-1.69-1.68Z"/></svg>
  //             </a>
  //             <a href="#" aria-label="GitHub" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
  //               <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>
  //             </a>
  //           </div>

  //         </div>

  //       </div>
  //     </footer>
  //   );
  // }

  "use client";

import Link from "next/link";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    // FIXED: 'mt-auto' aur clashing borders ko hata diya gaya hai
    <footer className="bg-white border-t border-slate-200/60 text-slate-600 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= MAIN SECTION: Structured Link Columns ================= */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 text-sm">
          
          {/* Column 1: For Job Seekers */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Explore Roles
            </h4>
            <ul className="space-y-3 font-medium text-slate-500">
              <li><Link href="/jobs" className="hover:text-sky-600 transition">All Open Jobs</Link></li>
              <li>
                <Link href="/remote" className="hover:text-sky-600 transition inline-flex items-center gap-1.5">
                  Remote Only <span className="w-1.5 h-1.5 rounded-full bg-sky-500" />
                </Link>
              </li>
              <li><Link href="/Settings" className="hover:text-sky-600 transition">Profile</Link></li>
              <li><Link href="/salary-guide" className="hover:text-sky-600 transition">Salary Guide</Link></li>
            </ul>
          </div>

          {/* Column 2: Aggregated Platforms */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Indexed Sources
            </h4>
            <ul className="space-y-3 font-medium text-slate-500">
              <li><a href="#" className="hover:text-sky-600 transition">LinkedIn Jobs</a></li>
              <li><a href="#" className="hover:text-sky-600 transition">Wellfound (AngelList)</a></li>
              <li><a href="#" className="hover:text-sky-600 transition">WeWorkRemotely</a></li>
              <li><a href="#" className="hover:text-sky-600 transition">YC Startup Directory</a></li>
            </ul>
          </div>

          {/* Column 3: For Employers */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Employers
            </h4>
            <ul className="space-y-3 font-medium text-slate-500">
              <li><Link href="/post-job" className="text-sky-600 font-bold hover:underline">Post a Job &rarr;</Link></li>
              <li><Link href="/pricing" className="hover:text-sky-600 transition">Pricing & Plans</Link></li>
              <li><Link href="/login" className="hover:text-sky-600 transition">Recruiter Portal</Link></li>
              <li><Link href="/ats" className="hover:text-sky-600 transition">ATS Integrations</Link></li>
            </ul>
          </div>

          {/* Column 4: Platform & Legal */}
          <div>
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-4">
              Platform
            </h4>
            <ul className="space-y-3 font-medium text-slate-500">
              <li><Link href="/about" className="hover:text-sky-600 transition">About skyflow_ui</Link></li>
              <li><Link href="/api" className="hover:text-sky-600 transition">Developer API</Link></li>
              <li><Link href="/privacy" className="hover:text-sky-600 transition">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-sky-600 transition">Terms of Service</Link></li>
            </ul>
          </div>

        </div>

        {/* ================= BOTTOM SECTION: Copyright & Socials ================= */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-normal">
          
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-6 text-center sm:text-left">
            <p>&copy; {currentYear} <span className="font-semibold text-slate-600">skyflow_ui</span>. All rights reserved.</p>
            <span className="hidden sm:inline text-slate-200">|</span>
            <p>Automated aggregation engine. Trademarks belong to original publishers.</p>
          </div>

          {/* Sleek Minimalist Social Icons */}
          <div className="flex items-center gap-3">
            <a href="#" aria-label="Twitter" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="#" aria-label="LinkedIn" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2v-8.37H6.46M7.83 6.7a1.68 1.68 0 0 0-1.68 1.68c0 .93.75 1.69 1.68 1.69a1.69 1.69 0 0 0 1.69-1.69c0-.93-.76-1.68-1.69-1.68Z"/></svg>
            </a>
            <a href="#" aria-label="GitHub" className="w-8 h-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center text-slate-500 hover:text-sky-600 hover:border-sky-300 hover:bg-sky-50 transition">
              <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z"/></svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}