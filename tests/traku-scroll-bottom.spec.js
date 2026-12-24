const {test,expect}=require("@playwright/test");
for(const [width,height] of [[390,844],[375,667],[430,932],[768,1024]]){
 test("Table bottom reachable "+width+"x"+height,async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setViewportSize({width,height});
  await page.addInitScript(()=>{
   const habits=Array.from({length:40},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
   localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:10},fonts:{}}}));
   localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
  });
  await page.goto("/Traku/index.html");
  const tw=page.locator("#tw");await expect(tw).toBeVisible();
  await expect(page.locator("html")).toHaveClass(/table-page/);
  const viewportStyle=await tw.evaluate(el=>({maxHeight:getComputedStyle(el).maxHeight,inlineMaxHeight:el.style.maxHeight}));
  expect(viewportStyle.maxHeight).toBe("none");
  expect(viewportStyle.inlineMaxHeight).toBe("");
  const layout=await page.evaluate(()=>({appDisplay:getComputedStyle(document.querySelector("#app")).display,barPosition:getComputedStyle(document.querySelector(".bar")).position,tableInlineHeight:document.querySelector("#tw").style.height}));
  expect(layout.appDisplay).toBe("flex");
  expect(layout.barPosition).toBe("fixed");
  expect(layout.tableInlineHeight).toBe("");
  await page.evaluate(()=>window.scrollTo(0,300));
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(0);
  for(let i=0;i<5;i++){
   await tw.evaluate((el,i)=>{el.scrollTop=el.scrollHeight;el.scrollLeft=i%2?0:200},i);
   await page.waitForTimeout(150);
   const m=await tw.evaluate(el=>{
    const last=el.querySelector("tfoot tr.write-journal-anchor"),week=el.querySelector("thead tr.wkr"),bar=document.querySelector(".bar"),r=last.getBoundingClientRect(),w=week.getBoundingClientRect(),c=el.getBoundingClientRect(),b=bar.getBoundingClientRect(),style=getComputedStyle(bar),spacer=getComputedStyle(el,"::after");
    return {lastBottom:r.bottom,weekTop:w.top,containerTop:c.top,containerBottom:c.bottom,barTop:b.top,barBottom:b.bottom,scrollY,scrollTop:el.scrollTop,max:el.scrollHeight-el.clientHeight,atBottom:el.classList.contains("at-bottom"),barColor:style.backgroundColor,barOpacity:style.opacity,spacerContent:spacer.content};
   });
   expect(m.scrollTop).toBeGreaterThan(0);
   expect(m.scrollY).toBe(0);
   expect(Math.abs(m.max-m.scrollTop)).toBeLessThan(2);
   expect(m.atBottom).toBe(true);
   expect(Math.abs(m.containerBottom-m.barBottom),"Table scrollport should extend behind the fixed bar").toBeLessThan(2);
   expect(Math.abs(m.lastBottom-m.barTop),"Write Journal bottom border should freeze flush against the bottom bar").toBeLessThan(2);
   expect(m.spacerContent).toBe("none");
   expect(m.barColor).toBe("rgb(18, 52, 86)");
   expect(m.barOpacity).toBe("1");
  }
  await tw.evaluate(el=>{el.scrollTop=0});await page.waitForTimeout(100);
  expect(await tw.evaluate(el=>el.classList.contains("at-bottom"))).toBe(false);
  await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});await page.waitForTimeout(100);
  const write=tw.locator("tfoot tr.write-journal-anchor [data-journal-edit]").first();
  await expect(write).toBeVisible();
  await write.click();
  await expect(page.locator("#journalPage")).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
  expect(errors).toEqual([]);
 });
}


test("Mini Bottom Bar keeps Write Journal visible and tappable",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.addInitScript(()=>{const habits=Array.from({length:40},(_,i)=>({id:"mini-"+i,n:"Habit "+i,cat:null,sub:null}));localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{barStyle:"mini",hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));});
 await page.goto("/Traku/index.html");const tw=page.locator("#tw");await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.barStyle)).toBe("mini");
 const shape=await page.locator(".bar").evaluate(el=>({w:getComputedStyle(el,"::before").width,h:getComputedStyle(el,"::before").height}));expect(shape).toEqual({w:"64px",h:"64px"});
 await tw.evaluate(el=>el.scrollTop=el.scrollHeight);await page.waitForTimeout(120);const pos=await tw.evaluate(el=>{const bar=document.querySelector(".bar"),foot=el.querySelector("tfoot tr:last-child"),sleep=el.querySelector('tbody[data-default-item="s"] tr'),r=el.getBoundingClientRect(),b=bar.getBoundingClientRect(),f=foot.getBoundingClientRect(),s=sleep.getBoundingClientRect();const lastHabit=[...el.querySelectorAll("tbody.grp tr[data-hid]")].at(-1);const h=lastHabit?.getBoundingClientRect();return {containerBottom:r.bottom,footerBottom:f.bottom,footerTop:f.top,barTop:b.top,barBottom:b.bottom,sleepBottom:s.bottom,sleepTop:s.top,lastHabitBottom:h?.bottom,lastHabitTop:h?.top,lastHabitId:lastHabit?.dataset.hid,domLastHabit:[...el.querySelectorAll("tbody.grp tr[data-hid]")].at(-1)?.dataset.hid,anchorClass:lastHabit?.classList.contains("bottom-anchor-habit"),writeAnchor:foot.classList.contains("write-journal-anchor"),atBottom:el.classList.contains("at-bottom"),scrollTop:el.scrollTop,max:el.scrollHeight-el.clientHeight}});expect(pos.atBottom).toBe(true);expect(Math.abs(pos.max-pos.scrollTop)).toBeLessThan(2);expect(Math.abs(pos.containerBottom-pos.barBottom)).toBeLessThan(2);expect(Math.abs(pos.footerBottom-pos.barTop),"Write Journal bottom border must meet the actual top edge of the fixed Bottom Bar").toBeLessThan(2);expect(Math.abs(pos.sleepBottom-pos.footerTop)).toBeLessThanOrEqual(2);expect(Math.abs(pos.lastHabitBottom-pos.sleepTop)).toBeLessThanOrEqual(2);expect(pos.anchorClass).toBe(true);expect(pos.writeAnchor).toBe(true);
 const write=tw.locator("tfoot [data-journal-edit]").first();await expect(write).toBeVisible();await write.click();await expect(page.locator("#journalPage")).toBeVisible();
});


test("Short Table keeps Write Journal anchored to Bottom Bar without vertical overflow",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>{
  const habits=Array.from({length:8},(_,i)=>({id:"short-habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
 });
 await page.goto("/Traku/index.html");
 const tw=page.locator("#tw");await expect(tw).toBeVisible();
 await expect.poll(()=>tw.evaluate(el=>el.classList.contains("at-bottom"))).toBe(true);
 const pos=await tw.evaluate(el=>{
  const bar=document.querySelector(".bar"),write=el.querySelector("tfoot tr.write-journal-anchor"),
   sleep=el.querySelector('tbody[data-default-item="s"] tr'),
   habits=[...el.querySelectorAll("tbody.grp tr[data-hid]")],
   r=e=>{const x=e.getBoundingClientRect();return {top:x.top,bottom:x.bottom}},
   last=habits.at(-1),before=habits.at(-2);
  return {max:el.scrollHeight-el.clientHeight,scrollTop:el.scrollTop,
   paddingBottom:parseFloat(getComputedStyle(el).paddingBottom),
   container:r(el),write:r(write),sleep:r(sleep),last:r(last),before:r(before),
   bar:r(bar),atBottom:el.classList.contains("at-bottom")};
 });
 expect(Math.abs(pos.max-(pos.bar.bottom-pos.bar.top))).toBeLessThan(2);
 expect(Math.abs(pos.scrollTop-pos.max)).toBeLessThan(2);
 expect(Math.abs(pos.paddingBottom-(pos.bar.bottom-pos.bar.top))).toBeLessThan(2);
 expect(Math.abs(pos.container.bottom-pos.bar.bottom)).toBeLessThan(2);
 expect(pos.atBottom).toBe(true);
 expect(Math.abs(pos.write.bottom-pos.bar.top),"Write Journal must meet the Bottom Bar even when the table has no vertical overflow").toBeLessThan(2);
 expect(Math.abs(pos.sleep.bottom-pos.write.top)).toBeLessThanOrEqual(2);
 expect(Math.abs(pos.last.bottom-pos.sleep.top)).toBeLessThanOrEqual(2);
 expect(Math.abs(pos.before.bottom-pos.last.top)).toBeLessThanOrEqual(2);
});
