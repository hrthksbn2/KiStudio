const {test,expect}=require("@playwright/test");

test("Only user-created calendar events get settings, edit and delete controls",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await expect(page.locator("#eventCategoryApply .traku-action-icon")).toHaveAttribute("data-icon","apply");
 await page.evaluate(()=>{
  S.events=[{id:"user-event-1",name:"My event",date:"2027-01-02",categoryKey:"evBirthday",categoryName:"Birthday",categoryColor:"#123456",repeat:"annually"}];
  cur=new Date(2027,0,1);
  setPage("cal");
 });
 const staticRow=page.locator('.cevent[data-event-row=""]').first();
 const userRow=page.locator('.cevent[data-event-row="user-event-1"]');
 await expect(staticRow).toBeVisible();
 await expect(staticRow.locator("[data-event-settings]")).toHaveCount(0);
 await expect(userRow.locator("[data-event-settings]")).toBeVisible();
 const settingMask=await userRow.locator(".cevent-settings i").evaluate(el=>getComputedStyle(el).maskImage);
 expect(settingMask).toContain("settings.svg?v=344");
 await expect(userRow.locator("[data-event-edit]")).toBeHidden();
 await expect(userRow.locator("[data-event-delete]")).toBeHidden();

 await userRow.locator("[data-event-settings]").click();
 await expect(userRow.locator("[data-event-edit]")).toBeVisible();
 await expect(userRow.locator("[data-event-delete]")).toBeVisible();
 const order=await userRow.locator(".cevent-actions").evaluate(el=>Array.from(el.children).map(x=>x.getAttribute("data-event-edit")!==null?"edit":x.getAttribute("data-event-delete")!==null?"delete":"settings"));
 expect(order).toEqual(["edit","delete","settings"]);

 await userRow.locator("[data-event-edit]").click();
 await expect(page.locator("#eventSheet")).toBeVisible();
 await expect(page.locator("#eventSheetTitle")).toHaveText("EDIT EVENT");
 await expect(page.locator("#eventNameInput")).toHaveValue("My event");
 const editState=await page.evaluate(()=>({date:eventDateKey(eventDraftDate),repeat:eventDraftRepeat,category:eventDraftCategory}));
 expect(editState).toEqual({date:"2027-01-02",repeat:"annually",category:"evBirthday"});
 await page.locator("#eventNameInput").fill("Updated event");
 await page.locator("#eventSave").click();
 await expect(page.locator('.cevent[data-event-row="user-event-1"] .cevent-name')).toContainText("Updated event");
 expect(await page.evaluate(()=>S.events.length)).toBe(1);

 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-settings]').click();
 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-edit]').click();
 await page.locator("#eventNameInput").fill("Discard this");
 await page.locator("#eventCancel").click();
 await expect(page.locator('.cevent[data-event-row="user-event-1"] .cevent-name')).toContainText("Updated event");
 expect(await page.evaluate(()=>S.events.length)).toBe(1);

 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-settings]').click();
 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-delete]').click();
 await expect(page.locator('.cevent[data-event-row="user-event-1"] .cevent-delete-warning')).toBeVisible();
 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-delete-no]').click();
 await expect(page.locator('.cevent[data-event-row="user-event-1"] .cevent-delete-warning')).toHaveCount(0);
 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-delete]').click();
 await page.locator('.cevent[data-event-row="user-event-1"] [data-event-delete-yes]').click();
 await expect(page.locator('.cevent[data-event-row="user-event-1"]')).toHaveCount(0);
 expect(await page.evaluate(()=>S.events.length)).toBe(0);
});
