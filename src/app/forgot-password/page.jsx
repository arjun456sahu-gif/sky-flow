// src/app/forgot-password/page.jsx
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const handleMagicLink = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: "", text: "" });

    try {
      // ⚡ Supabase Magic Link API
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          // क्लिक करने के बाद यूज़र सीधे कहाँ जाएगा (Dashboard/Settings)
          emailRedirectTo: `${window.location.origin}/Settings`,
        },
      });

      if (error) throw error;

      setMessage({ 
        type: "success", 
        text: "✨ Magic Link sent! Check your email and click the link to instantly log in." 
      });
      setEmail("");

    } catch (error) {
      setMessage({ type: "error", text: error.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        
        {/* Magic Link Icon */}
        <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-sm">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>

        <h2 className="text-center text-3xl font-black tracking-tight text-slate-900">
          Passwordless Login
        </h2>
        <p className="mt-2 text-center text-sm text-slate-500 font-medium px-4">
          Forgot your password? No worries. Enter your email and we'll send you a magic link to instantly sign in.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow-sm border border-slate-200/80 sm:rounded-3xl sm:px-10">
          
          {message.text && (
            <div className={`p-4 mb-6 rounded-xl text-sm font-bold flex items-start gap-2 ${message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
              <span className="mt-0.5">{message.type === 'success' ? '✅' : '⚠️'}</span>
              <p>{message.text}</p>
            </div>
          )}

          <form className="space-y-6" onSubmit={handleMagicLink}>
            <div>
              <label className="block text-sm font-bold text-slate-700">Email address</label>
              <div className="mt-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="block w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-900 focus:border-indigo-500 focus:ring-indigo-500 focus:outline-none font-medium"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-xl bg-indigo-600 px-4 py-3.5 text-sm font-bold text-white shadow-md hover:bg-indigo-700 disabled:opacity-70 transition-all active:scale-95"
              >
                {loading ? "Sending Magic Link..." : "Send Magic Link"}
              </button>
            </div>
          </form>

          <div className="mt-6 text-center">
            <Link href="/login" className="text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">
              ← Back to login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}