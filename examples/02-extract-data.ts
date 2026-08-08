import fs from "node:fs";
import path from "node:path";

import { settings, withStealthContext, type Page } from "@/scraper";

const START_URL = "https://quotes.toscrape.com/";

interface Quote {
  text: string;
  author: string;
  tags: string[];
}

async function scrapePage(page: Page): Promise<Quote[]> {
  const cards = page.locator(".quote");
  const count = await cards.count();

  const quotes: Quote[] = [];
  for (let i = 0; i < count; i++) {
    const card = cards.nth(i);
    const rawText = await card.locator(".text").innerText();
    quotes.push({
      text: rawText.replace(/^[“"]|[”"]$/g, ""),
      author: await card.locator(".author").innerText(),
      tags: await card.locator(".tags .tag").allInnerTexts(),
    });
  }
  return quotes;
}

async function main(): Promise<void> {
  fs.mkdirSync(settings.outputDir, { recursive: true });
  const allQuotes: Quote[] = [];

  await withStealthContext(async (ctx) => {
    const page = await ctx.newPage();
    await page.goto(START_URL, { waitUntil: "domcontentloaded" });

    let pageNum = 1;
    for (; ;) {
      console.log(`Scraping page ${pageNum} ...`);
      allQuotes.push(...(await scrapePage(page)));

      const nextLink = page.locator("li.next a");
      if ((await nextLink.count()) === 0) break;
      await nextLink.click();
      await page.waitForLoadState("domcontentloaded");
      pageNum++;
    }
  });

  const out = path.join(settings.outputDir, "quotes.json");
  fs.writeFileSync(out, JSON.stringify(allQuotes, null, 2), "utf-8");
  console.log(`Collected ${allQuotes.length} quotes -> ${out}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
