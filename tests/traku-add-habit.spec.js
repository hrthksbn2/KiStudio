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

test("Category settings render expandable category items with Color only",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.waitForTimeout(1000);
 const result=await page.evaluate(()=>{
  document.querySelector("#ad").onclick();
  document.querySelector("#in").value="Read";
  saveSheet();
  const chooserOpen=!document.querySelector("#catPrompt").hidden;
  categorySettingsFromAdd=true;setStack=["cats"];renderSet();
  document.querySelector("#catPrompt").hidden=true;
  document.querySelector("#ss").hidden=false;
  const row=document.querySelector("#ss #sb .setting-list-row.has-subsettings");
  if(row)row.classList.add("is-expanded");
  const controls=row?[...row.querySelectorAll(".setting-open")].map(x=>x.textContent.trim()):[];
  const hasFontOrOpacity=!!(row&&row.querySelector("[data-z],[data-opacity]"));
  document.querySelector("#ss > .bk").dispatchEvent(new MouseEvent("click",{bubbles:true}));
  const chooserRestored=!document.querySelector("#catPrompt").hidden;
  pendingCatId=S.cats[0].id;saveCategoryPrompt();
  return {chooserOpen,rowExists:!!row,controls,hasFontOrOpacity,chooserRestored,saved:S.habits.some(h=>h.n==="Read")};
 });
 expect(result.chooserOpen).toBe(true);
 expect(result.rowExists).toBe(true);
 expect(result.controls).toEqual(["Color"]);
 expect(result.hasFontOrOpacity).toBe(false);
 expect(result.chooserRestored).toBe(true);
 expect(result.saved).toBe(true);
});
