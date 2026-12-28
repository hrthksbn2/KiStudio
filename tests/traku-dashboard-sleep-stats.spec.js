const {test,expect}=require("@playwright/test");

test("Dashboard counts Overslept and Late sleep over the rolling past 30 days",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  const today=new Date(),records={};
  for(let i=0;i<30;i++){
   const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()-i);
   const k=key(d),late=i<10;
   records[k]={w:late?"06:01":"06:00",wDate:k,s:late?"00:01":"00:00",sDate:k};
  }
  S.lang="en";S.tm=records;renderDash();
  return [...document.querySelectorAll("#dash .fc")].map(el=>({
   label:el.querySelector("small")?.textContent.trim(),
   value:el.querySelector("b")?.textContent.trim(),
   note:el.querySelector("span")?.textContent.trim()
  }));
 });
 const overslept=result.find(c=>c.label==="Overslept");
 const lateSleep=result.find(c=>c.label==="Late sleep");
 expect(overslept).toEqual({label:"Overslept",value:"10 / 30",note:"33.3% · past 30 days"});
 expect(lateSleep).toEqual({label:"Late sleep",value:"10 / 30",note:"33.3% · past 30 days"});
});

test("Dashboard sleep-stat cards use Bahasa Malaysia labels",async({page})=>{
 await page.goto("/Traku/index.html");
 const labels=await page.evaluate(()=>{
  S.lang="ms";S.tm={};renderDash();
  return [...document.querySelectorAll("#dash .fc small")].map(el=>el.textContent.trim());
 });
 expect(labels).toContain("Bangun lewat");
 expect(labels).toContain("Tidur lewat");
});
