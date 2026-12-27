const {test,expect}=require("@playwright/test");
test("Wake Up and Sleep fonts can be changed and copied between elements",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{
  const habits=[{id:"font-habit",n:"Font test",cat:null,sub:null}];
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
  localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
 });
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator("#r-tw .setting-layer-toggle").click();
 await page.locator('[data-inline-setting="tw:font"]').click();
 await page.locator('[data-efc="tw:Symtext"]').click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).ui.fonts.tw)).toBe("Symtext");
 await expect.poll(()=>page.locator("#tw .tmb.w").first().evaluate(el=>getComputedStyle(el).fontFamily)).toContain("Symtext");
 expect(await page.evaluate(()=>document.fonts.check('11px "Symtext"'))).toBe(true);
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet()});
 await page.locator("#r-tw .setting-layer-toggle").click();
 await page.locator('[data-fcopy="tw"]').click();
 await page.locator("#r-ts .setting-layer-toggle").click();
 await page.locator('[data-fpaste="ts"]').click();
 await expect.poll(()=>page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).ui.fonts.ts)).toBe("Symtext");
 await expect.poll(()=>page.locator("#tw .tmb.s").first().evaluate(el=>getComputedStyle(el).fontFamily)).toContain("Symtext");
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(1);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
 expect(errors).toEqual([]);
});
