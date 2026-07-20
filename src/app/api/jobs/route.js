// import { NextResponse } from 'next/server';

// // ध्यान दें: यहाँ 'export default' नहीं है, सिर्फ 'export async function GET' है
// export async function GET() {
//   try {
//     const apiUrl = process.env.VITE_API_URL ;

//     const response = await fetch(apiUrl, {
//       method: 'GET',
//       headers: {
//         'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
//         'Accept': 'application/json',
//       },
//       next: { revalidate: 300 }
//     });

//     if (!response.ok) {
//       throw new Error(`Status: ${response.status}`);
//     }

//     const data = await response.json();
//     const jobs = data.data || [];

//     const formattedJobs = jobs.map((job) => ({
//       id: job.slug || String(Math.random()),
//       title: job.title || "Software Engineer",
//       company: job.company_name || "Tech Company",
//       location: job.location || "Remote",
//       salary: "Not Disclosed",
//       type: (job.job_types && job.job_types[0]) ? job.job_types[0] : "Full-Time",
//       postedDate: job.created_at ? new Date(job.created_at * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : "Recently",
//       tags: job.tags || ["Tech", "Remote"],
//       applyUrl: job.url || "#",
//       source: "Arbeitnow"
//     }));

//     return NextResponse.json({ success: true, jobs: formattedJobs });

//   } catch (error) {
//     console.error("Backend Error:", error.message);
//     return NextResponse.json({ success: false, jobs: [], error: error.message }, { status: 500 });
//   }
// }


import { NextResponse } from 'next/server';

export async function GET() {
  try {
    // 1. Environment variable se API link uthaya
    const apiUrl = process.env.VITE_API_URL;

    if (!apiUrl) {
      return NextResponse.json({ jobs: [], error: "API URL environment variable me nahi mila" }, { status: 500 });
    }

    // 2. Bahari server se data fetch kiya
    const res = await fetch(apiUrl, {
      next: { revalidate: 300 }, // 5 min cache
      headers: {
        'Accept': 'application/json',
      }
    });

    if (!res.ok) {
      throw new Error(`External API status: ${res.status}`);
    }

    const data = await res.json();

    // 3. Page.js ko saaf-suthra data bheja
    return NextResponse.json({ jobs: data.data || [] });

  } catch (error) {
    console.error("Backend API Error:", error.message);
    return NextResponse.json({ jobs: [], error: error.message }, { status: 500 });
  }
}