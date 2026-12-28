const {test,expect}=require("@playwright/test");

async function holdSelect(page,choice){
 await page.evaluate(()=>{
  const b=document.querySelector("#ad"),r=b.getBoundingClientRect();
  b.dispatchEvent(new PointerEvent("pointerdown",{bubbles:true,pointerId:41,pointerType:"touch",button:0,clientX:r.x+r.width/2,clientY:r.y+r.height/2}));
 });
 await page.waitForTimeout(360);
 await page.evaluate(choice=>{
  const p=holdTargets[choice];
  document.dispatchEvent(new PointerEvent("pointermove",{bubbles:true,pointerId:41,pointerType:"touch",clientX:p.x,clientY:p.y}));
  document.dispatchEvent(new PointerEvent("pointerup",{bubbles:true,pointerId:41,pointerType:"touch",button:0,clientX:p.x,clientY:p.y}));
 },choice);
 await page.locator("#ad").evaluate(button=>button.click());
}


test("Journal swipe hint keeps Yesterday and Tomorrow beside a text-sized symbol",async({page})=>{
 await page.goto("/Traku/index.html");
 await expect(page.locator("#obar")).toBeHidden();
 await expect(page.locator("#obar .confirm-button")).toHaveCount(2);
 await page.evaluate(()=>openJournal(key(new Date()),false));
 const hint=page.locator("#journalSwipeHint");
 await expect(hint.locator(".jswipe-label")).toHaveText(["YESTERDAY","TOMORROW"]);
 await expect(hint.locator(".jswipe-symbol")).toHaveCount(1);
 const sizes=await hint.evaluate(el=>({font:parseFloat(getComputedStyle(el).fontSize),symbol:parseFloat(getComputedStyle(el.querySelector(".jswipe-symbol")).height),columns:getComputedStyle(el).gridTemplateColumns.split(" ").length,labels:[...el.querySelectorAll(".jswipe-label")].map(x=>({width:x.getBoundingClientRect().width,center:x.getBoundingClientRect().left+x.getBoundingClientRect().width/2})),iconCenter:el.querySelector(".jswipe-symbol").getBoundingClientRect().left+el.querySelector(".jswipe-symbol").getBoundingClientRect().width/2,containerCenter:el.getBoundingClientRect().left+el.getBoundingClientRect().width/2}));
 expect(sizes.symbol).toBeCloseTo(sizes.font,0);
 expect(sizes.columns).toBe(3);
 expect(sizes.labels[0].center).toBeLessThan(sizes.iconCenter);
 expect(sizes.labels[1].center).toBeGreaterThan(sizes.iconCenter);
 expect(sizes.iconCenter).toBeCloseTo(sizes.containerCenter,0);
 await expect(hint).not.toContainText("SWIPE");
});

test("Holding Home from Journal routes directly to Dashboard and Calendar",async({page})=>{
 const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>openJournal(key(new Date()),false));
 await holdSelect(page,"dashboard");
 await expect(page.locator("#journalPage")).toBeHidden();
 await expect(page.locator("#dash")).toBeVisible();
 await page.evaluate(()=>openJournal(key(new Date()),false));
 await holdSelect(page,"calendar");
 await expect(page.locator("#journalPage")).toBeHidden();
 await expect(page.locator("#cal")).toBeVisible();
 expect(errors).toEqual([]);
});

test("Journal edits are saved before a held Home navigation completes",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>openJournal(key(new Date()),true));
 await page.locator("#journalText").fill("Keep this journal entry");
 await holdSelect(page,"calendar");
 await expect(page.locator("#journalPage")).toBeVisible();
 await expect(page.locator("#journalConfirmBar")).toBeVisible();
 await page.locator("#journalConfirmSave").click();
 await expect(page.locator("#journalPage")).toBeHidden();
 await expect(page.locator("#cal")).toBeVisible();
 expect(await page.evaluate(()=>S.journals[key(new Date())]?.text)).toBe("Keep this journal entry");
});

test("Dashboard cards can be reordered, saved and cancelled",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{S.ui=S.ui||{};delete S.ui.dashOrder;setPage("dash")});
 await expect(page.locator("#dash [data-dash-organize]")).toHaveCount(0);
 await expect(page.locator("#dash .fc")).toHaveCount(18);
 await holdSelect(page,"organize");
 await expect(page.locator("#dash .dash-card-handle")).toHaveCount(18);
 await page.evaluate(()=>{const cards=[...document.querySelectorAll("#dash [data-dash-card]")],a=cards[0],b=cards[1],r=a.getBoundingClientRect(),q=b.getBoundingClientRect();startDashCardDrag(a,77,r.left+r.width/2,r.top+r.height/2);moveDashCardDrag(q.left+q.width/2,q.top+q.height*.8);finishDashCardDrag()});
 await page.locator("#dash [data-dash-save]").click();
 expect(await page.evaluate(()=>S.ui.dashOrder.slice(0,2))).toEqual(["p2","p1"]);
 expect(await page.locator("#dash .fc").first().getAttribute("data-dash-card")).toBe("p2");
 await holdSelect(page,"organize");
 await page.evaluate(()=>{const cards=[...document.querySelectorAll("#dash [data-dash-card]")],a=cards[0],b=cards[1],r=a.getBoundingClientRect(),q=b.getBoundingClientRect();startDashCardDrag(a,78,r.left+r.width/2,r.top+r.height/2);moveDashCardDrag(q.left+q.width/2,q.top+q.height*.8);finishDashCardDrag()});
 await page.locator("#dash [data-dash-cancel]").click();
 expect(await page.evaluate(()=>S.ui.dashOrder.slice(0,2))).toEqual(["p2","p1"]);
});

test("Edit Habit exposes its action and uses Default Item styling for category and saturation",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{
  S.cats=[{id:"work",n:"Work",col:"#123456",subs:[{id:"low",s:65}]}];
  S.habits=[{id:"h1",n:"Morning Walk",cat:"work",sub:"low"}];
  S.logs={};applyUI();render();openSheet("h1");
 });
 await expect(page.locator("#tw [data-edit='h1'] .habit-edit-mark")).toHaveCount(0);
 await expect(page.locator("#cl")).toHaveText("Categories");
 await expect(page.locator("#cp .edit-category-item")).toHaveCount(1);
 await expect(page.locator("#cp .edit-category-item")).toHaveAttribute("aria-pressed","true");
 await expect(page.locator("#cp .edit-category-color")).toHaveCount(0);
 await expect(page.locator("#cp .edit-category-add")).toContainText("Add category");
 const styles=await page.evaluate(()=>{
  const category=getComputedStyle($("#cp .edit-category-item"));
  const defaultItem=getComputedStyle($("#v .default-time-row .tl").firstElementChild||$("#v .default-time-row .tl"));
  const saturation=getComputedStyle($("#sl"));
  const dot=getComputedStyle($("#sp .dot[aria-pressed=true]"));
  return {categoryWeight:category.fontWeight,defaultColor:getComputedStyle($("#cl")).color,saturationColor:saturation.color,defaultSize:category.fontSize,tableDefaultSize:defaultItem.fontSize,saturationSize:saturation.fontSize,dotBorder:dot.borderTopWidth,dotShadow:dot.boxShadow};
 });
 expect(styles.categoryWeight).toBe("700");
 expect(styles.saturationColor).toBe(styles.defaultColor);
 expect(styles.saturationSize).toBe(styles.defaultSize);
 expect(styles.defaultSize).toBe(styles.tableDefaultSize);
 expect(styles.dotBorder).toBe("1px");
 expect(styles.dotShadow).toBe("none");
 await page.locator("#cp [data-nc]").click();
 await expect(page.locator("#ncw")).toBeVisible();
 await page.locator("#nci").fill("Personal");
 await page.locator("#ncc").click();
 await expect(page.locator("#ncw")).toBeHidden();
 await page.locator("#cp [data-nc]").click();
 await page.locator("#nci").fill("Personal");
 await page.locator("#ncb").click();
 await expect(page.locator("#cp [data-cc]")).toHaveCount(2);
 await expect(page.locator("#dl .traku-action-icon")).toHaveAttribute("data-icon","delete");
 await expect(page.locator("#sh .acts button").nth(0)).toHaveAttribute("id","shCancel");
 await expect(page.locator("#sh .acts button").nth(1)).toHaveAttribute("id","dl");
 await expect(page.locator("#sh .acts button").nth(2)).toHaveAttribute("id","sv");
 await expect(page.locator("#sv")).toHaveCSS("color",await page.locator("#v .default-time-row .tl").first().evaluate(el=>getComputedStyle(el).color));
 await expect(page.locator("#sv")).toHaveCSS("font-size",await page.locator("#v .default-time-row .tl").first().evaluate(el=>getComputedStyle(el).fontSize));
 await page.locator("#dl").click();
 await expect(page.locator("#deleteWarning")).toBeVisible();
 await expect(page.locator("#deleteWarningText")).toHaveText("Are you sure?");
 await page.locator("#deleteWarningNo").click();
 await expect(page.locator("#deleteWarning")).toBeHidden();
 await page.locator("#dl").click();
 await page.locator("#deleteWarningYes").click();
 await expect(page.locator("#sh")).toBeHidden();
 expect(await page.evaluate(()=>S.habits.some(h=>h.id==="h1"))).toBe(false);
});

test("Swipe Indicator subsettings list includes both Font and Opacity",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","journal","el:jhint"];renderSet();document.querySelector("#ss").hidden=false;});
 const options=page.locator("#ss #sb .nr");
 await expect(options.filter({hasText:/^Font$/})).toHaveCount(1);
 await expect(options.filter({hasText:/^Opacity$/})).toHaveCount(1);
 await options.filter({hasText:/^Font$/}).click();
 await expect(page.locator("#ss #sb .font-preview").first()).toBeVisible();
 await page.evaluate(()=>{setStack=["ui","pages","journal","el:jhint:opacity"];renderSet();});
 await expect(page.locator('#ss #sb input[data-opacity="jhint"]')).toBeVisible();
});

test("Swipe Indicator exposes Font and Opacity controls and applies them to the correct elements",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","journal"];expandedSettingRow=null;activeInlineSetting=null;renderSet();document.querySelector("#ss").hidden=false;});
 const row=page.locator("#r-jhint");
 await expect(row.locator(".element-label-text")).toHaveText("Swipe Indicator");
 await row.locator(".setting-layer-toggle").click();
 const fontButton=row.locator('[data-inline-setting="jhint:font"]');
 const opacityButton=row.locator('[data-inline-setting="jhint:opacity"]');
 await expect(fontButton).toBeVisible();
 await expect(fontButton).toHaveText("Font");
 await expect(opacityButton).toBeVisible();
 await expect(opacityButton).toHaveText("Opacity");
 await fontButton.click();
 await expect(row.locator('[data-inline-panel="jhint:font"]')).toBeVisible();
 await expect(row.locator(".font-preview").first()).toBeVisible();
 await opacityButton.click();
 await expect(row.locator('[data-inline-panel="jhint:opacity"] input[data-opacity="jhint"]')).toBeVisible();
 await page.evaluate(()=>{S.ui.col.jhint="#E63946";S.ui.opacity.jhint=35;S.ui.fonts.jhint=FONT_OPTIONS[1];applyUI();openJournal(key(new Date()),false)});
 const hint=page.locator("#journalSwipeHint"),symbol=hint.locator(".jswipe-symbol");
 await expect(symbol).toHaveCount(1);
 const expectedFont=await page.evaluate(()=>FONT_OPTIONS[1]);
 const styles=await hint.evaluate(el=>({text:getComputedStyle(el).color,symbol:getComputedStyle(el.querySelector(".jswipe-symbol")).backgroundColor,labelFont:getComputedStyle(el.querySelector(".jswipe-label")).fontFamily,symbolFont:getComputedStyle(el.querySelector(".jswipe-symbol")).fontFamily}));
 expect(styles.text).not.toBe("rgb(230, 57, 70)");
 expect(styles.symbol).toBe(styles.text);
 expect(styles.labelFont).toContain(expectedFont);
 expect(styles.symbolFont.split(",")[0].replace(/["\']/g,"")).not.toBe(expectedFont);
});

test("Journal summary card keeps comfortable size and spacing below the clock",async({page})=>{
 await page.setViewportSize({width:390,height:844});
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>openJournal(key(new Date()),false));
 const card=page.locator("#journalPage .jsummary");
 const layout=await card.evaluate(el=>{const s=getComputedStyle(el);return{height:el.getBoundingClientRect().height,minHeight:parseFloat(s.minHeight),marginTop:parseFloat(s.marginTop),paddingTop:parseFloat(s.paddingTop),paddingBottom:parseFloat(s.paddingBottom)}});
 expect(layout.minHeight).toBeGreaterThanOrEqual(64);
 expect(layout.marginTop).toBeGreaterThanOrEqual(12);
 expect(layout.paddingTop).toBe(layout.paddingBottom);
 const insets=await card.evaluate(el=>{const r=el.getBoundingClientRect(),a=el.querySelector("small").getBoundingClientRect(),b=el.querySelector("b").getBoundingClientRect();return{top:a.top-r.top,bottom:r.bottom-b.bottom,gap:b.top-a.bottom}});
 expect(Math.abs(insets.top-insets.bottom)).toBeLessThanOrEqual(1);
 expect(insets.gap).toBeGreaterThanOrEqual(4);
});

test("Journal settings map Card Label and Card Time Values to the correct controls",async({page})=>{
 await page.goto("/Traku/index.html");
 await page.evaluate(()=>{setStack=["ui","pages","journal"];expandedSettingRow=null;activeInlineSetting=null;renderSet();});
 await expect(page.locator("#r-jcl .element-label-text")).toHaveText("Card Label");
 await expect(page.locator("#r-jcv .element-label-text")).toHaveText("Card Time Values");
 await expect(page.locator("#r-jblank")).toHaveCount(0);
 await expect(page.locator("#r-jwritten")).toHaveCount(0);
 await expect(page.locator("#ss #sb")).not.toContainText("Blank Journal Icon");
 await expect(page.locator("#ss #sb")).not.toContainText("Written Journal Icon");
 await page.evaluate(()=>{setStack=["ui","pages","home","home:table"];renderSet();});
 await expect(page.locator("#r-jblank .element-label-text")).toHaveText("Empty");
 await expect(page.locator("#r-jwritten .element-label-text")).toHaveText("Written");
});
