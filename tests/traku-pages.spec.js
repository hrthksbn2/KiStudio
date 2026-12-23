const {test,expect}=require("@playwright/test");
test("Pages, settings and shared habit data remain usable",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{
  const d=new Date(),k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  localStorage.setItem("tabiat.v1",JSON.stringify({habits:[{id:"h1",n:"Test habit",cat:null,sub:null}],logs:{[k]:["h1"]},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
  localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
 });
 await page.goto("/Traku/index.html");
 await expect(page.locator("#tw")).toBeVisible();
 for(const [name,selector] of [["dash","#dash"],["cal","#cal"],["table","#tw"],["dash","#dash"],["table","#tw"]]){
  await page.evaluate(n=>setPage(n),name);
  await expect(page.locator(selector)).toBeVisible();
 }
 const count=await page.evaluate(()=>trendData("30d").at(-1).v);
 expect(count).toBe(1);
 await page.locator("#tw button[data-t='h1'][aria-pressed='true']").click();
 expect(await page.evaluate(()=>trendData("30d").at(-1).v)).toBe(0);
 await page.evaluate(()=>setPage("dash"));await expect(page.locator("#dash")).toBeVisible();
 await page.evaluate(()=>setPage("table"));
 await page.locator("#tw button[data-t='h1'][aria-pressed='false']:not([disabled])").last().click();
 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ss")).toBeVisible();
 for(const path of ["ui","pages","home","home:table"]){
  await page.locator('#ss [data-go="'+path+'"]').click();
 }
 await page.locator("#ss #sb .tick-settings-row .setting-layer-toggle").click();
 await expect(page.locator('#ss [data-go="tick:type"]')).toBeVisible();
 await page.locator('#ss [data-go="tick:type"]').click();
 await expect(page.locator('#ss .tick-shapes button')).toHaveCount(5);
 await page.locator('#ss [data-bk]').first().click();
 await page.locator("#ss #sb .tick-settings-row .setting-layer-toggle").click();
 await expect(page.locator('#ss [data-go="tick:type"]')).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
 expect(errors).toEqual([]);
});
