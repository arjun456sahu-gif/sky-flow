


// src/app/custom-internships/page.jsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function CustomInternshipsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [userSkills, setUserSkills] = useState([]);
  const [matchedInternships, setMatchedInternships] = useState([]);

  useEffect(() => {
    async function fetchCustomData() {
      try {
        // 1. Session Check
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) { 
          router.push("/login"); 
          return; 
        }

        // 2. Fetch User Skills from profiles table
        const { data: profile } = await supabase
          .from("profiles")
          .select("skills")
          .eq("id", session.user.id)
          .single();

        const rawSkills = profile?.skills || [];
        const skillsUpperCase = rawSkills.map(s => s.trim().toUpperCase());
        setUserSkills(skillsUpperCase);

        // 3. Fetch Data from API Route
        const response = await fetch('/api/internships');
        const result = await response.json();
        
        if (!response.ok) {
          throw new Error(result.error || "Failed to fetch internships from API");
        }

        const list = result.internships || [];

        // 4. Matchmaking Logic
        const matches = list.filter((job) => {
          let reqs = job.required_skills;
          
          if (!reqs) return false;
          if (typeof reqs === 'string') {
            reqs = reqs.split(',');
          }

          return reqs.some((r) => {
            const cleanReq = typeof r === 'string' ? r.trim().toUpperCase() : '';
            return skillsUpperCase.includes(cleanReq);
          });
        });

        setMatchedInternships(matches);
      } catch (err) {
        console.error("Error:", err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchCustomData();
  }, [router]);

  const handleSettingsNavigation = async (e) => {
    e.preventDefault();
    const { data: { session } } = await supabase.auth.getSession();
    
    if (!session) {
      router.push("/login"); 
    } else {
      router.push("/Settings"); 
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="w-6 h-6 border-2 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Header */}
        <div className="mb-8 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 font-bold text-[11px] uppercase tracking-wider mb-3">
              ⚡ Custom Matcher • Skill Based
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
              Custom & verified <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Internships</span>
            </h1>
            <p className="mt-1 text-sm text-slate-500 font-medium">
              Showing {matchedInternships.length} opportunities filtered precisely by your active tech stack.
            </p>
          </div>

          <button 
            onClick={handleSettingsNavigation}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 border border-slate-200 hover:bg-slate-200 transition shadow-sm active:scale-95 shrink-0 self-start sm:self-auto flex items-center gap-2 cursor-pointer"
          >
            ⚙️ Edit Skills
          </button>
        </div>

        {/* Active Skills Bar */}
        <div className="mb-8 flex items-center flex-wrap gap-2 bg-slate-50 border border-slate-200/80 p-4 rounded-2xl">
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mr-2">Your Skills:</span>
          {userSkills.length > 0 ? (
            userSkills.map((s) => (
              <span key={s} className="px-2.5 py-1 bg-white text-slate-700 text-xs font-bold rounded-md border border-slate-200 shadow-sm">
                {s}
              </span>
            ))
          ) : (
            <span className="text-xs text-slate-400 italic font-medium">None added</span>
          )}
        </div>

        {/* Results / Empty State */}
        {matchedInternships.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedInternships.map((job) => (
              
              /* 🌟 JOB CARD 🌟 */
              <div 
                key={job.id} 
                className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm hover:shadow-md hover:border-sky-300 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Company & Date */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-sky-50 text-sky-700 border border-sky-100 truncate max-w-[150px]">
                      {job.company || "Verified Company"}
                    </span>
                    
                    <span className="text-[11px] text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded-md shrink-0">
                      {job.created_at ? new Date(job.created_at).toLocaleDateString("en-IN", { day: "2-digit", month: "short" }) : "New"}
                    </span>
                  </div>

                  {/* 🟢 Title (Clickable link directly to job.apply_link) */}
                  <a 
                    href={job.apply|| "#"} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block group-hover:text-sky-600 transition-colors"
                  >
                    <h2 className="text-lg font-black text-slate-900 tracking-tight line-clamp-2 mb-2">
                      {job.title}
                    </h2>
                  </a>

                  {/* 🟢 Exact Location Field Binded Here */}
                  <p className="text-xs text-slate-500 font-medium flex items-center gap-1 mb-4">
                    <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {job.location || "Remote / Anywhere"}
                  </p>
                </div>

                {/* Stipend & Apply Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-4">
                  <span className="text-xs font-bold text-slate-700 truncate max-w-[140px]">
                    {job.stipend || "Stipend Disclosed"}
                  </span>
                  
                  {/* 🟢 Apply Now Button Binded to job.apply_link */}
                  <a
                    href={job.apply || "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-gradient-to-r hover:from-sky-500 hover:to-indigo-600 transition shadow-sm shrink-0"
                  >
                    Apply &rarr;
                  </a>
                </div>
              </div>

            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200">
            <p className="text-slate-600 font-semibold text-sm mb-4">
              Go to setting and add skill
            </p>
            <button 
              onClick={handleSettingsNavigation}
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition shadow-sm active:scale-95 inline-block cursor-pointer"
            >
              Go to Settings &rarr;
            </button>
          </div>
        )}

      </div>
    </div>
  );
}