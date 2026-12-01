import { expect, test } from "@playwright/test";
import { mkdir, writeFile } from "node:fs/promises";

const routes = [
  {
    label: "home",
    path: "/",
    title: /Desenvolvo software\s+e soluções back-end/,
  },
  { label: "works", path: "/works", title: "Projetos" },
  { label: "about", path: "/about", title: "Sobre mim" },
  { label: "minibank", path: "/works/minibank", title: "MiniBank API" },
] as const;
const sizes = [
  [1920, 1080],
  [1440, 900],
  [1366, 768],
  [768, 1024],
  [390, 844],
  [360, 800],
] as const;

for (const [width, height] of sizes) {
  for (const { label, path, title } of routes) {
    test(`captura e integridade de ${label} em ${width} × ${height}`, async ({
      browser,
    }) => {
      const context = await browser.newContext({
        viewport: { width, height },
        isMobile: width < 768,
        hasTouch: width < 768,
        reducedMotion: "reduce",
      });
      const page = await context.newPage();
      const faults: string[] = [];
      page.on("pageerror", (error) => faults.push(error.message));
      page.on("console", (message) => {
        if (message.type() === "error") faults.push(message.text());
      });
      const response = await page.goto(path);
      expect(response?.ok()).toBeTruthy();
      await expect(
        page.getByRole("heading", { level: 1, name: title }),
      ).toBeVisible();
      if (label === "home" || label === "works") {
        const card = page.locator(".project-card");
        const preview = card.getByRole("img", { name: /Smartphone.*MiniBank/ });
        await expect(preview).toHaveAttribute(
          "src",
          "/images/projects/minibank-preview.png",
        );
        await expect(preview).toHaveCSS("object-fit", "contain");
        await expect(card.getByText("Protótipo de interface")).toBeVisible();
        await expect(card.getByLabel("Código em Conta.java")).toHaveCount(0);
      } else if (label === "minibank") {
        await expect(page.getByLabel("Código em Conta.java")).toBeVisible();
      }
      const metrics = await page.evaluate(async () => {
        await document.fonts.ready;
        const images = [...document.images];
        await Promise.all(
          images.map(async (img) => {
            img.loading = "eager";
            await img.decode().catch(() => undefined);
          }),
        );
        const selectors = [
          ".hero",
          ".hero-title",
          ".masthead",
          ".dock",
          ".bento",
          ".bento-card",
          ".project-card",
          ".page-intro",
          ".footer",
          ".technology-grid",
        ];
        return {
          width: document.documentElement.scrollWidth,
          height: document.documentElement.scrollHeight,
          images: images.map((img) => ({
            src: img.getAttribute("src"),
            ok: img.complete && img.naturalWidth > 0,
          })),
          items: selectors.flatMap((selector) =>
            Array.from(document.querySelectorAll(selector), (element) => {
              const rect = element.getBoundingClientRect();
              const style = getComputedStyle(element);
              return {
                selector,
                x: rect.x,
                y: rect.y,
                width: rect.width,
                height: rect.height,
                font: style.fontFamily,
                size: style.fontSize,
                background: style.backgroundColor,
                radius: style.borderRadius,
              };
            }),
          ),
        };
      });
      expect(metrics.width).toBe(width);
      expect(metrics.images.filter((asset) => !asset.ok)).toEqual([]);
      expect(faults).toEqual([]);
      const directory = ".artifacts/implementation";
      await mkdir(directory, { recursive: true });
      await page.screenshot({
        path: `${directory}/${label}-${width}x${height}.png`,
        fullPage: true,
      });
      await writeFile(
        `${directory}/${label}-${width}x${height}.json`,
        JSON.stringify(metrics, null, 2),
      );
      await context.close();
    });
  }
}

test("uso por teclado, links internos e retorno ao topo", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Pular para o conteúdo" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  const dock = page.getByRole("navigation", { name: "Navegação principal" });
  await dock.getByRole("link", { name: "Works" }).click();
  await expect(page).toHaveURL("/works");
  await expect(dock.getByRole("link", { name: "Works" })).toHaveAttribute(
    "aria-current",
    "page",
  );
  await expect(page.getByRole("link", { name: "MiniBank API" })).toHaveCount(1);
  await expect(
    page.getByRole("button", { name: "Próximo projeto" }),
  ).toHaveCount(0);
  await page.getByRole("link", { name: "Ver estudo de caso" }).click();
  await expect(page).toHaveURL("/works/minibank");
  await expect(
    page.getByRole("heading", { name: "Arquitetura" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Voltar para projetos" }).click();
  await expect(page).toHaveURL("/works");
  await dock.getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL("/about");
  await expect(
    page.getByRole("link", { name: /Hexagonal Architecture/ }),
  ).toHaveCount(1);
  await dock.getByRole("link", { name: "Contato" }).click();
  await expect(
    page.getByRole("heading", { name: "Vamos conversar." }),
  ).toBeInViewport();
  await page.getByRole("button", { name: "Voltar ao topo" }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
});

test("marquee, paralaxe e movimento contínuo", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  await expect(
    page.locator("[data-split-reveal] .split-word").first(),
  ).toBeVisible();
  const heroLayer = page.locator(".hero-visual [data-parallax]");
  const before = await heroLayer.evaluate(
    (el) => getComputedStyle(el).transform,
  );
  await page.evaluate(() => scrollTo({ top: 300, behavior: "instant" }));
  await expect
    .poll(() => heroLayer.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(before);

  const track = page.locator("[data-marquee-track]");
  await page.locator(".marquee").scrollIntoViewIfNeeded();
  const control = page.getByRole("button", {
    name: "Pausar animação da stack",
  });
  await expect
    .poll(() => track.evaluate((el) => getComputedStyle(el).animationPlayState))
    .toBe("running");
  await page.locator(".marquee").hover();
  await expect
    .poll(() => track.evaluate((el) => getComputedStyle(el).animationPlayState))
    .toBe("paused");
  await page.mouse.move(10, 10);
  const seamDifference = await track.evaluate(async (el) => {
    const animation = el.getAnimations()[0]!;
    animation.pause();
    await animation.ready;
    const duration = Number(animation.effect!.getComputedTiming().duration);
    const group = el.children[0]!.getBoundingClientRect().width;
    const translation = () =>
      new DOMMatrixReadOnly(getComputedStyle(el).transform).m41;
    animation.currentTime = duration - 1;
    const before = translation() + group;
    animation.currentTime = duration + 1;
    const after = translation();
    animation.play();
    return Math.abs(after - before);
  });
  expect(seamDifference).toBeLessThan(1);
  await control.click();
  await expect(
    page.getByRole("button", { name: "Retomar animação da stack" }),
  ).toBeVisible();
  await expect
    .poll(() => track.evaluate((el) => getComputedStyle(el).animationPlayState))
    .toBe("paused");
});

test("prévia do MiniBank mantém paralaxe e limita o zoom ao hover com movimento", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/works");
  const preview = page.locator(".project-preview");
  const image = preview.getByRole("img");
  const layer = preview.locator("[data-parallax]");
  await preview.scrollIntoViewIfNeeded();
  const before = await layer.evaluate((el) => getComputedStyle(el).transform);
  await page.evaluate(() => scrollBy({ top: 180, behavior: "instant" }));
  await expect
    .poll(() => layer.evaluate((el) => getComputedStyle(el).transform))
    .not.toBe(before);
  await preview.hover();
  await expect(image).toHaveCSS("transform", "matrix(1.03, 0, 0, 1.03, 0, 0)");
  await expect(preview).toHaveCSS("overflow", "hidden");
  await page.mouse.move(0, 0);
  await expect(image).toHaveCSS("transform", "none");

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  await preview.hover();
  await expect(image).toHaveCSS("transform", "none");
  await expect(layer).toHaveCSS("transform", "none");
});

test("gesto real de toque no marquee", async ({ browser }) => {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  await page.goto("/");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
  const marquee = page.locator(".marquee");
  await marquee.scrollIntoViewIfNeeded();
  const region = (await marquee.boundingBox())!;
  const point = {
    x: Math.round(region.x + region.width * 0.76),
    y: Math.round(region.y + 18),
  };
  const client = await context.newCDPSession(page);
  await client.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [point],
  });
  const time = () =>
    marquee
      .locator("[data-marquee-track]")
      .evaluate((el) => Number(el.getAnimations()[0]?.currentTime));
  const prior = await time();
  await client.send("Input.dispatchTouchEvent", {
    type: "touchMove",
    touchPoints: [{ x: point.x - 84, y: point.y }],
  });
  await expect.poll(time).toBeGreaterThan(prior + 1500);
  await client.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await expect(marquee).not.toHaveAttribute("data-dragging", "true");
  await context.close();
});

test("preferência por movimento reduzido mantém o conteúdo acessível", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-split-reveal]")).toHaveCount(0);
  await expect(page.locator(".hero-visual [data-parallax]")).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.locator(".marquee-track")).toHaveCSS(
    "animation-name",
    "none",
  );
  await expect(
    page.getByRole("listitem").filter({ hasText: "Basquete 🏀" }),
  ).toBeVisible();
});

test("gravação de entrada, navegação, scroll e retorno", async ({
  browser,
}) => {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: {
      dir: ".artifacts/playwright",
      size: { width: 960, height: 600 },
    },
  });
  const page = await context.newPage();
  await page.goto("/");
  await page.waitForTimeout(850);
  await page.locator(".bento-code").scrollIntoViewIfNeeded();
  await page.waitForTimeout(1900);
  await page.locator(".marquee").scrollIntoViewIfNeeded();
  await page.waitForTimeout(900);
  await page.locator(".marquee").hover();
  await page.waitForTimeout(500);
  await page
    .getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "Works" })
    .click();
  await expect(
    page.getByRole("heading", { name: "MiniBank API" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Ver estudo de caso" }).click();
  await expect(page).toHaveURL("/works/minibank");
  await page.waitForTimeout(700);
  const video = page.video();
  await context.close();
  await video?.saveAs(".artifacts/implementation/motion.webm");
});
