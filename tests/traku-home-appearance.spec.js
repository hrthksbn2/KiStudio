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
    expect(rowLayout.columns.match(/(?:minmax\\([^)]*\\)|[^\\s]+)/g)?.length,path+" row "+i+" should have two columns: "+rowLayout.columns).toBe(2);
    expect(rowLayout.nameStart).toBe("1");
    expect(rowLayout.nameEnd).toBe("-1");
    expect(rowLayout.scrollWidth,path+" row "+i+" horizontal overflow").toBeLessThanOrEqual(rowLayout.clientWidth+1);
    const groups=row.locator(".setting-mini");
    const groupCount=await groups.count();
    expect(groupCount,path+" row "+i+" subsetting count").toBeGreaterThanOrEqual(1);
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
  }
  for(const path of ["popup:main","popup:secondary"]){
   await page.evaluate(p=>{setStack=["ui","pages","home","home:bar","popup",p];renderSet();document.querySelector("#ss").hidden=false},path);
   const row=page.locator("#ss #sb .setting-list-row.has-subsettings");
   await expect(row).toHaveCount(1);
   await expect(row.locator(".setting-mini-color .setting-copy")).toHaveCount(3);
   expect(await row.evaluate(el=>getComputedStyle(el).display)).toBe("grid");
  }
 }
 expect(errors).toEqual([]);
});
