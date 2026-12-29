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
 await expect(page.locator('#ss [data-inline-setting="tk:shape"]')).toBeVisible();
 await page.locator('#ss [data-inline-setting="tk:shape"]').click();
 await expect(page.locator('#ss .tick-shapes button')).toHaveCount(5);
 await page.locator("#ss #sb .tick-settings-row .setting-layer-toggle").click();
 await page.locator("#ss #sb .tick-settings-row .setting-layer-toggle").click();
 await expect(page.locator('#ss [data-inline-setting="tk:shape"]')).toBeVisible();
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
 expect(errors).toEqual([]);
});

test("Journal, Calendar, Bottom Bar and Settings labels are concise",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["journal"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ss #sb .element-label-text")).toHaveCount(11);
 await expect(page.locator("#ss #sb .element-label-text").first()).toHaveText("Title");
 await expect(page.locator("#ss #sb #r-jtoday .element-label-text")).toHaveText("TODAY TEXT");
 await page.evaluate(()=>{setStack=["calendar"];renderSet()});
 await expect(page.locator("#ss #sb .lb")).toHaveText(["General","Event"]);
 await expect(page.locator("#ss #sb .nr")).toContainText(["Start Day","Tag"]);
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["ADD EVENT BUTTON","Day Background","Fill In Color","Weekend Background","Weekdays Background","Weekday Letters","Gregorian Date","Hijri Date","Day Ticks","Today Outline","Title","Label","Gregorian Date","Hijri Date","Info"]);
 await page.evaluate(()=>{setStack=["ui","pages","home"];renderSet()});
 await expect(page.locator("#ss #sb .nr")).toContainText(["Header","Table","Bottom Bar"]);
 await page.locator('#ss #sb [data-go="home:bar"]').click();
 await expect(page.locator("#ss #sb .bottom-bar-style")).toHaveCount(0);
 await expect(page.locator("#ss #sb [data-bar-style]")).toHaveCount(0);
 await expect(page.locator("#ss #sb")).not.toContainText("Bottom bar style");
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Background","Settings Icon","Add Button","Selected Bubble","Other Bubble"]);
 await expect(page.locator("#ss #sb #r-holdMain .setting-mini")).toHaveCount(1);
 await expect(page.locator("#ss #sb #r-holdSecond .setting-mini")).toHaveCount(1);
 await page.locator("#ss #sb #r-holdMain .setting-layer-toggle").click();
 await expect(page.locator("#ss #sb #r-holdMain [data-sw=holdMain]")).toBeVisible();
 await page.evaluate(()=>{setStack=["settings"];renderSet()});
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Background","Header","Default Item","Selected Item","Section Titles","Bullet Point","Dividers","Placeholder Text","General","Action","Table"]);
});


test("TODAY TEXT has independent Font, Color, Size and Opacity settings",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.sz=S.ui.sz||{};S.ui.opacity=S.ui.opacity||{};S.ui.fonts=S.ui.fonts||{};
  S.ui.col.jtoday="#FF0000";S.ui.sz.jtoday=14;S.ui.opacity.jtoday=55;S.ui.fonts.jtoday="Inter";
  applyUI();setStack=["ui","pages","journal"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const row=page.locator("#ss #sb #r-jtoday");
 await expect(row).toHaveCount(1);
 await expect(row.locator(".element-label-text")).toHaveText("TODAY TEXT");
 await expect(row.locator(".setting-mini")).toHaveCount(4);
 await row.locator(".setting-layer-toggle").click();
 for(const selector of ['[data-inline-setting="jtoday:font"]','[data-sw="jtoday"]','[data-inline-setting="jtoday:size"]','[data-inline-setting="jtoday:opacity"]'])await expect(row.locator(selector)).toBeVisible();
 await page.evaluate(()=>openJournal(key(new Date()),false));
 const today=page.locator("#journalDate .today-label");
 await expect(today).toHaveText(" · TODAY");
 expect(await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--s-jtoday").trim())).toBe("14px");
 expect(await today.evaluate(el=>getComputedStyle(el).fontFamily)).toContain("Inter");
 expect(await today.evaluate(el=>getComputedStyle(el).color)).not.toBe(await page.locator("#journalDate").evaluate(el=>getComputedStyle(el).color));
 await page.evaluate(()=>{const d=new Date();d.setDate(d.getDate()-1);openJournal(key(d),false)});
 await expect(page.locator("#journalDate .today-label")).toHaveCount(0);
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


test("Selected Item font is available and colors only an expanded item label",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col.selectedItem="#123456";applyUI();applyUI();
  setStack=["ui","pages","settings"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const selected=page.locator("#ss #sb .setting-list-row").filter({has:page.locator(".element-label-text",{hasText:"Selected Item"})});
 await expect(selected).toHaveCount(1);
 await expect(selected.locator('[data-sw="selectedItem"]')).toHaveCount(1);
 await expect(selected.locator(':scope > .setting-mini [data-inline-setting="selectedItem:font"]')).toHaveCount(1);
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
  const colorButton=row?.querySelector('[data-sw="tk"]');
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


test("Home Bottom Bar is permanently Full with no style setting",async({page})=>{await page.goto("/Traku/index.html");await page.evaluate(()=>{S.ui=S.ui||{};S.ui.barStyle="mini";setStack=["ui","pages","home","home:bar"];renderSet();barUI();document.querySelector("#ss").hidden=false});await expect(page.locator("#ss [data-bar-style]")).toHaveCount(0);await expect(page.locator("#ss #sb")).not.toContainText("Bottom bar style");expect(await page.evaluate(()=>document.documentElement.hasAttribute("data-bar-style"))).toBe(false)});


test("Tick Animation uses Selected Item color and a plain > list marker",async({page})=>{
 await page.goto("/Traku/index.html");
 const animation=await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col.selectedItem="#123456";
  setStack=["home:table"];expandedSettingRow="r-tk";activeInlineSetting="tk:animation";renderSet();document.querySelector("#ss").hidden=false;applyUI();
  return [...document.querySelectorAll("#ss #sb [data-tick-animation]")].map(el=>({pressed:el.getAttribute("aria-pressed"),text:el.textContent.trim(),color:getComputedStyle(el).color,before:getComputedStyle(el,"::before").content,after:getComputedStyle(el,"::after").content}));
 });
 expect(animation).toHaveLength(2);
 const selected=animation.find(item=>item.pressed==="true"),unselected=animation.find(item=>item.pressed==="false");
 expect(selected.text).toBe("bubble");expect(selected.color).toBe("rgb(18, 52, 86)");expect(selected.before).toBe('">"');
 expect(unselected.text).toBe("light");expect(unselected.before).toBe('">"');
 for(const item of animation)expect(item.after).toBe("none");
});

test("Calendar swipes right to previous month and left to next month",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>setPage("cal"));
 const initial=await page.evaluate(()=>({year:cur.getFullYear(),month:cur.getMonth()}));
 const swipe=direction=>page.evaluate(dir=>{
  const el=document.querySelector("#cal"),start=new Event("touchstart",{bubbles:true}),end=new Event("touchend",{bubbles:true});
  const x1=dir==="right"?100:220,x2=dir==="right"?190:130;
  Object.defineProperty(start,"touches",{value:[{clientX:x1,clientY:120}]});
  Object.defineProperty(end,"changedTouches",{value:[{clientX:x2,clientY:122}]});
  el.dispatchEvent(start);el.dispatchEvent(end);
 },direction);
 await swipe("right");
 const previous=await page.evaluate(()=>({year:cur.getFullYear(),month:cur.getMonth()}));
 expect(previous.month).toBe((initial.month+11)%12);
 expect(previous.year).toBe(initial.month===0?initial.year-1:initial.year);
 await swipe("left");
 const restored=await page.evaluate(()=>({year:cur.getFullYear(),month:cur.getMonth()}));
 expect(restored).toEqual(initial);
});

test("Calendar category color pickers initialize from each active category color",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  setStack=["ui","pages","calendar","calendar:tag"];renderSet();document.querySelector("#ss").hidden=false;
  const keys=["evBirthday","evAnniversary","evPublicHoliday","evIslamicEvent","evReligiousFestival","evCulturalFestival","evNationalDay","evInternationalDay","evAwarenessDay","evFamilyAppreciation"];
  S.ui.col={...(S.ui.col||{}),...Object.fromEntries(keys.map((key,i)=>[key,"#"+["cc8844","b56bc7","2b50ff","17a05d","e23d8c","7b4dff","123456","2696a5","c45b91","a07855"][i]]))};
  return keys.map(key=>{
   openPk(key);
   const expected=S.ui.col[key],[h,s,v]=x2h(expected),knobs=[...pk.querySelectorAll(".knob")];
   const current=pk.querySelector("#pkCC").value.toLowerCase();
   const satTrack=pk.querySelector(".sat").style.background;
   const expectedSat=h2x(h,1,v);
   const n=parseInt(expectedSat.slice(1),16),expectedSatRgb="rgb("+(n>>16)+", "+((n>>8)&255)+", "+(n&255)+")";
   const positions=knobs.map(el=>parseFloat(el.style.left));
   const out={key,current,expected,positions,expectedPositions:[h/360*100,s*100,v*100],satTrack,expectedSatRgb};
   pk.remove();pkK=null;
   return out;
  });
 });
 expect(result).toHaveLength(10);
 for(const item of result){
  expect(item.current).toBe(item.expected);
  item.positions.forEach((position,index)=>expect(Math.abs(position-item.expectedPositions[index])).toBeLessThan(0.001));
  expect(item.satTrack).toContain(item.expectedSatRgb);
 }
});
test("Theme Installer HSV sliders preserve exact color-code percentages",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  themeDraft=["#cc8844"];themeOpenRole=0;
  document.body.insertAdjacentHTML("beforeend",themeInstallerMarkup());
  themeSyncPicker(0);
  const row=document.querySelector('[data-theme-role-row="0"]'),[h,s,v]=x2h("#cc8844");
  return {
   hue:row.querySelector("[data-theme-h]").valueAsNumber,
   sat:row.querySelector("[data-theme-s]").valueAsNumber,
   bri:row.querySelector("[data-theme-b]").valueAsNumber,
   expected:[h,s*100,v*100],
   satTrack:row.querySelector(".theme-sat-track").style.background,
   briTrack:row.querySelector(".theme-bri-track").style.background,
   expectedSat:"rgb("+(()=>{const n=parseInt(h2x(h,1,v).slice(1),16);return (n>>16) +", "+((n>>8)&255) +", "+(n&255)})()+")",expectedBri:"rgb("+(()=>{const n=parseInt(h2x(h,s,1).slice(1),16);return (n>>16) +", "+((n>>8)&255) +", "+(n&255)})()+")"
  };
 });
 expect(Math.abs(result.hue-result.expected[0])).toBeLessThan(0.000001);
 expect(Math.abs(result.sat-result.expected[1])).toBeLessThan(0.000001);
 expect(Math.abs(result.bri-result.expected[2])).toBeLessThan(0.000001);
 expect(result.satTrack).toContain(result.expectedSat);
 expect(result.briTrack).toContain(result.expectedBri);
});
test("Uncustomized category color picker opens at its category default color",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  setStack=["ui","pages","calendar","calendar:tag"];renderSet();document.querySelector("#ss").hidden=false;
  delete S.ui.col.evPublicHoliday;
  applyUI();
  const expected=curHex("--c-evPublicHoliday");
  openPk("evPublicHoliday");
  return {expected,shown:pk.querySelector("#pkCC").value.toLowerCase(),hue:parseFloat(pk.querySelectorAll(".knob")[0].style.left)};
 });
 expect(result.shown).toBe(result.expected);
 expect(Number.isFinite(result.hue)).toBe(true);
});
test("Calendar Start Day setting changes weekday order and first calendar column",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","calendar"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator("#ss #sb .lb")).toHaveText(["General","Event"]);
 await expect(page.locator("#ss #sb .nr")).toContainText(["Start Day","Tag"]);
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["ADD EVENT BUTTON","Day Background","Fill In Color","Weekend Background","Weekdays Background","Weekday Letters","Gregorian Date","Hijri Date","Day Ticks","Today Outline","Title","Label","Gregorian Date","Hijri Date","Info"]);
 await expect(page.locator("#ss #sb [data-go=\"calendar:startDay\"]")).toHaveText("Start Day");
 await page.locator("#ss #sb [data-go=\"calendar:startDay\"]").click();
 await expect(page.locator("#ss #sb .calendar-start-day-choice")).toHaveText(["Sunday","Monday","Friday"]);
 await expect(page.locator("#ss #sb [data-start-day=\"monday\"]")).toHaveAttribute("aria-pressed","true");
 await page.evaluate(()=>{S.ui.col={...(S.ui.col||{}),sit:"#123456",selectedItem:"#ABCDEF"};applyUI()});
 await expect(page.locator("#ss #sb [data-start-day=\"monday\"]")).toHaveCSS("color","rgb(171, 205, 239)");
 await page.locator("#ss #sb [data-start-day=\"friday\"]").click();
 await expect(page.locator("#ss #sb [data-start-day=\"friday\"]")).toHaveAttribute("aria-pressed","true");
 await expect(page.locator("#ss #sb [data-start-day=\"monday\"]")).toHaveAttribute("aria-pressed","false");
 const result=await page.evaluate(()=>({value:S.ui.startDay,weekdays:[...document.querySelectorAll("#cal .cwh i")].map(x=>x.textContent),expectedWeekday:L().wd[5],firstCell:document.querySelector("#cal .cg .cd b")?.textContent.trim()}));
 expect(result.value).toBe("friday");
 expect(result.weekdays[0]).toBe(result.expectedWeekday);
 const firstDay=new Date(new Date().getFullYear(),new Date().getMonth(),1).getDay();
 expect(result.firstCell).toBe(String(1));
 expect(await page.locator("#cal .cg").evaluate(el=>el.firstElementChild.tagName)).toBe(firstDay===5?"DIV":"SPAN");
});

test("Calendar Tag categories inherit Item Names font and expose Color and Size controls",async({page})=>{
 await page.goto("/Traku/index.html");
 const rows=await page.evaluate(()=>{setStack=["ui","pages","calendar","calendar:tag"];renderSet();return [...document.querySelectorAll("#ss #sb .setting-list-row")].map(row=>({label:row.querySelector(".element-label-text")?.textContent.trim(),controls:[...row.querySelectorAll(".setting-open")].map(b=>({label:b.textContent.trim(),route:b.dataset.inlineSetting||(b.dataset.sw?"color":b.dataset.go)}))}))});
 expect(rows.map(row=>row.label)).toEqual(["Birthday","Anniversary","Public Holiday","Islamic Event","Religious Festival","Cultural Festival","National Day","International Day","Awareness Day","Family & Appreciation"]);
 const keys=["evBirthday","evAnniversary","evPublicHoliday","evIslamicEvent","evReligiousFestival","evCulturalFestival","evNationalDay","evInternationalDay","evAwarenessDay","evFamilyAppreciation"];
 rows.forEach((row,i)=>expect(row.controls).toEqual([{label:"Color",route:"color"},{label:"Size",route:keys[i]+":size"}]));
});
test("Calendar event markers and Indicator use their matching category colors",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  S.ui.col={...(S.ui.col||{}),evPublicHoliday:"#123456",evIslamicEvent:"#abcdef"};
  cur=new Date(2027,0,1);applyUI();renderCal();
  const publicEvent=[...document.querySelectorAll("#cal .cevent")].find(row=>row.querySelector(".cevent-meta")?.textContent.includes("Public Holiday"));
  const publicTag=publicEvent?.querySelector(".cevent-pixel");
  const indicatorTag=document.querySelector('#cal .cindicator-row[data-category="evPublicHoliday"] .cevent-pixel');
  return {eventColor:publicTag?getComputedStyle(publicTag).backgroundColor:null,indicatorColor:indicatorTag?getComputedStyle(indicatorTag).backgroundColor:null,indicatorCount:document.querySelectorAll("#cal .cindicator-row").length,indicatorTitle:document.querySelector("#cal .cindicator .cevents-title")?.textContent.trim(),categories:[...document.querySelectorAll("#cal .cindicator-row span")].map(x=>x.textContent.trim()),publicEventFound:!!publicEvent};
 });
 expect(result.publicEventFound).toBe(true);
 expect(result.eventColor).toBe("rgb(18, 52, 86)");
 expect(result.indicatorColor).toBe("rgb(18, 52, 86)");
 expect(result.indicatorCount).toBe(10);
 expect(result.indicatorTitle).toBe("Indicator");
 expect(result.categories).toEqual(["Birthday","Anniversary","Public Holiday","Islamic Event","Religious Festival","Cultural Festival","National Day","International Day","Awareness Day","Family & Appreciation"]);
});


test("Calendar Add Event saves recurring events and preserves events when a custom category is deleted",async({page})=>{
 await page.goto("/Traku/index.html");
 console.log("EVT 1 loaded");
 await page.evaluate(()=>{cur=new Date(2027,0,1);setPage("cal")});
 console.log("EVT 2 calendar",await page.locator("#cal").isVisible());
 await page.locator("#eventAddButton").click();
 console.log("EVT 3 opened add");
 await expect(page.locator("#eventSheet")).toBeVisible();
 console.log("EVT 4 sheet visible");
 await page.locator("#eventNameInput").fill("Family Trip");
 await page.locator("#eventCategoryButton").click();
 console.log("EVT 5 category prompt");
 await expect(page.locator("#eventCategoryChoices .nr")).toHaveCount(10);
 console.log("EVT 6 categories");
 await page.locator("#eventCategoryAddToggle").click();
 console.log("EVT 7 add category open");
 await page.locator("#eventCategoryNewName").fill("Personal");
 await page.locator("#eventCategoryAddSave").click();
 console.log("EVT 8 custom category saved");
 await page.locator("#eventCategoryConfirm").click();
 console.log("EVT 9 category applied");
 await page.evaluate(()=>{eventDraftDate=new Date(2027,0,15);initEventDateWheels()});
 console.log("EVT 9a date wheels set");
 await page.locator('[data-event-repeat="monthly"]').click();
 console.log("EVT 9b repeat selected");
 await page.locator("#eventSave").click();
 console.log("EVT 10 event saved");
 const familyTripEvent=page.locator("#cal .cevent-name").filter({hasText:"Family Trip"});
 await expect(familyTripEvent).toHaveCount(1);
 await expect(familyTripEvent).toContainText("Family Trip");
 await page.evaluate(()=>{cur=new Date(2027,1,1);renderCal()});
 
 await expect(familyTripEvent).toHaveCount(1);
 await expect(familyTripEvent).toContainText("Family Trip");
 await page.evaluate(()=>{setStack=["ui","pages","calendar","calendar:tag"];renderSet();document.querySelector("#ss").hidden=false});
 console.log("EVT 12 settings tag");
 await expect(page.locator("#ss #sb .nr")).toContainText("DELETE CATEGORY");
 await page.locator('#ss #sb [data-go="calendar:tag:delete"]').click();
 console.log("EVT 13 delete page");
 await page.locator('[data-event-category-delete-pick]').click();
 console.log("EVT 14 selected");
 await page.locator('[data-event-category-delete-next]').click();
 await expect(page.locator("#ss #sb")).toContainText("Are you sure?");
 await page.locator('[data-event-category-delete-no]').click();
 await page.locator('[data-event-category-delete-next]').click();
 await page.locator('[data-event-category-delete-yes]').click();
 console.log("EVT 15 deleted");
 await expect(page.locator("#ss #sb .element-label-text").filter({hasText:"Personal"})).toHaveCount(0);
 await page.evaluate(()=>{cur=new Date(2027,1,1);setPage("cal")});
 console.log("EVT 11 next month");
 
 await expect(familyTripEvent).toHaveCount(1);
 await expect(familyTripEvent).toContainText("Family Trip");
 await expect(page.locator('#cal .cevent-meta').filter({hasText:"Personal"})).toHaveCount(1);
});

test("Calendar Weekend, Gregorian and Hijri appearance settings affect only their named targets",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 const result=await page.evaluate(()=>{
  S.ui.col={...(S.ui.col||{}),calendarWeekend:"#123456",calendarWeekdays:"#abcdef",eventGregorianDate:"#112233",eventHijriDate:"#445566"};
  S.ui.sz={...(S.ui.sz||{}),calendarWeekend:14,eventGregorianDate:15,eventHijriDate:9};
  S.ui.fonts={...(S.ui.fonts||{}),calendarWeekend:"Symtext",eventGregorianDate:"Symtext",eventHijriDate:"IBM Plex Mono"};
  cur=new Date(2027,0,1);applyUI();renderCal();
  const weekend=document.querySelector("#cal .cd.we"),weekday=document.querySelector("#cal .cd:not(.we)");
  const greg=document.querySelector("#cal .cevent-gregorian-date"),hijri=document.querySelector("#cal .cevent-hijri-date");
  return {
   weekendBg:getComputedStyle(weekend).getPropertyValue("--base").trim(),
   weekdayBg:getComputedStyle(weekday).getPropertyValue("--base").trim(),
   weekendFont:getComputedStyle(weekend.querySelector("b")).fontFamily,
   gregColor:getComputedStyle(greg).color,hijriColor:getComputedStyle(hijri).color,
   gregSize:parseFloat(getComputedStyle(greg).fontSize),hijriSize:parseFloat(getComputedStyle(hijri).fontSize),
   gregFont:getComputedStyle(greg).fontFamily,hijriFont:getComputedStyle(hijri).fontFamily
  };
 });
 expect(result.weekendBg).toBe("#123456");
 expect(result.weekdayBg).toBe("#abcdef");
 expect(result.weekendFont).toContain("Symtext");
 expect(result.gregColor).toBe("rgb(17, 34, 51)");
 expect(result.hijriColor).toBe("rgb(68, 85, 102)");
 expect(result.gregSize).toBeGreaterThan(result.hijriSize);
 expect(result.gregFont).toContain("Symtext");
 expect(result.hijriFont).toContain("IBM Plex Mono");
});
test("Calendar event Hijri dates use the requested short month names",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>({
  months:["Muharram","Safar","Rabi' al-Awwal","Rabi' al-Thani","Jumada al-Awwal","Jumada al-Thani","Rajab","Sha'ban","Ramadan","Shawwal","Dhu al-Qadah","Dhu al-Hijjah"].map(hijriMonthShort),
  eventDate:(()=>{cur=new Date(2027,0,1);renderCal();return document.querySelector("#cal .cevent-hijri-date")?.textContent||""})()
 }));
 expect(result.months).toEqual(["mhr","sfr","raw","rak","jaw","jak","rjb","syb","rmd","swl","zkd","zhj"]);
 expect(result.eventDate).toMatch(/^\d+ (mhr|sfr|raw|rak|jaw|jak|rjb|syb|rmd|swl|zkd|zhj)$/);
});

test("Calendar Event appearance controls remain separate from the Tag category page",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  setStack=["ui","pages","calendar"];renderSet();
  const full=["calendarWeekend","eventTitle","eventLabel","eventGregorianDate","eventHijriDate","eventInfo"];
  return {full:full.map(id=>({id,controls:[...document.querySelectorAll("#ss #sb #r-"+id+" .setting-open")].map(b=>b.textContent.trim()),routes:[...document.querySelectorAll("#ss #sb #r-"+id+" .setting-open")].map(b=>b.dataset.inlineSetting||(b.dataset.sw?"color":b.dataset.go))})),tagNav:[...document.querySelectorAll("#ss #sb .nr")].some(b=>b.dataset.go==="calendar:tag")};
 });
 expect(result.full).toHaveLength(6);
 for(const row of result.full){
  expect(row.controls).toEqual(["Color","Font","Size","Opacity"]);
  expect(row.routes).toEqual(["color",row.id+":font",row.id+":size",row.id+":opacity"]);
 }
 expect(result.tagNav).toBe(true);
});

test("Write row and Bottom Bar share one separator when table reaches the bar",async({page})=>{
 await page.goto("/Traku/index.html");
 const edges=await page.evaluate(()=>{
  const tw=document.querySelector("#tw"),cell=tw.querySelector("tfoot td"),bar=document.querySelector(".bar");
  const normal=getComputedStyle(cell).borderBottomWidth;
  tw.classList.add("at-bottom");
  return {normal,bottom:getComputedStyle(cell).borderBottomWidth,barTop:getComputedStyle(bar).borderTopWidth};
 });
 expect(edges.normal).not.toBe("0px");
 expect(edges.bottom).toBe("0px");
 expect(edges.barTop).not.toBe("0px");
});
