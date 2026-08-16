export async function fetchAdzunaJobs({
  query = "software engineer",
  location = "",
  page = 1,
}) {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    console.error("Adzuna API keys are missing in environment variables!");
    return [];
  }

  try {
    // ⚡ FIX 1: URL me '/in/' pehle se hai, toh 'where' ki zaroorat nahi hai (clean URL).
    // ⚡ FIX 2: Default query ko neutral 'software engineer' rakha hai taaki confuse na ho.
    let url = `https://api.adzuna.com/v1/api/jobs/in/search/${page}?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&results_per_page=20&sort_by=date`;

    // Agar location explicitly di gayi ho (jaise 'Bangalore' ya 'Mumbai'), tabhi 'where' add karo
    if (location && location.toLowerCase() !== "india") {
      url += `&where=${encodeURIComponent(location)}`;
    }

    const response = await fetch(url, {
      next: { revalidate: 1800 }, // 30 minutes caching (agar Next.js server components me use kar rahe ho)
    });

    if (!response.ok) {
      throw new Error(`Adzuna API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error("Error fetching Adzuna jobs:", error);
    return [];
  }
}
