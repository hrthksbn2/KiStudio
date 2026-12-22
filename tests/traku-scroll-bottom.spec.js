const {test,expect}=require("@playwright/test");
for(const [width,height] of [[390,844],[375,667],[430,932],[768,1024]]){
 test("Table bottom reachable "+width+"x"+height,async({page})=>{
  const errors=[];page.on("pageerror",e=>errors.push(e.message));
  await page.setViewportSize({width,height});
  await page.addInitScript(()=>{
   const habits=Array.from({length:40},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
   localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{bar:"#123456"},sz:{},opacity:{bar:10},fonts:{}}}));
   localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
  });
  await page.goto("/Traku/index.html");
  const tw=page.locator("#tw");await expect(tw).toBeVisible();
  await expect(page.locator("html")).toHaveClass(/table-page/);
  await page.evaluate(()=>window.scrollTo(0,300));
  await expect.poll(()=>page.evaluate(()=>window.scrollY)).toBe(0);
  for(let i=0;i<5;i++){
   await tw.evaluate((el,i)=>{el.scrollTop=el.scrollHeight;el.scrollLeft=i%2?0:200},i);
   await page.waitForTimeout(150);
   const m=await tw.evaluate(el=>{
    const last=el.querySelector("tfoot tr:last-child"),week=el.querySelector("thead tr.wkr"),bar=document.querySelector(".bar"),r=last.getBoundingClientRect(),w=week.getBoundingClientRect(),c=el.getBoundingClientRect(),b=bar.getBoundingClientRect(),style=getComputedStyle(bar),spacer=getComputedStyle(el,"::after");
    return {lastBottom:r.bottom,weekTop:w.top,containerTop:c.top,containerBottom:c.bottom,barTop:b.top,scrollY,scrollTop:el.scrollTop,max:el.scrollHeight-el.clientHeight,atBottom:el.classList.contains("at-bottom"),heightStyle:el.style.height,computedHeight:getComputedStyle(el).height,rectHeight:c.height,clientHeight:el.clientHeight,maxHeight:getComputedStyle(el).maxHeight,inlineMaxHeight:el.style.maxHeight,inlineStyle:el.getAttribute("style"),matchedMaxRules:[...document.styleSheets].flatMap(sheet=>{try{return [...sheet.cssRules]}catch(e){return []}}).filter(rule=>rule.selectorText&&rule.style&&rule.style.maxHeight&&el.matches(rule.selectorText)).map(rule=>({selector:rule.selectorText,value:rule.style.maxHeight})),paddingBottom:getComputedStyle(el).paddingBottom,marginBottom:getComputedStyle(el).marginBottom,appRect:(()=>{const q=document.querySelector("#app").getBoundingClientRect();return {top:q.top,bottom:q.bottom,height:q.height}})(),barColor:style.backgroundColor,barOpacity:style.opacity,spacerContent:spacer.content,weekPosition:getComputedStyle(week).position,weekTopCss:getComputedStyle(week).top,theadPosition:getComputedStyle(week.parentElement).position,footPosition:getComputedStyle(el.querySelector("tfoot")).position,footCellPosition:getComputedStyle(last.children[0]).position,footCellBottomCss:getComputedStyle(last.children[0]).bottom};
   });
   console.log("TABLE_EDGE_METRICS",JSON.stringify(m));
   expect(m.scrollTop).toBeGreaterThan(0);
   expect(m.scrollY).toBe(0);
   expect(Math.abs(m.max-m.scrollTop)).toBeLessThan(2);
   expect(m.atBottom).toBe(true);
   expect(Math.abs(m.weekTop-m.containerTop),"Week top border should freeze at the header-side edge of the table viewport").toBeLessThan(2);
   expect(Math.abs(m.containerBottom-m.barTop),"Table viewport must end at the bottom bar top border").toBeLessThan(2);
   expect(Math.abs(m.lastBottom-m.barTop),"Write Journal bottom border should freeze flush against the bottom bar").toBeLessThan(2);
   expect(m.spacerContent).toBe("none");
   expect(m.barColor).toBe("rgb(18, 52, 86)");
   expect(m.barOpacity).toBe("1");
  }
  await tw.evaluate(el=>{el.scrollTop=0});await page.waitForTimeout(100);
  expect(await tw.evaluate(el=>el.classList.contains("at-bottom"))).toBe(false);
  await tw.evaluate(el=>{el.scrollTop=el.scrollHeight});await page.waitForTimeout(100);
  const write=tw.locator("tfoot [data-journal-edit]").first();
  await expect(write).toBeVisible();
  await write.click();
  await expect(page.locator("#journalPage")).toBeVisible();
  expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
  expect(errors).toEqual([]);
 });
}
