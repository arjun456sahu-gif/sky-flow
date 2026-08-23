"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom"; 
import { useRouter } from "next/navigation"; 
import { createClient } from "@supabase/supabase-js"; 

// ⚡ Client component ke bahar Supabase initialize kiya (Taki bar-bar load na ho)
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

// Date Formatter
const formatDate = (dateString) => {
  if (!dateString) return "Today";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return "Today"; 
    const diffInDays = Math.floor((new Date() - date) / (1000 * 60 * 60 * 24));
    if (diffInDays <= 0) return "Today";
    if (diffInDays === 1) return "1d ago";
    if (diffInDays < 30) return `${diffInDays}d ago`;
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  } catch {
    return "Today";
  }
};

export default React.memo(function JobCard({ job }) {
  const router = useRouter(); 

  const {
    title = "Position",
    company = "Company",
    location = "Remote",
    salary = "Stipend Disclosed",
    postedDate = "Today",
    applyUrl = "#",
    source
  } = job || {};

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false); 
  const [isCheckingAuth, setIsCheckingAuth] = useState(false); 

  useEffect(() => {
    setMounted(true);
  }, []);

  // ⚡ ASLI SESSION CHECK LOGIC
  const handleApplyClick = async (e) => {
    e.preventDefault();
    if (!applyUrl || applyUrl === "#") return;

    setIsCheckingAuth(true); 

    try {
      if (!supabase) throw new Error("Supabase not configured");

      // Asli check: Supabase cookies me session dhoondhega
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        router.push("/login"); // Session nahi mila -> Login
      } else {
        setIsModalOpen(true); // Session mila -> Popup
        document.body.style.overflow = "hidden"; 
      }
    } catch (error) {
      console.error("Auth Error:", error);
      router.push("/login"); // Safe fallback
    } finally {
      setIsCheckingAuth(false);
    }
  };

  const handleConfirmApply = () => {
    window.open(applyUrl, "_blank", "noopener,noreferrer");
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "unset"; 
  };

  return (
    <>
      {/* MINIMAL DESIGN: No heavy shadows, just clean borders and typography */}
      <div className="bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 transition-colors flex flex-col justify-between h-full relative group">
        
        {/* 🌟 GREEN STAR BADGE (Only for your database) */}
        {source === "Database" && (
          <div className="absolute top-5 right-5 text-emerald-500" title="Verified Premium Job">
            <svg className="w-5 h-5 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          </div>
        )}

        <div>
          {/* Top Row: Company & Date (Clean text, no colored pills) */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-3 pr-8">
            <span className="text-slate-700 font-semibold truncate max-w-[150px]">{company}</span>
            <span>•</span>
            <span suppressHydrationWarning>{formatDate(postedDate)}</span>
          </div>

          {/* Middle Row: Title & Location */}
          <div className="mb-6">
            <button onClick={handleApplyClick} className="block text-left cursor-pointer w-full pr-4">
              <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-1.5 group-hover:text-blue-600 transition-colors">
                {title}
              </h3>
            </button>
            <div className="flex items-center gap-1.5 text-sm text-slate-500">
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{location}</span>
            </div>
          </div>
        </div>

        {/* Footer: Salary & Apply Button */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
          <span className="text-sm font-medium text-slate-700 truncate pr-2">
            {salary}
          </span>
          <button
            onClick={handleApplyClick}
            disabled={isCheckingAuth}
            className="px-4 py-2 rounded-lg text-sm font-medium text-white bg-slate-900 hover:bg-slate-800 transition-colors shrink-0 min-w-[80px] flex justify-center items-center"
          >
            {isCheckingAuth ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              "Apply"
            )}
          </button>
        </div>
      </div>

      {/* 🚀 MINIMAL REACT PORTAL POPUP */}
      {isModalOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fade-in">
          <div className="absolute inset-0 cursor-pointer" onClick={closeModal}></div>
          <div className="relative bg-white rounded-2xl p-6 sm:p-8 max-w-sm w-full shadow-xl border border-slate-100 z-10">
            <h3 className="text-xl font-bold text-slate-900 text-center mb-2">Redirecting...</h3>
            <p className="text-sm text-slate-500 text-center mb-6 leading-relaxed">
              You're about to securely open <strong className="text-slate-800">{company}</strong>'s official portal.
            </p>
            <div className="flex gap-3">
              <button onClick={closeModal} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors">
                Cancel
              </button>
              <button onClick={handleConfirmApply} className="flex-1 py-2.5 rounded-lg text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors">
                Continue
              </button>
            </div>
          </div>
        </div>,
        document.body 
      )}
    </>
  );
});