const {test,expect}=require("@playwright/test");
test("Home appearance settings reflect requested controls",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false});
 const rows=page.locator("#ss .setting-list-row");
 await expect(rows.first()).toContainText("Tick");
 await expect(page.locator('#ss [data-go="tick:type"]')).toBeVisible();
 await expect(page.locator('#ss [data-go="tick:animation"]')).toBeVisible();
 await expect(page.locator('#ss [data-go="el:we:color"]')).toBeVisible();
 await expect(page.locator('#ss [data-go="el:we:opacity"]')).toBeVisible();
 await expect(page.locator('#ss [data-go="el:catlist:font"]')).toHaveCount(0);
 for(const key of ["nm","dt","wd","cn","tw","ts","wk","rl"]){
  await page.locator('#ss [data-go="el:'+key+'"]').click();
  await page.locator('#ss [data-go="el:'+key+':size"]').click();
  const slider=page.locator('#ss input[data-z="'+key+'"]');
  await expect(slider).toHaveAttribute("min","3");
  await expect(slider).toHaveAttribute("max","15");
  await page.locator('#ss [data-bk]').first().click();
  await page.locator('#ss [data-bk]').first().click();
 }
 await page.locator('#ss [data-go="tick:type"]').click();
 await expect(page.locator("#ss .tick-shapes button")).toHaveCount(5);
 await page.locator('#ss [data-bk]').first().click();
 await page.evaluate(()=>{setStack=["ui","pages","home","home:header"];renderSet()});
 for(const key of ["app","yr","mo","ar","hcf"]){
  await page.locator('#ss [data-go="el:'+key+'"]').click();
  await page.locator('#ss [data-go="el:'+key+':size"]').click();
  const slider=page.locator('#ss input[data-z="'+key+'"]');
  await expect(slider).toHaveAttribute("min","10");
  await expect(slider).toHaveAttribute("max","20");
  await page.locator('#ss [data-bk]').first().click();
  await page.locator('#ss [data-bk]').first().click();
 }
 await expect(page.locator('#ss [data-go="el:hd:color"]')).toBeVisible();
 expect(errors).toEqual([]);
});
