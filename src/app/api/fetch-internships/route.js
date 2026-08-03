

// export async function GET() {
//   const keyword = "Software Engineer Intern OR React Internship OR Frontend Intern OR IT Internship";
//   const location = "India";
  
//   // फुल-टाइम जॉब्स को हटाने के लिए सख्त फिल्टर
//   const isStrictlyInternship = (title) => /intern|internship|trainee/i.test(title || "");

//   let allInternships = [];

//   // 1. ADZUNA API FETCH
//   try {
//     if (process.env.ADZUNA_ID && process.env.ADZUNA_KEY) {
//       const adzunaUrl = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${process.env.ADZUNA_ID}&app_key=${process.env.ADZUNA_KEY}&results_per_page=5&what=${encodeURIComponent(keyword)}&where=${encodeURIComponent(location)}`;
//       const res = await fetch(adzunaUrl);
//       const data = await res.json();
      
//       const adzunaJobs = (data.results || [])
//         .filter(job => isStrictlyInternship(job.title))
//         .slice(0, 2)
//         .map(job => ({
//           id: job.id || Math.random().toString(),
//           title: job.title,
//           company: job.company?.display_name || "Tech Company",
//           location: job.location?.display_name || "India / Remote",
//           salary: job.salary_min && job.salary_max ? `₹${Math.round(job.salary_min/1000)}k - ₹${Math.round(job.salary_max/1000000)}k/yr` : "Not Disclosed",
//           url: job.redirect_url || "#",
//           created: job.created,
//           source: "Adzuna"
//         }));
//       allInternships.push(...adzunaJobs);
//     }
//   } catch (err) {
//     console.error("Adzuna Error:", err.message);
//   }

//   // 2. JOOBLE API FETCH
//   try {
//     if (process.env.JOOBLE_KEY) {
//       const joobleUrl = `https://jooble.org/api/${process.env.JOOBLE_KEY}`;
//       const res = await fetch(joobleUrl, {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ keywords: keyword, location: location, resultonpage: 5 })
//       });
//       const data = await res.json();
      
//       const joobleJobs = (data.jobs || [])
//         .filter(job => isStrictlyInternship(job.title))
//         .slice(0, 2)
//         .map(job => ({
//           id: job.id || Math.random().toString(),
//           title: job.title,
//           company: job.company || "IT Company",
//           location: job.location || "India",
//           salary: job.salary || "Not Disclosed",
//           url: job.link || "#",
//           created: job.updated || new Date().toISOString(),
//           source: "Jooble"
//         }));
//       allInternships.push(...joobleJobs);
//     }
//   } catch (err) {
//     console.error("Jooble Error:", err.message);
//   }

//   // 3. TALENT.COM API FETCH
//   try {
//     if (process.env.TALENT_PARTNER_ID) {
//       const talentUrl = `https://www.talent.com/services/api-v1/in?k=${encodeURIComponent(keyword)}&l=${encodeURIComponent(location)}&limit=5&format=json&partner=${process.env.TALENT_PARTNER_ID}`;
//       const res = await fetch(talentUrl);
//       const data = await res.json();
      
//       const talentJobs = (data.data || [])
//         .filter(job => isStrictlyInternship(job.title))
//         .slice(0, 2)
//         .map(job => ({
//           id: job.id || Math.random().toString(),
//           title: job.title,
//           company: job.company || "Software Firm",
//           location: job.location || "Remote",
//           salary: job.salary || "Not Disclosed",
//           url: job.url || "#",
//           created: job.date || new Date().toISOString(),
//           source: "Talent.com"
//         }));
//       allInternships.push(...talentJobs);
//     }
//   } catch (err) {
//     console.error("Talent.com Error:", err.message);
//   }

//   return Response.json({ success: true, count: allInternships.length, data: allInternships });
// }


export async function GET() {
  const keyword = "Developer Intern OR Fresher Internship";
  const searchLocation = "Remote"; 

  // ==========================================
  // 🛡️ STRICT FILTERS (Title + Description)
  // ==========================================

  // 1. Strictly 0 Experience Check
  // Ab hum title ke saath-saath Description/Snippet bhi check karenge
  const isStrictlyInternship = (title, description = "") => {
    const t = (title || "").toLowerCase();
    const d = (description || "").toLowerCase();
    const combinedText = `${t} ${d}`;
    
    // Title me 'intern', 'trainee', ya 'fresher' zaroor hona chahiye
    const hasIntern = /intern|trainee|fresher/i.test(t);
    
    // 🚨 EXPERIENCED WORDS BLOCKER (Regex)
    // Yeh check karega: "1 year", "2+ years", "minimum 1 year", "senior", "lead", "full-time"
    // (Lekin "0 years" ya "no experience" ko block nahi karega)
    const asksForExperience = /senior|lead|manager|director|full-time|full time|[1-9]\+?\s*years?\s*exp|[1-9]\+?\s*years?\s*of|minimum\s+[1-9]\s*year/i.test(combinedText);
    
    return hasIntern && !asksForExperience;
  };

  // 2. Strictly Remote Check (Description me bhi check karega)
  const isStrictlyRemote = (loc, title, description = "") => {
    const text = `${loc} ${title} ${description}`.toLowerCase();
    return text.includes("remote") || text.includes("wfh") || text.includes("work from home");
  };

  // 3. Stipend Check
  const formatSalary = (salaryStr, salaryMin) => {
    if (salaryMin && salaryMin > 0) return `₹${Math.round(salaryMin/1000)}k+ Stipend`;
    
    const s = (salaryStr || "").toLowerCase();
    if (s.includes("unpaid")) return null; 
    if (s === "" || s.includes("not disclosed") || s.includes("0/yr")) return "Stipend (Check Link)"; 
    
    return salaryStr;
  };

  const cleanDate = (dateVal) => {
    try {
      return new Date(dateVal || Date.now()).toISOString();
    } catch {
      return new Date().toISOString();
    }
  };

  let allInternships = [];

  // ==========================================
  // 1. ADZUNA API FETCH
  // ==========================================
  try {
    if (process.env.ADZUNA_ID && process.env.ADZUNA_KEY) {
      const adzunaUrl = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${process.env.ADZUNA_ID}&app_key=${process.env.ADZUNA_KEY}&results_per_page=30&what=${encodeURIComponent("intern")}&where=${encodeURIComponent(searchLocation)}`;
      const res = await fetch(adzunaUrl);
      const data = await res.json();
      
      const adzunaJobs = (data.results || [])
        // Yahan ab job.description bhi pass kar rahe hain
        .filter(job => 
          isStrictlyInternship(job.title, job.description) && 
          isStrictlyRemote(job.location?.display_name, job.title, job.description)
        )
        .map(job => {
          const salary = formatSalary(null, job.salary_min);
          if (!salary) return null; 
          
          return {
            id: job.id || Math.random().toString(),
            title: job.title,
            company: job.company?.display_name || "Tech Company",
            location: "Remote / WFH",
            salary: salary,
            url: job.redirect_url || "#",
            created: cleanDate(job.created),
            source: "Adzuna"
          };
        })
        .filter(Boolean)
        .slice(0, 3);

      allInternships.push(...adzunaJobs);
    }
  } catch (err) {
    console.error("Adzuna Error:", err.message);
  }

  // ==========================================
  // 2. JOOBLE API FETCH
  // ==========================================
  try {
    if (process.env.JOOBLE_KEY) {
      const joobleUrl = `https://jooble.org/api/${process.env.JOOBLE_KEY}`;
      const res = await fetch(joobleUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ keywords: "intern IT", location: searchLocation, resultonpage: 30 })
      });
      const data = await res.json();
      
      const joobleJobs = (data.jobs || [])
        // Jooble job.snippet bhejta hai (description ki jagah)
        .filter(job => 
          isStrictlyInternship(job.title, job.snippet) && 
          isStrictlyRemote(job.location, job.title, job.snippet)
        )
        .map(job => {
          const salary = formatSalary(job.salary);
          if (!salary) return null;
          
          return {
            id: job.id || Math.random().toString(),
            title: job.title,
            company: job.company || "IT Company",
            location: "Remote / WFH",
            salary: salary,
            url: job.link || "#",
            created: cleanDate(job.updated),
            source: "Jooble"
          };
        })
        .filter(Boolean)
        .slice(0, 3);

      allInternships.push(...joobleJobs);
    }
  } catch (err) {
    console.error("Jooble Error:", err.message);
  }

  // ==========================================
  // 3. TALENT.COM API FETCH
  // ==========================================
  try {
    if (process.env.TALENT_PARTNER_ID) {
      const talentUrl = `https://www.talent.com/services/api-v1/in?k=${encodeURIComponent("intern")}&l=${encodeURIComponent(searchLocation)}&limit=30&format=json&partner=${process.env.TALENT_PARTNER_ID}`;
      const res = await fetch(talentUrl);
      const data = await res.json();
      
      const talentJobs = (data.data || [])
        // Talent.com me description field hoti hai
        .filter(job => 
          isStrictlyInternship(job.title, job.description) && 
          isStrictlyRemote(job.location, job.title, job.description)
        )
        .map(job => {
          const salary = formatSalary(job.salary);
          if (!salary) return null;

          return {
            id: job.id || Math.random().toString(),
            title: job.title,
            company: job.company || "Software Firm",
            location: "Remote / WFH",
            salary: salary,
            url: job.url || "#",
            created: cleanDate(job.date),
            source: "Talent.com"
          };
        })
        .filter(Boolean)
        .slice(0, 3);

      allInternships.push(...talentJobs);
    }
  } catch (err) {
    console.error("Talent.com Error:", err.message);
  }

  return Response.json({ success: true, count: allInternships.length, data: allInternships });
}