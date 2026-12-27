const {test,expect}=require("@playwright/test");

test("Add Habit follows Item Names and Grid Line, then saves after category selection",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForTimeout(1000);
 const result=await page.evaluate(()=>{
  const button=document.querySelector("#ad");
  const inlineAction=typeof button.onclick==="function";
  button.onclick();
  const modalOpen=!document.querySelector("#sh").hidden;
  const title=document.querySelector("#shT").textContent;
  const cpHidden=document.querySelector("#cp").hidden;
  const field=getComputedStyle(document.querySelector("#in"));
  const border={style:field.borderTopStyle,width:field.borderTopWidth,radius:field.borderTopLeftRadius};
  document.querySelector("#in").value="Morning Walk";
  saveSheet();
  const chooserOpen=!document.querySelector("#catPrompt").hidden;
  const chosen=S.cats[0].id;pendingCatId=chosen;
  saveCategoryPrompt();
  return {inlineAction,modalOpen,title,cpHidden,border,chooserOpen,saved:S.habits.some(h=>h.n==="Morning Walk"&&h.cat===chosen)};
 });
 expect(result.inlineAction).toBe(true);
 expect(result.modalOpen).toBe(true);
 expect(result.title).toMatch(/New habit/i);
 expect(result.cpHidden).toBe(true);
 expect(result.border).toEqual({style:"solid",width:"1px",radius:"8px"});
 expect(result.chooserOpen).toBe(true);
 expect(result.saved).toBe(true);
});

test("Category settings open the category Color picker directly",async({page})=>{
 await page.goto("/Traku/index.html");
 const result=await page.evaluate(()=>{
  S.cats=[{id:"catA",n:"Work",col:"#123456",subs:[]}];
  applyUI();setStack=["cats"];renderSet();document.querySelector("#ss").hidden=false;
  const row=document.querySelector("#ss #sb #cat-row-catA");
  const directColor=!!row&&!row.hasAttribute("data-go")&&!!row.querySelector("[data-cat-toggle]");
  const label=row&&row.querySelector(".element-label-text")?.textContent;
  document.querySelector("#ss #sb #cat-row-catA [data-cat-toggle]")?.click();
  document.querySelector("#ss #sb #cat-row-catA [data-cat-action=\"color\"]")?.click();
  document.querySelector("#ss #sb #r-cat_catA [data-sw]")?.click();
  const pickerOpen=!!document.querySelector("#ss #sb #pkCC");
  return {directColor,label,pickerOpen};
 });
 expect(result.directColor).toBe(true);
 expect(result.label).toBe("Work");
 expect(result.pickerOpen).toBe(true);
});
