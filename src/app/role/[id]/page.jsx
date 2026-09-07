"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation"; 
import { createPortal } from "react-dom";
import { createClient } from "@supabase/supabase-js";


const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabase = null;
if (typeof window !== "undefined" && supabaseUrl && supabaseKey) {
  if (!window.__supabaseClient) {
    window.__supabaseClient = createClient(supabaseUrl, supabaseKey);
  }
  supabase = window.__supabaseClient;
}

const getExpiryStatus = (expiryDate) => {
  if (!expiryDate) return { text: "Accepting Applications", state: "open" };
  try {
    const target = new Date(expiryDate);
    const today = new Date();
    if (isNaN(target.getTime())) return { text: "Accepting Applications", state: "open" };
    
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays > 3) return { text: `Closes in ${diffDays} days`, state: "open" };
    if (diffDays > 0 && diffDays <= 3) return { text: `Closes in ${diffDays} days`, state: "closing" };
    if (diffDays === 0) return { text: "Closing today!", state: "closing" };
    return { text: "Application Closed", state: "expired" };
  } catch {
    return { text: "Accepting Applications", state: "open" };
  }
};

export default function JobDetailsPage() {
  const params = useParams();
  const router = useRouter();

  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    async function fetchJobDetails() {
      try {
        if (!supabase) throw new Error("Supabase not configured");
        
        const rawId = String(params?.id || ""); 
        const cleanId = rawId.replace(/^db_/, "");
        
        let { data, error } = await supabase
          .from("verifyjob") 
          .select('*')
          .eq('id', cleanId) 
          .maybeSingle();

        if (!data) {
          const { data: internData } = await supabase
            .from("internships") 
            .select('*')
            .eq('id', cleanId) 
            .maybeSingle();
          data = internData; 
        }

        if (!data) {
          setJob(null);
          return;
        }
        
        setJob(data);
      } catch (error) {
        console.error("Error fetching job:", error);
      } finally {
        setLoading(false);
      }
    }
    
    if (params?.id) fetchJobDetails();
  }, [params?.id]);

  const handleApplyClick = async () => {
    const applyUrl = job?.apply_url || job?.applyUrl;
    if (!applyUrl || applyUrl === "#") return;
    
    setIsCheckingAuth(true); 
    try {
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
  };

  const handleConfirmApply = () => {
    const applyUrl = job?.apply_url || job?.applyUrl;
    window.open(applyUrl, "_blank", "noopener,noreferrer");
    closeModal();
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.style.overflow = "unset"; 
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center">
        <div className="w-5 h-5 border-2 border-sky-200 border-t-sky-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-screen bg-sky-50 flex items-center justify-center text-slate-500 font-medium">
        This opportunity is no longer available.
      </div>
    );
  }

  const companyName = job.company_name || job.company || "Undisclosed";
  const position = job.position || job.title || "Untitled Role";
  const stipend = job.stipend || job.salary || "Competitive";
  const location = job.location || "Remote";
  const shortDescription = job.short_description || job.description || job.full_description || "";
  
  const expiryDate = job.expiry_at || job.expiry_date || job.expires_at || job.deadline;
  const statusInfo = getExpiryStatus(expiryDate);
  const isExpired = statusInfo.state === "expired";

  const statusColors = {
    open: "bg-emerald-50 text-emerald-700 border-emerald-200/60",
    closing: "bg-amber-50 text-amber-700 border-amber-200/60",
    expired: "bg-rose-50 text-rose-700 border-rose-200/60"
  };

  return (
    // ⚡ OVERFLOW-X-HIDDEN aur RELATIVE lagaya taki background effect page se bahar na jaye
    <div className="relative min-h-screen bg-white text-slate-900 pb-32 selection:bg-sky-200 selection:text-sky-900 overflow-x-hidden">
      
      {/* 🌟 1. BASE GRADIENT (Top pe prominent Sky Blue -> Middle me light -> End me White) */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-100 via-white to-white pointer-events-none -z-20 h-full"></div>
      
      {/* 🌟 2. THE DYNAMIC HERO BLUR EFFECT (Upar center me ekdam chamakta hua blue glow) */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-sky-400/15 blur-[100px] rounded-full pointer-events-none -z-10"></div>

    
      
      <main className="relative max-w-[720px] mx-auto px-6 pt-16 z-10">
        
        {/* HUGE TITLE */}
        <h1 className="text-[36px] sm:text-[42px] leading-[1.15] font-extrabold text-slate-900 mb-8 tracking-tight">
          {position}
        </h1>

        {/* COLORED PROPERTIES */}
        <div className="flex flex-col gap-3.5 mb-10 pb-8 border-b border-sky-100/60">
          
          <div className="flex items-center">
            <div className="w-36 flex items-center gap-2 text-slate-500 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              Company
            </div>
            {/* Transparent background with blur to look premium over the gradient */}
            <div className="text-sky-800 text-sm font-semibold bg-white/50 backdrop-blur-md border border-sky-200/50 px-2.5 py-0.5 rounded-md">
              {companyName}
            </div>
          </div>

          <div className="flex items-center">
            <div className="w-36 flex items-center gap-2 text-slate-500 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              Location
            </div>
            <div className="text-slate-700 text-sm font-medium">{location}</div>
          </div>

          <div className="flex items-center">
            <div className="w-36 flex items-center gap-2 text-slate-500 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Compensation
            </div>
            <div className="text-slate-700 text-sm font-medium">{stipend}</div>
          </div>

          <div className="flex items-center">
            <div className="w-36 flex items-center gap-2 text-slate-500 text-sm font-medium">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              Status
            </div>
            <div className={`text-sm font-semibold px-2.5 py-0.5 rounded-md border ${statusColors[statusInfo.state]}`}>
              {statusInfo.text}
            </div>
          </div>
          
        </div>

        {/* DOCUMENT CONTENT (JD/SD) */}
        <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed whitespace-pre-wrap text-[15px] sm:text-base mb-10">
          {shortDescription}
        </div>

        {/* INLINE APPLY BUTTON */}
        <div className="pt-8 border-t border-slate-100">
          <button 
            onClick={handleApplyClick}
            disabled={isCheckingAuth || isExpired}
            className="w-full sm:w-auto px-8 py-3 bg-[#0f172a] hover:bg-[#1e293b] text-white font-medium rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98] disabled:active:scale-100"
          >
            {isCheckingAuth ? (
              <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : isExpired ? (
              "Application Closed"
            ) : (
              "Apply for this role"
            )}
          </button>
        </div>

      </main>

      {/* MINIMAL MODAL */}
      {isModalOpen && mounted && createPortal(
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/20 backdrop-blur-sm transition-all">
          <div className="absolute inset-0 cursor-pointer" onClick={closeModal}></div>
          <div className="relative bg-white p-7 rounded-2xl max-w-sm w-full shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] border border-sky-100 z-10">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Continue to apply</h3>
            <p className="text-slate-500 text-sm mb-8 leading-relaxed">
              You are being redirected to <span className="font-semibold text-slate-700">{companyName}</span> to complete your application securely.
            </p>
            <div className="flex gap-3 justify-end">
              <button onClick={closeModal} className="px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-lg transition-colors">
                Cancel
              </button>
              <button onClick={handleConfirmApply} className="px-5 py-2.5 text-sm font-medium text-white bg-sky-600 hover:bg-sky-700 rounded-lg shadow-sm transition-colors">
                Continue
              </button>
            </div>
          </div>
        </div>,
        document.body 
      )}
    </div>
  );
}