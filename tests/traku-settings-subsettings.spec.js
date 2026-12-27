const {test,expect}=require("@playwright/test");

test("Every settings item has one exclusive row and inline subsettings",async({page})=>{
 test.setTimeout(120000);
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 const sections=["home:header","home:table","home:bar","dash","dash:cards","dash:graph","dash:list","journal","calendar","calendar:tag","settings"];
 let auditedRows=0,auditedControls=0;
 for(const section of sections){
  await page.evaluate(s=>{setStack=[s];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false},section);
  const rows=page.locator("#ss #sb .setting-list-row.has-subsettings"),count=await rows.count();
  for(let i=0;i<count;i++){
   const row=rows.nth(i),id=await row.getAttribute("id"),toggle=row.locator(":scope > .setting-layer-toggle"),arrow=row.locator(".element-label-arrow");
   await toggle.click();await expect(row).toHaveClass(/is-expanded/);await expect(toggle).toHaveAttribute("aria-expanded","true");
   await expect(page.locator("#ss #sb .setting-list-row.has-subsettings.is-expanded")).toHaveCount(1);
   const rotated=await arrow.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.abs(m.a)<.01&&Math.abs(m.b-1)<.01});
   expect(rotated,section+" "+id+" arrow rotation").toBeTruthy();
   const openers=row.locator(':scope > .setting-mini .setting-open[data-inline-setting],:scope > .setting-mini .setting-open[data-sw]'),openerCount=await openers.count();
   for(let j=0;j<openerCount;j++){
    if(j>0){await toggle.click();}
    const opener=openers.nth(j),inline=await opener.getAttribute("data-inline-setting"),sw=await opener.getAttribute("data-sw"),stackBefore=await page.evaluate(()=>setStack.join("|"));
    await opener.click();
    if(sw!==null){
     const picker=row.locator(":scope > #pk");await expect(picker).toBeVisible();await expect(row.locator(":scope > .setting-inline-panel")).toHaveCount(0);
     const g=await picker.evaluate(el=>({w:el.getBoundingClientRect().width,c:el.parentElement.getBoundingClientRect().width,g:getComputedStyle(el).gridColumn}));
     expect(g.g).toContain("1 / -1");expect(g.w).toBeGreaterThan(g.c*.85);
    }else{
     const panel=row.locator(":scope > .setting-inline-panel");await expect(panel).toBeVisible();await expect(panel).toHaveAttribute("data-inline-panel",inline);await expect(row.locator(":scope > #pk")).toHaveCount(0);
     const g=await panel.evaluate(el=>({w:el.getBoundingClientRect().width,c:el.parentElement.getBoundingClientRect().width,g:getComputedStyle(el).gridColumn}));
     expect(g.g).toContain("1 / -1");expect(g.w).toBeGreaterThan(g.c*.85);
     if(inline.endsWith(":font"))expect(await panel.locator(".font-preview").count()).toBeGreaterThan(5);
     if(inline==="tk:type")await expect(panel.locator("[data-ts]")).toHaveCount(5);
     if(inline==="tk:animation")await expect(panel.locator("[data-tick-animation]")).toHaveCount(2);
     if(inline.endsWith(":size")||inline.endsWith(":opacity"))await expect(panel.locator('input[type="range"]').first()).toBeVisible();
    }
    expect(await page.evaluate(()=>setStack.join("|"))).toBe(stackBefore);auditedControls++;
    if(openerCount>1){
     const other=openers.nth((j+1)%openerCount),otherInline=await other.getAttribute("data-inline-setting"),otherSw=await other.getAttribute("data-sw");
     await other.click();
     if(otherSw!==null){await expect(row.locator(":scope > #pk")).toBeVisible();await expect(row.locator(":scope > .setting-inline-panel")).toHaveCount(0);}
     else{await expect(row.locator(":scope > .setting-inline-panel")).toHaveAttribute("data-inline-panel",otherInline);await expect(row.locator(":scope > #pk")).toHaveCount(0);}
    }
    await toggle.click();await expect(row).not.toHaveClass(/is-expanded/);await expect(row.locator(":scope > #pk")).toHaveCount(0);await expect(row.locator(":scope > .setting-inline-panel")).toHaveCount(0);
   }
   if(!openerCount){await toggle.click();await expect(row).not.toHaveClass(/is-expanded/);}
   if(i+1<count){const next=rows.nth(i+1),nt=next.locator(":scope > .setting-layer-toggle");await nt.click();await expect(next).toHaveClass(/is-expanded/);await expect(row).not.toHaveClass(/is-expanded/);await expect(page.locator("#ss #sb .setting-list-row.has-subsettings.is-expanded")).toHaveCount(1);await nt.click();}
   auditedRows++;
  }
 }
 expect(auditedRows).toBeGreaterThan(20);expect(auditedControls).toBeGreaterThan(30);expect(errors).toEqual([]);
});

test("Tick subsettings retain all original Type and Animation choices",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["home:table"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#r-tk");await row.locator(".setting-layer-toggle").click();
 await row.locator('[data-inline-setting="tk:type"]').click();await expect(row.locator(".tick-shapes [data-ts]")).toHaveCount(5);
 await row.locator('[data-ts="square"]').click();await expect.poll(()=>page.evaluate(()=>S.ui.tick)).toBe("square");
 await row.locator('[data-inline-setting="tk:animation"]').click();await expect(row.locator(".tick-animation-options [data-tick-animation]")).toHaveCount(2);
 await row.locator('[data-tick-animation="light"]').click();await expect.poll(()=>page.evaluate(()=>S.ui.tickAnimation)).toBe("light");
});
