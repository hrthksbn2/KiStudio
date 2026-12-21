const { test, expect } = require("@playwright/test");

test("Day/Date freeze stays in sync and Column A remains pinned", async ({ page }) => {
  const pageErrors = [];
  page.on("pageerror", error => pageErrors.push(error.message));

  await page.addInitScript(() => {
    const habits = Array.from({ length: 24 }, (_, i) => ({
      id: "habit-" + i,
      n: "Habit " + (i + 1),
      cat: null,
      sub: null
    }));
    const state = {
      habits,
      logs: {},
      journals: {},
      tm: {},
      cats: [],
      lang: "en",
      t: 1,
      ui: {
        hc: [],
        hcards: false,
        hl: {},
        col: {},
        sz: {},
        opacity: {},
        fonts: {}
      }
    };
    localStorage.setItem("tabiat.v1", JSON.stringify(state));
    localStorage.setItem("traku.themes.v1", JSON.stringify([{ id: "keep-theme", name: "Keep theme" }]));
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/Traku/index.html");
  await expect(page.locator("#tw table")).toBeVisible();
  await expect(page.locator("#twColumnA")).toBeVisible();

  await page.evaluate(() => window.scrollTo(0, 500));
  await page.waitForFunction(() => {
    const freeze = document.querySelector("#twFreeze");
    return freeze && !freeze.hidden;
  });

  for (const scrollLeft of [160, 260]) {
    await page.locator("#tw").evaluate((el, value) => {
      el.scrollLeft = value;
      el.dispatchEvent(new Event("scroll"));
    }, scrollLeft);

    const metrics = await page.evaluate(() => {
      const sourceCell = document.querySelector("#tw thead tr:last-child th:not(.nm)");
      const frozenCell = document.querySelector("#twFreeze .tw-freeze-days th");
      const sticky = document.querySelector(".stk");
      const freeze = document.querySelector("#twFreeze");
      const column = document.querySelector("#twColumnA");
      const sourceRow = document.querySelector('#tw tr[data-hid="habit-10"]');
      const frozenRow = document.querySelector('#twColumnA tr[data-hid="habit-10"]');
      return {
        sourceCellLeft: sourceCell.getBoundingClientRect().left,
        frozenCellLeft: frozenCell.getBoundingClientRect().left,
        columnLeft: column.getBoundingClientRect().left,
        columnRowTop: frozenRow.getBoundingClientRect().top,
        sourceRowTop: sourceRow.getBoundingClientRect().top,
        freezeTop: freeze.getBoundingClientRect().top,
        stickyBottom: sticky.getBoundingClientRect().bottom,
        transform: document.querySelector("#twFreeze .tw-freeze-days table").style.transform
      };
    });

    console.log("freeze metrics", scrollLeft, metrics);
    expect(Math.abs(metrics.frozenCellLeft - metrics.sourceCellLeft)).toBeLessThan(1.5);
    expect(Math.abs(metrics.columnLeft)).toBeLessThan(0.5);
    expect(Math.abs(metrics.columnRowTop - metrics.sourceRowTop)).toBeLessThan(1.5);
    expect(Math.abs(metrics.freezeTop - metrics.stickyBottom)).toBeLessThan(1.5);
    expect(metrics.transform).toContain(String(-scrollLeft));
  }

  const storage = await page.evaluate(() => ({
    data: localStorage.getItem("tabiat.v1"),
    themes: localStorage.getItem("traku.themes.v1")
  }));
  expect(JSON.parse(storage.data).habits).toHaveLength(24);
  expect(JSON.parse(storage.themes)[0].id).toBe("keep-theme");
  expect(pageErrors).toEqual([]);
});
