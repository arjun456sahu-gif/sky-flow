// src/lib/getJobsData.js

export async function fetchExternalJobs() {
  try {
    // .env se securely link uthayega
    const apiUrl = process.env.VITE_API_URL;

    const res = await fetch(apiUrl, {
      next: { revalidate: 300 }, // 5 min cache
      headers: {
        'Accept': 'application/json',
      }
    });

    if (!res.ok) {
      console.error(`External API error: ${res.status}`);
      return [];
    }

    const data = await res.json();
    return data.data || [];
  } catch (error) {
    console.error("Shared Fetch Error:", error.message);
    return [];
  }
}