// src/app/api/jobs/route.js
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query") || "internship";
  
  const rawLimit = searchParams.get("limit") || "40";
  const limit = Math.min(parseInt(rawLimit, 20), 40);

  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    return NextResponse.json({ jobs: [], error: "API keys missing in .env.local" }, { status: 200 });
  }

  try {
    const timeWindow = Math.floor(Date.now() / (30 * 60 * 1000));

    // STRICT 24-HOUR FILTER & SAFE PARAMS
    const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&where=India&results_per_page=${limit}&max_days_old=1&sort_by=date&_t=${timeWindow}`;

    const res = await fetch(url, {
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      console.warn(`Adzuna API warning (${res.status}) for query "${query}"`);
      return NextResponse.json({ jobs: [] }, { status: 200 });
    }

    const data = await res.json();
    return NextResponse.json({ jobs: data.results || [] }, { status: 200 });
  } catch (error) {
    console.error(`Route Error for "${query}":`, error.message);
    return NextResponse.json({ jobs: [] }, { status: 200 });
  }
}