import path from "node:path";

import { env } from "@/config/env";
import type { ProxySettings, Settings } from "@/scraper/types";

function buildProxy(): ProxySettings | undefined {
  if (!env.PROXY_SERVER) return undefined;
  const proxy: ProxySettings = { server: env.PROXY_SERVER };
  if (env.PROXY_USERNAME) proxy.username = env.PROXY_USERNAME;
  if (env.PROXY_PASSWORD) proxy.password = env.PROXY_PASSWORD;
  return proxy;
}

export function loadSettings(): Settings {
  return {
    headless: env.HEADLESS,
    channel: env.CHANNEL,
    userDataDir: path.resolve(env.USER_DATA_DIR),
    outputDir: path.resolve(env.OUTPUT_DIR),
    timeoutMs: env.TIMEOUT_MS,
    proxy: buildProxy(),
  };
}

export const settings: Settings = loadSettings();
