const {test,expect}=require("@playwright/test");
function stateFor(count,barStyle="full"){
 const habits=Array.from({length:count},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
 return {habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{barStyle,hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:10},fonts:{}}};
}
for(const [width,height] of [[390,844],[375,667],[430,932],[768,1024]]){
 test("All table rows scroll together without a fixed bottom dock "+width+"x"+height,async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setViewportSize({width,height});
  await page.addInitScript(({state})=>{
   localStorage.setItem("tabiat.v1",JSON.stringify(state));
   localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
  },{state:stateFor(40)});
  await page.goto("/Traku/index.html");
  const tw=page.locator("#tw");
  await expect(tw).toBeVisible();
  await expect(page.locator("#bottomDock")).toHaveCount(0);
  await expect(page.locator("#tw tbody.grp tr[data-hid]")).toHaveCount(40);
  const last=page.locator('#tw tbody.grp tr[data-hid="habit-39"]');
  const sleep=page.locator('#tw tbody[data-default-item="s"] tr');
  const write=page.locator("#tw tfoot tr.write-journal-anchor");
  await expect(last).toHaveCount(1);await expect(sleep).toHaveCount(1);await expect(write).toHaveCount(1);
  const initial=await page.evaluate(()=>{
   const t=document.querySelector("#tw");
   const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom}};
   return {scrollHeight:t.scrollHeight,clientHeight:t.clientHeight,rows:[rect('#tw tbody.grp tr[data-hid="habit-39"]'),rect('#tw tbody[data-default-item="s"] tr'),rect("#tw tfoot tr.write-journal-anchor")]};
  });
  expect(initial.scrollHeight).toBeGreaterThan(initial.clientHeight);
  await tw.evaluate(el=>{el.scrollTop=180});
  await page.waitForTimeout(50);
  const middle=await page.evaluate(()=>{
   const t=document.querySelector("#tw");
   const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom}};
   return {scroll:t.scrollTop,rows:[rect('#tw tbody.grp tr[data-hid="habit-39"]'),rect('#tw tbody[data-default-item="s"] tr'),rect("#tw tfoot tr.write-journal-anchor")]};
  });
  expect(middle.scroll).toBeGreaterThan(0);
  for(let i=0;i<3;i++)expect(middle.rows[i].top).toBeLessThan(initial.rows[i].top-100);
  expect(Math.abs(middle.rows[0].bottom-middle.rows[1].top)).toBeLessThanOrEqual(2);
  expect(Math.abs(middle.rows[1].bottom-middle.rows[2].top)).toBeLessThanOrEqual(2);
  await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});
  await page.waitForTimeout(50);
  const bottom=await page.evaluate(()=>{
   const t=document.querySelector("#tw"),w=document.querySelector("#tw tfoot tr.write-journal-anchor"),r=w.getBoundingClientRect(),q=t.getBoundingClientRect();
   return {scroll:t.scrollTop,max:t.scrollHeight-t.clientHeight,writeBottom:r.bottom,viewportBottom:q.bottom};
  });
  expect(Math.abs(bottom.max-bottom.scroll)).toBeLessThan(2);
  expect(Math.abs(bottom.writeBottom-bottom.viewportBottom)).toBeLessThan(2);
  await write.locator("[data-journal-edit]").first().click();
  await expect(page.locator("#journalPage")).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1")).length)).toBe(1);
  expect(errors).toEqual([]);
 });
}
test("Short table stays at the bottom without freezing its final three rows",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(8)});
 await page.goto("/Traku/index.html");
 const tw=page.locator("#tw");
 await expect(page.locator("#bottomDock")).toHaveCount(0);
 const m=await page.evaluate(()=>{
  const t=document.querySelector("#tw"),table=t.querySelector("table"),bar=document.querySelector(".bar");
  const rect=e=>{const r=e.getBoundingClientRect();return {top:r.top,bottom:r.bottom}};
  return {scroll:t.scrollHeight-t.clientHeight,table:rect(table),viewport:rect(t),bar:rect(bar)};
 });
 expect(m.scroll).toBeLessThanOrEqual(1);
 expect(Math.abs(m.table.bottom-m.viewport.bottom)).toBeLessThan(2);
 expect(m.table.bottom).toBeLessThanOrEqual(m.bar.top+2);
});
test("Legacy Mini preference cannot change the permanent Full table layout",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(40,"mini")});
 await page.goto("/Traku/index.html");
 await expect(page.locator(".bar")).toBeVisible();
 await expect(page.locator("#bottomDock")).toHaveCount(0);
 await expect(page.locator("#tw tfoot tr.write-journal-anchor")).toHaveCount(1);
 expect(await page.evaluate(()=>document.documentElement.hasAttribute("data-bar-style"))).toBe(false);
 const tw=page.locator("#tw");
 await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});
 await page.waitForTimeout(50);
 const m=await page.evaluate(()=>{
  const t=document.querySelector("#tw"),bar=document.querySelector(".bar"),write=document.querySelector("#tw tfoot tr.write-journal-anchor th");
  return {write:write.getBoundingClientRect().toJSON(),tw:t.getBoundingClientRect().toJSON(),bar:bar.getBoundingClientRect().toJSON(),sticky:getComputedStyle(write).position};
 });
 expect(m.sticky).toBe("sticky");
 expect(Math.abs(m.write.bottom-m.bar.top)).toBeLessThan(2);
 expect(Math.abs(m.write.bottom-m.tw.bottom)).toBeLessThan(2);
});
