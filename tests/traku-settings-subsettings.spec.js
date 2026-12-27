const {test,expect}=require("@playwright/test");

test("Every subsetting row expands consistently and opens Color inline at full width",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 const sections=["home:header","home:table","home:bar","dash","journal","calendar","calendar:tag","settings"];
 for(const section of sections){
  await page.evaluate(s=>{setStack=[s];renderSet();document.querySelector("#ss").hidden=false},section);
  const rows=page.locator("#ss #sb .setting-list-row.has-subsettings");
  for(let i=0;i<await rows.count();i++){
   const row=rows.nth(i),toggle=row.locator(":scope > .setting-layer-toggle"),arrow=row.locator(".element-label-arrow");
   await toggle.click();
   await expect(toggle).toHaveAttribute("aria-expanded","true");
   await expect(row.locator(":scope > .setting-mini").first()).toBeVisible();
   const rotated=await arrow.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.abs(m.a)<.01&&Math.abs(m.b-1)<.01});
   expect(rotated,section+" row "+i+" arrow should rotate 90 degrees").toBeTruthy();
   const color=row.locator(':scope > .setting-mini [data-sw]');
   if(await color.count()){
    const stackBefore=await page.evaluate(()=>setStack.join("|"));
    await color.first().click();
    const picker=row.locator(":scope > #pk");
    await expect(picker).toBeVisible();
    const geometry=await picker.evaluate(el=>({width:el.getBoundingClientRect().width,gridColumn:getComputedStyle(el).gridColumn,container:el.parentElement.getBoundingClientRect().width}));
    expect(geometry.gridColumn).toContain("1 / -1");
    expect(geometry.width).toBeGreaterThan(geometry.container*.85);
    expect(await page.evaluate(()=>setStack.join("|"))).toBe(stackBefore);
    await toggle.click();
    await expect(picker).toHaveCount(0);
    await expect(toggle).toHaveAttribute("aria-expanded","false");
   }else{
    await toggle.click();
    await expect(toggle).toHaveAttribute("aria-expanded","false");
   }
   const unrotated=await arrow.evaluate(el=>{const m=new DOMMatrixReadOnly(getComputedStyle(el).transform);return Math.abs(m.a-1)<.01&&Math.abs(m.b)<.01});
   expect(unrotated,section+" row "+i+" arrow should return to 0 degrees").toBeTruthy();
  }
 }
});
