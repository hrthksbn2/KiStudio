const {test,expect}=require("@playwright/test");

test("Every UI Pages subsetting uses one aligned list on mobile",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 const pages=["home:header","home:table","home:bar","dash","journal","calendar","settings"];
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});
  for(const path of pages){
   await page.evaluate(p=>{setStack=["ui","pages",p];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false},path);
   const rows=page.locator("#ss #sb .setting-list-row.has-subsettings");
   const count=await rows.count();expect(count,path+" should render subsetting rows").toBeGreaterThan(0);
   for(let i=0;i<count;i++){
    const row=rows.nth(i);await row.locator(".setting-layer-toggle").click();
    const layout=await row.evaluate(el=>{
     const name=el.querySelector(".setting-name"),label=name.querySelector(".element-label-text"),nr=name.getBoundingClientRect(),tr=label.getBoundingClientRect(),r=el.getBoundingClientRect();
     const groups=[...el.querySelectorAll(":scope > .setting-mini")].map(node=>{
      const g=node.getBoundingClientRect(),open=node.querySelector(".setting-open"),actions=[...node.querySelectorAll(".setting-copy")];
      return {x:g.x,y:g.y,width:g.width,height:g.height,labelX:open?.getBoundingClientRect().x??null,right:actions.at(-1)?.getBoundingClientRect().right??node.querySelector("[data-app-toggle]")?.getBoundingClientRect().right??null,isToggle:!!node.querySelector("[data-app-toggle]"),actionCount:actions.length,borders:actions.map(b=>getComputedStyle(b).borderTopWidth)};
     });
     return {display:getComputedStyle(el).display,direction:getComputedStyle(el).flexDirection,gap:getComputedStyle(el).rowGap,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth,nameBottom:nr.bottom,textX:tr.x,groups};
    });
    expect(layout.display,path+" row "+i).toBe("flex");
    expect(layout.direction,path+" row "+i).toBe("column");
    expect(layout.gap,path+" row "+i).toBe("10px");
    expect(layout.groups.length,path+" row "+i+" must contain subsettings").toBeGreaterThan(0);
    expect(layout.scrollWidth,path+" row "+i+" horizontal overflow").toBeLessThanOrEqual(layout.clientWidth+1);
    expect(layout.groups[0].y-layout.nameBottom,path+" row "+i+" first subsetting spacing").toBeCloseTo(10,0);
    for(let j=0;j<layout.groups.length;j++){
     const group=layout.groups[j];
     if(!group.isToggle)expect(Math.abs(group.labelX-(group.x+23)),path+" row "+i+" subsetting label inset").toBeLessThanOrEqual(1);
     if(j)expect(group.y-(layout.groups[j-1].y+layout.groups[j-1].height),path+" row "+i+" subsetting vertical spacing").toBeCloseTo(10,0);
     if(group.actionCount)expect(Math.abs(group.right-(group.x+group.width)),path+" row "+i+" action buttons right alignment").toBeLessThanOrEqual(1);
     for(const border of group.borders)expect(border).toBe("0px");
    }
   }
  }
 }
 expect(errors).toEqual([]);
});

test("Background and Tick subsettings keep their original controls in list order",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false});
 const background=page.locator("#ss #sb #r-bg");await background.locator(".setting-layer-toggle").click();
 await expect(background.locator(":scope > .setting-mini")).toHaveCount(1);
 await expect(background.locator(".setting-mini-color .setting-copy")).toHaveCount(3);
 const weekend=page.locator("#ss #sb .setting-list-row").filter({has:page.locator(".setting-name .element-label-text",{hasText:"Weekend Background"})});
 await expect(weekend).toHaveCount(1);await weekend.locator(".setting-layer-toggle").click();
 const weekendGroups=await weekend.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>({y:n.getBoundingClientRect().y,label:n.querySelector(".setting-open")?.textContent})));
 expect(weekendGroups).toHaveLength(2);expect(weekendGroups[0].y).toBeLessThan(weekendGroups[1].y);
 for(const label of ["Grid Line","Today Cell"]){
  const target=page.locator("#ss #sb .setting-list-row").filter({has:page.locator(".setting-name .element-label-text",{hasText:label})});
  await expect(target).toHaveCount(1);
  await expect(target.locator(":scope > .setting-mini-color")).toHaveCount(1);
  await expect(target.locator(":scope > .setting-mini-opacity")).toHaveCount(1);
 }
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false});
 const tick=page.locator("#ss #sb .tick-settings-row");await tick.locator(".setting-layer-toggle").click();
 const order=await tick.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>[...n.classList].find(c=>c.startsWith("setting-mini-")&&!["setting-mini","setting-mini-plain"].includes(c))));
 expect(order).toEqual(["setting-mini-type","setting-mini-size","setting-mini-animation","setting-mini-color","setting-mini-opacity"]);
 const positions=await tick.locator(":scope > .setting-mini").evaluateAll(nodes=>nodes.map(n=>n.getBoundingClientRect().y));
 for(let i=1;i<positions.length;i++)expect(positions[i]).toBeGreaterThan(positions[i-1]);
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


test("Saved Themes and Categories subsettings use the same aligned list",async({page})=>{
 await page.addInitScript(()=>localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}])));
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.cats=[{id:"catA",n:"Work",col:"#123456",subs:[]}];save();
  setStack=["ui","pages","cats"];renderSet();document.querySelector("#ss").hidden=false;
 });
 const category=page.locator("#cat-row-catA");await category.locator("[data-cat-toggle]").click();
 const catActions=category.locator(".category-subsetting-buttons");
 await expect(catActions.locator(".theme-action-text")).toHaveCount(3);
 const cat=await catActions.evaluate(el=>{const parent=el.parentElement.querySelector(".category-settings-name .element-label-text").getBoundingClientRect(),buttons=[...el.querySelectorAll(".theme-action-text")],first=buttons[0].getBoundingClientRect(),r=el.getBoundingClientRect();return {display:getComputedStyle(el).display,direction:getComputedStyle(el).flexDirection,gap:getComputedStyle(el).rowGap,padding:getComputedStyle(el).paddingLeft,labels:buttons.map(b=>getComputedStyle(b,"::before").content),leftOffset:first.x-parent.x,topGap:first.y-el.parentElement.querySelector(".category-settings-name").getBoundingClientRect().bottom,rightOffset:buttons.at(-1).getBoundingClientRect().right-r.right,vertical:buttons.slice(1).map((b,i)=>b.getBoundingClientRect().y-(buttons[i].getBoundingClientRect().bottom))}});
 expect(cat.display).toBe("flex");expect(cat.direction).toBe("column");expect(cat.gap).toBe("10px");expect(cat.padding).toBe("23px");
 expect(cat.labels).toEqual(['"Rename"','"Color"','"Delete"']);expect(Math.abs(cat.leftOffset)).toBeLessThanOrEqual(1);expect(cat.topGap).toBeCloseTo(10,0);expect(Math.abs(cat.rightOffset)).toBeLessThanOrEqual(1);cat.vertical.forEach(g=>expect(g).toBeCloseTo(10,0));
 await page.evaluate(()=>{setStack=["ui","themes"];themeSelectedId=null;renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('[data-tselect="keep-theme"]').click();
 const themeActions=page.locator('[data-theme-row="keep-theme"] .theme-actions');
 await expect(themeActions.locator(".theme-action-text")).toHaveCount(4);
 const theme=await themeActions.evaluate(el=>{const parent=el.parentElement.querySelector(".theme-select .theme-name").getBoundingClientRect(),buttons=[...el.querySelectorAll(".theme-action-text")],first=buttons[0].getBoundingClientRect(),r=el.getBoundingClientRect();return {display:getComputedStyle(el).display,direction:getComputedStyle(el).flexDirection,gap:getComputedStyle(el).rowGap,padding:getComputedStyle(el).paddingLeft,labels:buttons.map(b=>getComputedStyle(b,"::before").content),leftOffset:first.x-parent.x,topGap:first.y-el.parentElement.querySelector(".theme-select").getBoundingClientRect().bottom,rightOffset:buttons.at(-1).getBoundingClientRect().right-r.right,vertical:buttons.slice(1).map((b,i)=>b.getBoundingClientRect().y-(buttons[i].getBoundingClientRect().bottom))}});
 expect(theme.display).toBe("flex");expect(theme.direction).toBe("column");expect(theme.gap).toBe("10px");expect(theme.padding).toBe("19px");
 expect(theme.labels).toEqual(['"Apply"','"Overwrite"','"Rename"','"Delete"']);expect(Math.abs(theme.leftOffset)).toBeLessThanOrEqual(1);expect(theme.topGap).toBeCloseTo(10,0);expect(Math.abs(theme.rightOffset)).toBeLessThanOrEqual(1);theme.vertical.forEach(g=>expect(g).toBeCloseTo(10,0));
});
