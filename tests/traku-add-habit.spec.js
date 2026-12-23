const {test,expect}=require("@playwright/test");

test("Add Habit uses Item Names and Grid Line appearance",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>document.querySelector("#ad").dispatchEvent(new MouseEvent("click",{bubbles:true})));
 await expect(page.locator("#sh")).toBeVisible();
 await expect(page.locator("#shT")).toHaveText(/New habit/i);
 await expect(page.locator("#cp")).toBeHidden();
 const style=await page.locator("#in").evaluate(el=>{const s=getComputedStyle(el);return {border:s.borderTopStyle,width:s.borderTopWidth,radius:s.borderTopLeftRadius}});
 expect(style).toEqual({border:"solid",width:"1px",radius:"8px"});
 await page.locator("#in").fill("Morning Walk");
 await expect(page.locator("#sv")).toHaveText(/Proceed/);
 await page.locator("#sv").click();
 await expect(page.locator("#catPrompt")).toBeVisible();
 await expect(page.locator("#catPromptSave")).toHaveText(/Save/);
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await expect(page.locator("#catPromptChoices [aria-pressed=true]")).toHaveCount(1);
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#sh")).toBeHidden();
 await expect(page.locator("#catPrompt")).toBeHidden();
 await expect(page.locator("#v")).toContainText("Morning Walk");
});

test("Add Habit category settings are expandable with Color only",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.locator("#ad").click();
 await page.locator("#in").fill("Read");
 await page.locator("#sv").click();
 await page.locator("#catPromptSettings").click();
 await expect(page.locator("#ss")).toBeVisible();
 const row=page.locator("#ss #sb .setting-list-row.has-subsettings").first();
 await expect(row).toBeVisible();
 await row.locator(".setting-layer-toggle").click();
 await expect(row.locator(":scope > .setting-mini")).toHaveCount(1);
 await expect(row.locator(".setting-open")).toHaveText("Color");
 await expect(row.locator("[data-z],[data-opacity]")).toHaveCount(0);
 await page.locator("#ss > .bk").click();
 await expect(page.locator("#ss")).toBeHidden();
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#v")).toContainText("Read");
});
