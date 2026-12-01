import { chromium } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";
(async () => {
  await mkdir(".artifacts/reference", { recursive: true });
  const browser = await chromium.launch({
    executablePath: process.env.PORTFOLIO_CHROMIUM,
  });
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: {
      dir: ".artifacts/reference",
      size: { width: 960, height: 600 },
    },
  });
  const p = await ctx.newPage();
  await p.goto("https://kellieho.framer.ai/", {
    waitUntil: "domcontentloaded",
  });
  const capture = async () =>
    p.evaluate(() => {
      const rows = [...document.querySelectorAll("section")]
        .map((x) => [x, x.getBoundingClientRect()])
        .filter(
          ([, r]) =>
            r.width > 40 && r.height > 16 && r.y < innerHeight && r.bottom > 0,
        );
      const nodes = (q) =>
        [...document.querySelectorAll(q)]
          .map((e) => [e, e.getBoundingClientRect()])
          .filter(([, r]) => r.width > 15 && r.y < innerHeight && r.bottom > 0);
      const item = ([e, r]) => {
        let s = getComputedStyle(e);
        return {
          name: e.dataset.framerName,
          role: e.getAttribute("role"),
          html: e.tagName,
          classes: e.className.baseVal ?? e.className,
          x: r.x,
          y: r.y,
          w: r.width,
          h: r.height,
          mask: s.maskImage,
          transform: s.transform,
          opacity: s.opacity,
          transition: s.transition,
          animation: s.animation,
          filter: s.filter,
          background: s.backgroundColor,
        };
      };
      return {
        t: performance.now(),
        scroll: scrollY,
        rows: rows.map(item),
        masks: nodes('[style*="mask"]').slice(0, 45).map(item),
        moves: nodes('[style*="transform"]').slice(0, 80).map(item),
        h1: [...document.querySelectorAll("h1 span span")]
          .slice(0, 8)
          .map((e) => [
            getComputedStyle(e).transform,
            getComputedStyle(e).opacity,
          ]),
        animations: document
          .getAnimations()
          .slice(0, 25)
          .map((a) => ({
            timing: a.effect?.getTiming(),
            target: a.effect?.target?.getAttribute("data-framer-name"),
            frames: a.effect?.getKeyframes(),
          })),
      };
    });
  const records = [];
  for (let i = 0; i < 12; i++) {
    records.push({ type: "entry", data: await capture() });
    await p.waitForTimeout(55);
  }
  await p.evaluate(() => scrollTo(0, 1250));
  for (let i = 0; i < 18; i++) {
    records.push({ type: "ticker", data: await capture() });
    await p.waitForTimeout(125);
  }
  const container = p
    .locator('[data-framer-name="Nav Content"]:visible')
    .first();
  await container.hover();
  for (let i = 0; i < 5; i++) {
    records.push({ type: "hover", data: await capture() });
    await p.waitForTimeout(90);
  }
  const link = container.locator('a[href="./works"]').first();
  const target = (await link.count())
    ? link
    : p.locator('a[href="./works"]:visible').first();
  await target.click({ timeout: 8000 });
  await p.waitForURL("**/works");
  await p.evaluate(async () => {
    for (let y = 0; y < document.documentElement.scrollHeight; y += 650) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 200));
    }
  });
  const links = await p
    .locator("a[href]")
    .evaluateAll((es) => [
      ...new Set(
        es
          .map((e) => e.getAttribute("href"))
          .filter((h) => h?.startsWith("./works/")),
      ),
    ]);
  records.push({ type: "navigation", url: p.url(), links });
  await writeFile(
    ".artifacts/reference/motion-desktop.json",
    JSON.stringify(records),
  );
  const video = p.video();
  await ctx.close();
  await video.saveAs(".artifacts/reference/motion-desktop.webm");
  await browser.close();
  console.log(links);
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
