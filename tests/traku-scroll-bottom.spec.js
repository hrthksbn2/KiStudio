const {test,expect}=require("@playwright/test");
function stateFor(count,barStyle="full"){
 const habits=Array.from({length:count},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
 return {habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{barStyle,hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:10},fonts:{}}};
}
for(const [width,height] of [[393,852],[390,844],[375,667],[430,932],[768,1024]]){
 test("Write Journal dock stays above Bottom Bar at "+width+"x"+height,async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setViewportSize({width,height});
  await page.addInitScript(({state})=>{
   localStorage.setItem("tabiat.v1",JSON.stringify(state));
   localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
  },{state:stateFor(40)});
  await page.goto("/Traku/index.html");
  const tw=page.locator("#tw"),dock=page.locator("#writeDock"),bar=page.locator(".bar");
  await expect(tw).toBeVisible();await expect(dock).toBeVisible();
  await expect(page.locator("#tw tfoot")).toHaveCount(0);
  await expect(dock.locator(".write-label")).toHaveText("Write");
  expect(await dock.locator(".write-label .cl2").evaluate(el=>getComputedStyle(el).paddingLeft)).toBe("16px");
  const before=await page.evaluate(()=>{
   const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom,height:r.height}};
   const bar=document.querySelector(".bar"),dock=document.querySelector("#writeDock");
   return {dock:rect("#writeDock"),bar:rect(".bar"),last:rect('#tw tbody.grp tr[data-hid="habit-39"]'),sleep:rect('#tw tbody[data-default-item="s"] tr'),position:getComputedStyle(dock.querySelector(".jr")).position,borderTop:getComputedStyle(dock).borderTopWidth,borderBottom:getComputedStyle(dock.querySelector("td")).borderBottomWidth};
  });
  expect(Math.abs(before.dock.bottom-before.bar.top)).toBeLessThan(2);
  expect(before.dock.height).toBeCloseTo(36,0);
  expect(before.position).toBe("static");
  expect(before.borderTop).toBe("0px");
  expect(before.borderBottom).toBe("0px");
  await tw.evaluate(el=>{el.scrollTop=180});
  await page.waitForTimeout(80);
  const middle=await page.evaluate(()=>{
   const rect=s=>{const r=document.querySelector(s).getBoundingClientRect();return {top:r.top,bottom:r.bottom}};
   return {dock:rect("#writeDock"),bar:rect(".bar"),last:rect('#tw tbody.grp tr[data-hid="habit-39"]'),sleep:rect('#tw tbody[data-default-item="s"] tr'),scroll:document.querySelector("#tw").scrollTop};
  });
  expect(middle.scroll).toBeGreaterThan(0);
  expect(middle.last.top).toBeLessThan(before.last.top-100);
  expect(middle.sleep.top).toBeLessThan(before.sleep.top-100);
  expect(Math.abs(middle.dock.top-before.dock.top)).toBeLessThan(1);
  expect(Math.abs(middle.dock.bottom-middle.bar.top)).toBeLessThan(2);
  await tw.evaluate(el=>{el.scrollLeft=72});
  await page.waitForTimeout(80);
  const offset=await page.locator("#writeDays table").evaluate(el=>el.style.transform);
  expect(offset).toContain("-72px");
  const barStyle=await bar.evaluate(el=>({background:getComputedStyle(el).backgroundColor,opacity:getComputedStyle(el).opacity}));
  expect(barStyle.background).toBe("rgb(18, 52, 86)");expect(barStyle.opacity).toBe("1");
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
  expect(errors).toEqual([]);
 });
}
test("Short table keeps Write Journal in the same dock position without forcing scroll",async({page})=>{
 await page.setViewportSize({width:393,height:852});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(8)});
 await page.goto("/Traku/index.html");
 const m=await page.evaluate(()=>{
  const t=document.querySelector("#tw"),dock=document.querySelector("#writeDock"),bar=document.querySelector(".bar"),table=t.querySelector("table");
  const r=e=>e.getBoundingClientRect();
  return {scroll:t.scrollHeight-t.clientHeight,dock:r(dock).toJSON(),bar:r(bar).toJSON(),table:r(table).toJSON()};
 });
 expect(m.scroll).toBeLessThanOrEqual(1);
 expect(Math.abs(m.dock.bottom-m.bar.top)).toBeLessThan(2);
 expect(m.table.bottom).toBeLessThanOrEqual(m.dock.top+2);
});
test("Legacy Mini preference does not change the fixed Write Journal dock",async({page})=>{
 await page.setViewportSize({width:393,height:852});
 await page.addInitScript(({state})=>localStorage.setItem("tabiat.v1",JSON.stringify(state)),{state:stateFor(40,"mini")});
 await page.goto("/Traku/index.html");
 await expect(page.locator(".bar")).toBeVisible();
 await expect(page.locator("#writeDock")).toBeVisible();
 await expect(page.locator("#tw tfoot")).toHaveCount(0);
 const m=await page.evaluate(()=>{
  const label=document.querySelector(".write-label"),dock=document.querySelector("#writeDock"),bar=document.querySelector(".bar");
  return {position:getComputedStyle(label).position,dock:dock.getBoundingClientRect().toJSON(),bar:bar.getBoundingClientRect().toJSON(),transform:document.querySelector("#writeDays table").style.transform,scroll:document.querySelector("#tw").scrollLeft};
 });
 expect(m.position).toBe("static");
 expect(Math.abs(m.dock.bottom-m.bar.top)).toBeLessThan(2);
 expect(m.transform).toBe("translate3d(-"+m.scroll+"px, 0px, 0px)");
});
