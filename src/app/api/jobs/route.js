import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "internship";
  
  const rawLimit = searchParams.get("limit") || "20";
  const totalLimit = Math.min(parseInt(rawLimit, 10) || 20, 20); 

  let dbJobs = [];
  let adzunaJobs = [];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // ==========================================
  // 1. FETCH FROM SUPABASE (Priority #1)
  // ==========================================
  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      const { data, error } = await supabase
        .from("verifyjob") // 👈 YAHAN FIX KAR DIYA HAI!
        .select("*")
        .order("created_at", { ascending: false })
        .limit(totalLimit);

      if (data && !error) {
        dbJobs = data.map((job) => ({
          id: `db_${job.id}`,
          title: job.title,
          company: job.company_name || job.company || "Direct Employer",
          location: job.location || "Remote",
          salary: job.salary || "Stipend Disclosed",
          postedDate: job.created_at || "Today",     
          applyUrl: job.apply_url || job.url || "#", 
          source: "Database" 
        }));
      }
    } catch (dbError) {
      console.error("Database fetch error:", dbError);
    }
  }

  // ==========================================
  // 2. CALCULATE REMAINING SLOTS
  // ==========================================
  const remainingSlots = totalLimit - dbJobs.length; 

  // ==========================================
  // 3. FETCH FROM ADZUNA (Fallback)
  // ==========================================
  if (remainingSlots > 0) {
    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;

    if (appId && appKey) {
      try {
        const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&results_per_page=${remainingSlots}&sort_by=date`;
        const res = await fetch(url, { cache: 'no-store' });

        if (res.ok) {
          const data = await res.json();
          if (data.results) {
            adzunaJobs = data.results.map((job) => ({
              id: `adzuna_${job.id}`,
              title: job.title,
              company: job.company?.display_name || "Verified Company",
              location: job.location?.display_name || "India",
              salary: job.salary_min ? `₹${Math.round(job.salary_min).toLocaleString()} /mo` : "Stipend Disclosed",
              postedDate: job.created,            
              applyUrl: job.redirect_url || "#",  
              source: "Adzuna"
            }));
          }
        }
      } catch (adzError) {
        console.error("Adzuna API Error:", adzError);
      }
    }
  }

  const combinedJobs = [...dbJobs, ...adzunaJobs];
  return NextResponse.json({ jobs: combinedJobs }, { status: 200 });
}