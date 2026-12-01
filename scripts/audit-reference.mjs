import { chromium } from "@playwright/test";
import * as fs from "node:fs/promises";
const routes = [
  "/",
  "/works",
  "/about",
  "/works/apple-sports",
  "/works/runify-run-club-(ios)",
  "/works/coins",
];
const sizes = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
];
const root = process.cwd() + "/.artifacts/reference";
(async () => {
  await fs.mkdir(root, { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PORTFOLIO_CHROMIUM,
  });
  let jobs = routes.flatMap((path) =>
    sizes.map(([width, height]) => ({ path, width, height })),
  );
  await Promise.all(
    Array.from({ length: 4 }, async () => {
      for (let job; (job = jobs.shift());) {
        const { path, width, height } = job;
        const name =
          (path === "/"
            ? "home"
            : path.slice(1).replaceAll("/", "-").replace(/[()]/g, "")) +
          "-" +
          width +
          "x" +
          height;
        const context = await browser.newContext({
          viewport: { width, height },
          isMobile: width < 500,
          hasTouch: width < 500,
          ...(path === "/" && width === 1440
            ? { recordVideo: { dir: root, size: { width: 960, height: 600 } } }
            : {}),
        });
        const p = await context.newPage();
        try {
          let start = Date.now();
          const response = await p.goto("https://kellieho.framer.ai" + path, {
            waitUntil: "domcontentloaded",
            timeout: 30000,
          });
          const inspect = () =>
            p.evaluate(() => {
              const props =
                "display position top width maxWidth height padding margin gap rowGap columnGap gridTemplateColumns gridTemplateRows borderRadius borderWidth backgroundColor backgroundImage boxShadow color fontFamily fontSize fontWeight lineHeight letterSpacing overflowX overflowY transform opacity transitionDuration transitionTimingFunction animationName animationDuration animationDelay animationTimingFunction".split(
                  " ",
                );
              const take = (e) => {
                const s = getComputedStyle(e),
                  r = e.getBoundingClientRect();
                return {
                  tag: e.tagName,
                  name: e.getAttribute("data-framer-name"),
                  text: /^H[1-4]$/.test(e.tagName)
                    ? e.textContent.trim()
                    : undefined,
                  x: Math.round(r.x),
                  y: Math.round(r.y),
                  w: Math.round(r.width),
                  h: Math.round(r.height),
                  ...Object.fromEntries(props.map((k) => [k, s[k]])),
                };
              };
              const items = [
                document.body,
                ...document.querySelectorAll(
                  'header,nav,main,footer,h1,h2,h3,[data-framer-name], [style*="mask-image"]',
                ),
              ].filter((e) => e.getBoundingClientRect().width > 1);
              return {
                bodyWidth: document.documentElement.scrollWidth,
                height: document.documentElement.scrollHeight,
                fonts: [...document.fonts]
                  .filter((f) => f.status === "loaded")
                  .map((f) => [f.family, f.weight]),
                stylesheets: [...document.styleSheets].flatMap((s) => {
                  try {
                    return [...s.cssRules]
                      .filter((r) => r.conditionText?.includes("width"))
                      .map((r) => r.conditionText);
                  } catch {
                    return [];
                  }
                }),
                animations: document
                  .getAnimations()
                  .slice(0, 40)
                  .map((a) => ({
                    time: a.currentTime,
                    timing: a.effect?.getTiming(),
                    frames: a.effect?.getKeyframes(),
                    name: a.effect?.target?.getAttribute("data-framer-name"),
                  })),
                items: items.slice(0, 850).map(take),
              };
            });
          const entry = width === 1440 ? await inspect() : null;
          await p.evaluate(() =>
            Promise.race([
              document.fonts.ready,
              new Promise((r) => setTimeout(r, 3000)),
            ]),
          );
          await p.waitForTimeout(400);
          const settled = await inspect();
          const sample = () =>
            p.evaluate(() =>
              [
                ...document.querySelectorAll(
                  '[style*="transform"],[style*="opacity"],[style*="mask-image"]',
                ),
              ]
                .filter((e) => {
                  const r = e.getBoundingClientRect();
                  return r.width && r.bottom > 0 && r.y < innerHeight;
                })
                .slice(0, 55)
                .map((e) => [
                  e.getAttribute("data-framer-name"),
                  e.className?.baseVal ?? e.className,
                  getComputedStyle(e).transform,
                  getComputedStyle(e).opacity,
                  Math.round(e.getBoundingClientRect().y),
                ]),
            );
          let motion = [];
          if (width === 1440 || width === 390) {
            for (const delta of [200, 450, 550, 700]) {
              await p.evaluate((y) => scrollBy(0, y), delta);
              await p.waitForTimeout(120);
              motion.push({
                scroll: await p.evaluate(() => scrollY),
                first: await sample(),
              });
              await p.waitForTimeout(180);
              motion.at(-1).next = await sample();
            }
            if (path === "/") {
              await p.evaluate(() => scrollTo(0, 0));
              await p.waitForTimeout(300);
              const link = p.locator('a[href="./about"]:visible').first();
              if (await link.count()) {
                await link.hover({ timeout: 5000 }).catch(() => {});
                motion.push({ hover: await sample() });
              }
            }
          }
          await p.evaluate(async () => {
            for (
              let y = 0;
              y < document.documentElement.scrollHeight;
              y += innerHeight * 0.85
            ) {
              scrollTo(0, y);
              await new Promise((r) => setTimeout(r, 65));
            }
            scrollTo(0, 0);
          });
          await p.waitForTimeout(420);
          await p.screenshot({
            path: root + "/" + name + ".jpg",
            type: "jpeg",
            quality: 83,
            fullPage: true,
            timeout: 25000,
          });
          await fs.writeFile(
            root + "/" + name + ".json",
            JSON.stringify({
              url: p.url(),
              status: response?.status(),
              elapsed: Date.now() - start,
              entry,
              settled,
              motion,
            }),
          );
          if (path === "/" && width === 1440) {
            const a = p.locator('a[href="./about"]:visible').first();
            if (await a.count()) {
              await a.click({ timeout: 3500 }).catch(() => {});
              await p.waitForTimeout(650);
            }
          }
          console.log("captured", name);
        } catch (e) {
          console.error(name, e.message);
        } finally {
          await context.close();
        }
      }
    }),
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
