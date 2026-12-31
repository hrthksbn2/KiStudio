const {test,expect}=require("@playwright/test");

async function swipeAt(page,locator,dx){
 const box=await locator.boundingBox();
 if(!box)throw new Error("Swipe target has no visible bounds");
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.mouse.move(x+dx,y,{steps:5});
 await page.mouse.up();
}
const swipeBottomBar=(page,dx)=>swipeAt(page,page.locator(".bar"),dx);

async function holdAndChoose(page,choice){
 const box=await page.locator("#ad").boundingBox();
 if(!box)throw new Error("Center button has no visible bounds");
 const x=box.x+box.width/2,y=box.y+box.height/2;
 await page.mouse.move(x,y);
 await page.mouse.down();
 await page.waitForTimeout(380);
 const orb=page.locator(`.hold-orb[data-choice="${choice}"]`);
 await expect(orb).toBeVisible();
 const target=await orb.boundingBox();
 await page.mouse.move(target.x+target.width/2,target.y+target.height/2,{steps:6});
 await page.mouse.up();
}

test("Achievement maps each habit-day in table order to a 5px dot",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.addInitScript(()=>{
  const year=new Date().getFullYear();
  localStorage.setItem("tabiat.v1",JSON.stringify({
   habits:[
    {id:"h1",n:"One",cat:"c1",sub:null},
    {id:"h2",n:"Two",cat:"c2",sub:null},
    {id:"h3",n:"Three",cat:"c1",sub:null}
   ],
   cats:[{id:"c1",n:"First",col:"#ff0000",subs:[]},{id:"c2",n:"Second",col:"#0000ff",subs:[]}],
   logs:{[year+"-01-01"]:["h1","h3"],[year+"-01-02"]:["h2"]},
   journals:{},tm:{},events:[],eventCategories:[],ui:{},lang:"en"
  }));
 });
 await page.goto("/Traku/index.html");
 await expect(page.locator("#v")).toBeVisible();
 await swipeBottomBar(page,80);
 await expect(page.locator("#dash")).toBeVisible();
 await swipeBottomBar(page,80);
 await expect(page.locator("#achievement")).toBeVisible();
 const daysInYear=(Date.UTC(new Date().getFullYear()+1,0,1)-Date.UTC(new Date().getFullYear(),0,1))/86400000;
 const dots=page.locator("#achievement .achievement-dot");
 await expect(dots).toHaveCount(daysInYear*3);
 await expect(dots.nth(0)).toHaveAttribute("data-habit-id","h1");
 await expect(dots.nth(1)).toHaveAttribute("data-habit-id","h3");
 await expect(dots.nth(2)).toHaveAttribute("data-habit-id","h2");
 await expect(dots.nth(0)).toHaveAttribute("data-date",new Date().getFullYear()+"-01-01");
 await expect(dots.nth(0)).toHaveClass(/is-ticked/);
 await expect(dots.nth(1)).toHaveClass(/is-ticked/);
 await expect(dots.nth(2)).not.toHaveClass(/is-ticked/);
 await expect(dots.nth(3)).not.toHaveClass(/is-ticked/);
 await expect(dots.nth(5)).toHaveClass(/is-ticked/);
 await expect(dots.nth(0)).toHaveCSS("width","5px");
 await expect(dots.nth(0)).toHaveCSS("height","5px");
 await expect(page.locator("#achievement")).toHaveCSS("column-gap","2px");
 await expect(page.locator("#achievement")).toHaveCSS("row-gap","2px");
 const layout=await page.locator("#achievement").evaluate(el=>{const first=el.firstElementChild.getBoundingClientRect(),last=el.lastElementChild.getBoundingClientRect(),box=el.getBoundingClientRect();return {dotsCenter:(first.top+last.bottom)/2,areaCenter:(box.top+box.bottom)/2}});
 expect(Math.abs(layout.dotsCenter-layout.areaCenter)).toBeLessThanOrEqual(2);
 await expect(page.locator("#mt")).toHaveText("Achievement");
 await expect(page.locator(".stk")).toBeVisible();
 await expect(page.locator(".bar")).toBeVisible();
});

test("Hold bubbles change by page and Settings overlays the active page",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");

 await page.mouse.move(195,810);
 await page.mouse.down();
 await page.waitForTimeout(380);
 await expect(page.locator('.hold-orb[data-choice="settings"]')).toBeVisible();
 await expect(page.locator('.hold-orb[data-choice="organize"]')).toBeVisible();
 await expect(page.locator(".hold-orb")).toHaveCount(2);
 const settings=await page.locator('.hold-orb[data-choice="settings"]').boundingBox();
 await page.mouse.move(settings.x+settings.width/2,settings.y+settings.height/2,{steps:6});
 await page.mouse.up();
 await expect(page.locator("#ss")).toBeVisible();
 await expect(page.locator("#v")).toBeVisible();

 await page.locator("#ss .bk").click();
 await swipeBottomBar(page,80);
 await expect(page.locator("#dash")).toBeVisible();

 const center=await page.locator("#ad").boundingBox();
 await page.mouse.move(center.x+center.width/2,center.y+center.height/2);
 await page.mouse.down();
 await page.waitForTimeout(380);
 await expect(page.locator('.hold-orb[data-choice="settings"]')).toBeVisible();
 await expect(page.locator('.hold-orb[data-choice="home"]')).toBeVisible();
 await expect(page.locator('.hold-orb[data-choice="organize"]')).toHaveCount(0);
 const home=await page.locator('.hold-orb[data-choice="home"]').boundingBox();
 await page.mouse.move(home.x+home.width/2,home.y+home.height/2,{steps:6});
 await page.mouse.up();
 await expect(page.locator("#v")).toBeVisible();
 await expect(page.locator("#dash")).toBeHidden();
});

test("Horizontal gestures outside the Bottom Bar do not change pages",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await swipeAt(page,page.locator(".hd"),100);
 await expect(page.locator("#v")).toBeVisible();
 await expect(page.locator("#dash")).toBeHidden();
 await swipeBottomBar(page,80);
 await expect(page.locator("#dash")).toBeVisible();
});
