import { chromium, ElementHandle } from 'playwright';
import { RawJob } from '../types';

export async function scrapeJobs(url: string): Promise<RawJob[]> {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  const jobs: RawJob[] = []; // <-- Added this line

  try {
    console.log(`🔍 Visiting: ${url}`);
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    
    const selectors = [
      '.posting-title',      // Lever
      '.opening',            // Greenhouse
      'tr.job',              // RemoteOK
      '.job-name',           // YC
      'a[href*="/jobs/"]'    // General fallback
    ];

    let elements: ElementHandle<SVGElement | HTMLElement>[] = [];
    
    for (const s of selectors) {
      const found = await page.$$(s);
      if (found.length > 0) {
        console.log(`✅ Found ${found.length} jobs using selector: "${s}"`);
        elements = found;
        break;
      }
    }

    if (elements.length === 0) {
      console.log(`⚠️ No jobs found at ${url}.`);
    }

    for (const el of elements.slice(0, 10)) {
  const text = await el.innerText();
  // Ensure we get a string or null from the attribute
  let link: string | null = await el.getAttribute('href');

  if (!link) {
    const anchor = await el.$('a');
    // Use '?? null' to force the type away from undefined
    link = (await anchor?.getAttribute('href')) ?? null;
  }

  // Final check: if link is still null, we use the base URL as a fallback string
  const validLink: string = link ?? url;

  const fullLink = validLink.startsWith('http') 
    ? validLink 
    : new URL(validLink, url).href;

  jobs.push({
    title: text.split('\n')[0].trim() || "Unknown Title",
    company: "Source: " + new URL(url).hostname,
    description: text.replace(/\n/g, ' ').slice(0, 1000),
    link: fullLink
  });
}
  } catch (err) {
    console.error(`❌ Scrape Error for ${url}:`, err);
  } finally {
    await browser.close();
  }
  return jobs;
}