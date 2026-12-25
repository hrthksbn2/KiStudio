const {test,expect}=require("@playwright/test");
test("Day & Date row freezes vertically while Week scrolls away",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{
  const habits=Array.from({length:40},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
  localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
 });
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 const tw=page.locator("#tw");await expect(tw).toBeVisible();
 await tw.evaluate(e=>{e.scrollTop=250});
 await page.waitForTimeout(100);
 const measure=()=>page.evaluate(()=>{
  const t=document.querySelector("#tw"),week=t.querySelector("thead tr.wkr"),day=t.querySelector("thead tr:last-child");
  const rect=e=>{const q=e.getBoundingClientRect();return {top:q.top,bottom:q.bottom}};
  return {container:rect(t),week:rect(week),day:rect(day),scrollTop:t.scrollTop};
 });
 const m=await measure();expect(m.scrollTop).toBeGreaterThan(0);
 expect(Math.abs(m.day.top-m.container.top),"Day & Date row must freeze at the top edge of the table viewport").toBeLessThan(1.5);
 expect(m.week.top).toBeLessThan(m.container.top-1.5);
 await tw.evaluate(e=>{e.scrollTop=400});await page.waitForTimeout(100);
 const n=await measure();
 expect(Math.abs(n.day.top-m.day.top),"Day & Date row must remain frozen while vertical scrolling").toBeLessThan(1.5);
 expect(n.week.top).toBeLessThan(m.week.top-100,"Week row must scroll away instead of freezing");
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
 expect(errors).toEqual([]);
});
test("Organize drag auto-scrolls the frozen table viewport and saves row order",async({page})=>{
 const habits=Array.from({length:40},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
 await page.addInitScript(data=>{
  if(localStorage.getItem("tabiat.v1"))return;
  localStorage.setItem("tabiat.v1",JSON.stringify({habits:data,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
 },habits);
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const tw=page.locator("#tw"),first=page.locator('#tw tr[data-hid="habit-0"] th.nm');
 const orgViewport=await tw.evaluate(el=>{const bar=document.querySelector("#obar"),r=el.getBoundingClientRect(),b=bar.getBoundingClientRect(),head=document.querySelector(".stk"),top=Math.max(r.top,head.getBoundingClientRect().bottom);return {height:el.clientHeight,expected:Math.floor(b.top-top),scrollHeight:el.scrollHeight,maxHeight:getComputedStyle(el).maxHeight}});
 expect(Math.abs(orgViewport.height-orgViewport.expected),"Organize table height must match the actual space above its action bar").toBeLessThan(3);
 expect(orgViewport.height,"Organize table should fill the available viewport").toBeGreaterThan(300);
 expect(orgViewport.scrollHeight,"Organize table should retain internal scrolling").toBeGreaterThan(orgViewport.height);
 const start=await first.boundingBox(),viewport=await tw.boundingBox();
 expect(start).not.toBeNull();expect(viewport).not.toBeNull();
 await page.mouse.move(start.x+Math.min(start.width/2,48),start.y+start.height/2);
 await page.mouse.down();
 await page.waitForTimeout(270);
 const visibleBottom=Math.min(viewport.y+viewport.height,await page.evaluate(()=>innerHeight));
 await page.mouse.move(viewport.x+viewport.width-18,visibleBottom-18,{steps:8});
 await page.waitForTimeout(650);
 const scrollTop=await tw.evaluate(el=>el.scrollTop);
 expect(scrollTop,"drag should auto-scroll the internal frozen table viewport").toBeGreaterThan(0);
 await page.mouse.up();
 await page.waitForTimeout(280);
 const order=await page.locator("#tw tbody.grp tr[data-hid]").evaluateAll(rows=>rows.map(row=>row.dataset.hid));
 expect(order.indexOf("habit-0"),"dragged habit should move down the table").toBeGreaterThan(0);
 await page.locator("#osv").click();
 const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.map(h=>h.id));
 expect(saved.indexOf("habit-0")).toBeGreaterThan(0);
 await page.reload();
 const afterReload=await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.map(h=>h.id));
 expect(afterReload).toEqual(saved);
});



test("Write Journal is a separate normal-flow dock above the Bottom Bar",async({page})=>{
 await page.addInitScript(()=>{
  const habits=Array.from({length:40},(_,i)=>({id:"bottom-habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:25},fonts:{}}}));
 });
 await page.setViewportSize({width:393,height:852});await page.goto("/Traku/index.html");
 const tw=page.locator("#tw"),dock=page.locator("#writeDock"),bar=page.locator(".bar");
 await expect(dock).toBeVisible();await expect(page.locator("#tw tfoot")).toHaveCount(0);
 const before=await page.evaluate(()=>{
  const d=document.querySelector("#writeDock"),b=document.querySelector(".bar"),r=d.getBoundingClientRect(),q=b.getBoundingClientRect();
  return {dock:{top:r.top,bottom:r.bottom,height:r.height},bar:{top:q.top},position:getComputedStyle(d.querySelector(".jr")).position};
 });
 expect(Math.abs(before.dock.bottom-before.bar.top)).toBeLessThan(2);
 expect(before.dock.height).toBeCloseTo(36,0);expect(before.position).toBe("static");
 await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});
 await page.waitForTimeout(80);
 const after=await page.locator("#writeDock").boundingBox();
 expect(Math.abs(after.y-before.dock.top)).toBeLessThan(1);
 const today=await dock.locator("[data-journal-edit]").evaluateAll(buttons=>{
  const now=new Date(),key=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0")+"-"+String(now.getDate()).padStart(2,"0");
  return buttons.find(button=>button.dataset.journalEdit===key)?.dataset.journalEdit||null;
 });
 expect(today).not.toBeNull();
 await dock.locator('[data-journal-edit="'+today+'"]').click();
 await expect(page.locator("#journalPage")).toBeVisible();
});
