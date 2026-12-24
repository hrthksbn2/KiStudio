const {test,expect}=require("@playwright/test");

function stateFor(count,barStyle="full"){
 const habits=Array.from({length:count},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
 return {habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{barStyle,hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:10},fonts:{}}};
}

for(const [width,height] of [[390,844],[375,667],[430,932],[768,1024]]){
 test("Bottom dock stays attached and rows never overlap "+width+"x"+height,async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setViewportSize({width,height});
  await page.addInitScript(({state})=>{
   localStorage.setItem("tabiat.v1",JSON.stringify(state));
   localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
  },{state:stateFor(40)});
  await page.goto("/Traku/index.html");
  const tw=page.locator("#tw"),dock=page.locator("#bottomDock"),rows=page.locator("#bottomDockRows tr");
  await expect(tw).toBeVisible();await expect(dock).toBeVisible();await expect(rows).toHaveCount(3);
  await expect(page.locator("#bottomDockRows tr[data-hid]")).toHaveAttribute("data-hid","habit-39");
  await expect(page.locator("#bottomDockRows tr.default-time-row.s")).toHaveCount(1);
  await expect(page.locator("#bottomDockRows tr.write-journal-anchor")).toHaveCount(1);
  await expect(page.locator("#tw tbody.grp tr[data-hid]")).toHaveCount(39);
  const before=await page.evaluate(()=>{const d=document.querySelector("#bottomDock"),b=document.querySelector(".bar"),r=[...document.querySelectorAll("#bottomDockRows tr")].map(x=>{const q=x.getBoundingClientRect();return {top:q.top,bottom:q.bottom}});return {dock:d.getBoundingClientRect().toJSON(),bar:b.getBoundingClientRect().toJSON(),rows:r}});
  expect(Math.abs(before.dock.bottom-before.bar.top),"Bottom dock must touch the top edge of Bottom Bar").toBeLessThan(2);
  expect(Math.abs(before.rows[0].bottom-before.rows[1].top)).toBeLessThanOrEqual(2);
  expect(Math.abs(before.rows[1].bottom-before.rows[2].top)).toBeLessThanOrEqual(2);
  expect(Math.abs(before.rows[2].bottom-before.dock.bottom)).toBeLessThanOrEqual(2);
  await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});
  await page.waitForTimeout(80);
  const after=await page.evaluate(()=>{const tw=document.querySelector("#tw"),d=document.querySelector("#bottomDock"),b=document.querySelector(".bar"),last=[...tw.querySelectorAll("tbody.grp tr[data-hid]")].at(-1),dockLast=document.querySelector("#bottomDockRows tr[data-hid]"),r=last?.getBoundingClientRect(),dr=dockLast.getBoundingClientRect();const dockTop=d.getBoundingClientRect().top,hit=document.elementFromPoint(20,dockTop+5);return {scrollTop:tw.scrollTop,max:tw.scrollHeight-tw.clientHeight,tableLastBottom:r?.bottom,dockTop,dockLastTop:dr.top,dockBottom:d.getBoundingClientRect().bottom,barTop:b.getBoundingClientRect().top,dockHit:!!hit&&!!hit.closest("#bottomDock")}});
  expect(after.max).toBeGreaterThan(0);
  expect(Math.abs(after.max-after.scrollTop)).toBeLessThan(2);
  expect(Math.abs(after.tableLastBottom-after.dockTop),"Last scrolling row must sit directly above the dock").toBeLessThan(2);
  expect(after.dockHit,"Dock must stay in front of scrolling table rows").toBe(true);
  expect(Math.abs(after.dockBottom-after.barTop)).toBeLessThan(2);
  const dockTopBefore=after.dockTop;
  await tw.evaluate(el=>{el.scrollTop=0});
  await page.waitForTimeout(50);
  await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});
  await page.waitForTimeout(50);
  expect(Math.abs((await dock.evaluate(el=>el.getBoundingClientRect().top))-dockTopBefore)).toBeLessThan(1);
  await tw.evaluate(el=>{el.scrollLeft=160});
  await expect.poll(()=>dock.evaluate(el=>el.scrollLeft)).toBe(160);
  await dock.evaluate(el=>{el.scrollLeft=0});
  await expect.poll(()=>tw.evaluate(el=>el.scrollLeft)).toBe(0);
  const write=dock.locator("[data-journal-edit]").first();await expect(write).toBeVisible();await write.click();
  await expect(page.locator("#journalPage")).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1")).length)).toBe(1);
  expect(errors).toEqual([]);
 });
}

test("Short table keeps the same three-row dock at Bottom Bar",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(8)});
 await page.goto("/Traku/index.html");
 const tw=page.locator("#tw"),dock=page.locator("#bottomDock");
 await expect(page.locator("#bottomDockRows tr")).toHaveCount(3);
 const m=await page.evaluate(()=>{const tw=document.querySelector("#tw"),dock=document.querySelector("#bottomDock"),bar=document.querySelector(".bar"),last=[...tw.querySelectorAll("tbody.grp tr[data-hid]")].at(-1),r=[...dock.querySelectorAll("tr")].map(x=>{const q=x.getBoundingClientRect();return {top:q.top,bottom:q.bottom}});return {scroll:tw.scrollTop,max:tw.scrollHeight-tw.clientHeight,lastBottom:last?.getBoundingClientRect().bottom,dock:dock.getBoundingClientRect().toJSON(),bar:bar.getBoundingClientRect().toJSON(),rows:r}});
 expect(m.max).toBeLessThanOrEqual(1);
 expect(Math.abs(m.lastBottom-m.dock.top),"Short-table final scrolling row must sit directly above the dock").toBeLessThan(2);
 expect(Math.abs(m.dock.bottom-m.bar.top)).toBeLessThan(2);
 expect(Math.abs(m.rows[0].bottom-m.rows[1].top)).toBeLessThanOrEqual(2);
 expect(Math.abs(m.rows[1].bottom-m.rows[2].top)).toBeLessThanOrEqual(2);
 expect(Math.abs(m.rows[2].bottom-m.dock.bottom)).toBeLessThanOrEqual(2);
 await expect(dock.locator("[data-journal-edit]").first()).toBeVisible();
});

test("Mini Bottom Bar keeps the bottom dock aligned",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(40,"mini")});
 await page.goto("/Traku/index.html");
 await expect.poll(()=>page.evaluate(()=>document.documentElement.dataset.barStyle)).toBe("mini");
 const m=await page.evaluate(()=>{const d=document.querySelector("#bottomDock"),b=document.querySelector(".bar"),r=[...d.querySelectorAll("tr")].map(x=>{const q=x.getBoundingClientRect();return {top:q.top,bottom:q.bottom}});return {dock:d.getBoundingClientRect().toJSON(),bar:b.getBoundingClientRect().toJSON(),rows:r}});
 expect(Math.abs(m.dock.bottom-m.bar.top)).toBeLessThan(2);
 expect(Math.abs(m.rows[0].bottom-m.rows[1].top)).toBeLessThanOrEqual(2);
 expect(Math.abs(m.rows[1].bottom-m.rows[2].top)).toBeLessThanOrEqual(2);
 expect(Math.abs(m.rows[2].bottom-m.dock.bottom)).toBeLessThanOrEqual(2);
});
