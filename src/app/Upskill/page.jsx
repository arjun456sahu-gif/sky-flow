"use client";

import React from "react";
import Header from "@/components/Header";

export default function DefaultLayoutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA] text-slate-900 font-sans selection:bg-sky-200">
      <Header />
      
      <main className="w-full relative z-10 pt-10 pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* ⚡ Page Header */}
          <div className="mb-10 border-b border-slate-200 pb-6">
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 mb-3">
              Page Title
            </h1>
            <p className="text-base text-slate-500 leading-relaxed">
              Add your page description or subtitle right here.
            </p>
          </div>

          {/* ⚡ Work Area (Placeholder for tomorrow) */}
          <div className="bg-white rounded-2xl border-2 border-dashed border-slate-300 p-10 flex flex-col items-center justify-center text-center min-h-[40vh] shadow-sm">
            <svg className="w-12 h-12 text-slate-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <h3 className="text-lg font-bold text-slate-700 mb-1">Canvas Ready</h3>
            <p className="text-slate-500 font-medium text-sm">
              Tumhara workspace set hai. Kal yahan apna naya code likhna shuru kar sakte ho! 🚀
            </p>
          </div>

        </div>
      </main>
    </div>
  );
}