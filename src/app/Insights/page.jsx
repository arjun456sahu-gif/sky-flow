// src/app/custom-internships/page.jsx
"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import JobCard from "@/components/JobCard"; // 👈 ADDED: JobCard Import kiya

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
              Custom  <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">Internships</span>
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

        {/* Results / Empty States Logic */}
        {matchedInternships.length > 0 ? (
          /* ⚡ STATE 1: MATCHES FOUND (NOW USING <JobCard />) */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {matchedInternships.map((job) => {
              // Yahan hum API ke data ko JobCard ke hisaab se set kar rahe hain
              const mappedJob = {
                id: job.id,
                title: job.title,
                company: job.company || "Verified Company",
                location: job.location || "Remote / Anywhere",
                salary: job.stipend || "Stipend Disclosed",
                postedDate: job.created_at, // Date automatically format ho jayegi
                applyUrl: job.apply || "#", // Apply URL jo popup trigger karega
              };

              return <JobCard key={job.id} job={mappedJob} />;
            })}
          </div>
        ) : userSkills.length > 0 ? (
          /* STATE 2: SKILLS EXIST, BUT NO MATCHES FOUND */
          <div className="text-center py-20 px-4 bg-slate-50/50 rounded-3xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center">
            <div className="w-20 h-20 bg-white rounded-full shadow-sm border border-slate-100 flex items-center justify-center mb-6">
              <svg className="w-10 h-10 text-slate-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 13a3 3 0 100-6 3 3 0 000 6z" />
              </svg>
            </div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">No perfect matches... yet!</h3>
            <p className="text-slate-500 font-medium text-sm max-w-md mx-auto mb-8 leading-relaxed">
              We couldn't find active roles requiring your exact current skills. Try adding broader technologies to your profile, or explore all open internships.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link 
                href="/explore" 
                className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 transition shadow-sm active:scale-95 text-center"
              >
                Explore All Roles
              </Link>
              <button 
                onClick={handleSettingsNavigation}
                className="px-6 py-3 rounded-xl text-sm font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition shadow-sm active:scale-95"
              >
                Update Skills
              </button>
            </div>
          </div>
        ) : (
          /* STATE 3: NO SKILLS ADDED AT ALL */
          <div className="text-center py-16 bg-slate-50 rounded-3xl border border-slate-200">
            <div className="w-16 h-16 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-black text-slate-900 mb-2">Setup Your Profile</h3>
            <p className="text-slate-500 font-medium text-sm mb-6 max-w-sm mx-auto">
              Add your tech stack in settings to start getting personalized internship matches instantly.
            </p>
            <button 
              onClick={handleSettingsNavigation}
              className="px-6 py-3 rounded-xl text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 transition shadow-sm active:scale-95 inline-block cursor-pointer"
            >
              Go to Settings &rarr;
            </button>
          </div>
        )}

      </div>
    </div>
  );
}