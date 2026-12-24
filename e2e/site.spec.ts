import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const PAGES = ["/", "/projects", "/projects/compact-city-apartment", "/projects/coastal-house", "/projects/small-cafe", "/studio", "/services", "/enquiry"];
const SIZES = [[360, 740], [768, 1024], [1440, 900]] as const;

const scrollThrough = (page: Page) => page.evaluate(async () => {
  for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo({ top: y, behavior: "instant" }); await new Promise((r) => setTimeout(r, 25)); }
});

for (const path of PAGES) {
  test(`${path} is accessible and fits phones, tablets and desktops`, async ({ page }) => {
    const problems: string[] = [];
    page.on("console", (m) => { if (["error", "warning"].includes(m.type())) problems.push(m.text()); });
    page.on("pageerror", (e) => problems.push(e.message));
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const [width, height] of SIZES) {
      await page.setViewportSize({ width, height });
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
      await scrollThrough(page);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}`).toBeLessThanOrEqual(0);
      expect((await new AxeBuilder({ page }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].html}`), `at ${width}`).toEqual([]);
      await expect.poll(() => page.evaluate(() => [...document.images].filter((i) => !i.complete || !i.naturalWidth).map((i) => i.src))).toEqual([]);
    }
    expect(problems).toEqual([]);
  });
}

test("every link and picture address on the site works", async ({ page, request }) => {
  const found = new Set<string>();
  for (const path of PAGES) {
    await page.goto(path);
    for (const href of await page.locator("a").evaluateAll((all) => all.map((a) => (a as HTMLAnchorElement).href))) found.add(href);
  }
  const here = new URL(page.url()).origin;
  const inside = [...found].filter((href) => href.startsWith(here));
  expect(inside.length).toBeGreaterThan(8);
  for (const href of inside) {
    const { pathname, hash } = new URL(href);
    expect((await request.get(pathname)).status(), pathname).toBe(200);
    if (hash) { await page.goto(pathname); await expect(page.locator(hash), href).toHaveCount(1); }
  }
  expect([...found].filter((href) => !href.startsWith(here))).toEqual(["https://www.nishantdev.online/"]);
});

test.describe("samples", () => {
  const lit = (page: Page) => page.locator(".sampled-hero .dusk[data-on]");

  test("light up their place when chosen, one at a time, and let go again", async ({ page }) => {
    await page.goto("/");
    const oak = page.getByRole("button", { name: "Smoked oak" }), linen = page.getByRole("button", { name: "Undyed linen" });
    await expect(lit(page)).toHaveCount(0);
    await oak.focus();
    await page.keyboard.press("Enter");
    await expect(oak).toHaveAttribute("aria-pressed", "true");
    await expect(lit(page)).toHaveCSS("opacity", "1");
    await linen.focus();
    await page.keyboard.press("Space");
    await expect(oak).toHaveAttribute("aria-pressed", "false");
    await expect(linen).toHaveAttribute("aria-pressed", "true");
    await expect(lit(page)).toHaveCount(1);
    await page.keyboard.press("Space");
    await expect(lit(page)).toHaveCount(0);
  });

  test("show their place while the mouse is over them", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Travertine" }).hover();
    await expect(lit(page)).toHaveCount(1);
    await page.mouse.move(5, 5);
    await expect(lit(page)).toHaveCount(0);
  });

  for (const { path, name, sample, place, elsewhere, rest } of [
    { path: "/", name: "Undyed linen", sample: 0, place: [45, 69], elsewhere: [80, 40], rest: "dark" },
    { path: "/projects/coastal-house", name: "Basalt", sample: 0, place: [15, 85], elsewhere: [60, 90], rest: "pale" },
  ] as const) {
    test(`leave ${name} as it is and turn the rest ${rest}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.setViewportSize({ width: 1440, height: 1300 }); // The whole photo has to be in the window.
      await page.goto(path);
      const photo = page.locator(".photo").nth(sample);
      /** Brightness (0 to 255) of a small spot, given in percent of the photo. */
      const spot = async ([x, y]: readonly [number, number]) => {
        const box = (await photo.boundingBox())!;
        const png = await page.screenshot({ clip: { x: box.x + (box.width * x) / 100, y: box.y + (box.height * y) / 100, width: 8, height: 8 } });
        return page.evaluate(async (data) => {
          const image = new Image();
          image.src = `data:image/png;base64,${data}`;
          await image.decode();
          const canvas = document.createElement("canvas").getContext("2d")!;
          canvas.drawImage(image, 0, 0);
          const pixels = canvas.getImageData(0, 0, 8, 8).data.filter((_, i) => i % 4 !== 3);
          return pixels.reduce((sum, n) => sum + n, 0) / pixels.length;
        }, png.toString("base64"));
      };
      await expect.poll(() => photo.locator("img").evaluate((i: HTMLImageElement) => i.complete && i.naturalWidth > 0)).toBe(true);
      const before = { place: await spot(place), elsewhere: await spot(elsewhere) };
      await page.getByRole("button", { name }).first().focus();
      await page.keyboard.press("Enter");
      if (rest === "dark") await expect.poll(() => spot(elsewhere)).toBeLessThan(before.elsewhere * 0.5);
      else await expect.poll(() => spot(elsewhere)).toBeGreaterThan(before.elsewhere + 25);
      expect(Math.abs((await spot(place)) - before.place)).toBeLessThan(4);
    });
  }

  test("work by touch, without staying lit by accident", async ({ browser }) => {
    const page = await (await browser.newContext({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } })).newPage();
    await page.goto("/projects/small-cafe");
    const wool = page.getByRole("button", { name: "Olive wool" }).first();
    await wool.tap();
    await expect(wool).toHaveAttribute("aria-pressed", "true");
    await wool.tap();
    await expect(page.locator(".dusk[data-on]")).toHaveCount(0);
  });
});

test("a photo on the home page opens into its story", async ({ page }) => {
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => {
    const original = document.startViewTransition.bind(document);
    document.startViewTransition = ((update: never) => { (window as unknown as { moved: number }).moved = 1; return original(update); }) as typeof document.startViewTransition;
  });
  await page.getByRole("link", { name: /Coastal House/ }).click();
  await expect(page).toHaveURL(/\/projects\/coastal-house$/);
  await expect(page.getByRole("heading", { level: 1, name: "Coastal House" })).toBeInViewport();
  expect(await page.evaluate(() => (window as unknown as { moved?: number }).moved)).toBe(1);
});

test("the three stories can be read one after the other", async ({ page }) => {
  await page.goto("/projects/compact-city-apartment");
  for (const name of ["Coastal House", "Small Café", "Compact City Apartment"]) {
    await page.getByRole("link", { name: `Next project ${name}` }).click();
    await expect(page.getByRole("heading", { level: 1, name })).toBeVisible();
  }
});

test("the plan leads to its rooms", async ({ page }) => {
  await page.goto("/projects/compact-city-apartment");
  await page.locator(".plan").getByRole("link", { name: "Bathroom" }).click();
  await expect(page.getByRole("heading", { name: "Bathroom" })).toBeInViewport();
});

test("the index shows the same projects as photos and as a list", async ({ page }) => {
  await page.goto("/projects");
  const names = () => page.locator("main li h2").allTextContents();
  const before = await names();
  expect(before).toHaveLength(4);
  await page.getByRole("button", { name: "List" }).click();
  await expect(page.locator(".index-list")).toBeVisible();
  expect(await names()).toEqual(before);
  await expect(page.getByRole("button", { name: "List" })).toHaveAttribute("aria-pressed", "true");
});

const fill = async (page: Page) => {
  await page.getByLabel("Your name").fill("Claire Moreau");
  await page.getByLabel("Email").fill("claire@example.com");
  await page.getByLabel("What is it?").selectOption("cafe");
  await page.getByLabel("Town or city").fill("Lyon");
  await page.getByLabel("When would you like to start?").fill("Next autumn");
  await page.getByLabel("What are the rooms like now?").fill("One long dark room with a <b>low</b> ceiling.");
};

test("an enquiry with mistakes says what to correct and keeps the answers", async ({ page }) => {
  await page.goto("/enquiry");
  await fill(page);
  await page.getByLabel("Email").fill("claire@");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("form [role=alert]")).toHaveText("Please correct one answer below.");
  await expect(page.getByLabel("Email")).toBeFocused();
  await expect(page.getByLabel("Email")).toHaveAccessibleDescription(/Enter an email address/);
  await expect(page.getByLabel("Town or city")).toHaveValue("Lyon");
  await expect(page.getByLabel("What is it?")).toHaveValue("cafe");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

for (const javaScriptEnabled of [true, false]) {
  test(`an enquiry shows the email it would send, ${javaScriptEnabled ? "with" : "without"} JavaScript`, async ({ browser }) => {
    const page = await (await browser.newContext({ javaScriptEnabled })).newPage();
    await page.goto("/enquiry");
    await fill(page);
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const letter = page.getByRole("article", { name: "The email" });
    await expect(letter).toContainText("Claire Moreau <claire@example.com>");
    await expect(letter).toContainText("A café or shop in Lyon");
    await expect(letter).toContainText("One long dark room with a <b>low</b> ceiling.");
    await expect(page.getByText("Nothing was sent or saved")).toBeVisible();
    expect(page.url()).not.toContain("claire"); // Answers never end up in the address.
    await page.getByRole("link", { name: "Write another enquiry" }).click();
    await expect(page.getByLabel("Your name")).toHaveValue("");
  });
}

test("unknown addresses are real 404 pages with a way back", async ({ page }) => {
  for (const path of ["/nope", "/projects/nope", "/projects/courtyard-reading-room"]) {
    expect((await page.goto(path))!.status(), path).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("There’s no room here.");
  }
  await page.getByRole("link", { name: "See all projects" }).click();
  await expect(page).toHaveURL(/\/projects$/);
});

test("the site can be used with the keyboard alone", async ({ page }) => {
  await page.goto("/projects");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to the content" })).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Photos" })).toBeFocused();
});

test("nothing moves by itself for people who asked for less motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
  await expect(page.locator(".dusk").first()).toHaveCSS("opacity", "0");
});

test("search engines and previews get the right details", async ({ page, request }) => {
  for (const path of PAGES) {
    await page.goto(path);
    const content = (selector: string) => page.locator(selector).first().getAttribute("content");
    expect((await page.title()).length, path).toBeLessThanOrEqual(65);
    expect((await content('meta[name="description"]'))!.length, path).toBeGreaterThan(50);
    expect(new URL((await page.locator('link[rel="canonical"]').getAttribute("href"))!).pathname, path).toBe(path);
    const image = await request.get(new URL((await content('meta[property="og:image"]'))!).pathname);
    expect(image.headers()["content-type"], path).toContain("image/jpeg");
  }
  expect((await (await request.get("/sitemap.xml")).text()).match(/<loc>/g)).toHaveLength(PAGES.length);
  expect(await (await request.get("/robots.txt")).text()).toContain("/sitemap.xml");
});

test("answers carry security headers", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-powered-by"]).toBeUndefined();
});
