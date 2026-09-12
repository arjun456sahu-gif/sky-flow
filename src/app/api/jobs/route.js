import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

// ⚡ 1. NEXT.JS CACHE CONFIG (Revalidate every 1 hour)
// Yeh batata hai ki server is API ka result 3600 seconds (1 ghanta) tak yaad rakhega
export const revalidate = 3600; 

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  
  const rawLimit = searchParams.get("limit") || "20";
  // Maximum limit ko 50 pe cap kar diya hai taki API overload na ho
  const totalLimit = Math.min(parseInt(rawLimit, 10) || 20, 50); 

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json({ error: "Database configuration missing" }, { status: 500 });
  }

  try {
    const supabase = createClient(supabaseUrl, supabaseKey);
    
    // ==========================================
    // ⚡ FETCH FROM SUPABASE ONLY
    // ==========================================
    const { data, error } = await supabase
      .from("verifyjob") 
      .select("*")
      .order("created_at", { ascending: false })
      .limit(totalLimit);

    if (error) {
      throw error;
    }

    // Data Mapping
    const dbJobs = data ? data.map((job) => ({
      id: `db_${job.id}`,
      title: job.title,
      company: job.company_name || job.company || "Direct Employer",
      location: job.location || "Remote",
      salary: job.salary || "Stipend Disclosed",
      postedDate: job.created_at || "Today",     
      applyUrl: job.apply_url || job.url || "#", 
      source: "Database" 
    })) : [];

    // ==========================================
    // ⚡ 2. CDN & BROWSER CACHE HEADERS (Vercel Cache)
    // ==========================================
    return NextResponse.json(
      { jobs: dbJobs }, 
      { 
        status: 200,
        headers: {
          // 's-maxage' CDN ko 1 ghanta (3600s) cache karne bolta hai
          // 'stale-while-revalidate' agle 24 ghante (86400s) tak purana data dikhayega jab tak naya background me fetch ho
          'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
        },
      }
    );

  } catch (error) {
    console.error("Database fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch data" }, { status: 500 });
  }
}