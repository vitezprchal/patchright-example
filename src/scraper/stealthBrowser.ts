import fs from "node:fs";

import { chromium } from "patchright";

import { settings as defaultSettings } from "@/scraper/config";
import type { BrowserContext, Settings, StealthTask } from "@/scraper/types";

export async function launchStealthContext(
  overrides: Partial<Settings> = {},
): Promise<BrowserContext> {
  const cfg: Settings = { ...defaultSettings, ...overrides };

  fs.mkdirSync(cfg.userDataDir, { recursive: true });

  const context = await chromium.launchPersistentContext(cfg.userDataDir, {
    channel: cfg.channel,
    headless: cfg.headless,
    viewport: null,
    proxy: cfg.proxy,
  });

  context.setDefaultTimeout(cfg.timeoutMs);
  context.setDefaultNavigationTimeout(cfg.timeoutMs);
  return context;
}

export async function withStealthContext<T>(
  task: StealthTask<T>,
  overrides: Partial<Settings> = {},
): Promise<T> {
  const context = await launchStealthContext(overrides);
  try {
    return await task(context);
  } finally {
    await context.close();
  }
}
