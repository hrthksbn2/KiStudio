const {test,expect}=require("@playwright/test");
test("Perfect Days note shows latest three perfect dates; Total Ticks note shows yearly capacity; label is Top Lazy",async({page})=>{
 await page.goto("/Traku/index.html");
 const out=await page.evaluate(()=>{
  const now=new Date(),logs={};
  for(let i=0;i<12;i++){const d=new Date(now.getFullYear(),now.getMonth(),now.getDate()-i),k=key(d);logs[k]=["h1","h2"]}
  S.lang="en";S.habits=[{id:"h1",n:"One"},{id:"h2",n:"Two"}];S.logs=logs;renderDash();
  const cards=[...document.querySelectorAll("#dash .fc")];
  const find=t=>cards.find(c=>c.querySelector("small")?.textContent.trim()===t);
  return {perfect:find("Perfect days")?.querySelector("span")?.textContent.trim(),ticks:find("Total ticks")?.querySelector("span")?.textContent.trim(),topLazy:!!find("Top Lazy")};
 });
 expect(out.perfect.split(" · ")).toHaveLength(3);
 expect(out.ticks).toMatch(/^out of 730$/);
 expect(out.topLazy).toBe(true);
});
