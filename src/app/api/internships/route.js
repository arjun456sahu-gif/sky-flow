import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

export async function GET() {
  const totalLimit = 20; // 👈 Seedha 20 ki limit

  let dbJobs = [];
  let adzunaJobs = [];

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // ==========================================
  // 1. SUPABASE FETCH (Database Priority)
  // ==========================================
  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey);
      
      const { data, error } = await supabase
        .from("internships")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(totalLimit);

      if (data && !error) {
        dbJobs = data.map((job) => ({
          id: `db_${job.id}`,
          title: job.position, 
          company: job.company_name, 
          location: job.location || "Remote",
          salary: job.stipend || "Unpaid", 
          postedDate: job.created_at,     
          applyUrl: job.apply_url || "#", 
          source: "Database" 
        }));
      }
    } catch (dbError) {
      console.error("Database error:", dbError);
    }
  }

  // ==========================================
  // 2. ADZUNA FALLBACK 
  // ==========================================
  const remainingSlots = totalLimit - dbJobs.length; 

  if (remainingSlots > 0) {
    const appId = process.env.ADZUNA_APP_ID;
    const appKey = process.env.ADZUNA_APP_KEY;

    if (appId && appKey) {
      try {
        const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=internship&results_per_page=${remainingSlots}&sort_by=date`;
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

  // Database jobs pehle ayengi, fir Adzuna ki
  return NextResponse.json({ jobs: [...dbJobs, ...adzunaJobs] }, { status: 200 });
}