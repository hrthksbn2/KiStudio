const {test,expect}=require("@playwright/test");

test("Every UI Pages subsetting uses the same mobile table layout",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 const pages=["home:header","home:table","home:bar","dash","journal","calendar","settings"];
 for(const width of [390,320]){
  await page.setViewportSize({width,height:844});
  for(const path of pages){
   await page.evaluate(p=>{setStack=["ui","pages",p];renderSet();document.querySelector("#ss").hidden=false},path);
   const rows=page.locator("#ss #sb .setting-list-row.has-subsettings");
   const count=await rows.count();
   expect(count, path+" should render subsetting rows").toBeGreaterThan(0);
   for(let i=0;i<count;i++){
    const row=rows.nth(i);
    await expect(row.locator(".setting-name")).toBeVisible();
    const rowLayout=await row.evaluate(el=>{
     const s=getComputedStyle(el),n=el.querySelector(".setting-name"),r=el.getBoundingClientRect();
     return {display:s.display,columns:s.gridTemplateColumns,nameStart:getComputedStyle(n).gridColumnStart,nameEnd:getComputedStyle(n).gridColumnEnd,width:r.width,scrollWidth:el.scrollWidth,clientWidth:el.clientWidth};
    });
    expect(rowLayout.display,path+" row "+i).toBe("grid");
    expect(rowLayout.columns.trim().split(/\s+/).length,path+" row "+i+" should have two columns: "+rowLayout.columns).toBe(2);
    expect(rowLayout.nameStart).toBe("1");
    expect(rowLayout.nameEnd).toBe("-1");
    expect(rowLayout.scrollWidth,path+" row "+i+" horizontal overflow").toBeLessThanOrEqual(rowLayout.clientWidth+1);
    const groups=row.locator(".setting-mini");
    const groupCount=await groups.count();
    expect(groupCount,path+" row "+i+" subsetting count").toBeGreaterThanOrEqual(1);
    const isTick=await row.evaluate(el=>el.classList.contains("tick-settings-row"));
    const hasFont=await row.locator(".setting-mini-font").count()>0;
    const hasSize=await row.evaluate(el=>el.classList.contains("has-size-row"));
    if(!hasFont&&!isTick&&!hasSize){
     expect(groupCount,path+" no-font row "+i+" should have 1 or 2 subsettings").toBeLessThanOrEqual(2);
     const cells=await groups.evaluateAll(nodes=>nodes.map(el=>{const r=el.getBoundingClientRect(),s=getComputedStyle(el);return {x:r.x,y:r.y,width:r.width,start:s.gridColumnStart,end:s.gridColumnEnd}}));
     if(groupCount===1){
      expect(cells[0].start,path+" no-font row "+i+" single group should span first column").toBe("1");
      expect(cells[0].end,path+" no-font row "+i+" single group should span table").toBe("-1");
     }else{
      expect(Math.abs(cells[0].y-cells[1].y),path+" no-font row "+i+" groups should share a row").toBeLessThanOrEqual(1);
      expect(cells[1].x,path+" no-font row "+i+" second group should be right column").toBeGreaterThan(cells[0].x);
      expect(Math.abs(cells[0].width-cells[1].width),path+" no-font row "+i+" columns should be equal").toBeLessThanOrEqual(1);
     }
    }
    if(hasSize){
     if(hasFont){
      console.log("GRID_DEBUG",JSON.stringify(await row.evaluate(el=>({row:{width:el.getBoundingClientRect().width,columns:getComputedStyle(el).gridTemplateColumns,rows:getComputedStyle(el).gridTemplateRows,align:getComputedStyle(el).alignItems},items:[...el.querySelectorAll(":scope > .setting-mini")].map(n=>{const r=n.getBoundingClientRect(),s=getComputedStyle(n);return {classes:n.className,x:r.x,y:r.y,w:r.width,h:r.height,col:[s.gridColumnStart,s.gridColumnEnd],row:[s.gridRowStart,s.gridRowEnd],align:s.alignSelf,margin:s.margin,display:s.display}})}))));

      const boxes={};for(const cls of ["font","size","color","opacity"]){boxes[cls]=await row.locator(".setting-mini-"+cls).boundingBox();}
      expect(Math.abs(boxes.font.y-boxes.size.y),path+" size row font/size alignment").toBeLessThanOrEqual(1);
      expect(boxes.size.x).toBeGreaterThan(boxes.font.x);
      expect(Math.abs(boxes.color.y-boxes.opacity.y),path+" size row color/opacity alignment").toBeLessThanOrEqual(1);
      expect(boxes.opacity.x).toBeGreaterThan(boxes.color.x);
      expect(boxes.color.y).toBeGreaterThan(boxes.font.y);
     }else{
      const color=await row.locator(".setting-mini-color").boundingBox();
      const size=await row.locator(".setting-mini-size").boundingBox();
      const opacity=await row.locator(".setting-mini-opacity").boundingBox();
      expect(Math.abs(color.y-size.y),path+" color/size alignment without Font").toBeLessThanOrEqual(1);
      expect(size.x).toBeGreaterThan(color.x);
      expect(opacity.y).toBeGreaterThan(color.y);
      const span=await row.locator(".setting-mini-opacity").evaluate(el=>({start:getComputedStyle(el).gridColumnStart,end:getComputedStyle(el).gridColumnEnd}));
      expect(span.start).toBe("1");expect(span.end).toBe("-1");
     }
    }
    if(await row.evaluate(el=>el.classList.contains("has-opacity-row"))){
     const font=await row.locator(".setting-mini-font").boundingBox();
     const color=await row.locator(".setting-mini-color").boundingBox();
     const opacity=await row.locator(".setting-mini-opacity").boundingBox();
     expect(Math.abs(font.y-color.y),path+" font/color alignment").toBeLessThanOrEqual(1);
     expect(color.x).toBeGreaterThan(font.x);
     expect(opacity.y).toBeGreaterThan(font.y);
    }
    const copyMetrics=await row.locator(".setting-copy").evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return [r.width,r.height,s.fontSize,s.borderTopWidth,s.borderTopStyle].join("|")}));
    expect(new Set(copyMetrics).size,path+" row "+i+" Copy/Paste/Reset controls should match").toBeLessThanOrEqual(1);
    for(let g=0;g<groupCount;g++){
     const group=groups.nth(g);
     const isPlain=await group.evaluate(el=>el.classList.contains("setting-mini-plain"));
     const columns=await group.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(" ").length);
     expect(columns,path+" row "+i+" group "+g).toBe(isPlain?1:4);
     const buttons=await group.locator(".setting-copy").count();
     expect(buttons,path+" row "+i+" group "+g).toBe(isPlain?0:3);
     const overflow=await group.evaluate(el=>el.scrollWidth-el.clientWidth);
     expect(overflow,path+" row "+i+" group "+g+" horizontal overflow").toBeLessThanOrEqual(1);
    }
   }
  }
  if(width===390){
   const weekend=page.locator('#ss #sb .setting-list-row.has-subsettings').filter({has:page.locator('.setting-name', {hasText:"Weekend Background"})});
   await expect(weekend).toHaveCount(1);
   await expect(weekend.locator('.setting-mini-font')).toHaveCount(0);
   await expect(weekend.locator('.setting-mini')).toHaveCount(2);
   const weekendCells=await weekend.locator(':scope > .setting-mini').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width}}));
   expect(Math.abs(weekendCells[0].y-weekendCells[1].y)).toBeLessThanOrEqual(1);
   expect(weekendCells[1].x).toBeGreaterThan(weekendCells[0].x);
   const tick=page.locator('#ss #sb .tick-settings-row');
   const tickOrder=await tick.locator(':scope > .setting-mini').evaluateAll(nodes=>nodes.map(n=>[...n.classList].find(c=>c.startsWith('setting-mini-')&&!['setting-mini','setting-mini-plain'].includes(c))));
   expect(tickOrder).toEqual(["setting-mini-type","setting-mini-size","setting-mini-animation","setting-mini-color","setting-mini-opacity"]);
   const tickBoxes={};for(const cls of ["type","size","animation","color","opacity"]){tickBoxes[cls]=await tick.locator(".setting-mini-"+cls).boundingBox();}
   expect(Math.abs(tickBoxes.type.y-tickBoxes.size.y)).toBeLessThanOrEqual(1);
   expect(tickBoxes.size.x).toBeGreaterThan(tickBoxes.type.x);
   expect(Math.abs(tickBoxes.animation.y-tickBoxes.color.y)).toBeLessThanOrEqual(1);
   expect(tickBoxes.color.x).toBeGreaterThan(tickBoxes.animation.x);
   expect(tickBoxes.opacity.y).toBeGreaterThan(tickBoxes.animation.y);
  }
  for(const path of ["popup:main","popup:secondary"]){
   await page.evaluate(p=>{setStack=["ui","pages","home","home:bar","popup",p];renderSet();document.querySelector("#ss").hidden=false},path);
   const row=page.locator("#ss #sb .setting-list-row.has-subsettings");
   await expect(row).toHaveCount(1);
   await expect(row.locator(".setting-mini-color .setting-copy")).toHaveCount(3);
   expect(await row.evaluate(el=>getComputedStyle(el).display)).toBe("grid");
  }
  const allCopyButtons=page.locator("#ss #sb .setting-copy");
  const allCopyMetrics=await allCopyButtons.evaluateAll(nodes=>nodes.map(el=>{const s=getComputedStyle(el),r=el.getBoundingClientRect();return [r.width,r.height,s.fontSize,s.borderTopWidth,s.borderTopStyle].join("|")}));
  expect(new Set(allCopyMetrics).size).toBeLessThanOrEqual(1);
 }
 expect(errors).toEqual([]);
});
