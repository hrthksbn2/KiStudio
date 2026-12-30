const {test,expect}=require("@playwright/test");

test("Journal Card Border color picker updates the real card and persists",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["journal"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-jcardborder");
 await row.locator(".setting-layer-toggle").click();
 await row.locator('[data-sw="jcardborder"]').click();
 const picker=row.locator("#pk");
 await picker.locator("#pkCC").fill("#123456");
 await picker.locator("#pkCC").dispatchEvent("change");
 await expect.poll(()=>page.locator("#journalPage .jsummary").evaluate(el=>getComputedStyle(el).borderTopColor)).toBe("rgb(18, 52, 86)");
 await expect.poll(()=>page.evaluate(()=>S.ui.col.jcardborder)).toBe("#123456");
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).ui.col.jcardborder)).toBe("#123456");
});

test("Calendar Section Title, Event Label and Info colors reach their visible text",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.eventCategories=[{id:"audit",name:"Audit",color:"#556677"}];
  S.events=[{id:"audit-event",name:"Audit Event",date:"2027-01-12",categoryKey:"evc_audit",categoryName:"Audit",categoryColor:"#556677",repeat:"never"}];
  S.ui.col.dhd="#112233";S.ui.col.eventLabel="#223344";S.ui.col.eventInfo="#334455";
  cur=new Date(2027,0,1);syncEventCategoryTokens();applyUI();renderCal();
 });
 await expect(page.locator('.cevents[aria-label="Events"] .cevents-title').first()).toHaveCSS("color","rgb(17, 34, 51)");
 await expect(page.locator(".cevent-name-label").first()).toHaveCSS("color","rgb(34, 51, 68)");
 await expect(page.locator(".cevent-meta").first()).toHaveCSS("color","rgb(51, 68, 85)");
});

test("Copy and Paste Size and Opacity update the matching target sliders",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui.sz.app=22;S.ui.sz.yr=9;S.ui.opacity.app=37;S.ui.opacity.yr=80;
  applyUI();setStack=["home:header"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false;
 });
 const app=page.locator("#r-app"),year=page.locator("#r-yr");
 await app.locator(".setting-layer-toggle").click();
 await app.locator('[data-szc="app"]').click();
 await year.locator(".setting-layer-toggle").click();
 await year.locator('[data-inline-setting="yr:size"]').click();
 await year.locator('[data-szp="yr"]').click();
 await expect(year.locator('[data-z="yr"]')).toHaveValue("22");
 await expect(year.locator('[data-z="yr"] + output')).toHaveText("22px");
 await year.locator(".setting-layer-toggle").click();
 await app.locator(".setting-layer-toggle").click();
 await app.locator('[data-ocp="app"]').click();
 await year.locator(".setting-layer-toggle").click();
 await year.locator('[data-inline-setting="yr:opacity"]').click();
 await year.locator('[data-ops="yr"]').click();
 await expect(year.locator('[data-opacity="yr"]')).toHaveValue("37");
 await expect(year.locator('[data-opacity="yr"] + output')).toHaveText("37%");
 await expect.poll(()=>page.evaluate(()=>S.ui.sz.yr)).toBe(22);
 await expect.poll(()=>page.evaluate(()=>S.ui.opacity.yr)).toBe(37);
});

test("Tick Sound offers only the three selected sounds and saves the active choice",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-tk");
 await row.locator(".setting-layer-toggle").click();
 await row.locator('[data-inline-setting="tk:sound"]').click();
 await expect(row.locator(".tick-sound-select")).toHaveCount(3);
 await expect(row.locator('[data-tick-sound="pixel"]')).toHaveAttribute("aria-pressed","true");
 await row.locator('[data-tick-sound="soft"]').click();
 await expect(row.locator('[data-tick-sound="soft"]')).toHaveAttribute("aria-pressed","true");
 await expect.poll(()=>page.evaluate(()=>S.ui.tickSound)).toBe("soft");
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).ui.tickSound)).toBe("soft");
 await page.setViewportSize({width:320,height:844});
 await expect(row.locator(".tick-sound-library")).toBeVisible();
 const width=await row.locator(".tick-sound-library").evaluate(el=>({scroll:el.scrollWidth,client:el.clientWidth}));
 expect(width.scroll).toBeLessThanOrEqual(width.client+1);
});


test("Swipe Indicator uses standard Color, Font, Size and Opacity controls with working copy/paste",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 await page.evaluate(()=>{setStack=["ui","pages","journal"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const hintRow=page.locator("#r-journalSwipe");
 await hintRow.locator(".setting-layer-toggle").click();
 await expect(hintRow.locator(".setting-mini-color [data-sw='journalSwipe']")).toBeVisible();
 await expect(hintRow.locator(".setting-mini-font [data-inline-setting='journalSwipe:font']")).toBeVisible();
 await expect(hintRow.locator(".setting-mini-size [data-inline-setting='journalSwipe:size']")).toBeVisible();
 await expect(hintRow.locator(".setting-mini-opacity [data-inline-setting='journalSwipe:opacity']")).toBeVisible();
 await hintRow.locator('[data-sw="journalSwipe"]').click();
 await hintRow.locator("#pkCC").fill("#E63946");
 await hintRow.locator("#pkCC").dispatchEvent("change");
 await expect.poll(()=>page.evaluate(()=>S.ui.col.journalSwipe)).toBe("#e63946");
 await hintRow.locator('[data-cp="journalSwipe"]').click();
 const borderRow=page.locator("#r-jcardborder");
 await borderRow.locator(".setting-layer-toggle").click();
 await borderRow.locator('[data-ps="jcardborder"]').click();
 await expect.poll(()=>page.evaluate(()=>S.ui.col.jcardborder)).toBe("#e63946");
 await borderRow.locator(".setting-layer-toggle").click();
 await hintRow.locator(".setting-layer-toggle").click();
 await hintRow.locator('[data-inline-setting="journalSwipe:font"]').click();
 await hintRow.locator('[data-efc="journalSwipe:IBM Plex Mono"]').click();
 await expect.poll(()=>page.evaluate(()=>S.ui.fonts.journalSwipe)).toBe("IBM Plex Mono");
 await hintRow.locator('[data-inline-setting="journalSwipe:size"]').click();
 await hintRow.locator('[data-z="journalSwipe"]').evaluate(el=>{el.value="15";el.dispatchEvent(new Event("input",{bubbles:true}))});
 await expect.poll(()=>page.evaluate(()=>S.ui.sz.journalSwipe)).toBe(15);
 await hintRow.locator('[data-inline-setting="journalSwipe:opacity"]').click();
 await hintRow.locator('[data-opacity="journalSwipe"]').evaluate(el=>{el.value="35";el.dispatchEvent(new Event("input",{bubbles:true}))});
 await expect.poll(()=>page.evaluate(()=>S.ui.opacity.journalSwipe)).toBe(35);
 await page.evaluate(()=>{applyUI();openJournal(key(new Date()),false)});
 const label=page.locator("#journalSwipeHint .jswipe-label").first();
 await expect.poll(()=>label.evaluate(el=>getComputedStyle(el).fontFamily)).toContain("IBM Plex Mono");
 const renderedSize=await label.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
 const normalizedSize=await page.evaluate(()=>15*(FONT_NORMALIZATION["IBM Plex Mono"]||1));
 expect(renderedSize).toBeCloseTo(normalizedSize,2);
 const colors=await page.evaluate(()=>{
  const hint=document.querySelector("#journalSwipeHint"),label=hint.querySelector(".jswipe-label"),symbol=hint.querySelector(".jswipe-symbol");
  return {inline:hint.style.getPropertyValue("color"),label:getComputedStyle(label).color,symbol:getComputedStyle(symbol).backgroundColor,token:getComputedStyle(document.documentElement).getPropertyValue("--c-journalSwipe").trim()};
 });
 expect(colors.inline).toBe("");
 expect(colors.token).toContain("color-mix");
 expect(colors.label).not.toBe("rgb(230, 57, 70)");
 expect(colors.symbol).toBe(colors.label);
});
