


// src/components/JobCard.jsx
"use client";

import React, { useState, useEffect } from "react";
import { createPortal } from "react-dom"; // 👈 ADDED: Screen ke sabse upar popup dikhane ke liye

// 🕒 FINAL PRO DATE FIX
const formatDate = (dateString) => {
  if (!dateString) return "Today";
  
  const str = String(dateString).toLowerCase();
  if (str === "today" || str === "just now") return "Today";
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString; 

    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    
    if (diffInMs <= 0) return "Today"; 
    
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) return "Today";
    if (diffInDays === 1) return "Yesterday";
    if (diffInDays < 30) return `${diffInDays}d ago`;

    return date.toLocaleDateString("en-IN", {
      timeZone: "UTC", 
      day: "2-digit",
      month: "short",
    });
  } catch (error) {
    return dateString;
  }
};

export default React.memo(function JobCard({ job }) {
  const {
    title = "Senior UX Designer",
    company = "OneTrust",
    location = "",
    salary = "Stipend Disclosed on Site",
    postedDate = "Today",
    applyUrl = "#",
  } = job || {};

  // States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false); // 👈 ADDED: Portal ke liye Hydration check

  // Hydration fix for Portal
  useEffect(() => {
    setMounted(true);
  }, []);

  // Handlers
  const handleApplyClick = (e) => {
    e.preventDefault();
    if (applyUrl && applyUrl !== "#") {
      setIsModalOpen(true);
      // Background scroll rokne ke liye
      document.body.style.overflow = "hidden"; 
    }
  };

  const handleConfirmApply = () => {
    window.open(applyUrl, "_blank", "noopener,noreferrer");
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "unset"; // Background scroll wapas chalu
  };

  return (
    <>
      <div className="bg-white rounded-[24px] sm:rounded-[28px] p-6 border border-slate-200/80 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:border-slate-300 transition-all duration-200 flex flex-col justify-between h-full group">
        
        {/* 1. Top Row */}
        <div>
          <div className="flex items-center justify-between gap-2 mb-5">
            <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#EFF8FF] text-[#0070F3] border border-[#D8EEFF] truncate max-w-[180px]">
              {company}
            </span>
            <span 
              suppressHydrationWarning={true}
              className="px-3 py-1.5 rounded-full text-xs font-bold bg-[#EAF8F1] text-[#0F8648] shrink-0"
            >
              {formatDate(postedDate)}
            </span>
          </div>

          {/* 2. Middle Row */}
          <div className="mb-6">
            <button 
              onClick={handleApplyClick}
              className="block group-hover:text-blue-600 transition-colors text-left cursor-pointer w-full"
            >
              <h3 className="text-lg sm:text-xl font-black text-slate-950 line-clamp-2 leading-snug mb-2 tracking-tight hover:underline decoration-blue-300">
                {title}
              </h3>
            </button>

            <p className="text-xs sm:text-sm text-slate-500 font-medium flex items-center gap-1.5 mt-2">
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span className="truncate">{location || "Remote"}</span>
            </p>
          </div>
        </div>

        {/* 3. Footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3 mt-auto">
          <span className="text-xs sm:text-sm font-bold text-slate-800 truncate">
            {salary}
          </span>
          <button
            onClick={handleApplyClick}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold text-white bg-[#0A1128] hover:bg-slate-800 active:scale-95 transition-all shadow-sm shrink-0 flex items-center gap-1.5 cursor-pointer"
          >
            <span>Apply</span>
            <span className="text-base leading-none">&rarr;</span>
          </button>
        </div>
      </div>

      {/* 🚀 REACT PORTAL: Yeh modal ab sidha <body> mein render hoga, Navbar/Footer ke upar! */}
      {isModalOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-fade-in">
          
          {/* Modal Background Click to Close */}
          <div className="absolute inset-0 cursor-pointer" onClick={closeModal}></div>

          {/* Modal Card */}
          <div className="relative bg-white rounded-[2rem] p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100 transform transition-all animate-fade-in-up z-10">
            
            <div className="w-16 h-16 bg-[#EFF8FF] text-[#0070F3] rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-sm border border-[#D8EEFF]">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-black text-slate-900 text-center mb-3 tracking-tight">Almost there!</h3>
            
            <p className="text-sm text-slate-500 font-medium text-center mb-8 leading-relaxed">
              You are being securely redirected to <strong className="text-slate-800">{company}</strong>'s official portal to complete your application. Best of luck! 🚀
            </p>
            
            <div className="flex gap-3">
              <button
                onClick={closeModal}
                className="flex-1 py-3.5 rounded-xl font-bold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmApply}
                className="flex-1 py-3.5 rounded-xl font-bold text-white bg-[#0A1128] hover:bg-slate-800 transition-colors shadow-md active:scale-95"
              >
                Continue
              </button>
            </div>
          </div>
        </div>,
        document.body // 👈 Yeh jaadu hai! Isse modal sabse upar aa jayega.
      )}
    </>
  );
});