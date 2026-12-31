const {test,expect}=require("@playwright/test");

async function swipeCenter(page,dx){
 const button=page.locator("#ad"),box=await button.boundingBox();
 if(!box)throw new Error("Center navigation button has no visible bounds");
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.mouse.move(x+dx,y,{steps:4});
 await page.mouse.up();
}

test("Bottom Bar Navigation follows Default Item and Selected Item styling and Apply/Cancel",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:bar"];bottomNavigationDraft=null;renderSet();document.querySelector("#ss").hidden=false});
 const title=page.locator("#ss #sb .bottom-navigation-title");
 const popup=page.locator("#ss #sb [data-bottom-navigation-select=popup]");
 const swipe=page.locator("#ss #sb [data-bottom-navigation-select=swipe]");
 await expect(title).toBeVisible();
 await expect(popup).toBeVisible();
 await expect(swipe).toBeVisible();
 await expect(page.locator("#ss #sb [data-bottom-navigation-apply]")).toHaveCount(0);
 await popup.click();
 await expect(popup).toHaveAttribute("aria-pressed","true");
 await expect(page.locator("#ss #sb [data-bottom-navigation-apply] .traku-action-icon")).toHaveAttribute("data-icon","apply");
 await swipe.click();
 await expect(swipe).toHaveAttribute("aria-pressed","true");
 const selected=await swipe.evaluate(el=>getComputedStyle(el).color);
 const selectedToken=await page.evaluate(()=>getComputedStyle(document.documentElement).getPropertyValue("--c-selectedItem").trim());
 expect(selected).toBe(selectedToken||selected);
 await page.locator("#ss #sb [data-bottom-navigation-cancel]").click();
 await expect(page.locator("#ss #sb [data-bottom-navigation-apply]")).toHaveCount(0);
 expect(await page.evaluate(()=>S.ui.bottomBarNavigation||"popup")).toBe("popup");
 await page.locator("#ss #sb [data-bottom-navigation-select=swipe]").click();
 await page.locator("#ss #sb [data-bottom-navigation-apply]").click();
 expect(await page.evaluate(()=>S.ui.bottomBarNavigation)).toBe("swipe");
 await expect(page.locator("html")).toHaveClass(/swipe-navigation/);
 await expect(page.locator("#homeNav")).toBeHidden();
});

test("Swipe Navigation routes both directions, preserves center alignment and returns Home",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{S.ui.bottomBarNavigation="swipe";save();barUI()});
 const center=async()=>page.locator("#ad").boundingBox();
 await swipeCenter(page,80);
 await expect(page.locator("#dash")).toBeVisible();
 await expect(page.locator("#homeNav")).toBeVisible();
 let box=await center();
 expect(box.x+box.width/2).toBeCloseTo(195,0);
 await swipeCenter(page,80);
 await expect(page.locator("#ss")).toBeVisible();
 const sheet=await page.locator("#ss .sheet").boundingBox();
 expect(Math.abs(sheet.height-844*.5)).toBeLessThanOrEqual(2);
 await expect(page.locator(".bar")).toBeVisible();
 await swipeCenter(page,80);
 await expect(page.locator("#obar")).toBeVisible();
 await expect(page.locator(".bar")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#ss")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#dash")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#v")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#journalPage")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#cal")).toBeVisible();
 await swipeCenter(page,-80);
 await expect(page.locator("#achievement")).toBeVisible();
 await expect(page.locator("#homeNav")).toBeVisible();
 await page.locator("#homeNav").click();
 await expect(page.locator("#v")).toBeVisible();
 await expect(page.locator("#achievement")).toBeHidden();
 await expect(page.locator("#homeNav")).toBeHidden();
});

test("Swipe mode does not trigger the Popup long-press menu",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{S.ui.bottomBarNavigation="swipe";barUI()});
 const box=await page.locator("#ad").boundingBox();
 await page.mouse.move(box.x+box.width/2,box.y+box.height/2);
 await page.mouse.down();
 await page.waitForTimeout(400);
 await page.mouse.up();
 await expect(page.locator(".hold-orb")).toHaveCount(0);
});
