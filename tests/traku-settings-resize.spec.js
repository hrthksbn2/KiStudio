const {test,expect}=require("@playwright/test");
test("All settings sections render and return without errors",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 for(const section of ["ui","pages","home","home:header","home:table","home:bar","dash","journal","calendar","settings","system","system:lang","system:backup","themes","tick:type","tick:animation","popup"]){
  await page.evaluate(s=>{setStack=[s];renderSet()},section);
  await expect(page.locator("#ss")).toBeVisible();
  if(section==="tick:type") await expect(page.locator("#ss .tick-shapes button")).toHaveCount(5);
  else if(section!=="system:backup") await expect(page.locator("#ss #sb"),"Empty settings section: "+section).not.toBeEmpty();
  const overflow=await page.locator("#ss .sheet").evaluate(e=>({height:e.clientHeight,scroll:e.scrollHeight}));
  expect(overflow.height).toBeGreaterThan(0);
  expect(overflow.scroll).toBeGreaterThanOrEqual(overflow.height);
 }
 expect(errors).toEqual([]);
});
test("Last habit, sleep and write rows are reachable after repeated resizes",async({page})=>{
 await page.addInitScript(()=>{
  const habits=Array.from({length:40},(_,i)=>({id:"h"+i,n:"Habit "+i,cat:null,sub:null}));
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
 });
 await page.goto("/Traku/index.html");
 for(const height of [844,667,932,700,844]){
  await page.setViewportSize({width:390,height});
  await page.waitForTimeout(150);
  await page.locator("#tw").evaluate(e=>{e.scrollTop=e.scrollHeight});
  await page.waitForTimeout(100);
  const m=await page.evaluate(()=>{
   const t=document.querySelector("#tw"),last=t.querySelector('[data-hid="h39"]'),sleep=t.querySelector("tbody.s,tbody[data-default-item=s]"),foot=t.querySelector("tfoot"),bar=document.querySelector(".bar");
   const rect=e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom}};
   return {t:rect(t),last:rect(last),sleep:rect(sleep),foot:rect(foot),bar:rect(bar)};
  });
  expect(m.last.top).toBeGreaterThanOrEqual(m.t.top-2);
  expect(Math.abs(m.foot.bottom-m.bar.top),"Write Journal border should meet the bottom bar after viewport resizes").toBeLessThan(2);
  expect(m.sleep.bottom).toBeLessThanOrEqual(m.t.bottom+2);
 }
});
