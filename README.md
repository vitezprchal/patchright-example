# Patchright Scraper Boilerplate (TypeScript)

Clone it, install, and start scraping. A reusable stealth-browser helper, centralized
types, path aliases, and three runnable examples are already wired up.

> **Use responsibly.** Scrape only sites you're allowed to, respect
> `robots.txt` and Terms of Service, and don't hammer servers. This template is
> for learning and legitimate automation.

---

## What is Patchright?

Patchright is a patched build of Playwright that removes the fingerprints bot
detectors look for (the `navigator.webdriver` flag, `Runtime.enable`/`Console.enable`
CDP leaks, automation launch flags, and more). You write normal Playwright code
just import from `patchright` instead of `playwright`.

Key facts to know up front:

- **`console` is disabled** inside the page (the Console API is patched out to close
  a detection leak). Don't rely on `console.log` from page context.
- The strongest stealth comes from not customizing [Stealth rules](#stealth-rules-important) below.

---

## Requirements

- **Node.js 18+** (20+ recommended)
- **Google Chrome** installed by postinstall when possible, otherwise bundled
  Chromium (then set `CHANNEL=chromium`)
- Windows, macOS, or Linux

---

## Setup

```bash
# 1. Clone
git clone https://github.com/vitezprchal/patchright-example
cd patchright-example
npm install
cp .env.example .env
```

If the browser didn't install automatically, do it manually:

```bash
npx patchright install chrome

# If you can't install Chrome, use bundled Chromium:
# npx patchright install chromium

```

Run the quickstart:

```bash
npm run quickstart
```

A Chrome window opens, loads `example.com`, and a screenshot lands in `output/`.

---

## Project structure

```
patchright-example/
├── package.json
├── tsconfig.json               # Strict TS + the `@/*` path alias
├── .env.example                # Copy to .env and edit
├── LICENSE                     # MIT
├── src/
│   ├── main.ts                 
│   ├── config/
│   │   └── env.ts              
│   └── scraper/
│       ├── index.ts            # Barrel
│       ├── types.ts            # All shared types live here
│       ├── config.ts           # Settings loaded from env / .env
│       └── stealthBrowser.ts   # launchStealthContext() + withStealthContext()
└── examples/
    ├── 01-quickstart.ts        # Open page, title, screenshot
    ├── 02-extract-data.ts      # Extract data + pagination -> output/quotes.json
```

Scripts (see `package.json`):

| Command             | What it runs                          |
| ------------------- | ------------------------------------- |
| `npm start`         | `src/main.ts` (your scraper template) |
| `npm run quickstart`| `examples/01-quickstart.ts`           |
| `npm run extract`   | `examples/02-extract-data.ts`         |
| `npm run typecheck` | `tsc --noEmit` (type-check only)      |

---
## Configuration

All settings come from environment variables, **validated once at startup** by
[`src/config/env.ts`](src/config/env.ts) using [Zod](https://zod.dev). See
[`.env.example`](.env.example) for the full list:

| Variable         | Default        | Purpose                                            |
| ---------------- | -------------- | -------------------------------------------------- |
| `NODE_ENV`       | `development`  | Conventional tag.                                  |
| `HEADLESS`       | `false`        | Headful is stealthier so keep `false` if you can.  |
| `CHANNEL`        | `chrome`       | 9 channels; `chrome` (real), `chromium` (bundled). |
| `USER_DATA_DIR`  | `./user_data`  | Persistent profile (cookies, logins).              |
| `OUTPUT_DIR`     | `./output`     | Where scrapers write results.                      |
| `TIMEOUT_MS`     | `30000`        | Default navigation/action timeout.                 |
| `PROXY_SERVER`   | *(empty)*      | e.g. `http://host:port` or `socks5://host:port`.   |
| `PROXY_USERNAME` | *(empty)*      | Proxy auth (optional).                             |
| `PROXY_PASSWORD` | *(empty)*      | Proxy auth (optional).                             |

## Links

- Patchright (driver): https://github.com/Kaliiiiiiiiii-Vinyzu/patchright
- Patchright for Node.js: https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-nodejs
- Patchright for Python: https://github.com/Kaliiiiiiiiii-Vinyzu/patchright-python
- Playwright docs (the API is identical): https://playwright.dev/docs/intro

---

## License

MIT see [LICENSE](LICENSE). Do what you like with it; no warranty.
