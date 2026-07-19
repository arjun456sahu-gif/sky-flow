"use client";

import { useState } from "react";
import Link from "next/link";

export default function SettingsPage() {
  // Simple State: Sirf Name and Email (No College, No Member Since)
  const [user, setUser] = useState({
    fullName: "Aditya Sharma",
    email: "aditya.sharma@college.edu",
  });

  const handleDeleteAccount = () => {
    const isConfirmed = window.confirm(
      "Are you absolutely sure? This will permanently delete your student account and remove your saved internship bookmarks."
    );

    if (isConfirmed) {
      console.log("Account deleted for:", user.email);
      alert("Your account has been deleted.");
      window.location.href = "/";
    }
  };

  return (
    <div className="relative min-h-[85vh] flex items-center justify-center bg-white px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">
      
      {/* 1. Vercel-Style Architectural Background Grid & Glow */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] -z-10" />
      <div className="absolute top-1/2 left-1/2 -z-10 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* 2. Main Settings Container */}
      <div className="w-full max-w-md">
        
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Account <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Settings</span>
          </h1>
          <p className="mt-1.5 text-xs sm:text-sm text-slate-500 font-medium">
            Manage your personal profile and account preferences.
          </p>
        </div>

        {/* 3. Sleek User Information Card (No Grey Form Boxes!) */}
        <div className="relative bg-gradient-to-b from-white via-white to-sky-50/40 border border-sky-100/80 rounded-3xl p-6 sm:p-8 shadow-xl shadow-sky-900/5 backdrop-blur-sm text-center mb-6">
          
          {/* Subtle Glowing Line at Top */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-[2px] bg-gradient-to-r from-transparent via-sky-500 to-transparent" />

          {/* Large Gradient Avatar */}
          <div className="mx-auto w-20 h-20 rounded-3xl bg-gradient-to-tr from-sky-500 via-indigo-600 to-cyan-400 text-white font-black text-3xl flex items-center justify-center shadow-lg shadow-sky-500/20 mb-4 transform -rotate-3 hover:rotate-0 transition-transform duration-300">
            {user.fullName.charAt(0)}
          </div>

          {/* User Name & Tag */}
          <h2 className="text-xl font-black text-slate-900 tracking-tight">
            {user.fullName}
          </h2>
          <span className="inline-block mt-1 px-3 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] uppercase tracking-wider">
            Student Profile
          </span>

          {/* Divider */}
          <div className="border-t border-slate-100 my-6" />

          {/* Email Info Display */}
          <div className="text-left bg-white/80 border border-slate-100 rounded-2xl p-4 shadow-2xs">
            <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-0.5">
              Email Address
            </span>
            <div className="flex items-center justify-between text-sm font-bold text-slate-800">
              <span className="truncate">{user.email}</span>
              <span className="text-[10px] bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full shrink-0">
                Verified
              </span>
            </div>
          </div>

        </div>

        {/* 4. Minimalist Danger Zone (Delete Button) */}
        <div className="border border-red-100 rounded-3xl p-6 bg-white/60 hover:bg-red-50/30 transition-all text-center">
          <p className="text-xs text-slate-500 mb-3 font-medium">
            Need to leave? Deleting your account is permanent.
          </p>
          <button
            type="button"
            onClick={handleDeleteAccount}
            className="w-full py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm text-red-600 bg-red-50 hover:bg-red-600 hover:text-white border border-red-200 hover:border-red-600 shadow-2xs transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 group"
          >
            <svg className="w-4 h-4 text-red-500 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
            <span>Delete My Account</span>
          </button>
        </div>

        {/* 5. Back to Homepage Link */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-900 transition"
          >
            <span>&larr;</span> Back to Homepage
          </Link>
        </div>

      </div>

    </div>
  );
}                   