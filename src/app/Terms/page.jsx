// src/app/terms/page.jsx
import React from "react";
import Link from "next/link";

export const metadata = {
  title: "Terms of Service | The Engine",
  description: "Read our terms and conditions for using The Engine job aggregator.",
};

export default function TermsPage() {
  return (
    <main className="relative w-full pb-20 overflow-hidden transform-gpu">
      {/* Background Glow */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full max-w-4xl h-[400px] bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none -z-10 will-change-transform"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24">
        
        {/* Header Area */}
        <div className="mb-12 border-b border-slate-200/80 pb-8 text-center md:text-left">
          <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] uppercase tracking-wider mb-4 border border-slate-200">
            Legal Information
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight mb-4">
            Terms of <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Service</span>
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            Last Updated: August 1, 2026
          </p>
        </div>

        {/* Content Area - Designed with clean Cards instead of boring text walls */}
        <div className="space-y-8">
          
          {/* Section 1 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">1</span> 
              Acceptance of Terms
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              By accessing and using <strong>The Engine</strong>, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using this website's particular services, you shall be subject to any posted guidelines or rules applicable to such services.
            </div>
          </section>

          {/* Section 2 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">2</span> 
              Job Data and Aggregation
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              The Engine operates as an AI-driven job aggregator. We fetch and display publicly available job listings from third-party platforms. 
              <br/><br/>
              We do not guarantee the accuracy, completeness, or validity of any job listing. The application process and final hiring decisions are strictly between you and the respective employer.
            </div>
          </section>

          {/* Section 3 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">3</span> 
              User Conduct
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              You agree to use the platform only for lawful purposes. You are strictly prohibited from:
              <ul className="list-disc pl-5 mt-3 space-y-2 text-slate-500">
                <li>Using automated scripts, spiders, or bots to scrape data from our platform.</li>
                <li>Attempting to interfere with our API or network security.</li>
                <li>Using the data for malicious activities or unauthorized commercial redistribution.</li>
              </ul>
            </div>
          </section>

          {/* Section 4 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">4</span> 
              Disclaimer of Warranties
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base">
              The service is provided on an "AS IS" and "AS AVAILABLE" basis. The Engine expressly disclaims all warranties of any kind, whether express or implied, including, but not limited to the implied warranties of merchantability, fitness for a particular purpose and non-infringement.
            </div>
          </section>

          {/* Section 5 */}
          <section>
            <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm">5</span> 
              Contact Us
            </h2>
            <div className="bg-white p-6 rounded-[24px] border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] text-slate-600 font-medium leading-relaxed text-sm sm:text-base flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <p>If you have any questions about these Terms, please reach out to our team.</p>
              <Link 
                href="/contact" 
                className="px-5 py-2 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors shrink-0"
              >
                Contact Support
              </Link>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
}