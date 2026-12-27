const {test,expect}=require("@playwright/test");

test("Every UI Pages subsetting follows A1 A2 B1 B2 C1 on mobile",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 const pages=["home:header","home:table","home:bar","dash","journal","calendar","settings"];
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});
  for(const path of pages){
   await page.evaluate(p=>{setStack=["ui","pages",p];renderSet();document.querySelector("#ss").hidden=false},path);
   const rows=page.locator("#ss #sb .setting-list-row.has-subsettings");
   const count=await rows.count();
   expect(count,path+" should render subsetting rows").toBeGreaterThan(0);
   for(let i=0;i<count;i++){
    const row=rows.nth(i);
    await expect(row.locator(".setting-name")).toBeVisible();
    await row.locator(".setting-layer-toggle").click();
    const layout=await row.evaluate(el=>{
     const s=getComputedStyle(el),name=el.querySelector(".setting-name"),nr=name.getBoundingClientRect(),r=el.getBoundingClientRect();
     const groups=[...el.querySelectorAll(":scope > .setting-mini")].map(node=>{
      const b=node.getBoundingClientRect(),st=getComputedStyle(node);
      return {x:b.x,y:b.y,width:b.width,slot:node.dataset.slot||"",gridColumn:st.gridColumn,gridRow:st.gridRow,color:node.classList.contains("setting-mini-color")};
     });
     return {display:s.display,columns:s.gridTemplateColumns.trim().split(/\s+/).length,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,nameX:nr.x,nameWidth:nr.width,nameY:nr.y,nameHeight:nr.height,groups};
    });
    expect(layout.display,path+" row "+i).toBe("grid");
    expect(layout.columns,path+" row "+i+" must have two columns").toBe(2);
    expect(layout.scrollWidth,path+" row "+i+" horizontal overflow").toBeLessThanOrEqual(layout.clientWidth+1);
    expect(layout.groups.length,path+" row "+i+" must contain subsettings").toBeGreaterThan(0);
    expect(layout.groups[0].y,path+" row "+i+" label must be above first subsetting").toBeGreaterThanOrEqual(layout.nameY+layout.nameHeight-1);
    const slotOrder=["a1","b1","a2","b2","a3","b3"];
    const isTick=await row.evaluate(el=>el.classList.contains("tick-settings-row"));
    if(!isTick){
     expect(layout.groups.some(g=>g.slot==="a1"),path+" row "+i+" must fill A1").toBeTruthy();
     const color=layout.groups.find(g=>g.color);
     if(color){const isTableBackground=path==="home:table"&&await row.getAttribute("id")==="r-bg";const isSingleSubsetting=layout.groups.length===1;expect(color.slot,path+" row "+i+" Color position").toBe(isSingleSubsetting||isTableBackground?"a1":"b1");}
     if(await row.locator(":scope > .setting-mini-opacity").count()){
      const opacitySlot=await row.locator(":scope > .setting-mini-opacity").getAttribute("data-slot");
      expect(opacitySlot,path+" row "+i+" Opacity must never occupy B1").not.toBe("b1");
     }
     const occupied=layout.groups.map(g=>g.slot);
     expect(new Set(occupied).size,path+" row "+i+" subsettings must not overlap grid slots").toBe(occupied.length);
     for(const cell of layout.groups){
      expect(slotOrder,path+" row "+i+" slot must be valid").toContain(cell.slot);
      expect(cell.width,path+" row "+i+" group at "+cell.slot+" must occupy one column").toBeLessThan(layout.width*.65);
      const slot=slotOrder.indexOf(cell.slot),column=slot%2,rowIndex=Math.floor(slot/2);
      if(column===0)expect(cell.x,path+" row "+i+" "+cell.slot+" must start at left column").toBeLessThan(layout.nameX+layout.nameWidth*.55);
      else expect(cell.x,path+" row "+i+" "+cell.slot+" must start at right column").toBeGreaterThan(layout.nameX+layout.nameWidth*.45);
      const sameRow=layout.groups.filter(g=>Math.floor(slotOrder.indexOf(g.slot)/2)===rowIndex);
      for(const peer of sameRow)expect(Math.abs(cell.y-peer.y),path+" row "+i+" cells in grid row "+(rowIndex+1)+" must align").toBeLessThanOrEqual(1);
      expect(cell.y,path+" row "+i+" "+cell.slot+" must sit below label").toBeGreaterThanOrEqual(layout.nameY+layout.nameHeight-1);
     }
    }
    const copyMetrics=await row.locator(".setting-copy").evaluateAll(nodes=>nodes.map(el=>{
     const s=getComputedStyle(el),r=el.getBoundingClientRect();
     return [r.width,r.height,s.fontSize,s.borderTopWidth,s.borderTopStyle].join("|");
    }));
    expect(new Set(copyMetrics).size,path+" row "+i+" Copy/Paste/Reset controls must match").toBeLessThanOrEqual(1);
    for(const group of await row.locator(".setting-mini").all()){
     const plain=await group.evaluate(el=>el.classList.contains("setting-mini-plain"));
     const resetOnly=await group.evaluate(el=>el.classList.contains("setting-mini-reset-only"));
     const noReset=await group.evaluate(el=>el.classList.contains("no-reset"));
     expect(await group.locator(".setting-copy").count()).toBe(resetOnly?1:noReset?2:plain?0:3);
     expect(await group.evaluate(el=>el.scrollWidth-el.clientWidth)).toBeLessThanOrEqual(1);
    }
   }
  }
  if(width===390){
   await page.evaluate(()=>{setStack=["ui","pages","home:table"];renderSet();document.querySelector("#ss").hidden=false});
   const weekend=page.locator('#ss #sb .setting-list-row.has-subsettings').filter({has:page.locator('.setting-name',{hasText:"Weekend Background"})});
   await expect(weekend).toHaveCount(1);
   await weekend.locator(".setting-layer-toggle").click();
   const background=page.locator("#ss #sb #r-bg");
   await expect(background).toHaveCount(1);
   await background.locator(".setting-layer-toggle").click();
   const backgroundGroups=background.locator(":scope > .setting-mini");
   await expect(backgroundGroups).toHaveCount(1);
   await expect(backgroundGroups.first()).toHaveAttribute("data-slot","a1");
   await expect(backgroundGroups.first().locator(".setting-copy")).toHaveCount(3);
   await expect(background.locator(".setting-mini-reset-only")).toHaveCount(0);
   const weekendGroups=await weekend.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,slot:n.dataset.slot,color:n.classList.contains("setting-mini-color")}}));
   expect(weekendGroups).toHaveLength(2);
   expect(weekendGroups.find(g=>g.color).slot).toBe("b1");
   expect(weekendGroups.find(g=>g.slot==="a1")).toBeTruthy();
   expect(weekendGroups.find(g=>g.slot==="a1").x).toBeLessThan(weekendGroups.find(g=>g.color).x+1);
   expect(Math.abs(weekendGroups.find(g=>g.slot==="a1").y-weekendGroups.find(g=>g.color).y)).toBeLessThanOrEqual(1);
   for(const label of ["Grid Line","Today Cell"]){
    const target=page.locator("#ss #sb .setting-list-row").filter({has:page.locator(".setting-name .element-label-text",{hasText:label})});
    await expect(target).toHaveCount(1);
    await expect(target.locator(":scope > .setting-mini-color")).toHaveAttribute("data-slot","b1");
    await expect(target.locator(":scope > .setting-mini-opacity")).toHaveAttribute("data-slot","a1");
   }
   await page.evaluate(()=>{setStack=["ui","pages","home:table"];renderSet();document.querySelector("#ss").hidden=false});
   const tick=page.locator("#ss #sb .tick-settings-row");
   const order=await tick.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>[...n.classList].find(c=>c.startsWith("setting-mini-")&&!["setting-mini","setting-mini-plain"].includes(c))));
   expect(order).toEqual(["setting-mini-type","setting-mini-size","setting-mini-animation","setting-mini-color","setting-mini-opacity"]);
   const tickSlots=await tick.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>({cls:[...n.classList],area:getComputedStyle(n).gridArea})));
   expect(await tick.locator(":scope > .setting-mini-type").getAttribute("data-slot")).toBe("a1");
   expect(await tick.locator(":scope > .setting-mini-color").getAttribute("data-slot")).toBe("b1");
   expect(await tick.locator(":scope > .setting-mini-size").getAttribute("data-slot")).toBe("a2");
   expect(await tick.locator(":scope > .setting-mini-animation").getAttribute("data-slot")).toBe("b2");
   expect(await tick.locator(":scope > .setting-mini-opacity").getAttribute("data-slot")).toBe("a3");
  }
  for(const id of ["r-holdMain","r-holdSecond"]){
   await page.evaluate(()=>{setStack=["ui","pages","home:bar"];renderSet();document.querySelector("#ss").hidden=false});
   const row=page.locator("#ss #sb #"+id);
   await expect(row).toHaveCount(1);
   await row.locator(".setting-layer-toggle").click();
   const single=await row.locator(":scope > .setting-mini").evaluate(el=>{const r=el.getBoundingClientRect(),p=el.parentElement.getBoundingClientRect();return {x:r.x,width:r.width,parentX:p.x,parentWidth:p.width}});
   expect(single.x).toBeLessThan(single.parentX+single.parentWidth*.55);
   expect(single.width).toBeLessThan(single.parentWidth*.65);
  }
 }
 expect(errors).toEqual([]);
});


test("Header Arrows always exposes a working Font selector",async({page})=>{
 await page.goto("/Traku/index.html");
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});
  await page.evaluate(()=>{setStack=["ui","pages","home","home:header"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
  await page.locator("#r-ar .setting-layer-toggle").click();
  const font=page.locator('#ss #sb [data-inline-setting="ar:font"]');
  await expect(font).toHaveCount(1);
  await expect(font).toBeVisible();
  await font.click();
  await expect(page.locator('#ss #sb .font-preview')).toHaveCount(13);
  await expect(page.locator('#ss #sb [data-efc^="ar:"]')).toHaveCount(13);
  await expect(page.locator('#ss #sb [data-inline-panel="ar:font"]')).toBeVisible();
 }
});

test("Header Arrows exposes Font control and opens its font choices",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:header"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator("#r-ar .setting-layer-toggle").click();
 const arrows=page.locator('#ss #sb .setting-list-row').filter({has:page.locator('.setting-name .element-label-text',{hasText:"Arrows"})});
 await expect(arrows).toHaveCount(1);
 const font=arrows.locator(':scope > .setting-mini-font [data-inline-setting="ar:font"]');
 await expect(font).toBeVisible();
 await font.click();
 await expect(page.locator('#ss [data-efc^="ar:"]')).toHaveCount(13);
});


test("Uploaded fonts are selectable and available as offline app assets",async({page,request})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:header"];expandedSettingRow="r-ar";activeInlineSetting="ar:font";renderSet();document.querySelector("#ss").hidden=false});
 const names=["Digital Play St","Pixel Digivolve","digitalism","wwDigital","ARCADECLASSIC","ELEKTRA_"];
 const files=["Digital Play St.ttf","Pixel Digivolve.otf","digitalism.ttf","wwDigital.ttf","ARCADECLASSIC.TTF","ELEKTRA_.ttf"];
 await expect(page.locator("#ss #sb .font-preview")).toHaveCount(13);
 for(let n=0;n<names.length;n++){
  const option=page.locator("#ss #sb [data-efc]").filter({hasText:names[n]});
  await expect(option).toHaveCount(1);
  await option.click();
  await expect(option).toHaveAttribute("aria-pressed","true");
  const response=await request.get("/Traku/fonts/"+encodeURIComponent(files[n]));
  expect(response.ok(),files[n]+" must be served for offline precache").toBeTruthy();
 }
 const fonts=await page.evaluate(async names=>{
  const results=[];
  for(const name of names){const loaded=await document.fonts.load(`16px "${name}"`);results.push({name,count:loaded.length,checked:document.fonts.check(`16px "${name}"`)});}
  return results;
 },names);
 for(const font of fonts){expect(font.count,font.name+" must load from its local @font-face").toBeGreaterThan(0);expect(font.checked,font.name+" must be available to CSS").toBeTruthy();}
});


test("Header Month and Year font sizes can be adjusted from 7px to 40px",async({page})=>{
 await page.goto("/Traku/index.html");
 for(const [key,expectedDefault] of [["yr",15],["mo",20]]){
  await page.evaluate(k=>{setStack=["ui","pages","home","home:header","el:"+k+":size"];renderSet();document.querySelector("#ss").hidden=false},key);
  const size=page.locator('#ss #sb input[type="range"][data-z="'+key+'"]');
  await expect(size).toHaveAttribute("min","7");
  await expect(size).toHaveAttribute("max","40");
  await expect(size).toHaveValue(String(expectedDefault));
  await size.evaluate(el=>{el.value="40";el.dispatchEvent(new Event("input",{bubbles:true}))});
  await expect(size.locator("xpath=following-sibling::output")).toHaveText("40px");
  const applied=await page.evaluate(k=>getComputedStyle(document.documentElement).getPropertyValue("--s-"+k).trim(),key);
  expect(applied).toBe("40px");
 }
});

test("Font families are calibrated against Symtext across all 52 letters",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 const calibration=await page.evaluate(()=>({glyphCount:FONT_GLYPHS.length,scales:FONT_NORMALIZATION,metrics:Object.fromEntries(Object.entries(FONT_GLYPH_METRICS).map(([name,glyphs])=>[name,Object.keys(glyphs).length])),error:FONT_NORMALIZATION_ERROR}));
 expect(calibration.glyphCount).toBe(52);
 expect(calibration.error).toBeNull();
 expect(Object.keys(calibration.metrics)).toHaveLength(13);
 for(const count of Object.values(calibration.metrics))expect(count).toBe(52);
 expect(Object.keys(calibration.scales)).toHaveLength(13);
 expect(calibration.scales.Symtext).toBe(1);
 for(const scale of Object.values(calibration.scales))expect(Number.isFinite(scale)&&scale>0).toBeTruthy();
 const defaultMetrics=await page.evaluate(()=>{
  const scale=FONT_NORMALIZATION["Plus Jakarta Sans"]||1;
  return {size:parseFloat(getComputedStyle(document.querySelector(".yr")).fontSize),expected:15*scale};
 });
 expect(Math.abs(defaultMetrics.size-defaultMetrics.expected)).toBeLessThan(.15);
 await page.evaluate(()=>{S.ui.fonts.yr="Digital Play St";applyUI()});
 const selectedMetrics=await page.evaluate(()=>{
  const scale=FONT_NORMALIZATION["Digital Play St"]||1;
  return {size:parseFloat(getComputedStyle(document.querySelector(".yr")).fontSize),expected:15*scale};
 });
 expect(Math.abs(selectedMetrics.size-selectedMetrics.expected)).toBeLessThan(.15);
 for(const [path,key] of [[["ui","pages","home","home:table","el:nm:size"],"nm"],[["ui","pages","home","home:header","el:yr:size"],"yr"]]){
  await page.evaluate(p=>{setStack=p;renderSet();document.querySelector("#ss").hidden=false},path);
  const slider=page.locator('#ss #sb input[type="range"][data-z="'+key+'"]');
  await expect(slider).toHaveAttribute("min","7");
  await expect(slider).toHaveAttribute("max","40");
 }
});

test("Every font-controlled element across all Pages has its own Size subsetting",async({page})=>{
 await page.goto("/Traku/index.html");
 const pages=["home:header","home:table","home:bar","dash","journal","calendar","settings"],report=[];
 for(const path of pages){
  await page.evaluate(p=>{setStack=["ui","pages",p];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false},path);
  const rows=page.locator("#ss #sb .setting-list-row.has-subsettings"),count=await rows.count();
  for(let i=0;i<count;i++){
   const row=rows.nth(i),name=await row.locator(".element-label-text").innerText().catch(()=> "");
   if(!(await row.evaluate(el=>el.classList.contains("is-expanded"))))await row.locator(".setting-layer-toggle").click();
   const hasFont=await row.locator('[data-inline-setting$=":font"]').count();
   const hasSize=await row.locator('[data-inline-setting$=":size"]').count();
   if(hasFont)expect(hasSize,path+" / "+name+" must expose a separate Size subsetting").toBe(1);
  }
  const keys=await page.evaluate(()=>[...FONT_KEYS].filter(k=>EL.some(e=>e[0]===k&&e[2])));
  for(const key of keys){
   const sizeButton=page.locator('#ss #sb #r-'+key+' [data-inline-setting="'+key+':size"]');
   if(await sizeButton.count()){
    const sizeRow=page.locator("#ss #sb #r-"+key);
    if(!(await sizeRow.evaluate(el=>el.classList.contains("is-expanded"))))await sizeRow.locator(".setting-layer-toggle").click();
    await sizeButton.click();
    const slider=page.locator('#ss #sb #r-'+key+' .setting-inline-panel input[type="range"][data-z="'+key+'"]');
    await expect(slider,path+" / "+key).toHaveAttribute("min",key==="expandArrow"?"8":"7");
    await expect(slider,path+" / "+key).toHaveAttribute("max",key==="expandArrow"?"32":"40");
   }
  }
  report.push(path);
 }
 expect(report).toEqual(pages);
});

test("Font normalization remains isolated between separate elements",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForFunction(()=>FONT_NORMALIZATION_PROMISE===true);
 await page.evaluate(()=>{
  S.ui.fonts.jdate="Symtext";
  S.ui.fonts.jhint="ARCADECLASSIC";
  S.ui.fonts.rl="Symtext";
  applyUI();
 });
 const actual=await page.evaluate(()=>({
  journalDate:getComputedStyle(document.querySelector("#journalDate")).fontFamily,
  journalHint:getComputedStyle(document.querySelector("#journalSwipeHint")).fontFamily,
  rowLabel:getComputedStyle(document.querySelector(".tl")).fontFamily
 }));
 expect(actual.journalDate).toContain("Symtext");
 expect(actual.journalHint).toContain("ARCADECLASSIC");
 expect(actual.rowLabel).toContain("Symtext");
});


test("Add Habit uses Item Names and Grid Line appearance, then proceeds to category selection",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.sz=S.ui.sz||{};S.ui.fonts=S.ui.fonts||{};
  S.ui.col.nm="#ff0000";S.ui.sz.nm=18;S.ui.fonts.nm="IBM Plex Mono";S.ui.col.ln="#00ff00";
  S.cats=[{id:"catA",n:"Work",col:"#123456",subs:[]}];
  applyUI();openSheet(null);
 });
 await expect(page.locator("#shT")).toHaveText("New Habit");
 await expect(page.locator("#cp")).toBeHidden();
 await expect(page.locator("#cl")).toBeHidden();
 await expect(page.locator("#sv")).toHaveText(">Proceed<");
 const heading=await page.locator("#shT").evaluate(el=>({font:getComputedStyle(el).fontFamily,color:getComputedStyle(el).color,size:getComputedStyle(el).fontSize}));
 expect(heading.font).toContain("IBM Plex Mono");
 expect(heading.color).toBe("rgb(255, 0, 0)");
 const expectedHeadingSize=await page.evaluate(()=>18*(FONT_NORMALIZATION["IBM Plex Mono"]||1));
 expect(Math.abs(parseFloat(heading.size)-expectedHeadingSize)).toBeLessThan(.15);
 const input=await page.locator("#in").evaluate(el=>{const s=getComputedStyle(el);return {border:s.borderTopStyle,width:s.borderTopWidth,color:s.borderTopColor,radius:s.borderRadius,shadow:s.boxShadow}});
 expect(input).toEqual({border:"solid",width:"1px",color:"rgb(0, 255, 0)",radius:"8px",shadow:"none"});
 await page.locator("#in").fill("Read");
 expect(await page.locator("#in").inputValue()).toBe("Read");
 await page.locator("#sv").click();
 await expect(page.locator("#catPrompt .category-chooser")).toBeVisible();
 await expect(page.locator("#catPromptChoices [data-assign-cat]")).toHaveCount(1);
 await expect(page.locator("#catPrompt .category-chooser h2")).toHaveText("Choose Category");
 await expect(page.locator("#catPromptChoices .category-choice .setting-color-preview")).toBeVisible();
 const sheetBox=await page.locator("#catPrompt .category-chooser").boundingBox();
 const settingsRadius=await page.locator("#ss .sheet").evaluate(el=>getComputedStyle(el).borderRadius);
 expect(sheetBox.y).toBeGreaterThanOrEqual(0.40*page.viewportSize().height);
 expect(await page.locator("#catPrompt .category-chooser").evaluate(el=>getComputedStyle(el).borderRadius)).toBe(settingsRadius);
 await page.locator("[data-cat-add-toggle]").click();
 await expect(page.locator("#catPromptInput")).toBeVisible();
 await expect(page.locator("#catPromptAdd")).toHaveText("S");
 await expect(page.locator("#catPromptAddCancel")).toHaveText("X");
 await expect(page.locator("#catPromptSettings")).toHaveCount(0);
 await expect(page.locator("#catPromptSave")).toBeVisible();
 await expect(page.locator("#catPromptCancel")).toBeVisible();
 await page.locator("#catPromptChoices [data-assign-cat]").click();
 await page.locator("#catPromptSave").click();
 await expect(page.locator("#sh")).toBeHidden();
 await page.evaluate(()=>{setStack=["ui","pages"];renderSet();document.querySelector("#ss").hidden=false});
 await expect(page.locator('#ss [data-go="cats"]')).toBeVisible();
 await page.locator('#ss [data-go="cats"]').click();
 const category=page.locator("#ss #sb #cat-row-catA");
 await expect(category).toBeVisible();
 await category.locator("[data-cat-toggle]").click();
 await category.locator("[data-cat-action=\"color\"]").click();
 await page.locator("#ss #sb #r-cat_catA [data-sw]").click();
 await expect(page.locator("#ss #sb #pkCC")).toBeVisible();
 const saved=await page.evaluate(()=>S.habits.map(h=>({name:h.n,cat:h.cat})));
 expect(saved).toEqual([{name:"Read",cat:"catA"}]);
});
