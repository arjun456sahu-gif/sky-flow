// src/app/api/jobs/route.js
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "internship";
  
  const rawLimit = searchParams.get("limit") || "20";
  const limit = Math.min(parseInt(rawLimit, 10) || 20, 20);

  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    return NextResponse.json({ error: "API KEYS MISSING", jobs: [] }, { status: 200 });
  }

  try {
    // ⚡ FIX: URL ekdum clean kar diya! No '_t', No 'where=India' (/in/ is enough).
    const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&results_per_page=${limit}&sort_by=date`;

    const res = await fetch(url, {
      cache: 'no-store' // ⚡ URL dirty kiye bina Next.js cache ko bypass karne ka best tarika
    });

    if (!res.ok) {
      // Agar ab bhi error aaya, toh browser me cleanly dikhega bina app ko crash kiye
      const errorMsg = await res.text();
      return NextResponse.json({ 
        error: `Adzuna API Error (${res.status})`, 
        details: errorMsg,
        jobs: [] 
      }, { status: 200 });
    }

    const data = await res.json();
    return NextResponse.json({ jobs: data.results || [] }, { status: 200 });

  } catch (error) {
    return NextResponse.json({ jobs: [] }, { status: 200 });
  }
}