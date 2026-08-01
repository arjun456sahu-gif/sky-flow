// src/app/privacy/page.jsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Privacy Policy | The Engine",
  description: "Learn how we collect, use, and protect your data on The Engine.",
};

export default function PrivacyPage() {
  return (
    <main className="relative w-full pb-20 overflow-hidden transform-gpu">
      {/* Background Glow - Isme thoda Emerald/Teal color diya hai Terms se alag dikhne ke liye */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-4xl h-[400px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none -z-10 will-change-transform"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        
        {/* Header Area */}
        <div className="mb-12 border-b border-slate-200/80 pb-8 text-center md:text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] uppercase tracking-wider mb-4 border border-slate-200">
            Data Protection
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Privacy <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600">Policy</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            Last Updated: August 1, 2026
          </p>
        </div>

        {/* Content Area - Designed with clean Cards */}
        <div className="space-y-8">
          
          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">1</span> 
              Information We Collect
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              As a job aggregator, we respect your privacy. We do not require you to create an account to browse jobs. However, we may collect basic non-personally identifiable information, such as:
              <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-500">
                <li>Browser type, device information, and operating system.</li>
                <li>Usage data, including pages visited and time spent on the platform.</li>
                <li>Search queries entered to help us improve our job matching algorithms.</li>
              </ul>
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">2</span> 
              Use of Cookies
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              We use strictly necessary cookies to ensure our website functions correctly and performance cookies to analyze site traffic. We do not use tracking cookies for invasive targeted advertising. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">3</span> 
              Third-Party Links & External Job Boards
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              Our platform contains links to external job boards, company websites, and applicant tracking systems (e.g., Adzuna, LinkedIn, Greenhouse). 
              <br/><br/>
              <strong>Please Note:</strong> Once you click "Apply" and leave The Engine, you are subject to the privacy policy of that specific third-party website. We have no control over and assume no responsibility for the content, privacy policies, or practices of any third-party sites.
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">4</span> 
              Data Security
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              We implement industry-standard security measures to protect the integrity of our platform. While no method of transmission over the Internet or method of electronic storage is 100% secure, we strive to use commercially acceptable means to protect your browsing experience.
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm">5</span> 
              Questions About Privacy?
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p>If you have any questions or concerns about how we handle your data, please contact us.</p>
              <Link 
                href="/contact" 
                className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors shrink-0"
              >
                Reach Out
              </Link>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}