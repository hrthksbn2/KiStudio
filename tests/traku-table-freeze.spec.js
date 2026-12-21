const {test,expect}=require("@playwright/test");
test("Native date and column freeze share the same table",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.addInitScript(()=>{
  const habits=Array.from({length:40},(_,i)=>({id:"habit-"+i,n:"Habit "+(i+1),cat:null,sub:null}));
  localStorage.setItem("tabiat.v1",JSON.stringify({habits,logs:{},journals:{},tm:{},cats:[],lang:"en",t:1,ui:{hc:[],hcards:false,hl:{},col:{},sz:{},opacity:{},fonts:{}}}));
  localStorage.setItem("traku.themes.v1",JSON.stringify([{id:"keep-theme",name:"Keep theme"}]));
 });
 await page.setViewportSize({width:390,height:844});await page.goto("/Traku/index.html");
 const tw=page.locator("#tw");await expect(tw).toBeVisible();
 await tw.evaluate(e=>{e.scrollTop=250;e.scrollLeft=160});
 await page.waitForTimeout(100);
 const measure=()=>page.evaluate(()=>{
  const t=document.querySelector("#tw"),r=t.querySelector("thead tr:last-child"),a=r.querySelector(".nm"),d=r.children[5],b=t.querySelector('tr[data-hid="habit-10"]');
  const rect=e=>{const q=e.getBoundingClientRect();return {left:q.left,top:q.top,right:q.right,bottom:q.bottom}};
  return {container:rect(t),a:rect(a),day:rect(d),body:rect(b.children[5]),scrollLeft:t.scrollLeft,scrollTop:t.scrollTop};
 });
 const m=await measure();expect(m.scrollTop).toBeGreaterThan(0);expect(m.scrollLeft).toBeGreaterThan(0);
 expect(Math.abs(m.a.left-m.container.left)).toBeLessThan(1.5);
 expect(Math.abs(m.a.top-m.container.top)).toBeLessThan(1.5);
 expect(Math.abs(m.day.left-m.body.left)).toBeLessThan(1.5);
 await tw.evaluate(e=>{e.scrollLeft=260;e.scrollTop=400});await page.waitForTimeout(100);
 const n=await measure();
 expect(Math.abs(n.a.left-m.a.left)).toBeLessThan(1.5);
 expect(Math.abs(n.a.top-m.a.top)).toBeLessThan(1.5);
 expect(Math.abs(n.day.left-n.body.left)).toBeLessThan(1.5);
 expect(Math.abs((m.day.left-n.day.left)-(n.scrollLeft-m.scrollLeft))).toBeLessThan(1.5);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("tabiat.v1")).habits.length)).toBe(40);
 expect(await page.evaluate(()=>JSON.parse(localStorage.getItem("traku.themes.v1"))[0].id)).toBe("keep-theme");
 expect(errors).toEqual([]);
});