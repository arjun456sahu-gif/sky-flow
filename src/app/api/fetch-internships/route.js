
// import { NextResponse } from 'next/server';
// import { fetchExternalJobs } from '@/lib/getJobsData';

// export async function GET() {
//   // Bhale hi koi bahar se ya mobile app se is API ko call kare, data mil jayega
//   const jobs = await fetchExternalJobs();
//   return NextResponse.json({ jobs });
// }


//*************************************************************
// export async function GET() {
//   const keyword = "Software Engineer Intern OR React Internship";
//   const location = "India";

//   // 1. URL बनाओ
//   const adzunaUrl = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${process.env.ADZUNA_ID}&app_key=${process.env.ADZUNA_KEY}&results_per_page=5&what=${encodeURIComponent(keyword)}&where=${encodeURIComponent(location)}`;

//   // 2. डिबग के लिए टर्मिनल में प्रिंट करो (इससे पता चलेगा URL सही बना या undefined)
//   console.log("My Fetch URL is:", adzunaUrl);

//   try {
//     // 3. ध्यान दो: यहाँ एकदम सही वेरिएबल का नाम (adzunaUrl) होना चाहिए
//     const adzunaRes = await fetch(adzunaUrl); 
    
//     if (!adzunaRes.ok) {
//       throw new Error(`API Error Status: ${adzunaRes.status}`);
//     }

//     const adzunaData = await adzunaRes.json();
    
//     // सिर्फ 2 इंटर्नशिप छांटने का लॉजिक
//     const internships = (adzunaData.results || [])
//       .slice(0, 2)
//       .map(job => ({
//         title: job.title,
//         company: job.company.display_name,
//         location: job.location.display_name,
//         url: job.redirect_url,
//         source: "Adzuna"
//       }));

//     return Response.json({ success: true, count: internships.length, data: internships });

//   } catch (error) {
//     console.error("Fetch Failed:", error.message);
//     return Response.json({ success: false, error: error.message }, { status: 500 });
//   }
// }

//****************************************************************************** */

export async function GET() {
  const keyword = "Software Engineer Intern OR React Internship OR Frontend Intern OR IT Internship";
  const location = "India";
  
  // फुल-टाइम जॉब्स को हटाने के लिए सख्त फिल्टर
  const isStrictlyInternship = (title) => /intern|internship|trainee/i.test(title || "");

  let allInternships = [];

  // 1. ADZUNA API FETCH
  try {
    if (process.env.ADZUNA_ID && process.env.ADZUNA_KEY) {
      const adzunaUrl = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${process.env.ADZUNA_ID}&app_key=${process.env.ADZUNA_KEY}&results_per_page=5&what=${encodeURIComponent(keyword)}&where=${encodeURIComponent(location)}`;
      const res = await fetch(adzunaUrl);
      const data = await res.json();
      
      const adzunaJobs = (data.results || [])
        .filter(job => isStrictlyInternship(job.title))
        .slice(0, 2)
        .map(job => ({
          id: job.id || Math.random().toString(),
          title: job.title,
          company: job.company?.display_name || "Tech Company",
          location: job.location?.display_name || "India / Remote",
          salary: job.salary_min && job.salary_max ? `₹${Math.round(job.salary_min/1000)}k - ₹${Math.round(job.salary_max/1000000)}k/yr` : "Not Disclosed",
          url: job.redirect_url || "#",
          created: job.created,
          source: "Adzuna"
        }));
      allInternships.push(...adzunaJobs);
    }
  } catch (err) {
    console.error("Adzuna Error:", err.message);
  }

  // 2. JOOBLE API FETCH
  try {
    if (process.env.JOOBLE_KEY) {
      const joobleUrl = `https://jooble.org/api/${process.env.JOOBLE_KEY}`;
      const res = await fetch(joobleUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: keyword, location: location, resultonpage: 5 })
      });
      const data = await res.json();
      
      const joobleJobs = (data.jobs || [])
        .filter(job => isStrictlyInternship(job.title))
        .slice(0, 2)
        .map(job => ({
          id: job.id || Math.random().toString(),
          title: job.title,
          company: job.company || "IT Company",
          location: job.location || "India",
          salary: job.salary || "Not Disclosed",
          url: job.link || "#",
          created: job.updated || new Date().toISOString(),
          source: "Jooble"
        }));
      allInternships.push(...joobleJobs);
    }
  } catch (err) {
    console.error("Jooble Error:", err.message);
  }

  // 3. TALENT.COM API FETCH
  try {
    if (process.env.TALENT_PARTNER_ID) {
      const talentUrl = `https://www.talent.com/services/api-v1/in?k=${encodeURIComponent(keyword)}&l=${encodeURIComponent(location)}&limit=5&format=json&partner=${process.env.TALENT_PARTNER_ID}`;
      const res = await fetch(talentUrl);
      const data = await res.json();
      
      const talentJobs = (data.data || [])
        .filter(job => isStrictlyInternship(job.title))
        .slice(0, 2)
        .map(job => ({
          id: job.id || Math.random().toString(),
          title: job.title,
          company: job.company || "Software Firm",
          location: job.location || "Remote",
          salary: job.salary || "Not Disclosed",
          url: job.url || "#",
          created: job.date || new Date().toISOString(),
          source: "Talent.com"
        }));
      allInternships.push(...talentJobs);
    }
  } catch (err) {
    console.error("Talent.com Error:", err.message);
  }

  return Response.json({ success: true, count: allInternships.length, data: allInternships });
}