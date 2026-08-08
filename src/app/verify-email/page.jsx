// src/app/verify-email/page.jsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function VerifyEmailPage() {
  const router = useRouter();

  // Background listener (Agar browser allow karega toh apne aap le jayega)
  useEffect(() => {
    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === "SIGNED_IN" || session) {
        router.push("/login?verified=true");
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-sm border border-slate-200/80 p-8 sm:p-10 text-center relative overflow-hidden">
        
        {/* Top decorative gradient line */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-sky-400 to-indigo-500"></div>

        {/* Animated Mail Icon */}
        <div className="mx-auto w-20 h-20 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mb-6 border-8 border-sky-100/50 text-4xl shadow-sm">
          📧
        </div>

        <h2 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">
          Check Your Inbox
        </h2>
        
        <p className="text-slate-500 mb-6 font-medium leading-relaxed text-sm sm:text-base">
          We have sent a confirmation link to your email address. Please click on the link to verify your account.
        </p>

        {/* 🚨 STRICT WARNING MESSAGE */}
        <div className="bg-red-50 p-4 rounded-2xl border border-red-100 text-sm text-red-700 font-bold text-center mb-8 shadow-sm">
          ⚠️ Warning: If your email is not confirmed, you will not be able to log in.
        </div>
        
        {/* MANUAL LOGIN BUTTON */}
        <div className="border-t border-slate-100 pt-8">
          <p className="text-sm font-medium text-slate-500 mb-4">
            Already confirmed your email?
          </p>
          <button 
            onClick={() => router.push("/login")}
            className="w-full flex justify-center items-center gap-2 rounded-xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:bg-slate-800 transition-all active:scale-95"
          >
            Go to Login Page
            <span className="text-lg">→</span>
          </button>
        </div>
        
      </div>
    </div>
  );
}