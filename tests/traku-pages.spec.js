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

test("Journal, Calendar, Bottom Bar and Settings labels are concise",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["journal"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Title","Day & Date","Time","Writing Text","Writing Lines","Card Background","Card Border","Card Label","Card Time Values","Swipe Indicator"]);
 await page.evaluate(()=>{setStack=["calendar"];renderSet()});
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Weekdays","Day Number","Day Ticks","Progress Fill","Day Background","Today Outline"]);
 await page.evaluate(()=>{setStack=["ui","pages","home"];renderSet()});
 await expect(page.locator("#ss #sb .nr")).toContainText(["Header","Table","Bottom Bar"]);
 await page.locator('#ss #sb [data-go="home:bar"]').click();
 await expect(page.locator("#ss #sb .bottom-bar-style button")).toHaveText(["Full","Mini"]);
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Background","Settings Icon","Add Button","Selected Bubble","Other Bubble"]);
 await expect(page.locator("#ss #sb #r-holdMain .setting-mini")).toHaveCount(1);
 await expect(page.locator("#ss #sb #r-holdSecond .setting-mini")).toHaveCount(1);
 await page.locator("#ss #sb #r-holdMain .setting-layer-toggle").click();
 await expect(page.locator("#ss #sb #r-holdMain [data-sw=holdMain]")).toBeVisible();
 await page.evaluate(()=>{setStack=["settings"];renderSet()});
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Background","Header","Item Names","Selected Item","Buttons","Dividers","Confirm Button","Placeholder Text","Expand Arrow"]);
});

test("Settings navigation rows match collapsed expandable row height",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages"];renderSet();document.querySelector("#ss").hidden=false});
 const nav=page.locator("#ss #sb .nr").first();
 const navHeight=await nav.evaluate(el=>el.getBoundingClientRect().height);
 await page.evaluate(()=>{setStack=["home:bar"];renderSet()});
 const row=page.locator("#ss #sb #r-holdMain");
 const rowHeight=await row.evaluate(el=>el.getBoundingClientRect().height);
 expect(Math.abs(navHeight-rowHeight)).toBeLessThanOrEqual(1);
});


test("Selected Item is color-only and colors only an expanded item label",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col.selectedItem="#123456";applyUI();applyUI();
  setStack=["ui","pages","settings"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const selected=page.locator("#ss #sb .setting-list-row").filter({has:page.locator(".element-label-text",{hasText:"Selected Item"})});
 await expect(selected).toHaveCount(1);
 await expect(selected.locator('[data-go$=":color"]')).toHaveCount(1);
 await expect(selected.locator(':scope > [data-go$=":font"],:scope > [data-go$=":size"],:scope > [data-go$=":opacity"]')).toHaveCount(0);
 await page.evaluate(()=>{setStack=["ui","pages","home:header"];renderSet()});
 const target=page.locator("#ss #sb .setting-list-row.has-subsettings").first();
 await target.locator(".setting-layer-toggle").click();
 await expect(target).toHaveClass(/is-expanded/);
 const colors=await target.evaluate(el=>({
  label:getComputedStyle(el.querySelector(".element-label-text")).color,
  row:getComputedStyle(el).color,
  arrow:getComputedStyle(el.querySelector(".element-label-arrow")).color
 }));
 expect(colors.label).toBe("rgb(18, 52, 86)");
 expect(colors.row).not.toBe(colors.label);
 expect(colors.arrow).not.toBe(colors.label);
});

test("Tick color preview stays at the right edge of its item label",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false;
  const row=document.querySelector("#ss #sb .tick-settings-row");
  const label=row?.querySelector(".setting-name");
  const preview=label?.querySelector(".setting-color-preview");
  const colorButton=row?.querySelector('[data-go="el:tk:color"]');
  return {previewInsideLabel:!!preview,previewIsLast:!!preview&&label.lastElementChild===preview,previewOutsideColorControl:!!colorButton&&!colorButton.querySelector(".setting-color-preview"),previewSize:preview?getComputedStyle(preview).width:null};
 });
 expect(result.previewInsideLabel).toBe(true);
 expect(result.previewIsLast).toBe(true);
 expect(result.previewOutsideColorControl).toBe(true);
 expect(result.previewSize).toBe("12px");
});

test("Bottom Bar bubble color previews stay at the right edge of item labels",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  setStack=["ui","pages","home:bar"];renderSet();document.querySelector("#ss").hidden=false;
  return ["holdMain","holdSecond"].map(id=>{
   const row=document.querySelector("#ss #sb #r-"+id);
   const label=row?.querySelector(".setting-name");
   const preview=label?.querySelector(".setting-color-preview");
   const colorButton=row?.querySelector(".setting-open-color");
   return {
    previewInsideLabel:!!preview,
    previewIsLast:!!preview&&label.lastElementChild===preview,
    previewColor:preview?.style.background,
    previewOutsideColorControl:!!colorButton&&!colorButton.querySelector("i"),
    previewSize:preview?getComputedStyle(preview).width:null
   };
  });
 });
 expect(result).toHaveLength(2);
 for(const item of result){
  expect(item.previewInsideLabel).toBe(true);
  expect(item.previewIsLast).toBe(true);
  expect(item.previewOutsideColorControl).toBe(true);
  expect(item.previewSize).toBe("12px");
 }
});


test("Home Bottom Bar style is selectable and Full remains default",async({page})=>{await page.goto("/Traku/index.html");await page.evaluate(()=>{setStack=["ui","pages","home","home:bar"];renderSet();document.querySelector("#ss").hidden=false});await expect(page.locator('#ss [data-bar-style="full"]')).toHaveAttribute("aria-pressed","true");await page.locator('#ss [data-bar-style="mini"]').click();expect(await page.evaluate(()=>S.ui.barStyle)).toBe("mini");await page.locator('#ss [data-bar-style="full"]').click();expect(await page.evaluate(()=>S.ui.barStyle)).toBe("full")});


test("Full, Mini and Tick Animation selected states use Selected Item color without a checkmark",async({page})=>{
 await page.goto("/Traku/index.html");
 const state=await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col.selectedItem="#123456";
  setStack=["ui","pages","home","home:bar"];renderSet();document.querySelector("#ss").hidden=false;
  const full=document.querySelector('#ss #sb [data-bar-style="full"]'),mini=document.querySelector('#ss #sb [data-bar-style="mini"]');
  const fullColor=getComputedStyle(full).color,fullPressed=full.getAttribute("aria-pressed"),miniPressed=mini.getAttribute("aria-pressed");
  setStack=["tick:animation"];renderSet();
  const animation=[...document.querySelectorAll("#ss #sb [data-tick-animation]")];
  return {full:fullPressed,mini:miniPressed,animation:animation.map(el=>({pressed:el.getAttribute("aria-pressed"),text:el.textContent.trim(),color:getComputedStyle(el).color})),fullColor};
 });
 console.log("SELECTED_STATE_DEBUG",JSON.stringify(await page.evaluate(()=>({rootStyle:getComputedStyle(document.documentElement).getPropertyValue("--c-selectedItem"),rootBarStyle:document.documentElement.dataset.barStyle,button:document.querySelector("#ss #sb .bottom-bar-style button[aria-pressed=true]")?.outerHTML,buttonColor:document.querySelector("#ss #sb .bottom-bar-style button[aria-pressed=true]")?getComputedStyle(document.querySelector("#ss #sb .bottom-bar-style button[aria-pressed=true]")).color:null}))));
 expect(state.full).toBe("true");expect(state.mini).toBe("false");expect(state.fullColor).toBe("rgb(18, 52, 86)");
 expect(state.animation).toHaveLength(2);for(const item of state.animation){expect(item.color).toBe("rgb(18, 52, 86)");expect(item.text).not.toMatch(/✓|✔/)}
});
