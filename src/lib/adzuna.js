// src/lib/adzuna.js

export async function fetchAdzunaJobs({ query = "software internship", location = "India", page = 1 } = {}) {
  // 1. Environment variables ko safely extract karein
  const appId = process.env.ADZUNA_APP_ID;
  const appKey = process.env.ADZUNA_APP_KEY;

  // 2. Safety Guard: Agar API keys nahi hain toh crash hone se bachayein
  if (!appId || !appKey) {
    console.error("❌ ADZUNA_APP_ID ya ADZUNA_APP_KEY .env.local me missing hai!");
    return [];
  }

  try {
    // 3. URLSearchParams me safely sabhi parameters pass karein
    const queryParams = new URLSearchParams({
      app_id: appId.toString(),
      app_key: appKey.toString(),
      what: query || "tech student",
      where: location || "India",
      results_per_page: "500",
      "content-type": "application/json", // FIXED: Hyphen (-) wali key ko quotes me wrap kiya
    });

    // Adzuna ka API endpoint
    const url = `https://api.adzuna.com/v1/api/jobs/in/search/${page || 1}?${queryParams.toString()}`;

    const response = await fetch(url, {
      next: { revalidate: 3600 }, // 1 ghante tak data cache rakhega
    });

    if (!response.ok) {
      throw new Error(`Adzuna API Error: ${response.status} - ${response.statusText}`);
    }

    const data = await response.json();
    return data.results || [];

  } catch (error) {
    console.error("Shared Fetch Error in Adzuna API:", error.message);
    return [];
  }
}