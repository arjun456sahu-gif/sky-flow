// src/lib/getJobsData.js

export async function fetchJobsByQuery({ query = "internship", limit = 20 } = {}) {
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  if (!appId || !appKey) {
    console.warn("ADZUNA credentials are missing.");
    return { jobs: [] };
  }

  const safeLimit = Math.min(Math.max(Number(limit) || 20, 1), 20);
  const timeWindow = Math.floor(Date.now() / (30 * 60 * 1000));
  const url = `https://api.adzuna.com/v1/api/jobs/in/search/1?app_id=${appId}&app_key=${appKey}&what=${encodeURIComponent(query)}&where=India&results_per_page=${safeLimit}&sort_by=date&_t=${timeWindow}`;

  try {
    const res = await fetch(url, { next: { revalidate: 1800 } });

    if (!res.ok) {
      console.error(`Adzuna API error: ${res.status}`);
      return { jobs: [] };
    }

    const data = await res.json();
    return { jobs: data.results || [] };
  } catch (error) {
    console.error("Adzuna fetch failed:", error.message);
    return { jobs: [] };
  }
}

export async function fetchExternalJobs() {
  return fetchJobsByQuery({ query: "internship", limit: 20 });
}