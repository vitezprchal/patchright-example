import type { BrowserContext } from "patchright";

import type { BrowserChannel } from "@/config/env";

export type {
  Browser,
  BrowserContext,
  Frame,
  Locator,
  Page,
  Request,
  Response,
  Route,
} from "patchright";

export type { BrowserChannel } from "@/config/env";

export interface ProxySettings {
  server: string;
  username?: string;
  password?: string;
}

export interface Settings {
  headless: boolean;
  channel: BrowserChannel;
  userDataDir: string;
  outputDir: string;
  timeoutMs: number;
  proxy?: ProxySettings;
}

export type StealthTask<T> = (context: BrowserContext) => Promise<T>;
