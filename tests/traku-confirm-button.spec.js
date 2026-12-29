const {test,expect}=require("@playwright/test");

test("Confirm Button settings and past journal edits require explicit confirmation",async({page})=>{
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
 const k=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,"0"),String(yesterday.getDate()).padStart(2,"0")].join("-");
 await page.addInitScript(dateKey=>{
  localStorage.setItem("tabiat.v1",JSON.stringify({
   habits:[],logs:{},journals:{[dateKey]:{title:"Old title",text:"Original journal text",createdAt:"2026-12-01T10:00:00.000Z"}},
   tm:{},cats:[],lang:"en",t:1,ui:{col:{},sz:{},opacity:{},fonts:{},hc:[],hcards:false,hl:{}}
  }));
 },k);
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");

 await page.evaluate(dateKey=>openJournal(dateKey,false),k);
 await expect(page.locator("#journalEdit")).toBeVisible();
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("Unsaved edit");
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 let stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Original journal text");

 await page.locator("#journalConfirmCancel").click();
 stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Original journal text");
 await expect(page.locator("#journalPage")).toBeHidden();

 await page.evaluate(dateKey=>openJournal(dateKey,false),k);
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("Confirmed journal edit");
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 await page.locator("#journalConfirmSave").click();
 stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Confirmed journal edit");
 await expect(page.locator("#journalPage")).toBeHidden();

 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('#ss [data-go="ui"]').click();
 await page.locator('#ss [data-go="pages"]').click();
 await page.locator('#ss [data-go="settings"]').click();
 await expect(page.locator("#r-confirmBtn")).toHaveCount(0);
  expect(await page.evaluate(()=>SETTING_ELEMENTS.settings.includes("confirmBtn"))).toBe(false);
 expect(errors).toEqual([]);
});


test("Organize bar shows only a screen-centered three-line icon",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const icon=page.locator("#obar .om");
 await expect(icon).toBeVisible();
 await expect(icon).toHaveAttribute("aria-label","Organize list");
 await expect(icon).toHaveText("");
 const center=await icon.evaluate(el=>{const r=el.getBoundingClientRect();return r.left+r.width/2});
 expect(center).toBeCloseTo(195,0);
 await expect(page.locator("#ocn")).toBeVisible();
 await expect(page.locator("#osv")).toBeVisible();
 const [cancelBox,saveBox]=await Promise.all([page.locator("#ocn").boundingBox(),page.locator("#osv").boundingBox()]);
 expect((cancelBox.x+saveBox.x+saveBox.width)/2).toBeCloseTo(195,0);
 expect(saveBox.x).toBeGreaterThan(cancelBox.x+cancelBox.width);
 expect(cancelBox.x).toBeGreaterThanOrEqual(0);
 expect(saveBox.x+saveBox.width).toBeLessThanOrEqual(390);
});


test("Today journal uses the same Save/Cancel confirmation bar without a prompt",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  const k=[new Date().getFullYear(),String(new Date().getMonth()+1).padStart(2,"0"),String(new Date().getDate()).padStart(2,"0")].join("-");
  S.journals[k]={title:"Today",text:"Original",createdAt:new Date().toISOString()};
  save();openJournal(k,true);
 });
 await page.locator("#journalText").fill("Changed today");
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 await expect(page.locator("#journalConfirmSave")).toHaveText(">Save<");
 await expect(page.locator("#journalConfirmCancel")).toHaveText(">Cancel<");
 await expect(page.locator("#journalPrompt")).toHaveCount(0);
 const k=await page.evaluate(()=>activeJournalKey);
 const before=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(before).toBe("Original");
 await page.locator("#journalConfirmCancel").click();
 await expect(page.locator("#journalPage")).toBeHidden();
 const after=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(after).toBe("Original");
});
test("Confirm Button uses font-matched arrow labels without button borders",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const cancel=page.locator("#ocn");
 const save=page.locator("#osv");
 await expect(cancel).toHaveText(">Cancel<");
 await expect(save).toHaveText(">Save<");
 const confirmFont=await save.evaluate(el=>getComputedStyle(el).fontFamily);
 for(const button of [cancel,save]){
  expect(await button.evaluate(el=>getComputedStyle(el).borderTopWidth)).toBe("0px");
  expect(await button.evaluate(el=>getComputedStyle(el).fontFamily)).toBe(confirmFont);
 }
 const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
 const k=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,"0"),String(yesterday.getDate()).padStart(2,"0")].join("-");
 await page.evaluate(dateKey=>{S.journals[dateKey]={title:"T",text:"Before",createdAt:new Date().toISOString()};save();openJournal(dateKey,false);},k);
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("After");
 await expect(page.locator("#journalConfirmCancel")).toHaveText(">Cancel<");
 await expect(page.locator("#journalConfirmSave")).toHaveText(">Save<");
 for(const button of [page.locator("#journalConfirmCancel"),page.locator("#journalConfirmSave")]){
  expect(await button.evaluate(el=>getComputedStyle(el).borderTopWidth)).toBe("0px");
  expect(await button.evaluate(el=>getComputedStyle(el).fontFamily)).toBe(confirmFont);
 }
});


test("Home > Table > Background Color uses the aligned list row",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 for(const path of ["ui","pages","home","home:table"])await page.locator('#ss [data-go="'+path+'"]').click();
 const row=page.locator("#r-bg");await expect(row).toBeVisible();await row.locator(".setting-layer-toggle").click();
 const group=row.locator(":scope > .setting-mini");await expect(group).toHaveCount(1);
 await expect(group.locator(".setting-open")).toHaveText("Color");
 await expect(group.locator(".setting-copy")).toHaveCount(5);
 const positions=await group.evaluate(el=>{const r=el.getBoundingClientRect(),label=el.querySelector(".setting-open").getBoundingClientRect(),actions=[...el.querySelectorAll(".setting-copy")],last=actions.at(-1).getBoundingClientRect();return {labelX:label.x,expectedX:r.x+23,right:last.right,edge:r.right}});
 expect(Math.abs(positions.labelX-positions.expectedX)).toBeLessThanOrEqual(1);
 expect(Math.abs(positions.right-positions.edge)).toBeLessThanOrEqual(1);
});

test("Reset to Default requires two confirmations and preserves habit data",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({habits:[{id:"h1",name:"Read"}],logs:{"2026-12-22":["h1"]},journals:{"2026-12-22":{text:"Keep this"}},tm:{},cats:[],lang:"en",t:1,ui:{col:{bg:"#123456"},sz:{app:22},opacity:{},fonts:{},hc:[],hcards:false,hl:{}}})));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["system"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#rs")).toHaveText("Reset to default");
 const before=await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")));
 await page.locator("#rs").click();
 await expect(page.getByText("Reset all settings to default? Customisations will be lost. Your habit data will remain.")).toBeVisible();
 await expect(page.locator("#ss .reset-confirm-warning")).toHaveCSS("text-align","center");
 await expect(page.locator("#ss .reset-confirm-row")).toHaveCSS("display","flex");
 const resetActions=await page.locator("#ss .reset-confirm-row").boundingBox();
 expect(resetActions.x+resetActions.width/2).toBeCloseTo(195,0);
 const resetButtons=await Promise.all(["[data-reset-cancel]","[data-reset-next]"].map(sel=>page.locator(sel).boundingBox()));
 expect(resetButtons[0].x).toBeLessThan(resetButtons[1].x);
 expect(resetButtons[0].x+resetButtons[0].width).toBeLessThanOrEqual(resetButtons[1].x);
 expect(resetButtons.every(box=>box.x>=resetActions.x&&box.x+box.width<=resetActions.x+resetActions.width)).toBe(true);
 const warning=await page.locator("#ss .reset-confirm-warning").boundingBox();
 expect(warning.x+warning.width/2).toBeCloseTo(195,0);
 await expect(page.locator("[data-reset-cancel]")).toHaveText(">Cancel<");
 await expect(page.locator("[data-reset-next]")).toHaveText(">Reset<");
 await page.locator("[data-reset-next]").click();
 await expect(page.getByText("Proceed to reset")).toBeVisible();
 await page.locator("[data-reset-no]").click();
 await expect(page.locator("#rs")).toBeVisible();
 await page.locator("#rs").click();
 await page.locator("[data-reset-next]").click();
 await page.locator("[data-reset-yes]").click();
 const after=await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")));
 expect(after.habits).toEqual(before.habits);expect(after.logs).toEqual(before.logs);expect(after.journals).toEqual(before.journals);
 expect(after.ui.col).toEqual({});expect(after.ui.sz).toEqual({});
});


test("Reset to Default label matches System navigation font size",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["system"];renderSet();document.querySelector("#ss").hidden=false});
 const sizes=await page.locator("#ss .system-grid .nr span").evaluateAll(es=>es.map(e=>parseFloat(getComputedStyle(e).fontSize)));
 expect(Math.max(...sizes)-Math.min(...sizes)).toBeLessThan(0.1);
});

test("Save and Cancel labels use the same arrow direction across all editors",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.cats=[{id:"catA",n:"Work",col:"#123456",subs:[]}];
  S.habits=[{id:"h1",n:"Read",cat:"catA",sub:null}];save();openSheet("h1");
 });
 await expect(page.locator("#sv")).toHaveText(">Save<");
 await page.evaluate(()=>{closeSheet();openSheet(null)});
 await expect(page.locator("#shCancel")).toHaveText(">Cancel<");
 await page.locator("#in").fill("Walk");
 await page.locator("#sv").click();
 await expect(page.locator("#catPromptCancel")).toHaveText(">Cancel<");
 await expect(page.locator("#catPromptSave")).toHaveText(">Save<");
 await page.locator("#catPromptCancel").click();
 await page.evaluate(()=>{closeSheet();setStack=["ui"];renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('#ss [data-go="theme-installer"]').click();
 await expect(page.locator("[data-theme-cancel]")).toHaveText(">Cancel<");
});

test("Dashboard Chart Line and Chart Label settings control graph lines and axis labels separately",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({
  habits:[{id:"h1",n:"Read",cat:null}],logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,
  ui:{col:{dch:"#123456",dclb:"#ABCDEF"},sz:{},opacity:{},fonts:{},hc:[],hcards:false,hl:{}}
 })));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","dash"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#r-dch .setting-name .element-label-text")).toHaveText("Chart Line");
 await expect(page.locator("#r-dclb .setting-name .element-label-text")).toHaveText("Chart Label");
 for(const key of ["dch","dclb"]){
  await page.locator("#r-"+key+" .setting-layer-toggle").click();
  await expect(page.locator('#ss [data-sw="'+key+'"]')).toBeVisible();
 }
 const colors=await page.evaluate(()=>{
  applyUI();
  const trend=chartSVG([{v:1,day:"24",monthKey:"2026-11",monthLabel:"Nov",colors:[]}]);
  const sleep=sleepChartSVG();
  return {
   line:getComputedStyle(document.documentElement).getPropertyValue("--c-dch").trim(),
   label:getComputedStyle(document.documentElement).getPropertyValue("--c-dclb").trim(),
   trendHasLabelColor:trend.includes('fill="var(--c-dclb)"'),
   trendUsesLineColor:trend.includes('stroke="currentColor"'),
   sleepHasLabelColor:sleep.includes('fill="var(--c-dclb)"'),
   sleepUsesLineColor:sleep.includes('stroke="currentColor"')
  };
 });
 expect(colors.line).toBe("#123456");
 expect(colors.label).toBe("#ABCDEF");
 expect(colors.trendHasLabelColor).toBeTruthy();
 expect(colors.trendUsesLineColor).toBeTruthy();
 expect(colors.sleepHasLabelColor).toBeTruthy();
 expect(colors.sleepUsesLineColor).toBeTruthy();
});

test("Selected Item font applies to confirm buttons and child subsettings retain Default Item color",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({habits:[],logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{col:{selectedItem:"#12AB34",sit:"#2468AC",sbt:"#D02020"},sz:{},opacity:{},fonts:{}}})));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const selected=page.locator("#r-selectedItem");
 await expect(selected).toBeVisible();
 await selected.locator(".setting-layer-toggle").click();
 await selected.locator('[data-inline-setting="selectedItem:font"]').click();
 await selected.locator('[data-efc="selectedItem:Inter"]').click();
 await expect(selected.locator('[data-efc="selectedItem:Inter"]')).toHaveAttribute("aria-pressed","true");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 const confirmFont=await page.evaluate(()=>getComputedStyle(document.createElement("button")).fontFamily);
 const actual=await page.evaluate(()=>{const b=document.createElement("button");b.className="confirm-button";document.body.append(b);const v=getComputedStyle(b).fontFamily;b.remove();return v});
 expect(actual).toContain("Inter");
 const item=page.locator("#r-sit");
 await item.locator(".setting-layer-toggle").click();
 await expect(item.locator(".setting-mini .setting-open").first()).toHaveCSS("color","rgb(36, 104, 172)");
 const bullet=await page.evaluate(()=>getComputedStyle(document.querySelector("#r-sit .element-label-arrow")).color);
 expect(bullet).toBe("rgb(208, 32, 32)");
});
test("Generic setting subpages do not repeat copy and paste controls",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];renderSet();document.querySelector("#ss").hidden=false});
 for(const [key,setting] of [["confirmBtn","color"],["confirmBtn","size"],["confirmBtn","opacity"],["confirmBtn","font"]]){
  await page.evaluate(([k,s])=>{setStack=["el:"+k+":"+s];renderSet()},[key,setting]);
  await expect(page.locator('#sb [data-cp],#sb [data-ps],#sb [data-szc],#sb [data-szp],#sb [data-ocp],#sb [data-ops],#sb [data-fcopy],#sb [data-fpaste]')).toHaveCount(0);
 }
});
test("Running Streaks card note names habits with an active running streak",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>{
  const d=new Date(),k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
  localStorage.setItem("tabiat.v1",JSON.stringify({
   habits:[{id:"h1",n:"Read",cat:null},{id:"h2",n:"Walk",cat:null}],logs:{[k]:["h1"]},journals:{},tm:{},cats:[],lang:"en",t:1
  }));
 });
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setPage("dash")});
 const card=page.locator("#dash .fc").filter({has:page.locator("small", {hasText:"Running streaks"})});
 await expect(card.locator("span")).toHaveText("Read");
});

test("Dashboard Best Day card shows date as value and weekday plus percentage as note",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({
  habits:[{id:"h1",n:"Read",cat:null},{id:"h2",n:"Walk",cat:null}],
  logs:{"2026-12-20":["h1"]},journals:{},tm:{},cats:[],lang:"en",t:1
 })));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>setPage("dash"));
 const card=page.locator("#dash .fc").filter({has:page.locator("small", {hasText:"Best day"})});
 await expect(card.locator("b")).toHaveText("20 Dec");
 await expect(card.locator("span")).toHaveText("Sunday · 50%");
});


test("Expandable subsettings stay Default Item until individually selected",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({habits:[],logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{col:{selectedItem:"#12AB34",sit:"#2468AC",sbt:"#D02020"},sz:{},opacity:{},fonts:{}}})));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];expandedSettingRow=null;activeInlineSetting=null;applyUI();renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-actionSymbol");
 await row.locator(".setting-layer-toggle").click();
 await expect(row.locator(".setting-name .element-label-text")).toHaveCSS("color","rgb(18, 171, 52)");
 const childButtons=row.locator(":scope > .setting-mini .setting-open");
 await expect(childButtons).not.toHaveCount(0);
 for(const button of await childButtons.all())await expect(button).toHaveCSS("color","rgb(36, 104, 172)");
 for(const button of await row.locator(":scope > .setting-mini .setting-copy").all())await expect(button).toHaveCSS("color","rgb(36, 104, 172)");
 await row.locator('[data-inline-setting="actionSymbol:font"]').click();
 await expect(row.locator('[data-inline-setting="actionSymbol:font"]')).toHaveCSS("color","rgb(18, 171, 52)");
});
test("Color picker Copy Paste Undo Redo use Default Item until pressed",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>localStorage.setItem("tabiat.v1",JSON.stringify({habits:[],logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{col:{selectedItem:"#12AB34",sit:"#2468AC",sbt:"#D02020"},sz:{},opacity:{},fonts:{}}})));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];expandedSettingRow=null;activeInlineSetting=null;applyUI();renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-actionSymbol");await row.locator(".setting-layer-toggle").click();
 await row.locator('[data-sw="actionDark"]').click();
 const actions=page.locator("#pk .pk-actions button");
 await expect(actions).toHaveCount(4);
 for(const button of await actions.all())await expect(button).toHaveCSS("color","rgb(36, 104, 172)");
 await page.locator("#pk [data-pkcopy]").click();
 await expect(page.locator("#pk [data-pkcopy]")).toHaveCSS("color","rgb(18, 171, 52)");
});
test("Journal edit uses Journal icon and event settings uses Settings icon",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 const k=await page.evaluate(()=>{const d=new Date();d.setDate(d.getDate()-1);const key=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");S.journals[key]={title:"Past",text:"Entry",createdAt:new Date(key+"T10:00:00").toISOString()};save();openJournal(key,false);return key});
 await expect(page.locator("#journalEdit .journal-icon")).toBeVisible();
 await expect(page.locator("#journalEdit .table-journal-icon")).toHaveCount(0);
 expect(await page.locator("#journalEdit .journal-icon").evaluate(el=>getComputedStyle(el).webkitMaskImage)).toContain("journal.svg");
 await page.evaluate(()=>{closeJournal();const d=new Date();S.events=[{id:"user-event",name:"Test event",date:[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-"),categoryKey:"evBirthday",categoryName:"Birthday",repeat:"never"}];setPage("cal")});
 await expect(page.locator(".cevent-settings")).toBeVisible();
 expect(await page.locator(".cevent-settings i").evaluate(el=>getComputedStyle(el).webkitMaskImage)).toContain("settings.svg");
});
test("Add Habit confirmation buttons use three equally distributed slots",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>openSheet(null));
 await expect(page.locator("#shCancel")).toBeVisible();await expect(page.locator("#dl")).toBeHidden();
 const slots=await page.locator("#sh .acts.confirm-actions").evaluate(el=>{const r=el.getBoundingClientRect(),buttons=["#shCancel","#dl","#sv"].map(id=>{const b=el.querySelector(id).getBoundingClientRect();return b.x+b.width/2});return {width:r.width,centers:buttons,grid:getComputedStyle(el).gridTemplateColumns.split(" ").length,hiddenMiddle:getComputedStyle(el.querySelector("#dl")).visibility}});
 expect(slots.grid).toBe(3);
 expect(slots.centers[0]).toBeLessThan(slots.centers[1]);
 expect(slots.centers[1]).toBeLessThan(slots.centers[2]);
 expect(slots.centers[1]).toBeCloseTo(slots.centers[0]+slots.width/3,0);
 expect(slots.centers[2]).toBeCloseTo(slots.centers[0]+slots.width*2/3,0);
 expect(slots.hiddenMiddle).toBe("hidden");
});


test("Journal swipe indicator remains visible below the compact wake/sleep card",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  const d=new Date(),k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
  S.journals[k]={title:"Today",text:"Journal entry",createdAt:d.toISOString()};
  save();openJournal(k,true);
 });
 const hint=page.locator("#journalSwipeHint");
 await expect(hint).toBeVisible();
 const symbol=hint.locator(".jswipe-symbol");
 await expect(symbol).toBeVisible();
 await expect(symbol).toHaveCSS("-webkit-mask-image",/swipe\.svg\?v=457/);
 await expect(hint.locator(".jswipe-label")).toHaveCount(2);
 await expect(hint).toHaveText("YESTERDAYTOMORROW");
 const geometry=await hint.evaluate(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return {top:r.top,bottom:r.bottom,position:s.position,display:s.display,visibility:s.visibility,opacity:s.opacity}});
 expect(geometry.position).toBe("relative");
 expect(geometry.display).not.toBe("none");
 expect(geometry.visibility).toBe("visible");
 expect(Number(geometry.opacity)).toBeGreaterThan(0);
 const card=await page.locator("#journalPage .jsummary").boundingBox();
 expect(card.height).toBeGreaterThanOrEqual(64);
 expect(card.height).toBeLessThanOrEqual(70);
 expect(geometry.top).toBeGreaterThanOrEqual(card.y+card.height);
 expect(geometry.bottom).toBeLessThanOrEqual(844);
});

test("Changing pages closes the Table organizer and Dashboard has no drag organizer",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 await expect(page.locator("#obar")).toBeVisible();
 await page.evaluate(()=>setPage("dash"));
 await expect(page.locator("#obar")).toBeHidden();
 expect(await page.locator("#obar").evaluate(el=>getComputedStyle(el).display)).toBe("none");
 expect(await page.locator("html").evaluate(el=>el.classList.contains("org"))).toBe(false);
 expect(await page.evaluate(()=>orgOn)).toBe(false);
 await expect(page.locator("#dash .dash-organize-actions")).toHaveCount(0);
 await expect(page.locator("#dash [data-drag],#dash [data-dsort],#dash .dash-drag-handle")).toHaveCount(0);
 await page.evaluate(()=>setPage("cal"));
 await expect(page.locator("#dash .dash-organize-actions")).toHaveCount(0);
 expect(await page.locator("#obar").evaluate(el=>getComputedStyle(el).display)).toBe("none");
 await page.evaluate(()=>window.scrollTo(0,document.documentElement.scrollHeight));
 expect(await page.locator("#obar").evaluate(el=>getComputedStyle(el).display)).toBe("none");
 await expect(page.locator("#obar")).toBeHidden();
});

test("Table organize symbol and both confirmation buttons share one aligned row",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const bar=page.locator("#obar"),icon=bar.locator(".om"),cancel=bar.locator("#ocn"),save=bar.locator("#osv");
 await expect(icon).toBeVisible();await expect(cancel).toBeVisible();await expect(save).toBeVisible();
 const boxes=await Promise.all([cancel,icon,save].map(el=>el.boundingBox()));
 const centers=boxes.map(b=>({x:b.x+b.width/2,y:b.y+b.height/2}));
 expect(centers[0].x).toBeCloseTo(65,0);
 expect(centers[1].x).toBeCloseTo(195,0);
 expect(centers[2].x).toBeCloseTo(325,0);
 expect(Math.max(...centers.map(p=>p.y))-Math.min(...centers.map(p=>p.y))).toBeLessThanOrEqual(1);
});

test("Every render synchronizes page layers and organizer controls with the active page",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  enterOrg();
  pgN="dash";
  render();
 });
 await expect(page.locator("#v")).toBeHidden();
 await expect(page.locator("#dash")).toBeVisible();
 await expect(page.locator("#cal")).toBeHidden();
 await expect(page.locator("#obar")).toBeHidden();
 await expect(page.locator("#ad")).toBeVisible();
 await page.evaluate(()=>{
  pgN="cal";render();
 });
 await expect(page.locator("#dash")).toBeHidden();
 await expect(page.locator("#cal")).toBeVisible();
 await expect(page.locator("#dash .dash-organize-actions")).toHaveCount(0);
 await expect(page.locator("#obar")).toBeHidden();
 await expect(page.locator("#ad")).toBeVisible();
 await page.evaluate(()=>{pgN="table";orgOn=false;render()});
 await expect(page.locator("#v")).toBeVisible();
 await expect(page.locator("#dash")).toBeHidden();
 await expect(page.locator("#cal")).toBeHidden();
 await expect(page.locator("#obar")).toBeHidden();
});

test("Table organizer bar is forcibly removed on Dashboard and Calendar renders",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 for(const target of ["dash","cal"]){
  await page.evaluate(n=>{
   pgN=n;
   document.querySelector("#obar").hidden=false;
   document.documentElement.classList.add("org");
   render();
  },target);
  await expect(page.locator("#obar")).toBeHidden();
  expect(await page.locator("#obar").evaluate(el=>getComputedStyle(el).display)).toBe("none");
  expect(await page.locator("#obar").evaluate(el=>el.style.getPropertyValue("display"))).toBe("none");
  expect(await page.locator("#obar").evaluate(el=>el.style.getPropertyPriority("display"))).toBe("important");
  expect(await page.locator("html").evaluate(el=>el.classList.contains("org"))).toBe(false);
  await expect(page.locator("#ad")).toBeVisible();
 }
});


test("Edit Habit assigns Cancel, Delete and Save slots on its first Table open",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.cats=[{id:"catA",n:"Work",col:"#123456",subs:[]}];
  S.habits=[{id:"h1",n:"Read",cat:"catA",sub:null}];
  save();setPage("table");
 });
 await expect(page.locator('#v [data-edit="h1"]')).toBeVisible();
 await page.locator('#v [data-edit="h1"]').click();
 await expect(page.locator("#sh")).toBeVisible();
 const slots=await page.evaluate(()=>({
  cancel:document.querySelector("#shCancel").classList.contains("confirm-slot-a"),
  remove:document.querySelector("#dl").classList.contains("confirm-slot-b"),
  save:document.querySelector("#sv").classList.contains("confirm-slot-c"),
  visible:[...document.querySelectorAll("#sh .editor-cancel-delete-save > button")].filter(x=>!x.hidden).map(x=>x.id)
 }));
 expect(slots).toEqual({cancel:true,remove:true,save:true,visible:["shCancel","dl","sv"]});
 const boxes=await Promise.all(["#shCancel","#dl","#sv"].map(sel=>page.locator(sel).boundingBox()));
 expect(boxes.every(Boolean)).toBe(true);
 expect(boxes[0].x+boxes[0].width).toBeLessThanOrEqual(boxes[1].x+1);
 expect(boxes[1].x+boxes[1].width).toBeLessThanOrEqual(boxes[2].x+1);
});
