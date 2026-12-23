const {test}=require("@playwright/test");

test("Capture Traku visual audit screens (sample data is memory-only)",async({page})=>{
 await page.goto("/Traku/index.html");
 const stamp=await page.evaluate(()=>{
  S.cats=DEFCATS.map(c=>({...c,subs:[]}));
  const names=[
   ["Fajr and morning routine","deen"],["Read Quran 20 minutes","deen"],["Reply to client enquiries","work"],
   ["Follow up property leads","work"],["Practice guitar","music"],["Edit short video","photo"],
   ["Sketch for 15 minutes","arts"],["Walk 6,000 steps","health"]
  ];
  S.habits=names.map((x,i)=>({id:"visual"+(i+1),n:x[0],cat:x[1],sub:null}));
  S.logs={};S.tm={};S.journals={};
  const now=new Date(),today=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  for(let i=29;i>=0;i--){
   const d=new Date(today);d.setDate(d.getDate()-i);
   const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
   S.logs[k]=S.habits.filter((h,n)=>(i+n)%4!==0).map(h=>h.id);
   S.tm[k]={w:"06:45",s:"23:15"};
  }
  const k=today.getFullYear()+"-"+String(today.getMonth()+1).padStart(2,"0")+"-"+String(today.getDate()).padStart(2,"0");
  S.journals[k]={title:"A small win today",text:"Finished the important work, made time to move, and kept the evening calm.",createdAt:new Date().toISOString()};
  S.lang="en";render();return {today:k};
 });
 const shot=async name=>page.screenshot({path:"test-results/ui-audit/"+name+".png",fullPage:true,animations:"disabled"});
 await page.setViewportSize({width:390,height:844});
 await page.evaluate(()=>setPage("table"));await shot("mobile-home-table");
 await page.evaluate(()=>setPage("dash"));await shot("mobile-dashboard");
 await page.evaluate(()=>{cur=new Date(2027,0,1);setPage("cal")});await shot("mobile-calendar-2027");
 await page.evaluate(k=>openJournal(k,true),stamp.today);await shot("mobile-journal");
 await page.evaluate(()=>{closeJournal();setStack=["ui","pages"];renderSet();document.querySelector("#ss").hidden=false});await shot("mobile-settings-pages");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();document.querySelector("#ss").hidden=false});
 const row=page.locator("#ss #sb .setting-list-row.has-subsettings").first();
 if(await row.count())await row.locator(".setting-layer-toggle").click();
 await shot("mobile-settings-table-expanded");
 await page.setViewportSize({width:320,height:844});
 await page.evaluate(()=>{document.querySelector("#ss").hidden=true;setPage("table")});await shot("mobile-320-home-table");
 await page.setViewportSize({width:1440,height:900});
 await page.evaluate(()=>setPage("table"));await shot("desktop-home-table");
 await page.evaluate(()=>setPage("dash"));await shot("desktop-dashboard");
 await page.evaluate(()=>{cur=new Date(2027,0,1);setPage("cal")});await shot("desktop-calendar-2027");
 await page.evaluate(k=>openJournal(k,true),stamp.today);await shot("desktop-journal");
});
