const {test,expect}=require("@playwright/test");

test("Add Habit flow and appearance",async({page})=>{
 await page.goto("/Traku/index.html");
 const state=await page.evaluate(()=>{
  const before=document.querySelector("#sh").hidden;
  const fn=typeof openSheet;
  try{openSheet(null)}catch(e){return {before,fn,error:e.stack}}
  return {before,fn,after:document.querySelector("#sh").hidden,title:document.querySelector("#shT").textContent,html:document.querySelector("#sh").outerHTML.slice(0,120)};
 });
 console.log("ADD_HABIT_DEBUG",JSON.stringify(state));
 expect(state.error).toBeUndefined();
 expect(state.after).toBe(false);
 await expect(page.locator("#sh")).toBeVisible();
 await expect(page.locator("#shT")).toHaveText(/New habit/i);
 await page.locator("#in").fill("Morning Walk");
 await page.locator("#sv").click();
 await expect(page.locator("#catPrompt")).toBeVisible();
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#sh")).toBeHidden();
 await expect(page.locator("#v")).toContainText("Morning Walk");
});

test("Category settings open over chooser and expose Color only",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>openSheet(null));
 await page.locator("#in").fill("Read");
 await page.locator("#sv").click();
 await page.locator("#catPromptSettings").click();
 await expect(page.locator("#ss")).toBeVisible();
 await expect(page.locator("#catPrompt")).toBeHidden();
 const row=page.locator("#ss #sb .setting-list-row.has-subsettings").first();
 await expect(row).toBeVisible();
 await row.locator(".setting-layer-toggle").click();
 await expect(row.locator(":scope > .setting-mini")).toHaveCount(1);
 await expect(row.locator(".setting-open")).toHaveText("Color");
 await page.locator("#ss > .bk").click();
 await expect(page.locator("#ss")).toBeHidden();
 await expect(page.locator("#catPrompt")).toBeVisible();
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#v")).toContainText("Read");
});
