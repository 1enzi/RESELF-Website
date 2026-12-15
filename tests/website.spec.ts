import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("entrance, pause, scroll in both directions and anchor navigation", async ({
  page,
}) => {
  const issues: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") issues.push(message.text());
  });
  page.on("pageerror", (error) => issues.push(error.message));
  page.on("request", (req) => {
    if (!req.url().startsWith("http://127.0.0.1:5189/RESELF-Website/"))
      issues.push(req.url());
  });
  page.on("response", (res) => {
    if (res.status() >= 400) issues.push(res.url());
  });
  await page.goto("./");
  const enter = page.locator(".enter");
  await expect(enter).toBeInViewport();
  await expect(enter).toHaveCSS("opacity", "1");
  expect(
    await page.evaluate(
      () =>
        document
          .getAnimations()
          .filter(
            (a) =>
              a.playState === "running" &&
              a.effect?.getTiming().iterations === Infinity,
          ).length,
    ),
  ).toBeLessThanOrEqual(15);
  await expect(page.locator(".dust i").first()).toHaveCSS(
    "animation-play-state",
    "running",
  );
  await page.locator(".pause").click();
  await expect(page.locator(".dust i").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  await page.locator(".pause").click();
  await page.mouse.wheel(0, 400);
  await expect(page.locator("header")).toBeInViewport();
  await expect(page.locator("h1")).toBeInViewport();
  await page.mouse.wheel(0, -500);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await enter.focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toBeInViewport();
  await expect(page.locator(".mock .xp div")).toHaveCSS(
    "transform",
    /matrix\(0.74,/,
  );
  await page.getByText("Изучить систему").click();
  await expect(page.locator("#features h2")).toBeInViewport();
  await page.locator('nav [href="#download"]').click();
  await expect(page.locator(".platform")).toBeInViewport();
  await expect(page.locator(".platform a")).toHaveCount(0);
  await page.getByRole("link", { name: "Наверх", exact: true }).click();
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator(".sky")).toHaveCSS("opacity", "1");
  expect(issues).toEqual([]);
});

test("reduced motion, skip, mobile menu keyboard handling and quest", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("./");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator(".mock .xp div")).toHaveCSS(
    "transform",
    /matrix\(0.74,/,
  );
  await expect(page.locator(".seal")).toHaveCSS("animation-name", "none");
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#about")).toBeFocused();
  const menu = page.locator(".menu");
  await menu.click();
  await page.keyboard.press("Tab");
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await menu.click();
  await page.getByRole("link", { name: "Демо", exact: true }).click();
  await expect(page.locator("nav")).toBeHidden();
  await expect(page.locator("#demo")).toBeInViewport();
  const result = page.locator("[aria-live]");
  await expect(result).toContainText("940 / 1 000 XP");
  await page.getByText("Завершить демо-квест").click();
  await expect(result).toContainText("Level 18LEVEL UP40 / 1 000 XP");
  await expect(page.getByText("Завершить демо-квест")).toHaveCount(0);
  await page.getByText("Повторить демо").click();
  await expect(result).toContainText("Level 17940 / 1 000 XP");
});

for (const [width, height] of [
  [320, 568],
  [375, 667],
  [390, 844],
  [768, 1024],
  [844, 390],
  [1024, 600],
  [1440, 900],
  [1920, 1080],
  [3396, 1222],
  [5120, 1440],
]) {
  test("layout " + width + " and direct links", async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("./#features");
    await expect(page.locator("#features h2")).toBeInViewport();
    await page.goto("./#download");
    await page.reload();
    await expect(page.locator(".platform")).toBeInViewport();
    await page.goto("./#intro");
    await expect(page.locator(".enter")).toBeInViewport({ ratio: 1 });
    await page.evaluate(() => document.fonts.ready);
    await expect(page.locator("img, svg image")).toHaveCount(0);
    await expect(page.locator(".kingdom")).toHaveCount(2);
    const enter = await page.locator(".enter").boundingBox();
    expect(enter!.height).toBeGreaterThanOrEqual(44);
    expect(enter!.width).toBeGreaterThanOrEqual(44);
    const traveler = await page.locator(".wanderer").boundingBox();
    const tagline = await page.locator(".tag").boundingBox();
    expect(tagline!.y + tagline!.height).toBeLessThan(traveler!.y);
    expect(traveler!.y + traveler!.height).toBeLessThan(enter!.y);
    const moon = await page
      .locator('.intro .kingdom circle[r="202"]')
      .boundingBox();
    expect(moon!.width).toBeCloseTo(moon!.height, 1);
    expect(moon!.x + moon!.width / 2).toBeCloseTo(width / 2, 1);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(
      await page
        .locator("a,button,h1,h2,h3,figcaption,.reward")
        .evaluateAll((nodes) =>
          nodes
            .filter((el) => {
              const r = el.getBoundingClientRect();
              return (
                r.width > 0 && (r.left < -0.5 || r.right > innerWidth + 0.5)
              );
            })
            .map((el) => el.textContent),
        ),
    ).toEqual([]);
    const overlap = await page.evaluate(() => {
      const reward = document.querySelector(".reward")!.getBoundingClientRect();
      return [
        ...document.querySelectorAll(".stats dd,.complete small,figcaption"),
      ].some((el) => {
        const r = el.getBoundingClientRect();
        return (
          r.bottom > reward.top &&
          r.top < reward.bottom &&
          r.right > reward.left
        );
      });
    });
    expect(overlap).toBe(false);
    if ([390, 1440].includes(width)) {
      const { violations } = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();
      expect(
        violations.map((v) => [
          v.id,
          v.nodes.map((n) => [n.target, n.failureSummary]),
        ]),
      ).toEqual([]);
    }
  });
}

for (const [width, height] of [
  [1440, 900],
  [390, 844],
]) {
  test.describe("Cinematic intro at " + width, () => {
    test.use({
      viewport: { width, height },
      hasTouch: width < 500,
      reducedMotion: "no-preference",
    });
    test("animates the seal and fabric, fades once and resumes on return", async ({
      page,
    }) => {
      await page.goto("./");
      const seal = page.locator(".seal");
      const cloth = page.locator(".silk");
      const title = page.locator(".title");
      const control = page.locator(".pause");
      const scroll = (fraction: number) =>
        page.evaluate(
          (p) => window.scrollTo({ top: innerHeight * p, behavior: "instant" }),
          fraction,
        );
      await expect(seal).toHaveCSS("animation-name", "orbit");
      await expect(seal).toHaveCSS("animation-play-state", "running");
      const angle = () =>
        seal.evaluate((node) => getComputedStyle(node).transform);
      const shape = () =>
        cloth.evaluate((node) => getComputedStyle(node).getPropertyValue("d"));
      const original = await angle();
      const originalShape = await shape();
      await expect.poll(angle).not.toBe(original);
      await expect.poll(shape).not.toBe(originalShape);
      await control.focus();
      await page.keyboard.press("Space");
      await expect(seal).toHaveCSS("animation-play-state", "paused");
      await expect(cloth).toHaveCSS("animation-play-state", "paused");
      await page.keyboard.press("Space");
      await expect(seal).toHaveCSS("animation-play-state", "running");
      await scroll(0.5);
      await expect(title).toHaveCSS("opacity", "0");
      await expect(page.locator(".passage")).not.toHaveCSS("opacity", "0");
      await scroll(1);
      await expect(seal).toHaveCSS("animation-play-state", "paused");
      await expect(title).toHaveCSS("opacity", "0");
      await expect(page.locator(".ledge")).toHaveCSS("opacity", "0");
      await scroll(0);
      await expect(title).toHaveCSS("opacity", "1");
      await expect(seal).toHaveCSS("animation-play-state", "running");
    });
  });
}
