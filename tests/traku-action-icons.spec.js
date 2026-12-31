const {test,expect}=require("@playwright/test");

test("Action SVGs are visible and loaded in their matching Traku controls",async({page})=>{
 await page.addInitScript(()=>localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"icon-theme",name:"Icon theme"}])));
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");

 const verify=async(button,name)=>{
  await expect(button).toBeVisible();
  const icon=button.locator(".traku-action-icon");
  await expect(icon).toHaveAttribute("data-icon",name);
  const box=await icon.evaluate(el=>({width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,mask:getComputedStyle(el).maskImage,background:getComputedStyle(el).backgroundColor}));
  expect(box.width).toBeGreaterThan(0);
  expect(box.height).toBeGreaterThan(0);
  expect(box.mask).toContain("/assets/icons/");
  expect(box.mask).toContain(".svg");
  expect(box.background).not.toBe("rgba(0, 0, 0, 0)");
 };

 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-bg");
 await row.locator(".setting-layer-toggle").click();
 await row.locator('.setting-mini-color [data-sw="bg"]').click();
 await verify(row.locator("#pk .pk-actions [data-pkcopy]"),"copy");
 await verify(row.locator("#pk .pk-actions [data-pkpaste]"),"paste");
 await verify(row.locator("#pk .pk-actions [data-pkundo]"),"undo");
 await verify(row.locator("#pk .pk-actions [data-pkredo]"),"redo");
 await verify(row.locator('.setting-mini-color [data-cp="bg"]'),"copy");
 await verify(row.locator('.setting-mini-color [data-ps="bg"]'),"paste");

 await page.evaluate(()=>{closeSheet();S.habits=[{id:"icon-habit",n:"Icon habit",cat:null,sub:null}];save();openSheet("icon-habit")});
 await verify(page.locator("#shCancel"),"cancel");
 await verify(page.locator("#dl"),"delete");
 await verify(page.locator("#sv"),"save");

 await page.evaluate(()=>{closeSheet();setStack=["ui","pages","cats"];S.cats=[{id:"icon-cat",n:"Icon category",col:"#123456",subs:[]}];categoryExpandedId=null;categoryActiveSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const category=page.locator("#cat-row-icon-cat");
 await category.locator("[data-cat-toggle]").click();
 await verify(category.locator('[data-cat-action="rename"]'),"rename");
 await verify(category.locator('[data-cat-action="delete"]'),"delete");
 await category.locator('[data-cat-action="rename"]').click();
 await verify(category.locator("[data-cat-edit-save]"),"save");
 await verify(category.locator("[data-cat-edit-cancel]"),"cancel");

 await page.evaluate(()=>{setStack=["ui","themes"];themeSelectedId=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('[data-tselect="icon-theme"]').click();
 const actions=page.locator('[data-theme-row="icon-theme"] .theme-actions');
 await verify(actions.locator('[data-theme-action="overwrite"]'),"overwrite");
 await verify(actions.locator('[data-theme-action="rename"]'),"rename");
 await verify(actions.locator('[data-theme-action="delete"]'),"delete");
 const actionLayout=await actions.evaluate(el=>({display:getComputedStyle(el).display,columns:getComputedStyle(el).gridTemplateColumns.split(" ").length,buttons:[...el.querySelectorAll('.theme-action-text')].map(button=>button.getBoundingClientRect())}));
 expect(actionLayout.display).toBe('grid');
 expect(actionLayout.columns).toBe(4);
 expect(actionLayout.buttons).toHaveLength(4);
 expect(Math.max(...actionLayout.buttons.map(box=>box.top))-Math.min(...actionLayout.buttons.map(box=>box.top))).toBeLessThanOrEqual(1);
});


test("Theme confirmation uses only the Tick symbol and its asset is cached",async({page})=>{
 await page.addInitScript(()=>localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"tick-theme",name:"Tick theme"}])));
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  const button=document.createElement("button");
  button.id="apply-icon-test";
  button.innerHTML=iconMarkup("tick","Use theme");
  document.body.appendChild(button);
 });
 const icon=page.locator("#apply-icon-test .traku-action-icon");
 await expect(icon).toHaveAttribute("data-icon","tick");
 const state=await icon.evaluate(el=>({mask:getComputedStyle(el).maskImage||getComputedStyle(el).webkitMaskImage,width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height}));
 expect(state.mask).toContain("/assets/icons/tick.svg?v=417");
 expect(state.width).toBeGreaterThan(0);expect(state.height).toBeGreaterThan(0);
 await expect(page.locator('.traku-action-icon[data-icon="apply"]')).toHaveCount(0);
 const response=await page.request.get("/Traku/assets/icons/tick.svg?v=417");
 expect(response.ok()).toBeTruthy();
 expect(await response.text()).toContain("<svg");
 await page.evaluate(()=>{setStack=["ui","themes"];themeSelectedId=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('[data-tselect="tick-theme"]').click();
 const themeApply=page.locator('[data-theme-action="apply"][data-theme-id="tick-theme"]');
 await expect(themeApply.locator('.traku-action-icon')).toHaveAttribute("data-icon","tick");
 await expect(themeApply).not.toContainText("Apply");
 await expect(themeApply).toHaveAttribute("aria-label","Use theme");
 const visiblePageText=await page.locator("body").innerText();
 expect(visiblePageText).not.toMatch(/\bApply\b/i);
 const themeMask=await themeApply.locator(".traku-action-icon").evaluate(el=>getComputedStyle(el).maskImage||getComputedStyle(el).webkitMaskImage);
 expect(themeMask).toContain("/assets/icons/tick.svg?v=417");
 await expect(page.locator("#apply-icon-test")).not.toContainText("Apply");
 const sw=await page.request.get("/Traku/sw.js");
 const source=await sw.text();
 expect(source).toMatch(/traku-pages-v\d+/);
 expect(source).toContain("./assets/icons/tick.svg?v=417");
 expect(source).toContain("./assets/icons/apply.svg?v=493");
});
