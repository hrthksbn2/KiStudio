const {test,expect}=require("@playwright/test");
test("All settings sections render and return without errors",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 for(const section of ["ui","pages","home","home:header","home:table","home:bar","dash","journal","calendar","settings","system","system:lang","system:backup","themes","tick:shape","tick:animation"]){
  await page.evaluate(s=>{setStack=[s];renderSet()},section);
  await expect(page.locator("#ss")).toBeVisible();
  if(section==="tick:shape") await expect(page.locator("#ss .tick-shapes button")).toHaveCount(5);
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

test("Every element uses aligned subsetting labels and right-edge actions",async({page})=>{
 await page.goto("/Traku/index.html");
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});
  for(const section of ["home:header","home:table","home:bar","dash","journal","calendar","settings"]){
   await page.evaluate(s=>{setStack=[s];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false},section);
   const rows=page.locator("#ss #sb .setting-list-row.has-subsettings"),count=await rows.count();
   for(let i=0;i<count;i++){
    const row=rows.nth(i);await row.locator(".setting-layer-toggle").click();
    const metrics=await row.evaluate(el=>{
     const text=el.querySelector(".setting-name .element-label-text").getBoundingClientRect();
     const groups=[...el.querySelectorAll(":scope > .setting-mini")].map(g=>{
      const r=g.getBoundingClientRect(),label=g.querySelector(".setting-open")?.getBoundingClientRect(),buttons=[...g.querySelectorAll(".setting-copy")];
      return {labelX:label?.x??null,expectedX:r.x+23,right:buttons.at(-1)?.getBoundingClientRect().right??g.querySelector("[data-app-disable]")?.getBoundingClientRect().right??g.querySelector("[data-app-enable]")?.getBoundingClientRect().right??null,edge:r.right,isToggle:!!g.querySelector("[data-app-enable],[data-app-disable]")};
     });
     return {textX:text.x,groups,scroll:el.scrollWidth,client:el.clientWidth};
    });
    expect(metrics.groups.length,section+" row "+i).toBeGreaterThan(0);
    expect(metrics.scroll,section+" row "+i+" horizontal overflow").toBeLessThanOrEqual(metrics.client+1);
    for(const group of metrics.groups){
     if(!group.isToggle)expect(Math.abs(group.labelX-group.expectedX),section+" row "+i+" left label alignment").toBeLessThanOrEqual(1);
     if(group.right!==null)expect(Math.abs(group.right-group.edge),section+" row "+i+" right action alignment").toBeLessThanOrEqual(1);
    }
   }
  }
 }
});

test("Settings Item Names controls apply consistently to navigation and element labels",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 await page.evaluate(()=>{
  S.ui=S.ui||{};
  S.ui.sz=S.ui.sz||{};S.ui.col=S.ui.col||{};S.ui.opacity=S.ui.opacity||{};S.ui.fonts=S.ui.fonts||{};
  S.ui.sz.sit=23;S.ui.col.sit="#b00000";S.ui.opacity.sit=100;S.ui.fonts.sit="IBM Plex Mono";
  applyUI();
  setStack=["ui","pages"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const lowOpacityColor=await page.evaluate(()=>{S.ui.opacity.sit=50;applyUI();return getComputedStyle(document.documentElement).getPropertyValue("--c-sit").trim()});
 expect(lowOpacityColor).toBe("#ffffff");
 await page.evaluate(()=>{S.ui.opacity.sit=100;applyUI()});
 const expectedSize=await page.evaluate(()=>23*(FONT_NORMALIZATION["IBM Plex Mono"]||1));
 const nav=page.locator("#ss .nr span").first();
 const navSize=await nav.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
 expect(Math.abs(navSize-expectedSize)).toBeLessThan(.2);
 await expect(nav).toHaveCSS("font-family",/IBM Plex Mono/);
 const navColor=await nav.evaluate(el=>getComputedStyle(el).color);
 expect(navColor).toBe("rgb(176, 0, 0)");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];renderSet()});
 const item=page.locator("#ss .setting-name .element-label-text").first();
 await expect(item).toBeVisible();
 const itemSize=await item.evaluate(el=>parseFloat(getComputedStyle(el).fontSize));
 expect(Math.abs(itemSize-expectedSize)).toBeLessThan(.2);
 await expect(item).toHaveCSS("font-family",/IBM Plex Mono/);
 const itemColor=await item.evaluate(el=>getComputedStyle(el).color);
 expect(itemColor).toBe("rgb(176, 0, 0)");
 expect(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--c-sit").trim())).toBe("#b00000");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];expandedSettingRow="r-sit";activeInlineSetting="sit:font";renderSet()});
 const selected=page.locator('#ss .font-preview[data-efc="sit:IBM Plex Mono"]');
 await expect(selected).toHaveAttribute("aria-pressed","true");
 const marker=await selected.evaluate(el=>({content:getComputedStyle(el,"::before").content,color:getComputedStyle(el,"::before").color,text:getComputedStyle(el.querySelector("span")).color,background:getComputedStyle(el).backgroundColor}));
 expect(marker.content).toBe('">"');
 expect(marker.color).toBe(marker.text);
 expect(marker.background).toBe("rgba(0, 0, 0, 0)");
 expect(await page.evaluate(()=>SETTING_ELEMENTS.settings.includes("sit")&&!SETTING_ELEMENTS.settings.includes("stx"))).toBeTruthy();
});


test("Home Header and Card settings use the requested groups and order",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:header"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ssT")).toContainText("Header");
 await expect(page.locator("#ss #sb .lb")).toHaveText(["Header","Card"]);
 const header=page.locator("#ss #sb #r-hd, #ss #sb #r-app, #ss #sb #r-yr, #ss #sb #r-mo, #ss #sb #r-ar");
 await expect(header).toHaveCount(5);
 await expect(page.locator("#ss #sb #r-hd .element-label-text")).toHaveText("Background");
 await expect(page.locator("#ss #sb #r-app .element-label-text")).toHaveText("App Name");
 await page.locator("#ss #sb #r-app .setting-layer-toggle").click();
 await expect(page.locator("#ss #sb #r-app [data-app-disable]")).toBeVisible();
 await expect(page.locator("#ss #sb #r-hcb .element-label-text")).toHaveText("Background");
 await expect(page.locator("#ss #sb #r-hcf .element-label-text")).toHaveText("Text");
 await expect(page.locator('#ss #sb [data-go="hl"]')).toHaveText("Layout");
 await expect(page.locator("#ss #sb [data-ymv]")).toHaveCount(0);
 await page.locator("#ss #sb #r-app [data-app-disable]").click();
 await expect(page.locator(".app")).toBeHidden();
 expect(await page.evaluate(()=>S.ui.appEnabled)).toBe(false);
 await page.locator("#ss #sb #r-app [data-app-enable]").click();
 await expect(page.locator(".app")).toBeVisible();
 expect(await page.evaluate(()=>S.ui.appEnabled)).toBe(true);
 await page.locator('#ss #sb [data-go="hl"]').click();
 await expect(page.locator("#ssT")).toContainText("Layout");
 await expect(page.locator("#ss #sb [data-hs]")).toHaveCount(7*6);
});


test("Settings navigation arrows appear before item names",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:header"];renderSet();document.querySelector("#ss").hidden=false});
 const layout=page.locator('#ss #sb [data-go="hl"]');
 await expect(layout).toHaveText("Layout");
 let layoutArrow=await layout.evaluate(el=>({before:getComputedStyle(el,"::before").content,after:getComputedStyle(el,"::after").content,margin:getComputedStyle(el,"::before").marginRight}));
 expect(layoutArrow.before).toBe('"›"');
 expect(layoutArrow.after).toBe("none");
 expect(layoutArrow.margin).toBe("9px");
 await page.evaluate(()=>{setStack=["home:bar"];renderSet()});
 const popup=page.locator("#ss #sb #r-holdMain .setting-layer-toggle");
 await expect(popup).toContainText("Selected Bubble");
 const popupArrow=await popup.locator(".element-label-arrow").evaluate(el=>getComputedStyle(el).display);
 expect(popupArrow).toBe("flex");
});
test("Selected Language and Tick options expose their active styling",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col.sit="#b00000";S.ui.col.selectedItem="#00ff00";applyUI();
  setStack=["system:lang"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const language=page.locator('#ss #sb .language-option.is-active .language-choice[aria-pressed="true"]');
 await expect(language).toHaveCount(1);
 const langStyle=await language.evaluate(el=>({marker:getComputedStyle(el,"::before").content,color:getComputedStyle(el).color,expected:getComputedStyle(document.documentElement).getPropertyValue("--c-selectedItem").trim()}));
 expect(langStyle.marker).toBe('">"');
 expect(langStyle.color).toBe("rgb(0, 255, 0)");
 await page.evaluate(()=>{setStack=["tick:shape"];renderSet()});
 const shape=page.locator('#ss #sb .fs button[aria-pressed="true"]');
 await expect(shape).toHaveCount(1);
 const shapeStyle=await shape.evaluate(el=>({marker:getComputedStyle(el,"::before").content,color:getComputedStyle(el).color}));
 const defaultItemColor=await page.evaluate(()=>{const probe=document.createElement("span");probe.style.color=getComputedStyle(document.documentElement).getPropertyValue("--c-sit");document.body.append(probe);const color=getComputedStyle(probe).color;probe.remove();return color});
 expect(shapeStyle.marker).toBe('">"');
 expect(shapeStyle.color).toBe(defaultItemColor);
});

test("Home Table settings are grouped and ordered as requested",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ss #sb .lb")).toHaveText(["Table","Label","Journal Icon","Clock"]);
 const labels=await page.locator("#ss #sb .setting-list-row .element-label-text").allTextContents();
 expect(labels).toEqual(["Tick","Background","Weekend Background","Today Cell","Grid Line","Week Border","Row","Habit","Category","Weekday Letters","Week Number","Dates","Today Letter","Today Date","Wake up Time","Sleep Time","Empty","Written","Write","Time & Date"]);
 await expect(page.locator("#ss #sb [data-inline-setting='timePicker:font']")).toHaveCount(1);
});
test("Today Cell keeps independent weekday and date colors with inherited defaults",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};delete S.ui.col.twd;delete S.ui.col.tdd;applyUI();render();
 });
 const defaults=await page.locator("thead th.td").evaluate(el=>({
  letter:getComputedStyle(el.querySelector("i")).color,
  weekday:getComputedStyle(document.querySelector("thead th:not(.td) i")).color,
  date:getComputedStyle(el.querySelector("b")).color,
  dateDefault:getComputedStyle(document.querySelector("thead th:not(.td) b")).color
 }));
 expect(defaults.letter).toBe(defaults.weekday);
 expect(defaults.date).toBe(defaults.dateDefault);
 const debug=await page.evaluate(()=>{S.ui.col.twd="#ff0000";S.ui.col.tdd="#0000ff";applyUI();return {saved:S.ui.col.twd,inline:document.documentElement.style.getPropertyValue("--c-twd"),computedVar:getComputedStyle(document.documentElement).getPropertyValue("--c-twd"),color:getComputedStyle(document.querySelector("thead th.td i")).color}});console.log("TODAY_COLOR_DEBUG",JSON.stringify(debug));
 await expect(page.locator("thead th.td i")).toHaveCSS("color","rgb(255, 0, 0)");
 await expect(page.locator("thead th.td b")).toHaveCSS("color","rgb(0, 0, 255)");
 await page.evaluate(()=>{delete S.ui.col.twd;delete S.ui.col.tdd;applyUI()});
 const reset=await page.locator("thead th.td").evaluate(el=>({
  letter:getComputedStyle(el.querySelector("i")).color,
  weekday:getComputedStyle(document.querySelector("thead th:not(.td) i")).color,
  date:getComputedStyle(el.querySelector("b")).color,
  dateDefault:getComputedStyle(document.querySelector("thead th:not(.td) b")).color
 }));
 expect(reset.letter).toBe(reset.weekday);
 expect(reset.date).toBe(reset.dateDefault);
});
