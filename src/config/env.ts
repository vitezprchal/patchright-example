import dotenv from "dotenv";
import { z } from "zod";

dotenv.config();

export const BROWSER_CHANNELS = [
  "chrome",
  "chrome-beta",
  "chrome-dev",
  "chrome-canary",
  "chromium",
  "msedge",
  "msedge-beta",
  "msedge-dev",
  "msedge-canary",
] as const;

export type BrowserChannel = (typeof BROWSER_CHANNELS)[number];

const ENV_KEYS = [
  "NODE_ENV",
  "HEADLESS",
  "CHANNEL",
  "USER_DATA_DIR",
  "OUTPUT_DIR",
  "TIMEOUT_MS",
  "PROXY_SERVER",
  "PROXY_USERNAME",
  "PROXY_PASSWORD",
] as const;

const PRESERVE_WHITESPACE = new Set<string>(["PROXY_PASSWORD"]);

function readEnv(source: NodeJS.ProcessEnv): Record<string, string> {
  const out: Record<string, string> = {};
  for (const key of ENV_KEYS) {
    const raw = source[key];
    if (typeof raw !== "string" || raw.trim() === "") continue;
    out[key] = PRESERVE_WHITESPACE.has(key) ? raw : raw.trim();
  }
  return out;
}

function isProxyServer(value: string): boolean {
  try {
    const hasScheme = /^[a-z][a-z0-9+.-]*:\/\//i.test(value);
    return new URL(hasScheme ? value : `http://${value}`).hostname.length > 0;
  } catch {
    return false;
  }
}

const envSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).catch("development"),

    HEADLESS: z.stringbool().default(false),

    CHANNEL: z.enum(BROWSER_CHANNELS).default("chrome"),

    USER_DATA_DIR: z.string().min(1).default("./user_data"),
    OUTPUT_DIR: z.string().min(1).default("./output"),

    TIMEOUT_MS: z.coerce
      .number({
        error: "TIMEOUT_MS must be a positive whole number of milliseconds",
      })
      .int("TIMEOUT_MS must be a whole number of milliseconds")
      .positive()
      .default(30_000),

    PROXY_SERVER: z
      .string()
      .refine(isProxyServer, {
        message:
          "must look like http://host:port, socks5://host:port, or host:port",
      })
      .optional(),
    PROXY_USERNAME: z.string().optional(),
    PROXY_PASSWORD: z.string().optional(),
  })
  .superRefine((value, ctx) => {
    if (value.PROXY_SERVER) return;
    for (const key of ["PROXY_USERNAME", "PROXY_PASSWORD"] as const) {
      if (value[key]) {
        ctx.addIssue({
          code: "custom",
          path: [key],
          message: `${key} is set but PROXY_SERVER is empty, so the proxy would be ignored`,
        });
      }
    }
  });

export type Env = z.infer<typeof envSchema>;

const parsed = envSchema.safeParse(readEnv(process.env));

if (!parsed.success) {
  console.error("Invalid environment variables:");
  console.error(z.prettifyError(parsed.error));
  console.error("\nCheck your .env against .env.example.\n");
  process.exit(1);
}

export const env: Env = parsed.data;
