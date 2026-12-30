const {test,expect}=require("@playwright/test");

async function visibleMask(locator,asset){
 await expect(locator).toBeVisible();
 const state=await locator.evaluate(el=>{
  const s=getComputedStyle(el),r=el.getBoundingClientRect();
  return {width:r.width,height:r.height,mask:s.maskImage||s.webkitMaskImage,color:s.color,background:s.backgroundColor};
 });
 expect(state.width).toBeGreaterThan(0);
 expect(state.height).toBeGreaterThan(0);
 const currentAsset=asset==="reset"?"reset2":asset;
 expect(state.mask).toContain("/assets/icons/"+currentAsset+".svg");
}

test("New uploaded SVGs render visibly in Table and action controls",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");

 await visibleMask(page.locator("#v .jcell .table-journal-icon").first(),"tablejournal");
 await visibleMask(page.locator("#v .jcell .table-write-icon").first(),"tablewrite");
 await visibleMask(page.locator("#ad .add-icon"),"add2");

 await page.evaluate(()=>setPage("cal"));
 await visibleMask(page.locator("#eventAddButton .event-add-icon"),"add2");

 await page.evaluate(()=>{openSheet(null);openCategoryPrompt()});
 await visibleMask(page.locator("#catPrompt .category-add-toggle .add2-inline-icon"),"add2");
 await page.locator("#catPrompt").evaluate(el=>el.hidden=true);

 await page.evaluate(()=>openEventCategoryPrompt());
 await visibleMask(page.locator("#eventCategoryAddToggle .add2-inline-icon"),"add2");
 await page.locator("#eventCategoryPrompt").evaluate(el=>el.hidden=true);
});

test("Color icon renders and Reset to Default remains a direct action",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  setStack=["home:table"];
  expandedSettingRow=null;
  activeInlineSetting=null;
  renderSet();
  document.querySelector("#ss").hidden=false;
 });
 await page.locator("#r-bg .setting-layer-toggle").click();
 await visibleMask(page.locator("#r-bg .setting-mini-color .color-setting-icon"),"color");

 await page.evaluate(()=>{
  setStack=["system"];
  renderSet();
 });
 const reset=page.locator("#rs");
 await expect(reset).toBeVisible();
 await expect(reset).toContainText("Reset to default");
 await expect(reset.locator(".traku-action-icon")).toHaveCount(0);

 await page.evaluate(()=>{
  setStack=["cats"];
  S.cats=[{id:"icon-category",n:"Icon category",col:"#123456"}];
  categoryExpandedId=null;
  categoryActiveSetting=null;
  renderSet();
 });
 await visibleMask(page.locator("#ss .category-add-toggle .add2-inline-icon"),"add2");
 const catRow=page.locator("#cat-row-icon-category");
 await catRow.locator("[data-cat-toggle]").click();
 await visibleMask(catRow.locator("[data-cat-action=\"color\"] .traku-action-icon"),"color");
});

test("Six newly uploaded setting icons are visible in their matching settings",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 const show=async stack=>page.evaluate(stack=>{setStack=stack;expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false},stack);
 const check=async(locator,asset,width=18,version=392)=>{
  await expect(locator).toBeVisible();
  const v=await locator.evaluate(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return {mask:s.webkitMaskImage||s.maskImage,width:r.width,height:r.height}});
  expect(v.mask).toContain(asset+".svg?v="+version);
  expect(v.width).toBeGreaterThanOrEqual(width-1);
  expect(v.height).toBeGreaterThan(0);
 };
 await show(["home:header"]);
 await page.locator("#r-app .setting-layer-toggle").click();
 await check(page.locator("#r-app .icon-font"),"font");
 await check(page.locator("#r-app .icon-size"),"size");
 await check(page.locator("#r-app .icon-opacity"),"opacity");

 await show(["home:table"]);
 await page.locator("#r-tk .setting-layer-toggle").click();
 await check(page.locator("#r-tk .icon-shape"),"type");

 await show(["dash"]);
 await expect(page.locator("#ss #sb .setting-section-title .icon-graph")).toHaveCount(0);

 await show(["journal"]);
 await expect(page.locator("#r-jhint .icon-swipe")).toHaveCount(0);
});


test("Uploaded sunrise, sun2, sunset, moonrise and moonset SVGs render in the sleep graph",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  document.documentElement.style.setProperty("--c-tw","#2c7be5");
  setPage("dash");
  document.documentElement.style.setProperty("--c-symbolGeneral","#e34a72");
 });
 const chart=page.locator(".sleep-chart");
 const expected=[["sunrise","sunrise.svg",6,"6"],["sun2","sun2.svg",12,"12"],["sunset","sunset.svg",19,"7"],["moonrise","moonrise.svg",22,"10"],["moonset","moonset.svg",3,"3"]];
 for(const [slot,file,hour,label] of expected){
  const icon=chart.locator('svg.chart-symbol-global[data-symbol-slot="'+slot+'"]');
  await expect(icon).toHaveCount(1);
  const result=await icon.evaluate(el=>{
   const image=el.querySelector("mask image"),rect=el.querySelector("rect"),b=el.getBoundingClientRect();
   return {href:image?.getAttribute("href"),fill:getComputedStyle(rect).fill,width:b.width,height:b.height,hour:Number(el.getAttribute("data-hour")),centerY:Number(el.getAttribute("y"))+4.5,gridY:Number(el.getAttribute("data-grid-y"))};
  });
  expect(result.href).toContain(file+"?v=409");
  expect(result.fill).toBe("rgb(227, 74, 114)");
  expect(result.width).toBeGreaterThan(0);
  expect(result.height).toBeGreaterThan(0);
  expect(result.hour).toBe(hour);
  expect(result.centerY).toBeCloseTo(result.gridY,4);
  const grid=chart.locator('line[data-hour-grid="'+hour+'"]');
  await expect(grid).toHaveCount(1);
  expect(Number(await grid.getAttribute("y1"))).toBeCloseTo(result.centerY,4);
  await expect(chart.locator('text[data-hour-label="'+hour+'"]')).toHaveText(label);
 }
 for(const hour of [6,19]){
  const line=chart.locator('line[data-hour-grid="'+hour+'"]');
  await expect(line).toHaveAttribute("stroke-width","1");
  expect(Number(await line.getAttribute("stroke-opacity"))).toBeCloseTo(.69,2);
 }
 const sw=await page.request.get("/Traku/sw.js");
 const cache=await sw.text();
 expect(cache).toMatch(/traku-pages-v\d+/);
 for(const [slot,file] of expected)expect(cache).toContain("./assets/icons/"+file+"?v=409");
});
 
test("Graph is a neutral global symbol beside both dashboard section titles",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>setPage("dash"));
 const wake=page.locator("#dash .dh").filter({hasText:/Wake up|Bangun/i});
 const trend=page.locator("#dash .dh").filter({hasText:/Trend/i});
 await expect(wake.locator(".global-symbol.icon-graph")).toBeVisible();
 await expect(trend.locator(".global-symbol.icon-graph")).toBeVisible();
 for(const icon of [wake.locator(".global-symbol"),trend.locator(".global-symbol")]){
  const state=await icon.evaluate(el=>({color:getComputedStyle(el).backgroundColor,width:el.getBoundingClientRect().width,height:el.getBoundingClientRect().height,mask:getComputedStyle(el).webkitMaskImage||getComputedStyle(el).maskImage}));
  expect(state.width).toBeGreaterThan(0);expect(state.height).toBeGreaterThan(0);
  expect(state.mask).toContain("graph.svg?v=394");
  expect(state.color).not.toBe("rgba(0, 0, 0, 0)");
 }
});


test("Every Copy/Paste setting subsetting includes Undo and Redo before Reset",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:header"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-app");
 await row.locator("[data-layer-toggle]").click();
 const groups=row.locator(".setting-mini:has(button[data-fpaste]),.setting-mini:has(button[data-ps]),.setting-mini:has(button[data-szp]),.setting-mini:has(button[data-ops])");
 const count=await groups.count();
 expect(count).toBeGreaterThan(0);
 for(let i=0;i<count;i++){
  const group=groups.nth(i);
  const paste=group.locator("[data-fpaste],[data-ps],[data-szp],[data-ops]").first();
  const undo=group.locator("[data-sundo]");
  const redo=group.locator("[data-sredo]");
  const reset=group.locator("[data-freset],[data-creset],[data-szreset],[data-oreset]").first();
  await expect(paste).toBeVisible();
  await expect(undo).toBeVisible();
  await expect(redo).toBeVisible();
  if(await reset.count())await expect(reset).toBeVisible();
  const order=await group.evaluate(el=>Array.from(el.querySelectorAll("button")).map(b=>b.dataset.fpaste!==undefined||b.dataset.ps!==undefined||b.dataset.szp!==undefined||b.dataset.ops!==undefined?"paste":b.dataset.sundo!==undefined?"undo":b.dataset.sredo!==undefined?"redo":b.dataset.freset!==undefined||b.dataset.creset!==undefined||b.dataset.szreset!==undefined||b.dataset.oreset!==undefined?"reset":"other"));
  expect(order.indexOf("paste")).toBeLessThan(order.indexOf("undo"));
  expect(order.indexOf("undo")).toBeLessThan(order.indexOf("redo"));
  if(order.includes("reset"))expect(order.indexOf("redo")).toBeLessThan(order.indexOf("reset"));
 }
});

test("Subsetting Undo and Redo restore multiple steps and Reset uses saved Original theme",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"__original__",name:"Original",snapshot:{ui:{col:{bg:"#abcdef"},sz:{},fonts:{},opacity:{}},categoryColors:[]}}]));
  S.ui.col.bg="#123456";settingHistory.clear();renderSet=()=>{};applyUI=()=>{};
  const row=document.createElement("div");row.className="rw";row.id="r-bg";
  row.innerHTML='<button data-creset="bg">Reset</button><button data-sundo="bg:color">Undo</button><button data-sredo="bg:color">Redo</button>';
  document.body.appendChild(row);
  row.querySelector("[data-creset]").click();
  const reset=S.ui.col.bg;
  S.ui.col.bg="#fedcba";settingHistoryRecord("bg","color","#abcdef");
  row.querySelector("[data-sundo]").click();const undo1=S.ui.col.bg;
  row.querySelector("[data-sundo]").click();const undo2=S.ui.col.bg;
  const undoDisabled=row.querySelector("[data-sundo]").disabled;
  row.querySelector("[data-sredo]").click();const redo1=S.ui.col.bg;
  row.querySelector("[data-sredo]").click();const redo2=S.ui.col.bg;
  const redoDisabled=row.querySelector("[data-sredo]").disabled;
  return {reset,undo1,undo2,undoDisabled,redo1,redo2,redoDisabled};
 });
 expect(result).toEqual({reset:"#abcdef",undo1:"#abcdef",undo2:"#123456",undoDisabled:true,redo1:"#abcdef",redo2:"#fedcba",redoDisabled:true});
});

test("Wake/sleep graph hour labels run in clock order and every symbol shares its exact hour grid",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>setPage("dash"));
 const chart=page.locator(".sleep-chart");
 const expected=Array.from({length:25},(_,i)=>{
  const offset=i-12,hour=(12+offset+24)%24;
  return {hour,label:String(hour%12||12),meridiem:hour===12?"PM":hour===0?"AM":""};
 });
 const actual=await chart.locator("text[data-hour-label]").evaluateAll(nodes=>nodes.map(el=>({
  hour:Number(el.getAttribute("data-hour-label")),label:el.textContent,
  y:Number(el.getAttribute("y"))-2.2
 })));
 expect(actual).toHaveLength(25);
 for(let i=0;i<expected.length;i++){
  expect(actual[i].hour).toBe(expected[i].hour);
  expect(actual[i].label).toBe(expected[i].label);
  if(i)expect(actual[i].y).toBeLessThan(actual[i-1].y);
 }
 for(const {hour,meridiem} of expected.filter(x=>x.meridiem)){
  await expect(chart.locator('text[data-hour-meridiem="'+hour+'"]').first()).toHaveText(meridiem);
 }
 for(const [slot,hour] of [["sunrise",6],["sun2",12],["sunset",19],["moonrise",22],["moonset",3]]){
  const icon=chart.locator('svg.chart-symbol-global[data-symbol-slot="'+slot+'"]');
  const values=await icon.evaluate(el=>({hour:Number(el.dataset.hour),center:Number(el.getAttribute("y"))+4.5,grid:Number(el.dataset.gridY)}));
  expect(values.hour).toBe(hour);
  expect(values.center).toBeCloseTo(values.grid,4);
  const line=chart.locator('line[data-hour-grid="'+hour+'"]');
  expect(Number(await line.getAttribute("y1"))).toBeCloseTo(values.center,4);
 }
 const symbols=await chart.locator("svg.chart-symbol-global").evaluateAll(nodes=>nodes.map(el=>({slot:el.dataset.symbolSlot,x:el.getBoundingClientRect().x,width:el.getBoundingClientRect().width})));
 expect(symbols).toHaveLength(5);
 for(const symbol of symbols)expect(symbol.x).toBeCloseTo(symbols[0].x,3);
 const pm=await chart.locator('text[data-hour-meridiem="12"]').evaluate(el=>{const b=el.getBBox();return {right:b.x+b.width}});
 const noon=await chart.locator('text[data-hour-label="12"]').evaluate(el=>{const b=el.getBBox();return {left:b.x}});
 const noonSymbol=await chart.locator('svg.chart-symbol-global[data-symbol-slot="sun2"]').evaluate(el=>({center:Number(el.getAttribute("x"))+Number(el.getAttribute("width"))/2}));
 expect(Math.abs(noonSymbol.center-(pm.right+noon.left)/2)).toBeLessThanOrEqual(1);
});
