const {test,expect}=require("@playwright/test");
test("Home appearance settings use two-column subsettings tables",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false});
 const row=key=>page.locator('#ss .setting-list-row').filter({has:page.locator('.element-label-text', {hasText:key})}).first();
 const tableKeys=["nm","dt","wd","cn","tw","ts","wk","rl"];
 for(const key of tableKeys){
  const r=page.locator('#ss .setting-list-row.has-size-row').filter({has:page.locator('[data-go="el:'+key+':size"]')});
  await expect(r).toHaveCount(1);
  await expect(r.locator('.setting-name')).toBeVisible();
  for(const control of ["font","color","size","opacity"]){
   const group=r.locator('.setting-mini-'+control);
   await expect(group).toBeVisible();
   await expect(group.locator(".setting-copy")).toHaveCount(3);
  }
  const areas=await r.evaluate(el=>getComputedStyle(el).gridTemplateAreas);
  expect(areas).toContain('"font size"');
  expect(areas).toContain('"color opacity"');
  await r.locator('[data-go="el:'+key+':size"]').click();
  const slider=page.locator('#ss input[data-z="'+key+'"]');
  await expect(slider).toHaveAttribute("min","3");
  await expect(slider).toHaveAttribute("max","15");
  await page.locator('#ss [data-bk]').first().click();
 }
 const tick=page.locator('#ss .tick-settings-row');
 await expect(tick.locator('.setting-mini-type')).toBeVisible();
 await expect(tick.locator('.setting-mini-color')).toBeVisible();
 await expect(tick.locator('.setting-mini-size')).toBeVisible();
 await expect(tick.locator('.setting-mini-opacity')).toBeVisible();
 await expect(tick.locator('.setting-mini-animation')).toBeVisible();
 for(const control of ["color","size","opacity"]) await expect(tick.locator('.setting-mini-'+control+' .setting-copy')).toHaveCount(3);
 const tickAreas=await tick.evaluate(el=>getComputedStyle(el).gridTemplateAreas);
 expect(tickAreas).toContain('"type size"');
 expect(tickAreas).toContain('"animation color"');
 expect(tickAreas).toContain('"opacity ."');
 await expect(tick.locator(".setting-mini-type .setting-copy")).toHaveCount(0);
 await expect(tick.locator(".setting-mini-animation .setting-copy")).toHaveCount(0);
 await tick.locator('[data-go="el:tk:size"]').click();
 await expect(page.locator('#ss input[data-z="tk"]')).toHaveAttribute("min","6");
 await expect(page.locator('#ss input[data-z="tk"]')).toHaveAttribute("max","26");
 await page.locator('#ss [data-bk]').first().click();
 await page.locator('#ss [data-go="tick:type"]').click();
 await expect(page.locator("#ss .tick-shapes button")).toHaveCount(5);
 await page.locator('#ss [data-bk]').first().click();
 await page.evaluate(()=>{setStack=["ui","pages","home","home:header"];renderSet()});
 for(const key of ["app","yr","mo","ar","hcf"]){
  await page.locator('#ss [data-go="el:'+key+':size"]').click();
  const slider=page.locator('#ss input[data-z="'+key+'"]');
  await expect(slider).toHaveAttribute("min","10");
  await expect(slider).toHaveAttribute("max","20");
  await page.locator('#ss [data-bk]').first().click();
 }
 await expect(page.locator('#ss [data-go="el:hd:color"]')).toBeVisible();
 expect(errors).toEqual([]);
});
