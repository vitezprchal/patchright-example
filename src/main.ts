import { withStealthContext, type Page } from "@/scraper";

async function scrape(page: Page): Promise<void> {
  await page.goto("https://example.com", { waitUntil: "domcontentloaded" });
  console.log("Page title:", await page.title());
}

async function main(): Promise<void> {
  await withStealthContext(async (ctx) => {
    const page = await ctx.newPage();
    await scrape(page);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
