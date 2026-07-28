

export async function fetchAdzunaJobs({ query = "internship", location = "India", page = 1 }) {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    console.error("Adzuna API keys are missing in environment variables!");
    return [];
  }

  try {
    // 1. URL me 'sort_by=date' aur 'results_per_page=20' joda hai taaki LATEST 20 jobs hi aayein
    const url = `https://api.adzuna.com/v1/api/jobs/in/search/${page}?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&where=${encodeURIComponent(location)}&results_per_page=20&sort_by=date`;

    // 2. Next.js ko bola hai ki is fetch ko har 1800 seconds (30 mins) me revalidate/refresh kare
    const response = await fetch(url, {
      next: { revalidate: 1800 }, // 1800 seconds = 30 minutes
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