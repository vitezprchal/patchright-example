import fs from "node:fs";
import path from "node:path";

import { settings, withStealthContext } from "@/scraper";

async function main(): Promise<void> {
  fs.mkdirSync(settings.outputDir, { recursive: true });

  await withStealthContext(async (ctx) => {
    const page = await ctx.newPage();

    await page.goto("https://example.com", { waitUntil: "domcontentloaded" });

    const title = await page.title();
    const heading = await page.locator("h1").innerText();
    console.log(`Title:   ${title}`);
    console.log(`Heading: ${heading}`);

    const shot = path.join(settings.outputDir, "quickstart.png");
    await page.screenshot({ path: shot });
    console.log(`Saved screenshot -> ${shot}`);
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
