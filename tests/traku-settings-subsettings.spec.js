const {test,expect}=require("@playwright/test");

test("Every settings item has one exclusive row and inline subsettings",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  const sections=["home:header","home:table","home:bar","dash","dash:cards","dash:graph","dash:list","journal","calendar","calendar:tag","settings"];
  let rowsChecked=0,controlsChecked=0;
  const assert=(ok,msg)=>{if(!ok)throw new Error(msg)};
  const rowById=id=>document.getElementById(id);
  const openers=row=>[...row.querySelectorAll(':scope > .setting-mini .setting-open[data-inline-setting],:scope > .setting-mini .setting-open[data-sw]')].map(b=>b.dataset.inlineSetting?{inline:b.dataset.inlineSetting}:{sw:b.dataset.sw});
  const clickOpener=(id,spec)=>{
   const row=rowById(id);
   const button=[...row.querySelectorAll(':scope > .setting-mini .setting-open[data-inline-setting],:scope > .setting-mini .setting-open[data-sw]')].find(b=>spec.inline?b.dataset.inlineSetting===spec.inline:b.dataset.sw===spec.sw);
   assert(!!button,"Missing subsetting "+id+" / "+JSON.stringify(spec));button.click();
  };
  const checkPanel=(id,spec)=>{
   const row=rowById(id),panel=row.querySelector(":scope > .setting-inline-panel"),picker=row.querySelector(":scope > #pk");
   if(spec.sw){
    assert(!!picker,"Color picker missing: "+id);
    assert(!panel,"Inline panel must close before Color picker: "+id);
    assert(getComputedStyle(picker).alignSelf==="stretch","Color picker not stretched full width: "+id);
    const pickerWidth=picker.getBoundingClientRect().width,rowWidth=row.getBoundingClientRect().width;
    assert(pickerWidth>rowWidth*.85,"Color picker width too narrow: "+id+" ("+pickerWidth+" / "+rowWidth+", rowClass="+row.className+", display="+getComputedStyle(picker).display+", align="+getComputedStyle(picker).alignSelf+", minWidth="+getComputedStyle(picker).minWidth+")");
   }else{
    assert(!!panel,"Inline panel missing: "+id+" / "+spec.inline);
    assert(panel.dataset.inlinePanel===spec.inline,"Wrong inline panel: "+id+" / "+spec.inline);
    assert(!picker,"Color picker must close before inline panel: "+id);
    assert(getComputedStyle(panel).alignSelf==="stretch","Inline panel not stretched full width: "+id+" / "+spec.inline);
    assert(panel.getBoundingClientRect().width>row.getBoundingClientRect().width*.85,"Inline panel width too narrow: "+id+" / "+spec.inline);
    if(spec.inline.endsWith(":font"))assert(panel.querySelectorAll(".font-preview").length>5,"Font options missing: "+id);
    if(spec.inline==="tk:shape")assert(panel.querySelectorAll("[data-ts]").length===5,"Tick Type choices changed");
    if(spec.inline==="tk:animation")assert(panel.querySelectorAll("[data-tick-animation]").length===2,"Tick Animation choices changed");
    if(spec.inline.endsWith(":size")||spec.inline.endsWith(":opacity"))assert(!!panel.querySelector('input[type="range"]'),"Slider missing: "+id+" / "+spec.inline);
   }
  };
  for(const section of sections){
   setStack=[section];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false;
   const ids=[...document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings")].map(row=>row.id);
   for(let i=0;i<ids.length;i++){
    const id=ids[i];let row=rowById(id);
    row.querySelector(".setting-layer-toggle").click();row=rowById(id);
    assert(row.classList.contains("is-expanded"),"Row did not expand: "+section+" / "+id);
    assert(row.querySelector(".setting-layer-toggle").getAttribute("aria-expanded")==="true","aria-expanded not true: "+id);
    assert(document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings.is-expanded").length===1,"More than one row expanded: "+section);
    const arrow=row.querySelector(".element-label-arrow"),m=new DOMMatrixReadOnly(getComputedStyle(arrow).transform);
    assert(Math.abs(m.a)<.02&&Math.abs(m.b-1)<.02,"Arrow did not rotate 90 degrees: "+id);
    const specs=openers(row),stackBefore=setStack.join("|");
    for(let j=0;j<specs.length;j++){
     clickOpener(id,specs[j]);checkPanel(id,specs[j]);controlsChecked++;
     assert(setStack.join("|")===stackBefore,"Subsetting opened another page: "+id);
     if(specs.length>1){
      const other=specs[(j+1)%specs.length];clickOpener(id,other);checkPanel(id,other);
     }
     rowById(id).querySelector(".setting-layer-toggle").click();row=rowById(id);
     assert(!row.classList.contains("is-expanded"),"Row did not collapse: "+id);
     assert(!row.querySelector(".setting-inline-panel")&&!row.querySelector("#pk"),"Panel remained after collapse: "+id);
    }
    if(ids.length>i+1){
     if(!rowById(id).classList.contains("is-expanded"))rowById(id).querySelector(".setting-layer-toggle").click();
     const nextId=ids[i+1];rowById(nextId).querySelector(".setting-layer-toggle").click();
     assert(!rowById(id).classList.contains("is-expanded"),"Previous row stayed open: "+id);
     assert(rowById(nextId).classList.contains("is-expanded"),"Next row failed to open: "+nextId);
     assert(document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings.is-expanded").length===1,"Exclusive row rule failed: "+section);
     expandedSettingRow=null;activeInlineSetting=null;renderSet();
    }else if(rowById(id).classList.contains("is-expanded"))rowById(id).querySelector(".setting-layer-toggle").click();
    rowsChecked++;
   }
  }
  return {rowsChecked,controlsChecked,sections:sections.length};
 });
 expect(result.rowsChecked).toBeGreaterThan(20);expect(result.controlsChecked).toBeGreaterThan(30);
 expect(result.sections).toBe(11);expect(errors).toEqual([]);
});

test("Tick subsettings retain all original Shape and Animation choices",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-tk");await row.locator(".setting-layer-toggle").click();
 await row.locator('[data-inline-setting="tk:shape"]').click();await expect(row.locator(".tick-shapes [data-ts]")).toHaveCount(5);
 await row.locator('[data-ts="square"]').click();await expect.poll(()=>page.evaluate(()=>S.ui.tick)).toBe("square");
 await row.locator('[data-inline-setting="tk:animation"]').click();await expect(row.locator(".tick-animation-options [data-tick-animation]")).toHaveCount(2);
 await row.locator('[data-tick-animation="light"]').click();await expect.poll(()=>page.evaluate(()=>S.ui.tickAnimation)).toBe("light");
});


test("Color subsettings open HSBC directly and keep copy/paste only beside CC",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-bg");
 await row.locator(".setting-layer-toggle").click();
 await row.locator('.setting-mini-color [data-sw="bg"]').click();
 await expect(row.locator("#pk .hue")).toBeVisible();
 await expect(row.locator("#pk .sat")).toBeVisible();
 await expect(row.locator("#pk .bri")).toBeVisible();
 await expect(row.locator("#pk .pk-cc")).toBeVisible();
 await expect(row.locator("#pk .pk-cc input")).toHaveAttribute("placeholder","#000000");
 await expect(row.locator("#pk .pk-cc [data-pkcopy],#pk .pk-cc [data-pkpaste]")).toHaveCount(0);
 await expect(row.locator("#pk .pk-actions [data-pkcopy],#pk .pk-actions [data-pkpaste],#pk .pk-actions [data-pkundo],#pk .pk-actions [data-pkredo]")).toHaveCount(4);
 await expect(row.locator('.setting-mini-color [data-cp]')).toBeVisible();
 await expect(row.locator('.setting-mini-color [data-ps]')).toBeVisible();
 await expect(row.locator('.setting-mini-color .setting-reset')).toBeVisible();
 await expect(row.locator("#pk .pk-actions [data-pkcopy],#pk .pk-actions [data-pkpaste],#pk .pk-actions [data-pkundo],#pk .pk-actions [data-pkredo]")).toHaveCount(4);
 const category=await page.evaluate(()=>{S.cats=S.cats&&S.cats.length?S.cats:[{id:"testcat",n:"Test",col:"#123456",subs:[]}];categoryExpandedId=S.cats[0].id;categoryActiveSetting=null;setStack=["cats"];renderSet();return S.cats[0].id});
 const catRow=page.locator("#cat-row-"+category);
 await catRow.locator('[data-cat-action="color"]').click();
 await expect(catRow.locator("#pk .hue")).toBeVisible();
 await expect(catRow.locator(".category-color-row .swb")).toHaveCount(0);
 await expect(catRow.locator('.category-color-row [data-cp],.category-color-row [data-ps]')).toHaveCount(0);
 await expect(catRow.locator("#pk .pk-cc [data-pkcopy],#pk .pk-cc [data-pkpaste]")).toHaveCount(0);
 await expect(catRow.locator("#pk .pk-actions [data-pkcopy],#pk .pk-actions [data-pkpaste],#pk .pk-actions [data-pkundo],#pk .pk-actions [data-pkredo]")).toHaveCount(4);
 await expect(catRow.locator(".category-color-row")).toBeVisible();
});


test("Global Bullet Point controls both expandable and non-expandable settings arrows live",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["settings"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false;S.ui.sz.sbt=23;applyUI()});
 const bullet=page.locator("#r-sbt");
 await expect(bullet).toBeVisible();
 await expect(bullet.locator(".setting-name .element-label-arrow")).toHaveCSS("font-size","23px");
 const values=await page.evaluate(()=>{
  const expandable=getComputedStyle(document.querySelector("#r-sbt .element-label-arrow")).fontSize;
  const label=document.querySelector("#r-sbt .setting-name .element-label-text").textContent;
  setStack=["pages"];renderSet();document.querySelector("#ss").hidden=false;
  const nav=document.querySelector("#ss #sb .nl .nr:not(.lr)");
  const normal=getComputedStyle(nav,"::before").fontSize;
  return {expandable,normal,label};
 });
 expect(values.label).toBe("Bullet Point");
 expect(parseFloat(values.expandable)).toBeCloseTo(23,0);
 expect(parseFloat(values.normal)).toBeCloseTo(23,0);
});

test("Symbol settings expose expandable General, Action and Table CFSO groups",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","settings"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const expected=[["symbolGeneral","General"],["actionSymbol","Action"],["tableSymbols","Table"]];
 await expect(page.locator("#ss #sb .element-label-text")).toHaveText(["Background","Pages Label","Default Item","Selected Item","Section Titles","Bullet Point","Dividers","Placeholder Text","General","Action","Table"]);
 for(const [key,name] of expected){
  const row=page.locator("#r-"+key);
  await expect(row.locator(".element-label-text")).toHaveText(name);
  await row.locator(".setting-layer-toggle").click();
  await expect(row.locator('[data-inline-setting="'+key+':font"]')).toBeVisible();
  await expect(row.locator('[data-inline-setting="'+key+':size"]')).toBeVisible();
  if(key==="actionSymbol"){
   await expect(row.locator('[data-sw="actionLight"]')).toBeVisible();
   await expect(row.locator('[data-sw="actionDark"]')).toBeVisible();
   await expect(row.locator(".setting-mini-contrast")).toHaveCount(2);
  }else await expect(row.locator('[data-sw="'+key+'"]')).toBeVisible();
  await expect(row.locator('[data-inline-setting="'+key+':opacity"]')).toBeVisible();
 }
 const result=await page.evaluate(()=>{
  S.ui.col.actionDark="#123456";
  S.ui.col.actionLight="#abcdef";
  S.ui.col.tableSymbols="#654321";
  S.ui.sz.tableSymbols=24;
  S.ui.opacity.tableSymbols=55;
  applyUI();
  const darkBg=document.createElement("div");darkBg.style.background="#000000";const lightIcon=document.createElement("span");lightIcon.className="add-icon";darkBg.append(lightIcon);document.body.append(darkBg);
  const lightBg=document.createElement("div");lightBg.style.background="#ffffff";const darkIcon=document.createElement("span");darkIcon.className="add-icon";lightBg.append(darkIcon);document.body.append(lightBg);syncActionSymbolContrast();
  const lightOnDark=lightIcon.style.getPropertyValue("--action-symbol-color"),darkOnLight=darkIcon.style.getPropertyValue("--action-symbol-color");darkBg.remove();lightBg.remove();
  const journal=document.querySelector("#v .jcell.blank .table-journal-icon");
  return {lightOnDark,darkOnLight,tableSize:journal?getComputedStyle(journal).width:"",tableColor:getComputedStyle(document.documentElement).getPropertyValue("--c-tableSymbols").trim()};
 });
 expect(result.lightOnDark).toBe("#abcdef");
 expect(result.darkOnLight).toBe("#123456");
 expect(result.tableSize).toBe("24px");
 expect(result.tableColor).toContain("#654321");
});

test("All visible subsettings follow the global Color, Font, Size, Opacity, Thickness, Shape, Animation order",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  const sections=["home:header","home:table","home:bar","dash","dash:cards","dash:graph","dash:list","journal","calendar","calendar:tag","settings"];
  const order=["Color","Font","Size","Opacity","Thickness","Shape","Animation"];
  const violations=[];
  for(const section of sections){
   setStack=[section];expandedSettingRow=null;activeInlineSetting=null;renderSet();
   for(const row of document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings")){
    const labels=[...row.querySelectorAll(":scope > .setting-mini")].map(group=>{
     const button=group.querySelector(".setting-open");
     return button?.getAttribute("aria-label")||"";
    }).filter(label=>order.includes(label));
    const positions=labels.map(label=>order.indexOf(label));
    if(positions.some((value,index)=>index>0&&value<positions[index-1]))violations.push({section,row:row.id,labels});
   }
  }
  setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();
  const tick=document.querySelector("#r-tk");
  const tickOrder=[...tick.querySelectorAll(":scope > .setting-mini")].map(group=>group.querySelector(".setting-open")?.getAttribute("aria-label")).filter(label=>order.includes(label));
  const line=document.querySelector("#r-ln");
  const lineOrder=line?[...line.querySelectorAll(":scope > .setting-mini")].map(group=>group.querySelector(".setting-open")?.getAttribute("aria-label")).filter(label=>order.includes(label)):[];
  return {violations,tickOrder,lineOrder};
 });
 expect(result.violations).toEqual([]);
 expect(result.tickOrder).toEqual(["Color","Size","Opacity","Shape","Animation"]);
 expect(result.lineOrder).toEqual(["Color","Opacity","Thickness"]);
});

test("Subsetting groups stay collapsed until their parent is selected and labels open their editor",async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-tk");
 await expect(row).not.toHaveClass(/is-expanded/);
 await expect(row.locator(":scope > .setting-mini").first()).toBeHidden();
 await row.locator(".setting-layer-toggle").click();
 await expect(row.locator(":scope > .setting-mini")).toHaveCount(6);
 for(const area of ["shape","animation","sound"]){const group=row.locator(".setting-mini-"+area);await expect(group.locator(".setting-copy")).toHaveCount(5);await expect(group.locator(".setting-mini-label")).toBeVisible()}
 await expect(row.locator(".setting-inline-panel")).toHaveCount(0);
 await row.locator(".setting-mini-animation .setting-mini-label").click();
 await expect(row.locator(".tick-animation-options [data-tick-animation]")).toHaveCount(2);
 await row.locator(".setting-layer-toggle").click();
 await expect(row.locator(":scope > .setting-mini").first()).toBeHidden();
});

