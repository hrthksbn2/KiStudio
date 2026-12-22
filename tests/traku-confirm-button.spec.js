const {test,expect}=require("@playwright/test");

test("Confirm Button settings and past journal edits require explicit confirmation",async({page})=>{
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
 const k=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,"0"),String(yesterday.getDate()).padStart(2,"0")].join("-");
 await page.addInitScript(dateKey=>{
  localStorage.setItem("tabiat.v1",JSON.stringify({
   habits:[],logs:{},journals:{[dateKey]:{title:"Old title",text:"Original journal text",createdAt:"2026-12-01T10:00:00.000Z"}},
   tm:{},cats:[],lang:"en",t:1,ui:{col:{},sz:{},opacity:{},fonts:{},hc:[],hcards:false,hl:{}}
  }));
 },k);
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");

 await page.evaluate(dateKey=>openJournal(dateKey,false),k);
 await expect(page.locator("#journalEdit")).toBeVisible();
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("Unsaved edit");
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 let stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Original journal text");

 await page.locator("#journalConfirmCancel").click();
 stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Original journal text");
 await expect(page.locator("#journalPage")).toBeHidden();

 await page.evaluate(dateKey=>openJournal(dateKey,false),k);
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("Confirmed journal edit");
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 await page.locator("#journalConfirmSave").click();
 stored=await page.evaluate(dateKey=>JSON.parse(localStorage.getItem("tabiat.v1")).journals[dateKey].text,k);
 expect(stored).toBe("Confirmed journal edit");
 await expect(page.locator("#journalPage")).toBeHidden();

 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('#ss [data-go="ui"]').click();
 await page.locator('#ss [data-go="pages"]').click();
 await page.locator('#ss [data-go="settings"]').click();
 for(const key of ["font","color","size","opacity"]){
  await expect(page.locator('#ss [data-go="el:confirmBtn:'+key+'"]')).toBeVisible();
 }
 expect(errors).toEqual([]);
});


test("Organize bar shows only a screen-centered three-line icon",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const icon=page.locator("#obar .om");
 await expect(icon).toBeVisible();
 await expect(icon).toHaveAttribute("aria-label","Organize list");
 await expect(icon).toHaveText("");
 const center=await icon.evaluate(el=>{const r=el.getBoundingClientRect();return r.left+r.width/2});
 expect(center).toBeCloseTo(195,0);
 await expect(page.locator("#ocn")).toBeVisible();
 await expect(page.locator("#osv")).toBeVisible();
});


test("Confirm Button uses font-matched arrow labels without button borders",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>enterOrg());
 const cancel=page.locator("#ocn");
 const save=page.locator("#osv");
 await expect(cancel).toHaveText(/Cancel </);
 await expect(save).toHaveText(/> Save/);
 const confirmFont=await save.evaluate(el=>getComputedStyle(el).fontFamily);
 for(const button of [cancel,save]){
  expect(await button.evaluate(el=>getComputedStyle(el).borderTopWidth)).toBe("0px");
  expect(await button.evaluate(el=>getComputedStyle(el).fontFamily)).toBe(confirmFont);
 }
 const yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
 const k=[yesterday.getFullYear(),String(yesterday.getMonth()+1).padStart(2,"0"),String(yesterday.getDate()).padStart(2,"0")].join("-");
 await page.evaluate(dateKey=>{S.journals[dateKey]={title:"T",text:"Before",createdAt:new Date().toISOString()};save();openJournal(dateKey,false);},k);
 await page.locator("#journalEdit").click();
 await page.locator("#journalText").fill("After");
 await expect(page.locator("#journalConfirmCancel")).toHaveText(/Cancel </);
 await expect(page.locator("#journalConfirmSave")).toHaveText(/> Save/);
 for(const button of [page.locator("#journalConfirmCancel"),page.locator("#journalConfirmSave")]){
  expect(await button.evaluate(el=>getComputedStyle(el).borderTopWidth)).toBe("0px");
  expect(await button.evaluate(el=>getComputedStyle(el).fontFamily)).toBe(confirmFont);
 }
});


test("Home > Table > Background Color control is positioned in A1",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=[];renderSet();document.querySelector("#ss").hidden=false});
 await page.locator('#ss [data-go="ui"]').click();
 await page.locator('#ss [data-go="pages"]').click();
 await page.locator('#ss [data-go="home"]').click();
 await page.locator('#ss [data-go="home:table"]').click();
 const row=page.locator("#r-bg");
 await expect(row).toBeVisible();
 const colorGroup=row.locator('.setting-mini[data-slot="a1"]');
 await expect(colorGroup.locator(".setting-open")).toHaveText("Color");
 await expect(colorGroup.locator(".setting-copy")).toHaveCount(3);
 await expect(row.locator('.setting-mini[data-slot="b1"]')).toHaveCount(0);
 await expect(row.locator(".setting-mini")).toHaveCount(1);
 const colorCell=await colorGroup.evaluate(el=>getComputedStyle(el).gridArea);
 expect(colorCell).toContain("2 / 1");
});
