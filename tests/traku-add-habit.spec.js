const {test,expect}=require("@playwright/test");

test.use({serviceWorkers:"block"});

async function openAppWithoutServiceWorker(page){
 await page.goto("/Traku/index.html");
}

test("Add Habit flow and appearance",async({page})=>{
 await openAppWithoutServiceWorker(page);
 const debug=await page.locator("#ad").evaluate(el=>{const before={onclick:typeof el.onclick,fn:typeof addHabitClick,pgN,orgOn,addHoldConsumed,journalHidden:document.querySelector("#journalPage").hidden};el.click();return {...before,afterHidden:document.querySelector("#sh").hidden,consumedAfter:addHoldConsumed}}); console.log("ADD_BUTTON_DEBUG",JSON.stringify(debug));
 await expect(page.locator("#sh")).toBeVisible();
 await expect(page.locator("#shT")).toHaveText(/New habit/i);
 await expect(page.locator("#cp")).toBeHidden();
 const style=await page.locator("#in").evaluate(el=>{const s=getComputedStyle(el);return {border:s.borderTopStyle,width:s.borderTopWidth,radius:s.borderTopLeftRadius}});
 expect(style).toEqual({border:"solid",width:"1px",radius:"8px"});
 await page.locator("#in").fill("Morning Walk");
 await expect(page.locator("#sv")).toHaveText(/Proceed/);
 await page.locator("#sv").click();
 await expect(page.locator("#catPrompt")).toBeVisible();
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await expect(page.locator("#catPromptChoices [aria-pressed=true]")).toHaveCount(1);
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#sh")).toBeHidden();
 await expect(page.locator("#catPrompt")).toBeHidden();
 await expect(page.locator("#v")).toContainText("Morning Walk");
});

test("Category settings open over chooser and expose Color only",async({page})=>{
 await openAppWithoutServiceWorker(page);
 await page.locator("#ad").evaluate(el=>el.click());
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
 await expect(row.locator("[data-z],[data-opacity]")).toHaveCount(0);
 await page.locator("#ss > .bk").evaluate(el=>el.dispatchEvent(new MouseEvent("click",{bubbles:true})));
 await expect(page.locator("#ss")).toBeHidden();
 await expect(page.locator("#catPrompt")).toBeVisible();
 await page.locator("#catPromptChoices [data-assign-cat]").first().click();
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#v")).toContainText("Read");
});
