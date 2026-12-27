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
  expect(box.mask).toContain("/assets/icons/"+name+".svg?v=375");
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

 await page.evaluate(()=>{closeSheet();openSheet(null)});
 await verify(page.locator("#sv"),"save");
 await verify(page.locator("#dl"),"cancel");

 await page.evaluate(()=>{closeSheet();setStack=["ui","pages","cats"];S.cats=[{id:"icon-cat",n:"Icon category",col:"#123456",subs:[]}];categoryExpandedId=null;categoryActiveSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const category=page.locator("#cat-row-icon-cat");
 await category.locator("[data-cat-toggle]").click();
 await verify(category.locator('[data-cat-action="rename"]'),"rename");
 await verify(category.locator('[data-cat-action="delete"]'),"delete");
 await category.locator('[data-cat-action="rename"]').click();
 await verify(category.locator("[data-crename-save]"),"save");
 await verify(category.locator("[data-crename-cancel]"),"cancel");

 await page.evaluate(()=>{setStack=["ui","themes"];themeSelectedId=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('[data-tselect="icon-theme"]').click();
 const actions=page.locator('[data-theme-row="icon-theme"] .theme-actions');
 await verify(actions.locator('[data-theme-action="overwrite"]'),"overwrite");
 await verify(actions.locator('[data-theme-action="rename"]'),"rename");
 await verify(actions.locator('[data-theme-action="delete"]'),"delete");
});
