import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { chromium } from "playwright";
import { preview } from "vite";

let server, browser, origin;

before(async () => {
  server = await preview({ preview: { port: 0, host: "127.0.0.1" } });
  origin = `http://127.0.0.1:${server.httpServer.address().port}`;
  browser = await chromium.launch();
});

after(async () => {
  await browser?.close();
  await server?.close();
});

for (const [entry, width] of [
  ["dialog", 1366],
  ["card", 375],
]) {
  test(`Hi-Management opens a working guest dashboard from the ${entry}`, async (t) => {
    const context = await browser.newContext({
      viewport: { width, height: 800 },
      reducedMotion: "reduce",
    });
    t.after(() => context.close());
    context.setDefaultTimeout(6000);
    const page = await context.newPage();
    await page.goto(origin + "/#project-hi-management");
    const dialog = page.getByRole("dialog", { name: "Hi-Management" });
    await dialog.waitFor();
    if (entry === "card") {
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }
    const link =
      entry === "card"
        ? page.getByRole("link", { name: "Open demo: Hi-Management" })
        : dialog.getByRole("link", { name: "Open demo" });
    const url = new URL(await link.getAttribute("href"), origin);
    assert.equal(
      url.origin,
      origin,
      "Demo must stay isolated from the hosted CRM",
    );
    const unexpected = [];
    context.on("request", (request) => {
      const { origin: host, pathname } = new URL(request.url());
      if (host !== origin || pathname.startsWith("/api/"))
        unexpected.push(request.url());
    });
    const [demo] = await Promise.all([
      page.waitForEvent("popup"),
      link.click(),
    ]);
    const dashboard = demo.getByRole("heading", { name: "Manager dashboard" });
    await dashboard.waitFor();
    assert.equal(await demo.locator('input[type="password"]').count(), 0);
    assert.ok(await demo.getByText("Sample data", { exact: true }).isVisible());
    assert.ok(
      await demo.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );

    const won = demo.getByRole("button", { name: /^Won\b/ });
    const originalCount = Number((await won.innerText()).match(/\d+/)[0]);
    const firstTask = demo.getByRole("button", { name: /Mia Tan/ });
    await firstTask.click();
    const editor = demo.getByRole("dialog", { name: "Mia Tan" });
    await editor.getByLabel("Stage").selectOption({ label: "Won" });
    await editor.getByRole("button", { name: "Save changes" }).click();
    assert.equal(await firstTask.count(), 0);
    assert.equal(
      Number((await won.innerText()).match(/\d+/)[0]),
      originalCount + 1,
    );
    await won.click();
    await demo.getByRole("button", { name: /Mia Tan/ }).waitFor();
    const stage = demo.getByLabel("Filter by stage");
    assert.equal(await stage.inputValue(), "Won");
    assert.ok(
      (await stage.boundingBox()).width > 100,
      "The stage label must fit",
    );
    await demo.getByRole("button", { name: "Reset demo" }).click();
    await dashboard.waitFor();
    await firstTask.waitFor();
    assert.equal(
      Number((await won.innerText()).match(/\d+/)[0]),
      originalCount,
    );
    await demo.reload();
    await dashboard.waitFor();
    assert.deepEqual(unexpected, []);
  });
}

test("Keyboard navigation can reach the portfolio in a short window", async (t) => {
  const demo = await browser.newPage({ viewport: { width: 980, height: 240 } });
  t.after(() => demo.close());
  await demo.goto(origin + "/demos/hi-management/");
  const back = demo.getByRole("link", { name: "Portfolio" });
  await back.focus();
  const rect = await back.boundingBox();
  assert.ok(rect.y >= 0 && rect.y + rect.height <= 240);
  await demo.keyboard.press("Enter");
  await demo
    .getByRole("dialog", { name: "Hi-Management" })
    .waitFor({ timeout: 6000 });
});
