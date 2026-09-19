"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom"; 
import { useRouter } from "next/navigation"; 
import { createClient } from "@supabase/supabase-js"; 

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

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

  const id = job?.id;
  const title = job?.title || job?.position || "Role Title";
  const company = job?.company || job?.company_name || "Company";
  const location = job?.location || "Remote";
  const salary = job?.salary || job?.stipend || "Stipend Disclosed";
  const postedDate = job?.postedDate || job?.created_at || "Today";
  const applyUrl = job?.applyUrl || job?.apply_url || "#";
  const source = job?.source;

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false); 
  const [isCheckingAuth, setIsCheckingAuth] = useState(false); 

  useEffect(() => {
    setMounted(true);
  }, []);

  // ⚡ SMART CLICK LOGIC
  const handleCardClick = async (e) => {
    e.preventDefault();

    if (source === "Database") {
      const tableName = (job?.stipend !== undefined || job?.type === "internship") 
        ? "internships" 
        : "verifyjob";
        
      router.push(`/role/${id}?type=${tableName}`);
      
    } else {
      if (!applyUrl || applyUrl === "#") return;
      setIsCheckingAuth(true); 

      try {
        if (!supabase) throw new Error("Supabase not configured");
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
          router.push("/login"); 
        } else {
          setIsModalOpen(true); 
          document.body.style.overflow = "hidden"; 
        }
      } catch (error) {
        console.error("Auth Error:", error);
        router.push("/login"); 
      } finally {
        setIsCheckingAuth(false);
      }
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
      {/* ⚡ ROW LAYOUT: Flex-col on mobile, flex-row on desktop */}
      <div 
        onClick={handleCardClick} 
        className="w-full bg-white rounded-2xl p-5 border border-slate-200 hover:border-slate-300 transition-all duration-300 flex flex-col sm:flex-row justify-between sm:items-center gap-4 relative group hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] cursor-pointer outline-none"
      >
        
        {/* 🌟 LEFT SIDE: Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between sm:justify-start gap-4 mb-2">
            {/* Top Row: Company & Date */}
            <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
              <span className="text-slate-700 font-semibold truncate max-w-[150px]">{company}</span>
              <span>•</span>
              <span suppressHydrationWarning>{formatDate(postedDate)}</span>
            </div>
            
            {/* Mobile Star Icon */}
            {source === "Database" && (
              <div className="sm:hidden text-emerald-500" title="Verified Premium Job">
                <svg className="w-5 h-5 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
            )}
          </div>

          {/* Title */}
          <h3 className="text-lg font-semibold text-slate-900 leading-snug mb-1.5 group-hover:text-blue-600 transition-colors truncate">
            {title}
          </h3>
          
          {/* Location */}
          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <svg className="w-4 h-4 shrink-0 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{location}</span>
          </div>
        </div>

        {/* 🌟 RIGHT SIDE: Salary & Button */}
        <div className="flex items-center justify-between sm:flex-col sm:items-end sm:justify-center gap-4 sm:gap-3 pt-4 sm:pt-0 border-t sm:border-t-0 border-slate-100 shrink-0">
          
          {/* Desktop Star Icon */}
          {source === "Database" ? (
             <div className="hidden sm:block text-emerald-500" title="Verified Premium Job">
               <svg className="w-5 h-5 drop-shadow-sm" fill="currentColor" viewBox="0 0 24 24">
                 <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
               </svg>
             </div>
          ) : (
             <div className="hidden sm:block h-5"></div>
          )}

          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-slate-700 truncate pr-2">
              {salary}
            </span>
            
            {/* ⚡ Original '>' Icon Button */}
            <div className="w-9 h-9 rounded-full bg-slate-50 group-hover:bg-blue-50 border border-slate-100 group-hover:border-blue-100 flex items-center justify-center transition-colors shrink-0">
              {isCheckingAuth ? (
                <span className="w-4 h-4 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></span>
              ) : (
                <svg className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              )}
            </div>
          </div>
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