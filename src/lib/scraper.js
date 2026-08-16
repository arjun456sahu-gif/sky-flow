// src/lib/scraper.js
import puppeteer from 'puppeteer';

export async function scrapeTargetSite(targetUrl) {
  const browser = await puppeteer.launch({
    headless: true,
    channel: 'chrome',
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-infobars',
      '--window-size=1920,1080',
      '--disable-features=IsolateOrigins,site-per-process',
    ],
  });

  try {
    const page = await browser.newPage();

    await page.evaluateOnNewDocument(() => {
      Object.defineProperty(navigator, 'webdriver', {
        get: () => false,
      });
    });

    await page.setUserAgent(
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36'
    );

    await page.setViewport({ width: 1920, height: 1080 });

    console.log(`[Scraper] Connecting safely to: ${targetUrl}`);
    
    await page.goto(targetUrl, { waitUntil: 'networkidle2', timeout: 60000 });

    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        let distance = 200;
        let timer = setInterval(() => {
          window.scrollBy(0, distance);
          totalHeight += distance;
          if (totalHeight >= document.body.scrollHeight / 3) {
            clearInterval(timer);
            resolve();
          }
        }, 150);
      });
    });

    const extractedJobs = await page.evaluate(() => {
      // अलग-अलग जॉब बोर्ड्स के कार्ड्स या लिस्ट आइटम्स को टारगेट करें
      const jobCards = document.querySelectorAll('.job-card, .position-item, article, li, .athing, tr');
      let results = [];

      jobCards.forEach((card) => {
        const titleEl = card.querySelector('h2, h3, a.title, .job-title, .titleline > a');
        const linkEl = card.querySelector('a');
        const companyEl = card.querySelector('.company, .company-name');
        const locationEl = card.querySelector('.location, .job-location');

        if (titleEl && linkEl) {
          const title = titleEl.innerText.trim();
          const href = linkEl.href;

          const lowerTitle = title.toLowerCase();
          
          // ⚡ STRICT INTERNSHIP FILTER: सिर्फ वही रोल्स आएंगे जिनके टाइटल में 'intern' या 'internship' होगा
          const isInternship = lowerTitle.includes('intern') || lowerTitle.includes('internship');

          if (isInternship) {
            results.push({
              title: title,
              company: companyEl ? companyEl.innerText.trim() : 'Verified Tech Co.',
              location: locationEl ? locationEl.innerText.trim() : 'Remote / India',
              redirect_url: href,
              created_at: new Date().toISOString(),
            });
          }
        }
      });

      return results;
    });

    await browser.close();
    return { success: true, count: extractedJobs.length, data: extractedJobs };

  } catch (error) {
    console.error("[Scraping Error]:", error);
    await browser.close();
    return { success: false, error: error.message };
  }
}