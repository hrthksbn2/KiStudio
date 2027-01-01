
const $=s=>document.querySelector(s);
/* 01 — Language strings and shared utilities */
const T={
en:{journal:"Journal",pastJournal:"Past journal",todayJournal:"Today’s journal",writeJournal:"Write today’s journal",pleaseWrite:"Please write today’s journal",saveJournal:"Save journal",editJournal:"Edit",mo:["January","February","March","April","May","June","July","August","September","October","November","December"],wd:["S","M","T","W","T","F","S"],add:"Add habit",none:"No habits yet. Add your first one.",nw:"New Habit",ed:"Edit habit",ph:"Habit name",phRenameHabit:"Rename habit",phRenameTheme:"Rename theme",phNewTheme:"New theme name",phRenameCategory:"Rename category",phNewCategory:"New category name",save:"Save",del:"Delete habit",del2:"Tap again to delete",err:"Name your habit first.",prev:"Previous month",next:"Next month",sw:"BM",swl:"Switch to Bahasa Malaysia",se:"Settings",fo:"Font",rs:"Reset to default",animation:"Tick Animation",sound:"Sound",soundLibrary:"Sound Library",currentTickSound:"Current Tick",inUse:"In use",preview:"Preview",on:"On",off:"Off",cp:"Copy",ps:"Paste",au:"Follow category",go:"Add",og:"Organize",ot:"Other",cx:"Cancel",sa:"Saturation",mv:"Drag to move",lg:"Language",cps:"Copy size",pss:"Paste size",gm:"Wake up &amp; Sleep",gj:"Journal",tmw:"Wake up",tms:"Sleep",hl:"Header Card",hc:"Header cards",hcon:"On",hcoff:"Off",enable:"Enable",disable:"Disable",ba:"Done / total",bb:"Avg wake &amp; sleep",bc:"Best streaks",bd:"Percent done",p1:"Today",p2:"Week",p3:"Month",p4:"Year",bs:"Streak",cu:"now",dy:"d",cl:"Close",dash:"Dashboard",pastMonths:"Past Months",noPastMonths:"No completed month records yet.",pastMonthsNote:"Historical rates use the current active habit list.",cal:"Calendar",gdb:"Dashboard",gkl:"Calendar",n_pd:"Percent &amp; ticks",n_ws:"Wake up &amp; sleep",n_sd:"Sleep duration",n_st:"Streaks",n_tt:"Total ticks",n_bd:"Best day / weekday / month",n_th:"Top &amp; worst habit",s_pd:"% &amp; ticks",s_ws:"Wake/sleep",s_sd:"Sleep dur.",s_st:"Streaks",s_tt:"Total",s_bd:"Best day",s_th:"Top/worst",f_sd:"Duration",f_rn:"Running",f_h:"habits",f_tt:"Total",f_k:"ticks",f_bd:"Best day",f_bw:"Best wkday",f_bm:"Best month",d_bd:"Best day",d_bm:"Best month",gdash:"Go to dashboard",gtbl:"Go to table",gcal:"Go to calendar",dsd:"Sleep duration",overslept:"Overslept",lateSleep:"Late sleep",last30:"past 30 days",dbs:"Best streak",das:"Running streaks",dpd:"Perfect days",dta:"Total ticks",dbw:"Best weekday",dtp:"Top habit",dlh:"Top Lazy",dtr:"Trend",dr1:"40 days",dr2:"12 weeks",dr3:"12 months",dbh:"By habit \u00b7 this month",dall:"all habits",wdf:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],gd:"Dark",gl:"Light",be:"Spare box 1",bf:"Spare box 2",emp:"Empty. Reserved for a future indicator.",wkl:"Week",dd:"Day / Date",tcl:"Clear",szl:"Size",tc:"Tick",lo:"Opacity",lt:"Thickness",sh:"Shape",s1:"Circle",s2:"Square",s3:"X",s4:"Check",s5:"Checkbox",co:"Color &amp; Size",gp:"Page",gh:"Header",gt:"Table",gb:"Bottom bar",bk:"Back",c0:"No Categories",sc:"Sub-category",sn:"Add sub-category",ca:"Categories",ac:"Add category",nc:"New category",dc:"Delete?",el:["Background","App Name","Year","Month","Arrows","Habit Names","Dates","Weekday Letters","Grid Lines","Tick","Today Column","Add Button","Settings Icon","Bottom Bar","Header","Weekend","Category Name","Wake up Time","Sleep Time","Week Border","Week Names","Row Label","Card Background","Card Label","Card Value","Card Note","Section Titles","Chart Line","Chart Label","Habit Rows","Calendar Weekdays","Calendar Day Numbers","Hijri Date","Day Ticks","Progress Fill","Day Background","Today Outline","Weekend Background","Weekdays Background","Journal Title","Journal Day &amp; Date","Journal Time","Writing Text","Writing Lines","Card Background","Card Border","Card Label","Card Time Values","Swipe Indicator","Blank Journal Icon","Written Journal Icon","Header Card Background","Header Card Text"]},
ms:{journal:"Jurnal",pastJournal:"Jurnal lepas",todayJournal:"Jurnal hari ini",writeJournal:"Tulis jurnal hari ini",pleaseWrite:"Sila tulis jurnal hari ini",saveJournal:"Simpan jurnal",editJournal:"Edit",mo:["Januari","Februari","Mac","April","Mei","Jun","Julai","Ogos","September","Oktober","November","Disember"],wd:["A","I","S","R","K","J","S"],add:"Tambah tabiat",none:"Belum ada tabiat. Tambah yang pertama.",nw:"Tabiat baharu",ed:"Ubah tabiat",ph:"Nama tabiat",phRenameHabit:"Ubah nama tabiat",phRenameTheme:"Ubah nama tema",phNewTheme:"Nama tema baharu",phRenameCategory:"Ubah nama kategori",phNewCategory:"Nama kategori baharu",save:"Simpan",del:"Padam tabiat",del2:"Tekan sekali lagi untuk padam",err:"Isi nama tabiat dahulu.",prev:"Bulan sebelum",next:"Bulan seterusnya",sw:"EN",swl:"Switch to English",se:"Tetapan",fo:"Fon",rs:"Set semula ke asal",animation:"Animasi Tick",sound:"Bunyi",soundLibrary:"Pustaka Bunyi",currentTickSound:"Bunyi Tick Semasa",inUse:"Sedang digunakan",preview:"Pratonton",on:"Hidup",off:"Mati",cp:"Salin",ps:"Tampal",au:"Ikut kategori",go:"Tambah",og:"Susun",ot:"Lain-lain",cx:"Batal",sa:"Ketepuan warna",mv:"Seret untuk alih",lg:"Bahasa",cps:"Salin saiz",pss:"Tampal saiz",gm:"Bangun &amp; Tidur",gj:"Jurnal",tmw:"Bangun",tms:"Tidur",hl:"Header Card",hc:"Kad header",hcon:"Hidup",hcoff:"Mati",enable:"Hidupkan",disable:"Matikan",ym:"Tahun &amp; Bulan",pL:"Kiri",pC:"Tengah",pR:"Kanan",ba:"Siap / jumlah",bb:"Purata bangun &amp; tidur",bc:"Streak terbaik",bd:"Peratus siap",p1:"Hari ini",p2:"Minggu",p3:"Bulan",p4:"Tahun",bs:"Streak",cu:"kini",dy:"h",cl:"Tutup",dash:"Papan pemuka",pastMonths:"Bulan lepas",noPastMonths:"Belum ada rekod bulan lengkap.",pastMonthsNote:"Kadar sejarah menggunakan senarai tabiat aktif semasa.",cal:"Kalendar",gdb:"Papan pemuka",gkl:"Kalendar",n_pd:"Peratus &amp; tick",n_ws:"Bangun &amp; tidur",n_sd:"Tempoh tidur",n_st:"Streak",n_tt:"Jumlah tick",n_bd:"Hari / hari minggu / bulan terbaik",n_th:"Tabiat terbaik &amp; lemah",s_pd:"% &amp; tick",s_ws:"Bangun/tidur",s_sd:"Tempoh",s_st:"Streak",s_tt:"Jumlah",s_bd:"Terbaik",s_th:"Atas/bawah",f_sd:"Tempoh",f_rn:"Berjalan",f_h:"tabiat",f_tt:"Jumlah",f_k:"tick",f_bd:"Hari top",f_bw:"Hari mgu",f_bm:"Bulan top",d_bd:"Hari terbaik",d_bm:"Bulan terbaik",gdash:"Pergi ke papan pemuka",gtbl:"Pergi ke jadual",gcal:"Pergi ke kalendar",dsd:"Tempoh tidur",overslept:"Bangun lewat",lateSleep:"Tidur lewat",last30:"30 hari lepas",dbs:"Streak terbaik",das:"Streak berjalan",dpd:"Hari sempurna",dta:"Jumlah tick",dbw:"Hari terbaik",dtp:"Tabiat terbaik",dlh:"Top Lazy",dtr:"Trend",dr1:"40 hari",dr2:"12 minggu",dr3:"12 bulan",dbh:"Ikut tabiat \u00b7 bulan ini",dall:"semua tabiat",wdf:["Ahad","Isnin","Selasa","Rabu","Khamis","Jumaat","Sabtu"],gd:"Gelap",gl:"Cerah",be:"Kotak kosong 1",bf:"Kotak kosong 2",emp:"Kosong. Disediakan untuk penunjuk akan datang.",wkl:"Minggu",dd:"Hari / Tarikh",tcl:"Kosongkan",szl:"Saiz",tc:"Tanda",lo:"Kelegapan",lt:"Ketebalan",sh:"Bentuk",s1:"Bulat",s2:"Segi empat",s3:"X",s4:"Tanda semak",s5:"Kotak semak",co:"Warna &amp; Saiz",gp:"Halaman",gh:"Kepala",gt:"Jadual",gb:"Bar bawah",bk:"Kembali",c0:"Belum ada kategori. Tambah daripada borang tabiat.",sc:"Sub-kategori",sn:"Tambah sub-kategori",ca:"Kategori",ac:"Tambah kategori",nc:"Kategori baharu",dc:"Padam?",el:["Latar","Nama App","Tahun","Bulan","Anak Panah","Nama Tabiat","Tarikh","Huruf Hari","Garisan Jadual","Tanda","Lajur Hari Ini","Butang Tambah","Ikon Tetapan","Bar Bawah","Kepala","Hujung Minggu","Nama Kategori","Masa Bangun","Masa Tidur","Garisan Minggu","Nama Minggu","Label Baris","Latar Kad","Label Kad","Nilai Kad","Nota Kad","Tajuk Bahagian","Garisan Carta","Label Carta","Baris Tabiat","Hari Kalendar","Nombor Hari","Tarikh Hijrah","Tick Hari","Warna Isian","Latar Hari","Bingkai Hari Ini","Latar Hujung Minggu","Latar Hari Bekerja","Tajuk Jurnal","Hari &amp; Tarikh Jurnal","Masa Jurnal","Tulisan Jurnal","Garisan Tulisan","Latar Kad","Bingkai Kad","Label Kad","Masa Dalam Kad","Petunjuk Swipe","Ikon Jurnal Kosong","Ikon Jurnal Bertulis","Latar Kad Header","Teks Kad Header"]}};
const p2=n=>String(n).padStart(2,"0");
const monthShort=m=>["JAN","FEB","MAC","APR","MAY","JUN","JLY","AUG","SEP","OCT","NOV","DEC"][m]||"–";
const key=d=>d.getFullYear()+"-"+p2(d.getMonth()+1)+"-"+p2(d.getDate());
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
/* 02 — Persistent state, backup and restore */
const LS="tabiat.v1";
let resetConfirmStep=0,clearDataConfirmStep=0;
const THEME_LS="traku.themes.v1";
const ORIGINAL_THEME_UI={"col":{"app":"#2b6ac6","mo":"#e64500","ar":"#2b6ac6","bg":"#27282B","holdMain":"#901010","ad":"#e64500","dch":"#2b6ac6","tw":"#D8D6C9","ts":"#e64500","jdate":"#D8D6C9","jtime":"#e64500","jtext":"#D8D6C9","jline":"#171717","jcardbg":"#27282B","jcl":"#D8D6C9","jcv":"#2b6ac6","nm":"#D8D6C9","holdSecond":"#D8D6C9","hd":"#27282B","we":"#313131","jblank":"#d8d6c9","jwritten":"#e64500","yr":"#D8D6C9","hcb":"#e64500","dt":"#e64500","ln":"#313131","cn":"#D8D6C9","wb":"#8C1515","tk":"#e64500","bar":"#27282B","dcs":"#d8d6c9","dcl":"#2b6ac6","confirmBtn":"#303236","td":"#8c1515","selectedItem":"#e64500","rl":"#D8D6C9","wk":"#2b6ac6","hcf":"#D8D6C9","jtoday":"#8C1515","calendarWeekend":"#313131","calendarWeekdays":"#313131","eventAddButton":"#8C1515","hijriDate":"#2b6ac6","ktd":"#8C1515","eventGregorianDate":"#e64500","eventHijriDate":"#2b6ac6","evAnniversary":"#c93a8d","evBirthday":"#ea0000","evPublicHoliday":"#0099ec","evIslamicEvent":"#419b50","evReligiousFestival":"#5e52e4","evCulturalFestival":"#ffe430","evNationalDay":"#09a1bf","evInternationalDay":"#d7cc89","evAwarenessDay":"#bdd8ed","evFamilyAppreciation":"#e48b86","kct":"#D8D6C9","actionLight":"#d8d6c9","sbt":"#e64500","actionDark":"#000000","symbolGlobal":"#2b6ac6","dcv":"#e64500","jcardborder":"#171717","st":"#D8D6C9","dhd":"#2b6ac6","wd":"#2b6ac6","jhead":"#D8D6C9","kfl":"#e64500","kwd":"#D8D6C9","journalSwipe":"#e64500","tdd":"#D8D6C9","kbs":"#8C1515","eventTitle":"#D8D6C9","eventLabel":"#D8D6C9","eventInfo":"#D8D6C9","kdn":"#D8D6C9","dhp":"#e64500","sit":"#D8D6C9","sbg":"#27282B","shd":"#D8D6C9","placeholderText":"#D8D6C9","sln":"#171717","dcb":"#313131"},"sz":{"ar":18,"mo":40,"app":10,"hcf":12,"shd":12,"jhead":15,"jdate":13,"jtime":10,"jtext":13,"jcv":17,"yr":23,"dcs":8,"sit":12,"eventInfo":7,"sbt":11,"evBirthday":10,"evAnniversary":10,"evPublicHoliday":10,"evIslamicEvent":10,"evReligiousFestival":10,"evCulturalFestival":10,"evNationalDay":10,"evInternationalDay":10,"evAwarenessDay":10,"evFamilyAppreciation":10,"jtoday":13,"dcv":30,"dcl":12,"symbolGlobal":18,"actionSymbol":20,"journalSwipe":11,"eventAddButton":24},"hl":{"a":1,"b":2,"c":5,"d":6,"e":3,"f":4},"hc":["pd","ws","sd","st","tt","bd"],"opacity":{"app":100,"shd":100,"jline":100,"wb":50,"ar":100,"bar":49,"sln":35,"hcb":100,"journalSwipe":100,"kfl":100},"fonts":{"app":"Digital Play St","yr":"Symtext","mo":"Symtext","hcf":"Digital Play St","di":"Symtext","dt":"Symtext","wd":"Symtext","cn":"Symtext","catlist":"Symtext","tw":"Symtext","ts":"Symtext","rl":"Symtext","timePicker":"Symtext","dhd":"Symtext","dcl":"Symtext","dcv":"Digital Play St","dcs":"Symtext","dhr":"Symtext","sit":"Symtext","shd":"Symtext","jhead":"Symtext","jdate":"Symtext","jtime":"Symtext","jtext":"Symtext","jcl":"Symtext","jcv":"Symtext","nm":"Symtext","ar":"Symtext","confirmBtn":"Symtext","wk":"Symtext","settings":"Symtext","placeholderText":"Symtext","kdn":"Digital Play St","calendarWeekend":"Digital Play St","hijriDate":"Digital Play St","eventTitle":"Symtext","eventLabel":"Symtext","eventGregorianDate":"Digital Play St","eventHijriDate":"Digital Play St","eventInfo":"Symtext","kct":"Symtext","sbt":"Symtext","jtoday":"Symtext","journalSwipe":"Symtext","kwd":"Symtext","dhp":"Symtext"},"tick":"x","tickAnimation":"bubble","wo":57,"lo":100,"appEnabled":true,"startDay":"friday","tickSound":"pixel","soundMuted":false,"fontMigrationVersion":1};
let S={habits:[],logs:{},journals:{},t:0,lang:"en"};
let hasStoredState=false;
try{const r=localStorage.getItem(LS);if(r){S=JSON.parse(r);hasStoredState=true}}catch(e){}
function isRecord(value){return !!value&&typeof value==="object"&&!Array.isArray(value)}
function normalizeState(value){
 const state=isRecord(value)?value:{};
 if(!Array.isArray(state.habits))state.habits=[];
 if(!isRecord(state.logs))state.logs={};
 for(const [date,items] of Object.entries(state.logs))if(!Array.isArray(items))state.logs[date]=[];
 if(!isRecord(state.journals))state.journals={};
 if(!isRecord(state.tm))state.tm={};
 for(const [date,entry] of Object.entries(state.tm))if(!isRecord(entry))delete state.tm[date];
 if(!Array.isArray(state.cats))state.cats=null;
 if(!Array.isArray(state.eventCategories))state.eventCategories=[];
 if(!Array.isArray(state.events))state.events=[];
 if(!isRecord(state.ui))state.ui={};
 for(const key of ["col","sz","opacity","fonts"])if(!isRecord(state.ui[key]))state.ui[key]={};
 delete state.ui.dashOrder;
 state.lang=state.lang==="ms"?"ms":"en";
 state.t=Number.isFinite(Number(state.t))?Number(state.t):0;
 return state;
}
S=normalizeState(S);
if(!hasStoredState)S.ui=JSON.parse(JSON.stringify(ORIGINAL_THEME_UI));
for(const group of ["col","sz","opacity","fonts"]){if(S.ui[group].sbt==null&&S.ui[group].expandArrow!=null)S.ui[group].sbt=S.ui[group].expandArrow;delete S.ui[group].expandArrow;}
const L=()=>T[S.lang==="ms"?"ms":"en"];
const iconMarkup=(name,label)=>`<span class="traku-action-icon" data-icon="${name}" aria-hidden="true"></span><span class="traku-sr-only">&gt;${esc(label||name)}&lt;</span>`;
const actionText=(kind,label)=>iconMarkup(label==="Yes"?"yes":label==="No"?"no":kind==="clear"?"delete":kind,label||(kind==="save"?L().save:kind==="clear"?L().tcl:L().cx));
let cur=new Date(),scr=true,ref=null,tm,ed=null,dz=false;
cur=new Date(cur.getFullYear(),cur.getMonth(),1);

function save(){S.t=Date.now();try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}clearTimeout(tm);tm=setTimeout(push,700)}
 function exportBackup(){
  try{
   const payload={app:"Traku",formatVersion:2,exportedAt:new Date().toISOString(),data:S,themes:readThemes()};
   const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});
   const url=URL.createObjectURL(blob),a=document.createElement("a");
   a.href=url;a.download="Traku-Backup-"+new Date().toISOString().slice(0,10)+".json";
   document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);return true;
  }catch(e){alert("Backup export failed. Please try again.");return false}
 }
 function importBackup(file){
  if(!file)return;
  const reader=new FileReader();
  reader.onload=()=>{
   try{
    const parsed=JSON.parse(String(reader.result||""));
    const wrapped=parsed&&(parsed.app==="Traku"||parsed.app==="Habitrack")&&parsed.data;
    const data=wrapped?parsed.data:parsed;
    const hasThemes=!!(wrapped&&Object.prototype.hasOwnProperty.call(parsed,"themes"));
    if(!data||!Array.isArray(data.habits)||!data.logs||typeof data.logs!=="object"||Array.isArray(data.logs))throw new Error("Invalid backup");
    if(hasThemes&&!Array.isArray(parsed.themes))throw new Error("Invalid themes backup");
    if(!confirm("Import this backup? Your current Traku data will be replaced. Saved Themes will also be replaced when included in this backup. Export your current data first if you want to keep it."))return;
    if(hasThemes)writeThemes(parsed.themes);
    S=normalizeState({...data});save();
    setStack=[];expandedSettingRow=null;activeInlineSetting=null;render();renderSet();
    alert(hasThemes?"Backup and Saved Themes imported successfully.":"Backup imported successfully. Existing Saved Themes were kept because this older backup does not contain them.");
   }catch(e){alert("This file is not a valid Traku backup. Your current data was not changed.")}
  };
  reader.onerror=()=>alert("Could not read this backup file.");
  reader.readAsText(file);
 }
async function push(){if(!ref)return;try{await ref.set({t:S.t,j:JSON.stringify(S)})}catch(e){}}
(async()=>{try{
 if(!window.claude||!claude.use)return;
 const db=await claude.use("db"),u=await claude.use("user");
 if(!db||!u)return;
 const id=await u.id();if(!id)return;
 ref=db.doc("data/users/"+id+"/habit");
 const s=await ref.get();
 if(s.exists){const r=s.data();
  if(r&&r.t>(S.t||0)){S=normalizeState(JSON.parse(r.j));try{localStorage.setItem(LS,JSON.stringify(S))}catch(e){}render()}
  else if(r&&r.t<(S.t||0))push();
 }else if(S.habits.length)push();
}catch(e){}})();

/* 03 — Table and journal rendering */
const done=(h,k)=>(S.logs[k]||[]).includes(h.id);

const tmFmt=t=>{if(!t)return "";const q=t.split(":").map(Number),h12=((q[0]+11)%12)+1;return `<span>${h12}:${p2(q[1])}</span><small>${q[0]<12?"am":"pm"}</small>`};
const tcell=(w,k,d,y,m,tk)=>{const t=(S.tm[k]||{})[w],we=[0,6].includes(new Date(y,m,d).getDay()),l=L();return `<td class="tz${we?" we":""}${d%7===0&&d<new Date(y,m+1,0).getDate()?" wb":""}"><button type="button" class="tmb ${w}" data-tm="${w}" data-k="${k}" aria-label="${w==="w"?l.tmw:l.tms}, ${d} ${l.mo[m]}" ${k>tk?"disabled":""}>${tmFmt(t)}</button></td>`};

function render(){
 // Milestone is derived UI, not persistent state. Release its large yearly grid as soon as its page is left.
 const milestoneRoot=$("#milestone");
 if(pgN!=="milestone"&&milestoneRoot&&milestoneRoot.childElementCount)milestoneRoot.replaceChildren();
 // Leaving Home always ends Organizer Mode before the bottom bar is synchronized.
 if(pgN!=="table"){
  if(orgOn){orgFitCleanup?.();orgFitCleanup=null;orgOn=false;}
  document.documentElement.classList.remove("org");
 }
 // Keep page-layer visibility owned by pgN on every render, not only setPage().
 // This prevents stale organizer controls from a previously rendered page leaking into the bottom bar.
 $("#v").hidden=pgN!=="table";$("#dash").hidden=pgN!=="dash";$("#cal").hidden=pgN!=="cal";$("#milestone").hidden=pgN!=="milestone";
 const organizerBar=$("#obar");if(organizerBar){const inactive=pgN!=="table"||!orgOn;organizerBar.hidden=inactive;if(inactive)organizerBar.style.setProperty("display","none","important");else organizerBar.style.removeProperty("display");}
 document.documentElement.classList.toggle("table-page",pgN==="table");
 applyUI();renderStats();
 const l=L(),y=cur.getFullYear(),m=cur.getMonth(),n=new Date(y,m+1,0).getDate(),tk=key(new Date()),now=new Date();
 document.documentElement.lang=S.lang==="ms"?"ms":"en";
 $("#mt").textContent=l.mo[m];$("#yr").textContent=y;
 $("#pv").setAttribute("aria-label",l.prev);$("#nx").setAttribute("aria-label",l.next);
 barUI();if(pgN==="dash"){$("#mt").textContent=l.dash;$("#yr").textContent=now.getDate()+" "+l.mo[now.getMonth()]+" "+now.getFullYear()}else if(pgN==="milestone"){$("#mt").textContent="Milestone";$("#yr").textContent=now.getFullYear()}
 if(pgN==="dash")renderDash();else if(pgN==="cal")renderCal();else if(pgN==="milestone")renderMilestone();
 const old=$("#tw"),sl=old?old.scrollLeft:0;
 let hd="",bd="",rw="",rs="";
 for(let d=1;d<=n;d++){const k=y+"-"+p2(m+1)+"-"+p2(d);
  const todayLetterStyle=k===tk?' style="color:var(--c-twd,var(--c-wd))"':"",todayDateStyle=k===tk?' style="color:var(--c-tdd,var(--c-dt))"':"";hd+=`<th scope="col" class="${[0,6].includes(new Date(y,m,d).getDay())?"we":""}${k===tk?" td":""}${d%7===0&&d<n?" wb":""}"><i${todayLetterStyle}>${l.wd[new Date(y,m,d).getDay()]}</i><b${todayDateStyle}>${d}</b></th>`;rw+=tcell("w",k,d,y,m,tk);rs+=tcell("s",k,d,y,m,tk)}
 let wr="";for(let q=1;q<=Math.ceil(n/7);q++){const a=(q-1)*7+1,b=Math.min(q*7,n),len=b-a+1,cw=y===now.getFullYear()&&m===now.getMonth()&&now.getDate()>=a&&now.getDate()<=b;wr+=`<th class="wkh${b<n?" wb":""}${cw?" nowk":""}" colspan="${len}" scope="colgroup"><span>W${q}</span></th>`}
 const grp=[...S.cats.map(c=>[c,catHabits(c)]),[null,S.habits.filter(h=>!S.cats.some(c=>c.id===h.cat))]];
 const bgh=curHex("--bg");
 for(const [cat,hs] of grp){if(!hs.length)continue;let gb="";
  if(cat)gb+=`<tr class="ch" style="--ck:${cat.col};--cc:${lum(mixh(bgh,cat.col,.22))>.18?"#000":"#fff"}"><th colspan="${n+1}" scope="colgroup"><div class="cl">${esc(cat.n)}</div></th></tr>`;
  let pv=null;for(const h of hs){const sv=subSat(cat,h.sub);if(cat&&pv!==null&&sv!==pv)gb+=`<tr class="cs" style="--ck:${cat.col}"><th class="nm"></th><td colspan="${n}"></td></tr>`;pv=sv;let c="";
  for(let d=1;d<=n;d++){const k=y+"-"+p2(m+1)+"-"+p2(d),on=done(h,k);
   c+=`<td class="${k===tk?"td ":""}${[0,6].includes(new Date(y,m,d).getDay())?"we":""}${d%7===0&&d<n?" wb":""}"><button class="c" data-t="${h.id}" data-k="${k}" aria-pressed="${on}" aria-label="${esc(h.n)}, ${d} ${l.mo[m]}" ${k>tk?"disabled":""}>${on?"•":""}</button></td>`}
  gb+=`<tr data-hid="${h.id}" data-es="${sv}"${cat?` style="--ck:${mixc(cat.col,sv)}"`:""}><th scope="row" class="nm"><button type="button" data-edit="${h.id}" aria-label="Edit habit: ${esc(h.n)}"><span class="habit-name-text">${esc(h.n)}</span></button></th>${c}</tr>`}
  bd+=`<tbody class="grp" data-cid="${cat?cat.id:""}">${gb}</tbody>`}
 const bookIcon=`<span class="table-journal-icon" aria-hidden="true"></span>`;
 const pencilIcon=`<span class="table-write-icon" aria-hidden="true"></span>`;
 let pastJ="",editJ="";
 for(let d=1;d<=n;d++){const k=y+"-"+p2(m+1)+"-"+p2(d),available=k<=tk,isToday=k===tk;const entry=S.journals[k],written=!!(entry&&((entry.title||"").trim()||(entry.text||"").trim()));pastJ+=`<td>${available?`<button type="button" class="jcell ${written?"written":"blank"}" data-journal="${k}" aria-label="${l.pastJournal}, ${d} ${l.mo[m]}">${bookIcon}</button>`:""}</td>`;editJ+=`<td>${available?`<button type="button" class="jcell" data-journal-edit="${k}" aria-label="${l.writeJournal}, ${d} ${l.mo[m]}">${pencilIcon}</button>`:""}</td>`}
 const wakeRow=`<tbody class="default-items" data-default-item="w"><tr class="tzr default-time-row w"><th scope="row" class="nm"><span class="tl">${l.tmw}</span></th>${rw}</tr></tbody>`,sleepRow=`<tbody class="default-items" data-default-item="s"><tr class="tzr default-time-row s"><th scope="row" class="nm"><span class="tl">${l.tms}</span></th>${rs}</tr></tbody>`;
 if(!S.habits.length)bd=`<tbody class="empty-habits"><tr><td class="none" colspan="${n+1}">${l.none}</td></tr></tbody>`;
 $("#v").innerHTML=`<div class="tw" id="tw"><table><thead><tr class="wkr"><th class="nm"><span class="cl2">${l.wkl}</span></th>${wr}</tr><tr class="jr"><th class="nm"><span class="cl2">Journal</span></th>${pastJ}</tr><tr><th class="nm"><span class="cl2">${l.dd}</span></th>${hd}</tr></thead>${wakeRow}${bd}${sleepRow}<tfoot><tr class="jr"><th class="nm"><span class="cl2">Write</span></th>${editJ}</tr></tfoot></table></div>`;
  $("#v").querySelectorAll("button[data-edit]").forEach(button=>button.addEventListener("click",event=>{event.preventDefault();event.stopPropagation();openSheet(button.dataset.edit)}));
 $("#v").querySelectorAll("button[data-tm]").forEach(b=>b.addEventListener("click",e=>{if(orgOn)return;e.preventDefault();e.stopPropagation();openTime(b.dataset.tm,b.dataset.k)}));
 const tw=$("#tw");
 if(scr){scr=false;tw.scrollLeft=(y===now.getFullYear()&&m===now.getMonth())?Math.max(0,(now.getDate()-3)*36):0}
 else tw.scrollLeft=sl;
 fitTableViewport();
 tw.addEventListener("scroll",()=>updateTableEdgeLock(tw),{passive:true});
 updateTableEdgeLock(tw);
}

let activeJournalKey=null,activeJournalEditable=false,journalInitialValue="";
function journalDateLabel(k){const d=new Date(k+"T00:00:00"),l=L();return l.wdf[d.getDay()]+", "+d.getDate()+" "+l.mo[d.getMonth()]+" "+d.getFullYear()}
function journalCurrentValue(){return JSON.stringify([$("#journalTitle").value.trim(),$("#journalText").value])}
function journalHasChanges(){return activeJournalEditable&&journalCurrentValue()!==journalInitialValue}

function updateJournalConfirmBar(){const bar=$("#journalConfirmBar");if(!bar)return;bar.hidden=!journalHasChanges();$("#journalConfirmCancel").innerHTML=actionText("cancel");$("#journalConfirmSave").innerHTML=actionText("save")}
let journalPendingDestination=null;
function continueAfterJournalClose(destination){if(!destination)return;if(destination==="settings"){showSwipeSettings();return}navigateSwipePage(destination)}
function cancelJournalEdit(){const destination=journalPendingDestination;journalPendingDestination=null;closeJournal();if(destination)continueAfterJournalClose(destination);else render()}
function openJournal(k,editable){const todayKey=key(new Date()),isToday=k===todayKey;editable=editable||isToday;activeJournalKey=k;activeJournalEditable=editable;const l=L();let entry=S.journals[k];if(editable&&!entry)entry={text:"",title:"",createdAt:new Date().toISOString()};const stamp=entry&&entry.createdAt?new Date(entry.createdAt):new Date(k+"T12:00:00");const dateLabel=$("#journalDate");dateLabel.textContent=journalDateLabel(k);if(isToday){const todayLabel=document.createElement("span");todayLabel.className="today-label";todayLabel.textContent=" · TODAY";dateLabel.appendChild(todayLabel)}$("#journalTime").textContent=entry&&entry.createdAt?stamp.toLocaleTimeString(S.lang==="ms"?"ms-MY":"en-MY",{hour:"numeric",minute:"2-digit"}):"";const times=S.tm[k]||{};$("#journalWakeLabel").textContent=S.lang==="ms"?"Bangun":"Wake up";$("#journalSleepLabel").textContent=S.lang==="ms"?"Tidur":"Sleep";$("#journalWakeValue").textContent=fmtA(times.w);$("#journalSleepValue").textContent=fmtA(times.s);const title=$("#journalTitle");title.value=(entry&&entry.title)||"";title.readOnly=!editable;title.placeholder=S.lang==="ms"?"Tajuk":"Title";const area=$("#journalText");area.value=(entry&&entry.text)||"";area.readOnly=!editable;area.placeholder=editable?l.writeJournal:"";journalInitialValue=journalCurrentValue();$("#journalEdit").hidden=editable||isToday;$("#journalConfirmBar").hidden=true;$("#journalPage").hidden=false;document.body.classList.add("journal-open");document.body.style.overflow="hidden";barUI()}
function editJournal(){activeJournalEditable=true;$("#journalTitle").readOnly=false;const area=$("#journalText");area.readOnly=false;area.placeholder=L().writeJournal;$("#journalEdit").hidden=true;updateJournalConfirmBar();$("#journalTitle").focus({preventScroll:true})}
function closeJournal(){$("#journalConfirmBar").hidden=true;$("#journalPage").hidden=true;document.body.classList.remove("journal-open");document.body.style.overflow="";barUI()}
function saveJournal(){const k=activeJournalKey||key(new Date()),entry=S.journals[k]||{createdAt:new Date().toISOString()};if(!entry.createdAt)entry.createdAt=new Date().toISOString();entry.title=$("#journalTitle").value.trim();entry.text=$("#journalText").value;S.journals[k]=entry;save();const destination=journalPendingDestination;journalPendingDestination=null;closeJournal();if(destination)continueAfterJournalClose(destination);else render()}
function requestJournalClose(destination=null){journalPendingDestination=destination;if(!journalHasChanges()){journalPendingDestination=null;closeJournal();if(destination)continueAfterJournalClose(destination);return}updateJournalConfirmBar()}

/* 04 — Appearance tokens and UI preferences */
const EL=[["bg","--bg"],["app","--c-app",13,7,40],["yr","--c-yr",15,7,40],["mo","--c-mo",20,7,40],["ar","--c-ar",16,7,40],["nm","--c-nm",11,7,40],["dt","--c-dt",11,7,40],["wd","--c-wd",11,7,40],["ln","--gl"],["tk","--c-tk",26,6,26],["td","--c-td"],["ad","--c-ad"],["st","--c-st"],["bar","--c-bar"],["hd","--c-hd"],["we","--c-we"],["cn","--c-cn",11,7,40],["tw","--c-tw",11,7,40],["ts","--c-ts",11,7,40],["wb","--c-wb",2,1,6],["wk","--c-wk",11,7,40],["rl","--c-rl",11,7,40],["dcb","--c-dcb"],["dcl","--c-dcl",9,7,40],["dcv","--c-dcv",24,7,40],["dcs","--c-dcs",11,7,40],["dhd","--c-dhd",11,7,40],["dch","--c-dch"],["dclb","--c-dclb"],["dhr","--c-dhr",12,7,40],["dhp","--c-dhp",12,7,17],["kwd","--c-kwd",10,7,40],["kdn","--c-kdn",12,7,40],["hijriDate","--c-hijriDate",9,7,40],["kct","--c-kct",9,7,40],["kfl","--c-kfl"],["kbs","--c-kbs"],["ktd","--c-ktd"],["calendarWeekend","--c-calendarWeekend",12,7,40],["calendarWeekdays","--c-calendarWeekdays"],["jhead","--c-jhead",14,7,40],["jdate","--c-jdate",20,7,40],["jtime","--c-jtime",13,7,40],["jtext","--c-jtext",17,7,40],["jline","--c-jline"],["jcardbg","--c-jcardbg"],["jcardborder","--c-jcardborder"],["jcl","--c-jcl",11,7,40],["jcv","--c-jcv",16,7,40],["journalSwipe","--c-journalSwipe",11,7,17],["jblank","--c-jblank"],["jwritten","--c-jwritten"],["write","--c-write"],["hcb","--c-hcb"],["hcf","--c-hcf",13,7,40],["di","--c-di",11,7,40],["sbg","--c-sbg"],["shd","--c-shd",14,7,40],["sit","--c-sit",14,7,40],["selectedItem","--c-selectedItem",11,7,40],["stx","--c-stx",13,7,40],["sbt","--c-sbt",12,7,40],["sln","--c-sln"],["symbolGlobal","--c-symbolGlobal"],["timePicker","--c-timePicker",16,7,40],["twd","--c-twd",11,7,40],["tdd","--c-tdd",11,7,40],["eventLabel","--c-eventLabel",12,7,40],["eventGregorianDate","--c-eventGregorianDate",11,7,40],["eventHijriDate","--c-eventHijriDate",10,7,40],["eventInfo","--c-eventInfo",10,7,40],["eventAddButton","--c-eventAddButton",32,24,48],["evBirthday","--c-evBirthday",12,7,40],["evAnniversary","--c-evAnniversary",12,7,40],["evPublicHoliday","--c-evPublicHoliday",12,7,40],["evIslamicEvent","--c-evIslamicEvent",12,7,40],["evReligiousFestival","--c-evReligiousFestival",12,7,40],["evCulturalFestival","--c-evCulturalFestival",12,7,40],["evNationalDay","--c-evNationalDay",12,7,40],["evInternationalDay","--c-evInternationalDay",12,7,40],["evAwarenessDay","--c-evAwarenessDay",12,7,40],["evFamilyAppreciation","--c-evFamilyAppreciation",12,7,40],["jtoday","--c-jtoday",20,7,40],["actionSymbol","--c-actionSymbol",20,8,40],["infoIcon","--c-infoIcon"],["infoBackground","--c-infoBackground"],["infoContent","--c-infoContent"],["actionDark","--c-actionDark"],["actionLight","--c-actionLight"],["milestoneTicked","--c-milestoneTicked"],["milestoneUntick","--c-milestoneUntick"]];
const FONTS=["Plus Jakarta Sans","Inter","Space Grotesk","IBM Plex Mono","Square","TT Octosquares Trial Bold","Symtext","Digital Play St","Pixel Digivolve","digitalism","wwDigital","ARCADECLASSIC","ELEKTRA_"];
const DEFAULT_FONT="Symtext";
const PRESERVED_FONTS=new Set(["Symtext","Digital Play St"]);
function normalizeFontPreferences(ui){
 if(!isRecord(ui)||ui.fontMigrationVersion===1)return false;
 if(!isRecord(ui.fonts))ui.fonts={};
 for(const [key,font] of Object.entries(ui.fonts))if(!PRESERVED_FONTS.has(font))ui.fonts[key]=DEFAULT_FONT;
 if(ui.font&&!PRESERVED_FONTS.has(ui.font))ui.font=DEFAULT_FONT;
 ui.fontMigrationVersion=1;
 return true;
}
const FONT_CATS=[{id:"hero",n:"Display / Hero",d:"Big headline numbers on Dashboard cards and Table header cards."},{id:"title",n:"Page Titles",d:"App name, year and month headings."},{id:"section",n:"Section Titles",d:"Dashboard section headings."},{id:"body",n:"Body Text",d:"Habit names and journal writing."},{id:"data",n:"Numbers / Data",d:"Small stats, dates and calendar numbers."},{id:"labels",n:"Labels / Captions",d:"Small labels, journal time and helper text."}];
const lum=h=>{const n=parseInt(h.slice(1),16),f=v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(n>>16)+.7152*f((n>>8)&255)+.0722*f(n&255)};
const FONT_GLYPHS="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
const FONT_WEIGHTS=Object.freeze({"TT Octosquares Trial Bold":700});
let FONT_GLYPH_METRICS={};
let FONT_NORMALIZATION={};
let FONT_NORMALIZATION_ERROR=null;
let FONT_NORMALIZATION_PROMISE=null;
async function buildFontNormalization(){
 const canvas=document.createElement("canvas"),ctx=canvas.getContext("2d");
 if(!ctx)throw new Error("Canvas text metrics are unavailable");
 await Promise.all(FONTS.map(name=>document.fonts.load((FONT_WEIGHTS[name]||400)+' 11px "'+name.replace(/"/g,'\\\"')+'"')));
 await document.fonts.ready;
 const areas={},metrics={};
 for(const name of FONTS){
  const weight=FONT_WEIGHTS[name]||400;
  ctx.font=weight+' 11px "'+name.replace(/"/g,'\\\"')+'",system-ui,sans-serif';
  const glyphAreas={};
  for(const glyph of FONT_GLYPHS){
   const m=ctx.measureText(glyph);
   let w=Math.abs(m.actualBoundingBoxLeft||0)+Math.abs(m.actualBoundingBoxRight||0);
   let h=Math.max(0,(m.actualBoundingBoxAscent||0)+(m.actualBoundingBoxDescent||0));
   if(!(w>0))w=Math.abs(m.width||0);
   if(!(h>0))h=Math.max(0,(m.fontBoundingBoxAscent||0)+(m.fontBoundingBoxDescent||0));
   if(!(w>0&&h>0))throw new Error('Unable to measure '+glyph+' in '+name);
   glyphAreas[glyph]=w*h;
  }
  if(Object.keys(glyphAreas).length!==FONT_GLYPHS.length)throw new Error('Incomplete alphabet metrics for '+name);
  areas[name]=glyphAreas;metrics[name]=glyphAreas;
 }
 const reference=areas.Symtext;
 if(!reference||Object.keys(reference).length!==52)throw new Error("Symtext reference metrics are incomplete");
 const scales={Symtext:1};
 for(const name of FONTS){
  if(name==="Symtext")continue;
  const ratios=[];
  for(const glyph of FONT_GLYPHS){
   const ref=reference[glyph],sample=areas[name]&&areas[name][glyph];
   if(!(ref>0&&sample>0))throw new Error('Missing '+glyph+' metrics for '+name);
   ratios.push(Math.sqrt(ref/sample));
  }
  scales[name]=Math.exp(ratios.reduce((sum,value)=>sum+Math.log(value),0)/ratios.length);
 }
 FONT_GLYPH_METRICS=metrics;
 return scales;
}
function syncActionSymbolContrast(){
 const dark=getComputedStyle(document.documentElement).getPropertyValue("--c-actionDark").trim()||"#000000";
 const light=getComputedStyle(document.documentElement).getPropertyValue("--c-actionLight").trim()||"#ffffff";
 document.querySelectorAll(".action-symbol,.add-icon,.calendar-icon,.home-icon,.journal-icon,.dashboard-icon,.milestone-icon,.organize-icon,.event-add-button .event-add-icon,.hold-orb .add-icon,.hold-orb .home-icon,.hold-orb .event-add-icon,.traku-action-icon").forEach(icon=>{
  const chain=[];for(let node=icon.parentElement;node&&node!==document.documentElement;node=node.parentElement)chain.push(node);
  let rgb=[255,255,255];
  for(const node of chain.reverse()){
   const values=getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
   if(!values||values.length<3)continue;
   const alpha=values.length>3?Math.max(0,Math.min(1,+values[3])):1;
   if(alpha<=0)continue;
   const fg=[+values[0],+values[1],+values[2]];
   rgb=fg.map((v,i)=>v*alpha+rgb[i]*(1-alpha));
  }
  const linear=v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4)};
  const luminance=.2126*linear(rgb[0])+.7152*linear(rgb[1])+.0722*linear(rgb[2]);
  const chosen=luminance>.18?dark:light;
  if(icon.style.getPropertyValue("--action-symbol-color")!==chosen)icon.style.setProperty("--action-symbol-color",chosen);
 });
}
let actionSymbolObserver=null;
function watchActionSymbolBackgrounds(){
 if(actionSymbolObserver||!document.documentElement)return;
 actionSymbolObserver=new MutationObserver(()=>syncActionSymbolContrast());
 actionSymbolObserver.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:["class","style","hidden"]});
 syncActionSymbolContrast();
}
function applyUI(){
 syncEventCategoryTokens();
 if(!S.cats)S.cats=DEFCATS.map(c=>({...c}));if(!S.tm)S.tm={};
 const u=S.ui||(S.ui={}),r=document.documentElement.style;
 const appName=document.querySelector(".app");if(appName)appName.hidden=u.appEnabled===false;
 if(!isRecord(u.col))u.col={};if(u.col.infoContent==null&&u.col.info!=null){u.col.infoContent=u.col.info;save()}if(!isRecord(u.sz))u.sz={};if(!isRecord(u.opacity))u.opacity={};if(!isRecord(u.fonts))u.fonts={};
  if(normalizeFontPreferences(u))save();
  /* Preserve saved Swipe Indicator preferences from the former jhint key. */
  for(const group of ["col","sz","opacity","fonts"]){if(u[group].journalSwipe==null&&u[group].jhint!=null)u[group].journalSwipe=u[group].jhint;delete u[group].jhint;}if(u.sz.actionSymbol==null&&u.sz.symbol!=null)u.sz.actionSymbol=u.sz.symbol;
  /* Legacy Settings Labels now share the Item Names controls. */
  if(!("appEnabled" in u))u.appEnabled=true;
  for(const group of ["col","sz","opacity"])if(u[group].symbolActive==null&&u[group].symbolGeneral!=null)u[group].symbolActive=u[group].symbolGeneral;for(const group of ["col","sz","opacity","fonts"])delete u[group].symbolGeneral;
   /* Migrate former Active controls into Action, now the single Active symbol row. */
   if(u.col.actionLight==null&&u.col.symbolActive!=null)u.col.actionLight=u.col.symbolActive;if(u.col.actionDark==null&&u.col.symbolActive!=null)u.col.actionDark=u.col.symbolActive;
   for(const group of ["sz","opacity","fonts"])if(u[group].actionSymbol==null&&u[group].symbolActive!=null)u[group].actionSymbol=u[group].symbolActive;
   for(const group of ["col","sz","opacity","fonts"])delete u[group].symbolActive;for(const group of ["col","sz","opacity","fonts"])if(u[group].sit==null&&u[group].stx!=null)u[group].sit=u[group].stx;
  for(const group of ["col","sz","opacity","fonts"])delete u[group].stx;
  for(const group of ["col","sz","fonts","opacity"])if(u[group].rl==null&&u[group].di!=null)u[group].rl=u[group].di;
  for(const group of ["col","sz","opacity","fonts"]){if(u[group].eventGregorianDate==null&&u[group].eventDate!=null)u[group].eventGregorianDate=u[group].eventDate;if(u[group].eventLabel==null&&u[group].eventName!=null)u[group].eventLabel=u[group].eventName;}
 
 if(!isRecord(u.hl))u.hl={a:1,b:2,c:5,d:6,e:3,f:4};delete u.hl.ym;if(u.hl.e==null){const us=[u.hl.a,u.hl.b,u.hl.c,u.hl.d],fr=[1,2,3,4,5,6].filter(n=>!us.includes(n));u.hl.e=fr[0];u.hl.f=fr[1]}delete document.documentElement.dataset.hy;if(!Array.isArray(u.hc))u.hc=["pd","ws","sd","st","tt","bd"];
 /* Settings text contrast follows the Settings sheet background, not the Home/Table background. */
 const settingsBg=/^#[0-9a-f]{6}$/i.test(u.col.sbg||"")?u.col.sbg:(/^#[0-9a-f]{6}$/i.test(u.col.bg||"")?u.col.bg:"#ffffff");
 const settingsOpacity=u.opacity.sbg==null?100:Math.max(0,Math.min(100,Number(u.opacity.sbg)));
 const baseBg=/^#[0-9a-f]{6}$/i.test(u.col.bg||"")?u.col.bg:"#ffffff";
 const settingsBgEffective=settingsOpacity>=100?settingsBg:"#"+[16,8,0].map(shift=>Math.round(((parseInt(settingsBg.slice(1),16)>>shift)&255)*settingsOpacity/100+((parseInt(baseBg.slice(1),16)>>shift)&255)*(1-settingsOpacity/100)).toString(16).padStart(2,"0")).join("");
 if(u.col.tableSymbols){if(!u.col.jblank)u.col.jblank=u.col.tableSymbols;if(!u.col.jwritten)u.col.jwritten=u.col.tableSymbols;delete u.col.tableSymbols;}
 for(const [k,v,d] of EL){const op=k==="bar"?null:u.opacity[k];if(u.col[k])r.setProperty(v,op!=null&&op<100?`color-mix(in srgb,${u.col[k]} ${op}%,transparent)`:u.col[k]);else if(op!=null&&op<100){const base=pickerBaseColor(k);r.setProperty(v,`color-mix(in srgb,${base} ${op}%,transparent)`)}else r.removeProperty(v);if(d){const p="--s-"+k;u.sz[k]?r.setProperty(p,u.sz[k]+"px"):r.removeProperty(p)}}
 /* Keep Settings labels readable even if saved text color/opacity matches the sheet background. */
 const settingsContrastColor=(key)=>{
  const raw=/^#[0-9a-f]{6}$/i.test(u.col[key]||"")?u.col[key]:"#000000";
  const alpha=Math.max(0,Math.min(100,u.opacity[key]==null?100:Number(u.opacity[key])))/100;
  const mixed="#"+[16,8,0].map(shift=>Math.round(((parseInt(raw.slice(1),16)>>shift)&255)*alpha+((parseInt(settingsBgEffective.slice(1),16)>>shift)&255)*(1-alpha)).toString(16).padStart(2,"0")).join("");
  const l1=lum(mixed),l2=lum(settingsBgEffective),ratio=(Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
  return ratio>=4.5?mixed:(l2>.18?"#000000":"#ffffff");
 };
 r.setProperty("--c-shd",settingsContrastColor("shd"));
 r.setProperty("--c-sit",settingsContrastColor("sit"));

 for(const category of (S.eventCategories||[])){const k="evc_"+category.id;if(!u.col[k])r.setProperty("--c-"+k,category.color)}
 r.setProperty("--jline-opacity",(u.jlo!=null?u.jlo:35)+"%");r.setProperty("--action-symbol-opacity",((u.opacity.actionSymbol!=null?u.opacity.actionSymbol:100)/100).toString());
 r.setProperty("--placeholder-opacity",((u.opacity.placeholderText!=null?u.opacity.placeholderText:60)/100).toString());
 
 r.setProperty("--placeholder-size",(u.sz.placeholderText||14)+"px");
 if(!FONT_OPTIONS.includes(u.fonts.placeholderText))u.fonts.placeholderText=DEFAULT_FONT;
  r.setProperty("--placeholder-font",'"'+u.fonts.placeholderText+'",system-ui,sans-serif');
 if(u.col.placeholderText)r.setProperty("--placeholder-color",u.col.placeholderText);else r.removeProperty("--placeholder-color");
 u.col.selectedItem?r.setProperty("--c-selectedItem",u.col.selectedItem):r.removeProperty("--c-selectedItem");
  u.col.hd?r.setProperty("--on-hd",lum(u.col.hd)>.18?"#000":"#fff"):r.removeProperty("--on-hd");
 
 const holdMain=u.col.holdMain||u.col.ad||"#111111",holdSecond=u.col.holdSecond||"#555555";r.setProperty("--selected-item-ink",lum(u.col.selectedItem||"#111111")>.18?"#000":"#fff");r.setProperty("--hold-main",holdMain);r.setProperty("--hold-second",holdSecond);r.setProperty("--hold-main-ink",lum(holdMain)>.18?"#000":"#fff");r.setProperty("--hold-second-ink",lum(holdSecond)>.18?"#000":"#fff");
 if(u.col.bg){const dk=lum(u.col.bg)<=.18;r.setProperty("--ink",dk?"#ffffff":"#000000");r.setProperty("--mute",dk?"rgba(255,255,255,.6)":"rgba(0,0,0,.55)")}else{r.removeProperty("--ink");r.removeProperty("--mute")}
 r.setProperty("--settings-ink",lum(settingsBgEffective)>.18?"#000000":"#ffffff");
 u.col.ad?r.setProperty("--on-ad",lum(u.col.ad)>.18?"#000":"#fff"):r.removeProperty("--on-ad");
 /* Weekend Background now uses the standard color + opacity controls above. */
 if(u.lo!=null){r.setProperty("--gp",u.lo+"%");r.setProperty("--gv",u.lo*0.2+"%")}else{r.removeProperty("--gp");r.removeProperty("--gv")}
 document.documentElement.dataset.tks=u.tick||"circle";
 u.aw!=null?r.setProperty("--arw",u.aw):r.removeProperty("--arw");
 u.ln?r.setProperty("--ln",u.ln+"px"):r.removeProperty("--ln");
 document.body.style.fontFamily="";for(const c of FONT_CATS)r.removeProperty("--font-"+c.id);let fs=document.getElementById("element-font-rules");if(!fs){fs=document.createElement("style");fs.id="element-font-rules";document.head.appendChild(fs)}const targets={selectedItem:".confirm-button,#sh #cp .edit-category-item[aria-pressed=true]",symbolGlobal:".global-symbol",actionSymbol:"#ad .add > .add-icon,#ad .add > .calendar-icon,#ad .add > .home-icon,#ad .add > .journal-icon,#ad .add > .dashboard-icon,#ad .add > .milestone-icon,.add-icon,.home-icon,.organize-icon,.event-add-button .event-add-icon,.hold-orb .event-add-icon",placeholderText:"#sh #in,#pk .pk-cc input,input::placeholder,textarea::placeholder",timePicker:"#tsh .sheet,#eventSheet .sheet",twd:"thead th.td i",tdd:"thead th.td b",calendarWeekend:".cd.we b",categoriesLabel:"#sh #cl",app:".app",yr:".yr",mo:".hd h1",ar:".nv",nm:"th.nm button,#sh #shT",dt:"thead th b",wd:"thead th i",cn:".cl",tw:".tmb.w",ts:".tmb.s",wk:".wkh span",rl:".cl2,.tl,#sh #sv,#sh #dl,#sh .habit-delete-warning>.reset-confirm-warning,#sh .habit-delete-warning .confirm-button,#sh #cl,#sh #sl",dcl:".fc small",dcv:".fc b",dcs:".fc span",dhd:".dh,#cal .cevents-title",dhr:".hb .hb-label",dhp:".hb .hb-pct",kwd:".cwh i",kdn:".cd b",hijriDate:".cd-hijri",kct:".cd small",eventLabel:".cevent-name-label",eventGregorianDate:".cevent-gregorian-date",eventHijriDate:".cevent-hijri-date",eventInfo:".cevent-meta",jhead:"#journalTitle",jdate:"#journalDate",jtoday:"#journalDate .today-label",jtime:"#journalTime",jtext:"#journalText",jcl:"#journalPage .jsummary small",jcv:"#journalPage .jsummary b",journalSwipe:"#journalSwipeHint .jswipe-label",hcf:".sb",di:".tw table th.nm .cl2",shd:"#ss .sheet h2,#catPrompt .sheet h2",sit:"#sh #cp .edit-category-item,#sh #cp .edit-category-add,#ss .nr span,#ss .lb,#ss .sub,#ss .setting-name,#ss .element-label-text,#catPrompt .category-choice span,#catPrompt .category-add-toggle span,#catPrompt .pk-label,#catPrompt .pk-cc label,#catPrompt .category-choice-name,#catPrompt .category-add-label,#eventSheet #eventSheetTitle,#eventSheet .event-repeat-row,#eventSheet .event-repeat-options button,#eventCategoryChoices .event-category-choice span,#eventCategoryPrompt .category-add-toggle span,#cal .cevent-empty",sbt:"#ss .mb,#ss .bkb,#ss #sb .nl .nr:not(.lr)::before,#ss #sb .settings-grid .nr:not(.lr)::before,#ss #sb .system-grid .nr:not(.lr)::before,#ss #sb .element-label-arrow"};

const fontRules=[...FONT_KEYS].filter(k=>targets[k]).map(k=>{
 const inheritedSettingsFont=["shd","sit","sbt"].includes(k)&&FONT_OPTIONS.includes(u.fonts.settings)?u.fonts.settings:DEFAULT_FONT;
 const inheritedFont=k==="selectedItem"?(FONT_OPTIONS.includes(u.fonts.sit)?u.fonts.sit:DEFAULT_FONT):(k==="twd"||k==="tdd")?(FONT_OPTIONS.includes(u.fonts.wd)?u.fonts.wd:DEFAULT_FONT):inheritedSettingsFont;
  const font=FONT_OPTIONS.includes(u.fonts[k])?u.fonts[k]:inheritedFont;
 const scale=FONT_NORMALIZATION[font]||1,entry=EL.find(e=>e[0]===k);
 if(k==="timePicker")return `${targets[k]}{font-family:"${font}",system-ui,sans-serif!important;--ts-font-scale:calc(var(--s-timePicker,16px)/16*${scale})!important}`;
 const sizeRule=k==="placeholderText"?`font-size:var(--placeholder-size,14px)!important;`:entry&&entry[2]?`font-size:calc(var(--s-${k},${entry[2]}px)*${scale})!important;`:"";
 const fixedFont=font;
 return `${targets[k]}{font-family:"${fixedFont}",system-ui,sans-serif!important;${sizeRule}}`;
}).join("\n");
const hcfFont=FONT_OPTIONS.includes(u.fonts.hcf)?u.fonts.hcf:DEFAULT_FONT,hcfScale=FONT_NORMALIZATION[hcfFont]||1;
const settingsFont=FONT_OPTIONS.includes(u.fonts.settings)?u.fonts.settings:DEFAULT_FONT;
r.setProperty("--time-picker-font",'"'+(FONT_OPTIONS.includes(u.fonts.timePicker)?u.fonts.timePicker:settingsFont)+'",system-ui,sans-serif');
const indicatorFont=FONT_OPTIONS.includes(u.fonts.nm)?u.fonts.nm:DEFAULT_FONT;
 fs.textContent=fontRules+`.cindicator-label{font-family:"${indicatorFont}",system-ui,sans-serif!important}\n
#eventSheet #eventSheetTitle,#eventSheet .event-repeat-row{font-size:var(--s-sit,14px)!important;color:var(--c-sit,var(--ink))!important}
#eventSheet .event-repeat-row[aria-pressed=true],#eventSheet .event-repeat-options button[aria-pressed=true],#eventCategoryChoices .event-category-choice[aria-pressed=true] span{color:var(--c-selectedItem,var(--ink))!important;font-weight:800!important}
.sb small{font-size:calc(var(--s-hcf,13px)*.58*${hcfScale})!important}
.sb b{font-size:calc(var(--s-hcf,13px)*${hcfScale})!important}
#ss .sheet{font-family:"${settingsFont}",system-ui,sans-serif!important}
#tsh .sheet h2{font-size:calc(14px*var(--ts-font-scale,1))!important}
#tsh .ts-wheel-item,#eventSheet .ts-wheel-item{font-family:var(--time-picker-font,inherit)!important;font-size:calc(var(--s-timePicker,16px)*var(--ts-font-scale,1))!important;color:var(--c-timePicker,var(--ink))!important}
#tsh .ts-wheel-item[aria-selected=true]{font-size:calc(20px*var(--ts-font-scale,1))!important}
#tsh #tsDayWheel .ts-wheel-item,#tsh #tsMonthWheel .ts-wheel-item,#tsh #tsYearWheel .ts-wheel-item{font-size:calc(14px*var(--ts-font-scale,1))!important}
#tsh #tsDayWheel .ts-wheel-item[aria-selected=true],#tsh #tsMonthWheel .ts-wheel-item[aria-selected=true],#tsh #tsYearWheel .ts-wheel-item[aria-selected=true]{font-size:calc(17px*var(--ts-font-scale,1))!important}
#tsh .ts-wheel-wrap>span{font-size:calc(8px*var(--ts-font-scale,1))!important}
#tsh #tsErr{font-size:calc(11px*var(--ts-font-scale,1))!important}
 .setting-list-row.has-subsettings.is-expanded>.setting-name .element-label-text{color:var(--c-selectedItem,var(--ink))!important}
`;
syncActionSymbolContrast();watchActionSymbolBackgrounds();
if(!FONT_NORMALIZATION_PROMISE){
 FONT_NORMALIZATION_PROMISE=buildFontNormalization().then(scales=>{
  FONT_NORMALIZATION=scales;FONT_NORMALIZATION_ERROR=null;FONT_NORMALIZATION_PROMISE=true;applyUI();
 }).catch(error=>{
  FONT_NORMALIZATION_ERROR=String(error&&error.message||error);
  FONT_NORMALIZATION=Object.fromEntries(FONTS.map(name=>[name,1]));
  FONT_NORMALIZATION_PROMISE=true;applyUI();
 });
}}
function curHex(v){const e=document.createElement("i");e.style.color="var("+v+")";document.body.appendChild(e);const cs=getComputedStyle(e).color,m=cs.match(/[\d.]+/g),sc=cs.startsWith("color(")?255:1;e.remove();return "#"+m.slice(0,3).map(x=>Math.max(0,Math.min(255,Math.round(+x*sc))).toString(16).padStart(2,"0")).join("")}
function h2x(h,s,v){const f=n=>{const k=(n+h/60)%6;return v-v*s*Math.max(0,Math.min(k,4-k,1))};return "#"+[f(5),f(3),f(1)].map(x=>Math.round(x*255).toString(16).padStart(2,"0")).join("")}
function x2h(x){const n=parseInt(x.slice(1),16),r=(n>>16)/255,g=((n>>8)&255)/255,b=(n&255)/255,mx=Math.max(r,g,b),d=mx-Math.min(r,g,b);let h=0;if(d){h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return [h,mx?d/mx:0,mx]}
const pk=document.createElement("div");
pk.id="pk";
pk.innerHTML='<div class="pk-label">Hue</div><div class="pkbar hue"><i class="knob"></i></div><div class="pk-label">Saturation</div><div class="pkbar sat"><i class="knob"></i></div><div class="pk-label">Brightness</div><div class="pkbar bri"><i class="knob"></i></div><div class="pk-cc"><label for="pkCC">CC</label><input id="pkCC" type="text" maxlength="7" value="#000000" placeholder="#000000" aria-label="Color code"></div><div class="pk-actions"><button type="button" class="mb" data-pkcopy="1">Copy</button><button type="button" class="mb" data-pkpaste="1" disabled>Paste</button><button type="button" class="mb" data-pkundo="1" disabled>Undo</button><button type="button" class="mb" data-pkredo="1" disabled>Redo</button></div>';

let pkK=null,H=0,Sv=0,V=0,clipC=null,clipS=null,clipO=null,clipFont=null,pkHistory=[],pkHistoryIndex=0,pkHistoryLock=false;const clipSpecial={};
const settingHistory=new Map();
function settingValue(key,area){const u=S.ui||{};if(area==="color")return catOf(key)?.col??u.col?.[key]??null;if(area==="size")return key==="ln"?(u.ln??1):(u.sz?.[key]??null);if(area==="font")return u.fonts?.[key]??null;if(area==="opacity")return key==="ln"?(u.lo??100):(u.opacity?.[key]??null);if(key==="tk"&&area==="shape")return u.tick||"circle";if(key==="tk"&&area==="animation")return u.tickAnimation||"bubble";if(key==="tk"&&area==="sound")return u.tickSound||"pixel";return null}
function settingHistoryRecord(key,area,before){const after=settingValue(key,area);if(JSON.stringify(before)===JSON.stringify(after))return;const id=key+":"+area,h=settingHistory.get(id)||{items:[before],index:0};if(JSON.stringify(h.items[h.index])===JSON.stringify(after))return;h.items=h.items.slice(0,h.index+1);h.items.push(after);h.index=h.items.length-1;settingHistory.set(id,h);syncSettingHistoryButtons(key,area)}
function syncSettingHistoryButtons(key,area){const h=settingHistory.get(key+":"+area),undo=document.querySelector('[data-sundo="'+key+":"+area+'"]'),redo=document.querySelector('[data-sredo="'+key+":"+area+'"]');if(undo)undo.disabled=!h||h.index<=0;if(redo)redo.disabled=!h||h.index>=h.items.length-1}
function syncAllSettingHistoryButtons(){for(const id of settingHistory.keys()){const split=id.lastIndexOf(":");syncSettingHistoryButtons(id.slice(0,split),id.slice(split+1))}}
 function originalSettingValue(key,area){const snap=originalTheme().snapshot,u=snap.ui||{},legacyKey=key==="journalSwipe"?"jhint":key;if(area==="color"){const cat=String(key).startsWith("cat_")?(snap.categoryColors||[]).find(x=>"cat_"+x.id===key):null;return cat?cat.col:(u.col||{})[key]??(u.col||{})[legacyKey]??null}if(area==="size")return key==="ln"?(u.ln??1):(u.sz||{})[key]??(u.sz||{})[legacyKey]??null;if(area==="font")return(u.fonts||{})[key]??(u.fonts||{})[legacyKey]??null;if(area==="opacity")return key==="ln"?(u.lo??100):(u.opacity||{})[key]??(u.opacity||{})[legacyKey]??null;if(key==="tk"&&area==="shape")return u.tick||"circle";if(key==="tk"&&area==="animation")return u.tickAnimation||"bubble";if(key==="tk"&&area==="sound")return u.tickSound||"pixel";return null}
 function applySettingHistoryValue(key,area,value){const u=S.ui||(S.ui={});if(area==="color"){const cat=catOf(key);if(cat)cat.col=value;else{u.col=u.col||{};if(value==null)delete u.col[key];else u.col[key]=value}}if(area==="size"){u.sz=u.sz||{};if(key==="ln")u.ln=value;else if(value==null)delete u.sz[key];else u.sz[key]=value}if(area==="font"){u.fonts=u.fonts||{};if(value==null)delete u.fonts[key];else u.fonts[key]=value}if(area==="opacity"){u.opacity=u.opacity||{};if(key==="ln")u.lo=value;else if(value==null)delete u.opacity[key];else u.opacity[key]=value}if(key==="tk"&&area==="shape")u.tick=value;if(key==="tk"&&area==="animation")u.tickAnimation=value;if(key==="tk"&&area==="sound")u.tickSound=value}
 function resetSettingToOriginal(key,area){const before=settingValue(key,area),value=originalSettingValue(key,area);applySettingHistoryValue(key,area,value);settingHistoryRecord(key,area,before);applyUI();save();renderSet();syncSettingHistoryButtons(key,area)}
function moveSettingHistory(key,area,step){const h=settingHistory.get(key+":"+area);if(!h)return;const next=h.index+step;if(next<0||next>=h.items.length)return;h.index=next;applySettingHistoryValue(key,area,h.items[next]);applyUI();save();renderSet();syncSettingHistoryButtons(key,area)}
function trackSettingEdit(event){const target=event.target.closest("button,input");if(!target)return;const row=target.closest(".setting-list-row,.rw[id^='r-']");if(!row)return;const key=row.id.replace(/^r-/,"");let area=null;if(target.matches("[data-cp],[data-ps],[data-creset],[data-sw],[data-fcopy],[data-fpaste],[data-freset],[data-szc],[data-szp],[data-szreset],[data-ocp],[data-ops],[data-oreset],[data-fc],[data-efc],[data-tpf]")){area=target.hasAttribute("data-cp")||target.hasAttribute("data-ps")||target.hasAttribute("data-creset")||target.hasAttribute("data-sw")?"color":target.hasAttribute("data-fcopy")||target.hasAttribute("data-fpaste")||target.hasAttribute("data-freset")||target.hasAttribute("data-fc")||target.hasAttribute("data-efc")||target.hasAttribute("data-tpf")?"font":target.hasAttribute("data-szc")||target.hasAttribute("data-szp")||target.hasAttribute("data-szreset")?"size":"opacity"}else if(target.matches("[data-z],[data-opacity],[data-lo]"))area=target.hasAttribute("data-z")?"size":"opacity";if(!area)return;const actualKey=area==="color"?(target.dataset.sw||target.dataset.cp||target.dataset.ps||target.dataset.creset||key):area==="font"?(target.dataset.fcopy||target.dataset.fpaste||target.dataset.freset||target.dataset.fc?.split(":")[0]||target.dataset.efc?.split(":")[0]||target.dataset.tpf||key):area==="size"?(target.dataset.szc||target.dataset.szp||target.dataset.szreset||target.dataset.z||key):(target.dataset.ocp||target.dataset.ops||target.dataset.oreset||target.dataset.opacity||(target.dataset.lo?"ln":key));if(!actualKey)return;const before=settingValue(actualKey,area);setTimeout(()=>settingHistoryRecord(actualKey,area,before),0)}
document.addEventListener("click",trackSettingEdit,true);
document.addEventListener("input",trackSettingEdit,true);

const DEFCATS=[{id:"deen",n:"Deen",col:"#17A05D"},{id:"work",n:"Work",col:"#2B50FF"},{id:"music",n:"Music",col:"#7B4DFF"},{id:"photo",n:"Photography / Videography",col:"#E23D8C"},{id:"arts",n:"Arts",col:"#FF8A1F"},{id:"health",n:"Health",col:"#111111"}];
const CATCOL=["#FF8A1F","#2B50FF","#17A05D","#E23D8C","#7B4DFF","#111111"];
let categoryPromptDraft=null;
const catOf=k=>k==="cat_prompt"?categoryPromptDraft:(typeof k==="string"&&k.startsWith("cat_")?(S.cats.find(c=>"cat_"+c.id===k)||null):null);
const tk0=()=>S.cats[0]?S.cats[0].col:"#000000";
const tkbg=()=>{const c=S.cats.map(x=>x.col);return c.length>1?"linear-gradient(90deg,"+c.map((x,i)=>x+" "+(100*i/c.length)+"% "+(100*(i+1)/c.length)+"%").join(",")+")":(c[0]||"#000")};
let sCat=null,sSub=null;
const subSat=(c,id)=>{const s=c&&c.subs&&c.subs.find(x=>x.id===id);return s?s.s:100};
const mixc=(col,s)=>`color-mix(in srgb,${col} ${s}%,#808080)`;
const catHabits=c=>S.habits.filter(h=>h.cat===c.id).sort((a,b)=>subSat(c,b.sub)-subSat(c,a.sub));
/* 05 — Categories, colours and sub-categories */
function subUI(){
 const c=S.cats.find(x=>x.id===sCat);$("#sw").hidden=!c;if(!c)return;
 const subs=c.subs||[],cur=subs.find(s=>s.id===sSub);
 $("#sl").textContent=L().sa;
 $("#sp").innerHTML=`<button type="button" class="dot" data-sb="" style="background:${mixc(c.col,100)}" aria-pressed="${!cur}" aria-label="100%"></button>`+subs.map(s=>`<button type="button" class="dot" data-sb="${s.id}" style="background:${mixc(c.col,s.s)}" aria-pressed="${cur?cur.id===s.id:false}" aria-label="${s.s}%"></button>`).join("")+`<button type="button" class="dot plus" data-sa="1" aria-label="+">+</button>`;
 $("#sr").hidden=!cur;if(cur){$("#ssl").value=cur.s;$("#ssl").dataset.ssl=c.id+":"+cur.id;$("#sso").textContent=cur.s+"%"}else $("#ssl").removeAttribute("data-ssl");}
const wdef=()=>lum(curHex("--bg"))>.4?47:56;
const wLbl=(l,v)=>v<50?l.gd+" "+Math.round((50-v)*2)+"%":v>50?l.gl+" "+Math.round((v-50)*2)+"%":"0%";
function addCat(){const n=$("#nci").value.trim();if(!n){$("#nci").focus();return}const c={id:uid(),n,col:CATCOL[S.cats.length%CATCOL.length]};S.cats.push(c);sCat=c.id;save();render();$("#nci").value="";$("#ncw").hidden=true;catChips();sSub=null;subUI()}
function catChips(){$("#cl").hidden=!S.cats.length;$("#cp").innerHTML=S.cats.map(c=>`<button type="button" class="edit-category-item" data-cc="${c.id}" aria-pressed="${sCat===c.id}"><span class="edit-category-arrow" aria-hidden="true">›</span><span class="edit-category-label">${esc(c.n)}</span></button>`).join("")+`<button type="button" class="edit-category-add" data-nc="1"><span class="add2-inline-icon" aria-hidden="true"></span><span>${L().ac}</span></button>`}
function pickerBaseColor(k){
 const category=catOf(k);if(category)return category.col;
 const eventCategory=eventCategoryInfo(k);if(eventCategory)return eventCategoryColor(k,eventCategory.color);
 const saved=S.ui.col&&S.ui.col[k];if(typeof saved==="string"&&/^#[0-9a-f]{6}$/i.test(saved))return saved;
 if(k==="tk")return tk0();
 if(k==="holdMain")return S.ui.col.ad||"#111111";
 if(k==="holdSecond")return "#555555";
 if(k==="placeholderText"||k==="selectedItem")return curHex("--ink");
 const item=EL.find(e=>e[0]===k);if(!item)return "#555555";
 const rootValue=getComputedStyle(document.documentElement).getPropertyValue(item[1]).trim();
 if(rootValue)return curHex(item[1]);
 const fallback={
  cn:"--ink",tw:"--ink",ts:"--ink",wb:"--th",wk:"--c-dt",rl:"--c-nm",hijriDate:"--c-kwd",
  calendarWeekend:"--c-kbs",calendarWeekdays:"--c-kbs",
  jhead:"--ink",jdate:"--ink",jtime:"--mute",jtext:"--ink",jline:"#808080",jcardbg:"--bg",jcardborder:"--line",jcl:"--mute",jcv:"--ink",journalSwipe:"--mute",jblank:"--ink",jwritten:"--ac",write:"--ink",write:"--ink",
  hcb:"--on-hd",hcf:"--on-hd",di:"--ink",sbg:"--bg",shd:"--ink",sit:"--ink",stx:"--ink",sbt:"--ink",sln:"--line",timePicker:"--ink",
  eventLabel:"--ink",eventGregorianDate:"--c-kwd",eventHijriDate:"--c-kwd",eventInfo:"--c-kwd"
 }[k]||"--ink";
 return fallback[0]==="#"?fallback:curHex(fallback);
}
function syncPickerColor(color){const value=typeof color==="string"&&/^#[0-9a-f]{6}$/i.test(color)?color:"#555555";[H,Sv,V]=x2h(value)}
function pkUI(){
 const mode=pk.querySelector("[data-au]");
 if(mode){mode.hidden=pkK!=="tk";mode.setAttribute("aria-pressed",String(!S.ui.col.tk))}
 const knobs=pk.querySelectorAll(".knob"),gray=h2x(H,0,V),fullSaturation=h2x(H,1,V),fullBrightness=h2x(H,Sv,1),current=h2x(H,Sv,V);
 pk.querySelector(".sat").style.background=`linear-gradient(to right,${gray},${fullSaturation})`;
 pk.querySelector(".bri").style.background=`linear-gradient(to right,#000,${fullBrightness})`;
 pk.querySelector("#pkCC").value=current.toUpperCase();
 knobs[0].style.left=(H/360*100)+"%";knobs[0].style.top="50%";
 knobs[1].style.left=(Sv*100)+"%";knobs[1].style.top="50%";
 knobs[2].style.left=(V*100)+"%";knobs[2].style.top="50%";
}
function drag(el,fn){const mv=e=>{const r=el.getBoundingClientRect();fn(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)))};
 el.addEventListener("pointerdown",e=>{el.setPointerCapture(e.pointerId);mv(e);el.onpointermove=mv});
 el.addEventListener("pointerup",()=>{el.onpointermove=null});
 el.addEventListener("pointercancel",()=>{el.onpointermove=null})}
drag(pk.querySelector(".hue"),x=>{H=x*360;setC()});
drag(pk.querySelector(".sat"),x=>{Sv=x;setC()});
drag(pk.querySelector(".bri"),x=>{V=x;setC()});
function setC(){const x=h2x(H,Sv,V),cc=catOf(pkK),before=settingValue(pkK,"color"),draft=cc&&cc===categoryPromptDraft;if(pkK&&!pkHistoryLock&&pkHistory[pkHistoryIndex]!==x){pkHistory=pkHistory.slice(0,pkHistoryIndex+1);pkHistory.push(x);pkHistoryIndex=pkHistory.length-1;syncPickerHistory()}if(cc){cc.col=x;if(!draft)render();const preview=$("#r-"+pkK+" .category-settings-preview")||$("#cat-row-"+cc.id+" .category-settings-preview");if(preview)preview.style.background=x}else if(pkK)S.ui.col[pkK]=x;const sw=$("#r-"+pkK+" .swb");if(sw)sw.style.background=x;const bubblePreview=$("#r-"+pkK+" .bubble-color-preview");if(bubblePreview)bubblePreview.style.backgroundColor=x;const contrastPreview=document.querySelector('.active-contrast-preview[data-preview-for="'+pkK+'"]');if(contrastPreview)contrastPreview.style.backgroundColor=x;applyUI();pkUI();if(!draft&&(!cc||!categoryEditOriginal)){save();settingHistoryRecord(pkK,"color",before)}}
function setPickerActionSelected(button){pk.querySelectorAll(".pk-actions button").forEach(b=>b.classList.toggle("is-selected",b===button));}
function syncPickerHistory(){const undo=pk.querySelector("[data-pkundo]"),redo=pk.querySelector("[data-pkredo]");if(undo)undo.disabled=pkHistoryIndex<=0;if(redo)redo.disabled=pkHistoryIndex>=pkHistory.length-1}
function applyPickerHistory(index){if(index<0||index>=pkHistory.length)return;pkHistoryLock=true;pkHistoryIndex=index;const color=pkHistory[index],category=catOf(pkK),draft=category&&category===categoryPromptDraft;[H,Sv,V]=x2h(color);if(category){category.col=color;if(!draft)render();const preview=$("#r-"+pkK+" .category-settings-preview")||$("#cat-row-"+category.id+" .category-settings-preview");if(preview)preview.style.background=color}else S.ui.col[pkK]=color;const sw=$("#r-"+pkK+" .swb");if(sw)sw.style.background=color;const bubblePreview=$("#r-"+pkK+" .bubble-color-preview");if(bubblePreview)bubblePreview.style.backgroundColor=color;const contrastPreview=document.querySelector('.active-contrast-preview[data-preview-for="'+pkK+'"]');if(contrastPreview)contrastPreview.style.backgroundColor=color;applyUI();pkUI();syncPickerHistory();if(!draft&&(!category||!categoryEditOriginal))save();pkHistoryLock=false}
function openPk(k){
 if(pkK===k){pk.remove();pkK=null;return}
 const row=$("#r-"+k)||(["actionDark","actionLight"].includes(k)?$("#r-actionSymbol"):null);if(!row)return;
 if(row.classList.contains("has-subsettings")){document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings.is-expanded").forEach(other=>{if(other!==row){other.classList.remove("is-expanded");other.querySelector(".setting-layer-toggle")?.setAttribute("aria-expanded","false");other.querySelector(".setting-inline-panel")?.remove();}});document.querySelectorAll("#ss #sb .setting-inline-panel").forEach(panel=>panel.remove());expandedSettingRow=row.id;row.classList.add("is-expanded");row.querySelector(".setting-layer-toggle")?.setAttribute("aria-expanded","true");}
 activeInlineSetting=null;pkK=k;const colorRow=row.querySelector('.setting-open[data-sw="'+k+'"]')?.closest(".setting-mini-color")||row.querySelector(".setting-mini-color")||row;colorRow.insertAdjacentElement("afterend",pk);pk.querySelector("[data-pkpaste]").disabled=!clipC;pk.querySelector(".category-delete-confirm")?.remove();pk.querySelector("[data-cat-delete]")?.remove();
 const promptActions=pk.querySelector(".pk-actions");promptActions.querySelectorAll("[data-cat-prompt-cancel],[data-cat-prompt-save],[data-cat-edit-cancel],[data-cat-edit-save]").forEach(button=>button.remove());promptActions.querySelector(".category-prompt-confirm-actions")?.remove();if(k==="cat_prompt")promptActions.insertAdjacentHTML("beforeend",'<div class="confirm-actions category-prompt-confirm-actions"><button type="button" class="confirm-button category-prompt-action" data-cat-prompt-cancel="1" aria-label="Cancel" title="Cancel">'+iconMarkup("cancel","Cancel")+'</button><button type="button" class="confirm-button category-prompt-action" data-cat-prompt-save="1" aria-label="Save" title="Save">'+iconMarkup("save","Save")+'</button></div>');else if(k.startsWith("cat_")){const id=k.slice(4);promptActions.insertAdjacentHTML("beforeend",'<div class="confirm-actions category-prompt-confirm-actions"><button type="button" class="confirm-button category-prompt-action" data-cat-edit-cancel="'+esc(id)+'" aria-label="Cancel" title="Cancel">'+iconMarkup("cancel","Cancel")+'</button><button type="button" class="confirm-button category-prompt-action" data-cat-edit-save="'+esc(id)+'" aria-label="Save" title="Save">'+iconMarkup("save","Save")+'</button></div>');}
 syncPickerColor(pickerBaseColor(k));pkHistory=[pickerBaseColor(k)];pkHistoryIndex=0;pkUI();syncPickerHistory()}
pk.addEventListener("change",e=>{if(e.target.id!=="pkCC")return;const v=e.target.value.trim();if(/^#?[0-9a-fA-F]{6}$/.test(v)){[H,Sv,V]=x2h(v.startsWith("#")?v:"#"+v);setC()}else pkUI()});
const tickCategoryMode=document.createElement("button");tickCategoryMode.type="button";tickCategoryMode.className="mb";tickCategoryMode.dataset.au="tk";tickCategoryMode.hidden=true;tickCategoryMode.textContent=L().au;pk.prepend(tickCategoryMode);
let pixelAudio=null;
/* 06 — Tick feedback and sound */
function wiggleTick(target){
 target.classList.remove("tick-wiggle");
 for(let i=1;i<=6;i++){
  target.style.setProperty("--w"+i+"x",((Math.random()-.5)*4).toFixed(2)+"px");
  target.style.setProperty("--w"+i+"y",((Math.random()-.5)*3).toFixed(2)+"px");
 }
 void target.offsetWidth;
 target.classList.add("tick-wiggle");
 window.setTimeout(()=>{target.classList.remove("tick-wiggle");for(let i=1;i<=6;i++){target.style.removeProperty("--w"+i+"x");target.style.removeProperty("--w"+i+"y")}},820);
}
function playTickBurst(target){
 const r=target.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 if(S.ui&&S.ui.tickAnimation==="light"){const color=getComputedStyle(target).getPropertyValue("--c-tk").trim()||getComputedStyle(target).getPropertyValue("--ck").trim()||getComputedStyle(document.documentElement).getPropertyValue("--ac").trim()||"#FF8A1F";const el=document.createElement("i");el.className="tick-burst light";el.style.left=x+"px";el.style.top=y+"px";el.style.setProperty("--tick-pop",color);document.body.appendChild(el);window.setTimeout(()=>el.remove(),760);return;}
 const color=getComputedStyle(target).getPropertyValue("--c-tk").trim()||getComputedStyle(target).getPropertyValue("--ck").trim()||getComputedStyle(document.documentElement).getPropertyValue("--ac").trim()||"#FF8A1F";
 const add=(cls,size=4)=>{const el=document.createElement("i");el.className="tick-burst "+cls;el.style.left=x+"px";el.style.top=y+"px";el.style.setProperty("--tick-pop",color);el.style.setProperty("--px-size",size+"px");document.body.appendChild(el);window.setTimeout(()=>el.remove(),760)};
 add("core",4);
 for(let i=0;i<30;i++){
  // Random radial star burst: every pixel gets its own angle and travel distance.
  const angle=Math.random()*Math.PI*2;
  const distance=30+Math.random()*38;
  const sx=(Math.random()-.5)*5,sy=(Math.random()-.5)*5;
  const dx=Math.cos(angle)*distance,dy=Math.sin(angle)*distance;
  const p1x=sx+dx*.28+(Math.random()-.5)*5,p1y=sy+dy*.28+(Math.random()-.5)*5;
  const p2x=sx+dx*.58+(Math.random()-.5)*7,p2y=sy+dy*.58+(Math.random()-.5)*7;
  const p3x=sx+dx*.84+(Math.random()-.5)*6,p3y=sy+dy*.84+(Math.random()-.5)*6;
  const size=2.5+Math.random()*3;
  const life=.52+Math.random()*.18,delay=Math.random()*.1;
  const el=document.createElement("i");el.className="tick-burst particle";
  el.style.left=x+"px";el.style.top=y+"px";el.style.setProperty("--tick-pop",color);
  el.style.setProperty("--px-size",size+"px");el.style.setProperty("--life",life+"s");
  el.style.setProperty("--sx",sx+"px");el.style.setProperty("--sy",sy+"px");
  el.style.setProperty("--p1x",p1x+"px");el.style.setProperty("--p1y",p1y+"px");
  el.style.setProperty("--p2x",p2x+"px");el.style.setProperty("--p2y",p2y+"px");
  el.style.setProperty("--p3x",p3x+"px");el.style.setProperty("--p3y",p3y+"px");
  el.style.setProperty("--dx",dx+"px");el.style.setProperty("--dy",dy+"px");
  el.style.animationDelay=delay+"s";
  document.body.appendChild(el);window.setTimeout(()=>el.remove(),(life+delay)*1000+100);
 }
}
// Sound preview uses its own capture handler so it does not depend on the central action router.
document.addEventListener("click",e=>{const button=e.target&&e.target.closest?e.target.closest("[data-tick-sound-preview]"):null;if(!button)return;e.preventDefault();e.stopImmediatePropagation();playTickSound(button.dataset.tickSoundPreview||"pixel")},true);
async function pixelTick(){
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!pixelAudio)pixelAudio=new AC();
  const c=pixelAudio;
  if(c.state==="suspended")await c.resume();
  if(c.state!=="running")return;
  const now=c.currentTime;
  [[740,0],[988,.035]].forEach(([hz,delay])=>{
   const o=c.createOscillator(),g=c.createGain(),filter=c.createBiquadFilter();
   o.type="triangle";o.frequency.setValueAtTime(hz,now+delay);
   filter.type="lowpass";filter.frequency.setValueAtTime(2600,now+delay);
   g.gain.setValueAtTime(.0001,now+delay);
   g.gain.exponentialRampToValueAtTime(.055,now+delay+.009);
   g.gain.exponentialRampToValueAtTime(.0001,now+delay+.105);
   o.connect(filter);filter.connect(g);g.connect(c.destination);
   o.start(now+delay);o.stop(now+delay+.115);
  });
 }catch(e){}
}
async function playTickSound(sound="pixel"){
 if(S.ui&&S.ui.soundMuted===true)return;
 if(sound==="pixel")return pixelTick();
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!pixelAudio)pixelAudio=new AC();const c=pixelAudio;
  if(c.state==="suspended")await c.resume();if(c.state!=="running")return;
  const now=c.currentTime;
  if(sound==="soft"){
   const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();o.type="triangle";o.frequency.setValueAtTime(1250,now);o.frequency.exponentialRampToValueAtTime(520,now+.045);f.type="lowpass";f.frequency.setValueAtTime(2100,now);g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(.035,now+.004);g.gain.exponentialRampToValueAtTime(.0001,now+.052);o.connect(f);f.connect(g);g.connect(c.destination);o.start(now);o.stop(now+.055);return;
  }
  if(sound==="coin")[[988,0],[1480,.085]].forEach(([hz,delay])=>{const o=c.createOscillator(),g=c.createGain();o.type="square";o.frequency.setValueAtTime(hz,now+delay);g.gain.setValueAtTime(.0001,now+delay);g.gain.exponentialRampToValueAtTime(.045,now+delay+.006);g.gain.exponentialRampToValueAtTime(.0001,now+delay+.095);o.connect(g);g.connect(c.destination);o.start(now+delay);o.stop(now+delay+.1)});
 }catch(e){}
}
const FLAG={ms:'<svg viewBox="0 0 100 100" aria-hidden="true"><rect y="0.00" width="100" height="7.19" fill="#CC0001"/><rect y="7.14" width="100" height="7.19" fill="#fff"/><rect y="14.29" width="100" height="7.19" fill="#CC0001"/><rect y="21.43" width="100" height="7.19" fill="#fff"/><rect y="28.57" width="100" height="7.19" fill="#CC0001"/><rect y="35.71" width="100" height="7.19" fill="#fff"/><rect y="42.86" width="100" height="7.19" fill="#CC0001"/><rect y="50.00" width="100" height="7.19" fill="#fff"/><rect y="57.14" width="100" height="7.19" fill="#CC0001"/><rect y="64.29" width="100" height="7.19" fill="#fff"/><rect y="71.43" width="100" height="7.19" fill="#CC0001"/><rect y="78.57" width="100" height="7.19" fill="#fff"/><rect y="85.71" width="100" height="7.19" fill="#CC0001"/><rect y="92.86" width="100" height="7.19" fill="#fff"/><rect width="100" height="50" fill="#010066"/><circle cx="38" cy="25" r="15" fill="#FC0"/><circle cx="43" cy="25" r="12" fill="#010066"/><polygon points="69.0,12.0 70.4,19.0 74.6,13.3 72.9,20.2 79.2,16.9 74.6,22.3 81.7,22.1 75.2,25.0 81.7,27.9 74.6,27.7 79.2,33.1 72.9,29.8 74.6,36.7 70.4,31.0 69.0,38.0 67.6,31.0 63.4,36.7 65.1,29.8 58.8,33.1 63.4,27.7 56.3,27.9 62.8,25.0 56.3,22.1 63.4,22.3 58.8,16.9 65.1,20.2 63.4,13.3 67.6,19.0" fill="#FC0"/></svg>',en:'<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" fill="#012169"/><path d="M0 0L100 100M100 0L0 100" stroke="#fff" stroke-width="20"/><path d="M0 0L100 100M100 0L0 100" stroke="#C8102E" stroke-width="8"/><path d="M50 0V100M0 50H100" stroke="#fff" stroke-width="32"/><path d="M50 0V100M0 50H100" stroke="#C8102E" stroke-width="18"/></svg>'};
const flag=(k,z)=>`<span class="flag${z?" "+z:""}">${FLAG[k]}</span>`;
let languagePending=null;
let setStack=[];
let expandedSettingRow=null,activeInlineSetting=null,categoryExpandedId=null,categoryActiveSetting=null,categoryDeleteConfirmId=null,categoryDeleteConfirmStep=0,categoryAddOpen=false;
let categoryEditOriginal=null;
function restoreCategoryDraft(){if(!categoryEditOriginal)return false;const c=S.cats.find(x=>x.id===categoryEditOriginal.id);if(c){c.n=categoryEditOriginal.n;c.col=categoryEditOriginal.col}categoryEditOriginal=null;render();return true;}
const mixh=(x,y,t)=>{const A=parseInt(x.slice(1),16),B=parseInt(y.slice(1),16),f=q=>Math.round(((A>>q)&255)*(1-t)+((B>>q)&255)*t);return "#"+[16,8,0].map(q=>f(q).toString(16).padStart(2,"0")).join("")};
function rowHTML(k){
 const l=L(),u=S.ui,i=EL.findIndex(e=>e[0]===k),v=EL[i][1],d=EL[i][2],a=EL[i][3],b=EL[i][4],nm=k==="journalSwipe"?"Swipe Indicator":k==="hcb"?"Header Card Background":k==="hcf"?"Header Card Text":l.el[i];
 if(k==="we"){const g=u.wo!=null?u.wo:wdef();return `<div class="rw" id="r-we"><div class="rh"><span>${nm}</span><output>${wLbl(l,g)}</output></div><div class="sz"><input class="gs" type="range" min="0" max="100" step="1" value="${g}" data-w="we" style="background:linear-gradient(to right,#000,${curHex("--bg")} 50%,#fff)" aria-label="${nm}"></div></div>`}
 let h=k==="tk"?`<div class="rw tick-control" id="r-${k}"><div class="rh tick-color-tools"><span>Color</span><button class="setting-copy" data-tkcolorreset="1" aria-label="Reset tick color" title="Reset">${iconMarkup("reset","Reset")}</button><button class="swb" data-sw="tk" style="background:${u.col.tk||tkbg()}" aria-label="Tick color"></button></div><div class="sz tick-size-tools"><span class="sl">Size</span><input type="range" min="${a}" max="${b}" step="1" value="${u.sz[k]||d}" data-z="${k}" aria-label="Tick size"><output>${u.sz[k]||d}px</output><button class="setting-copy" data-szc="tk" aria-label="Copy tick size">C</button><button class="setting-copy" data-szp="tk" ${clipS!=null?"":"disabled"} aria-label="Paste tick size">P</button><button class="setting-copy" data-tksizereset="1" aria-label="Reset tick size" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`:`<div class="rw" id="r-${k}"><div class="rh"><span>${nm}</span><button type="button" class="setting-copy" data-cp="${k}" aria-label="${l.cp} ${nm}" title="${l.cp}">C</button><button type="button" class="setting-copy" data-ps="${k}" ${clipC?"":"disabled"} aria-label="${l.ps} ${nm}" title="${l.ps}">P<i style="background:${clipC||"transparent"}"></i></button><button class="swb" data-sw="${k}" style="background:${u.col[k]||(k==="tk"?tkbg():curHex(v))}" aria-label="${nm}"></button></div>`;
 if(d&&k!=="tk")h+=`<div class="sz">${k==="ar"?`<span class="sl">${l.szl}</span>`:""}<input type="range" min="${a}" max="${b}" step="1" value="${u.sz[k]||d}" data-z="${k}" aria-label="${nm}"><output>${u.sz[k]||d}px</output></div><div class="sz"><button type="button" class="setting-copy" data-szc="${k}" aria-label="${l.cps}" title="${l.cps}">C</button><button type="button" class="setting-copy" data-szp="${k}" ${clipS!=null?"":"disabled"} aria-label="${l.pss}" title="${l.pss}">P<span class="szv">${clipS!=null?clipS+"px":""}</span></button></div>`;
 if(k==="ar")h+=`<div class="sz"><span class="sl">${l.lt}</span><input type="range" min="0.8" max="4" step="0.1" value="${u.aw!=null?u.aw:1.5}" data-aw="1" aria-label="${l.lt}"><output>${u.aw!=null?u.aw:1.5}</output></div>`;
 if(k==="ln")h+=`<div class="sz"><span class="sl">${l.lt}</span><input type="range" min="0.5" max="4" step="0.5" value="${u.ln||1}" data-z="ln" aria-label="${l.lt}"><output>${u.ln||1}px</output></div><div class="sz"><span class="sl">${l.lo}</span><input type="range" min="0" max="100" step="5" value="${u.lo!=null?u.lo:100}" data-lo="1" aria-label="${l.lo}"><output>${u.lo!=null?u.lo:100}%</output></div>`;
 if(k==="jline")h+=`<div class="sz"><span class="sl">${l.lo}</span><input type="range" min="0" max="100" step="5" value="${u.jlo!=null?u.jlo:35}" data-jlo="1" aria-label="${l.lo}"><output>${u.jlo!=null?u.jlo:35}%</output></div>`;

 return h+"</div>"}

 function readThemes(){try{const v=JSON.parse(localStorage.getItem(THEME_LS)||"[]");if(!Array.isArray(v))return[];let changed=false;for(const theme of v){if(theme&&theme.snapshot&&isRecord(theme.snapshot.ui)&&normalizeFontPreferences(theme.snapshot.ui))changed=true;}if(changed)localStorage.setItem(THEME_LS,JSON.stringify(v));return v.filter(t=>t&&t.id!=="__original__")}catch(e){return[]}}
 function writeThemes(v){localStorage.setItem(THEME_LS,JSON.stringify(v))}
 function themeSnapshot(){return{ui:JSON.parse(JSON.stringify(S.ui||{})),categoryColors:(S.cats||[]).map(c=>({id:c.id,col:c.col,subs:(c.subs||[]).map(x=>({id:x.id,s:x.s}))}))}}
 /* Original Theme is the immutable built-in appearance baseline. */
  function originalTheme(){return{id:"__original__",name:"Original Theme",snapshot:{ui:JSON.parse(JSON.stringify(ORIGINAL_THEME_UI)),categoryColors:[]}}}
 function allThemes(){return[originalTheme(),...readThemes()]}
 function applyTheme(theme){
  if(!theme||!theme.snapshot)return;
  S.ui=JSON.parse(JSON.stringify(theme.snapshot.ui||{col:{},sz:{}}));
  const colors=theme.snapshot.categoryColors||[];
  (S.cats||[]).forEach(c=>{const v=colors.find(x=>x.id===c.id);if(v){c.col=v.col;if(v.subs)c.subs=(c.subs||[]).map(x=>{const sub=v.subs.find(y=>y.id===x.id);return sub?{...x,s:sub.s}:x})}});
  save();applyUI();render();renderSet();
 }  function renderThemes(){
   const themes=allThemes();
   const rows=themes.map(t=>{
    if(themeDeleteMode){if(t.id==="__original__")return '<div class="theme-row theme-row-original"><span class="theme-name">'+esc(t.name)+'</span></div>';return '<label class="theme-row theme-pick"><input type="checkbox" data-tpick="'+esc(t.id)+'" '+(selectedThemeDeletes.has(t.id)?'checked':'')+'><span class="theme-name">'+esc(t.name)+'</span></label>'}
    const selected=themeSelectedId===t.id,renaming=selected&&themeActionMode==="rename";
    let html='<div class="theme-row'+(selected?' is-selected':'')+'" data-theme-row="'+esc(t.id)+'"><button type="button" class="theme-select" data-tselect="'+esc(t.id)+'" aria-expanded="'+String(selected)+'"><span class="element-label-arrow" aria-hidden="true">></span><span class="theme-name">'+esc(t.name)+'</span></button>';
    if(selected){
     html+='<div class="theme-actions"><button type="button" class="theme-action-text" data-theme-action="apply" data-theme-id="'+esc(t.id)+'" aria-label="Use theme" title="Use theme">'+iconMarkup("tick","Use theme")+'</button>'+(t.id!=="__original__"?'<button type="button" class="theme-action-text" data-theme-action="overwrite" data-theme-id="'+esc(t.id)+'" aria-label="Overwrite theme" title="Overwrite">O</button><button type="button" class="theme-action-text" data-theme-action="rename" data-theme-id="'+esc(t.id)+'" aria-label="Rename theme" title="Rename">R</button><button type="button" class="theme-action-text" data-theme-action="delete" data-theme-id="'+esc(t.id)+'" aria-label="Delete theme" title="Delete">D</button>':'')+'</div>';
     if(renaming)html+='<div class="theme-rename-subsetting"><input id="themeRenameName" maxlength="32" placeholder="'+L().phRenameTheme+'" aria-label="Rename theme" value="'+esc(t.name)+'"><button type="button" class="theme-action-text" data-trename-save="'+esc(t.id)+'" aria-label="Save theme name" title="Save">S</button><button type="button" class="theme-action-text" data-trename-cancel="1" aria-label="Cancel renaming theme" title="Cancel">X</button></div>';
     else if(themePendingAction&&themePendingAction.id===t.id)html+='<div class="theme-action-confirm reset-confirm-row"><span>'+(themePendingAction.type==="apply"?'Use this theme?':themePendingAction.type==="overwrite"?'Overwrite this theme with the current appearance?':"Are you sure? This can't be undone.")+'</span><div class="confirm-actions confirm-pair confirm-no-yes"><button type="button" class="confirm-button" data-tconfirm-no="1" aria-label="No" title="No">N</button><button type="button" class="confirm-button" data-tconfirm-yes="1" aria-label="Yes" title="Yes">Y</button></div></div>';
    }
    html+='</div>';return html;
   }).join("");
   let html='<div class="theme-add-row"><button type="button" class="nr theme-add-toggle" data-theme-add-toggle="1" aria-expanded="'+String(themeAddOpen)+'"><span>Add New Theme</span></button><div class="theme-add-subsetting" '+(themeAddOpen?'':'hidden')+'><input id="themeName" maxlength="32" placeholder="'+L().phNewTheme+'" aria-label="New theme name"><button type="button" class="theme-action-text" data-tnew="1">Save</button><button type="button" class="theme-action-text" data-theme-add-cancel="1">Cancel</button></div></div><div class="theme-list">'+rows+'</div>';
   if(themeDeleteConfirm)html+='<div class="theme-action-confirm theme-delete-confirm"><p>Are you sure? This can\'t be undone.</p><div class="confirm-actions confirm-pair confirm-no-yes"><button type="button" class="confirm-button" data-tno="1">No</button><button type="button" class="confirm-button" data-tyes="1">Yes</button></div></div>';
   return html;
  }

 function saveThemeAsNew(){
  const input=$("#themeName"),name=input.value.trim();if(!name){input.focus();return}
  const themes=readThemes(),id=uid();
  themes.push({id,name,snapshot:themeSnapshot(),updatedAt:Date.now()});
  writeThemes(themes);themeAddOpen=false;renderSet();
 }
 function overwriteTheme(id){
   if(id==="__original__")return;
   const themes=readThemes(),theme=themes.find(t=>t.id===id);if(!theme)return;
  
  theme.snapshot=themeSnapshot();theme.updatedAt=Date.now();writeThemes(themes);renderSet();
 }

 function saveRenamedTheme(id){
  const themes=readThemes(),theme=themes.find(t=>t.id===id),input=$("#themeRenameName");if(!theme||!input)return;
  const name=input.value.trim();if(!name){input.focus();return}
  if(themes.some(t=>t.id!==id&&String(t.name||"").trim().toLowerCase()===name.toLowerCase())){input.focus();return}
  theme.name=name;theme.updatedAt=Date.now();writeThemes(themes);themeRenameId=null;themeActionMode=null;renderSet();
 }
const SETTING_ELEMENTS={
 "home:header":["hd","app","yr","mo","ar"],
 "home:table":["tk","bg","we","td","ln","wb","rl","nm","cn","wd","wk","dt","twd","tdd","tw","ts","jblank","jwritten","write","timePicker"],
 "home:bar":["bar","ad"],"dash:cards":["dcb","dcl","dcv","dcs","dhd"],
 "dash:graph":["dch","dclb"],"dash:list":["dhr","dhp"],
 "journal":["jhead","jdate","jtoday","jtime","jtext","jline","jcardbg","jcardborder","jcl","jcv","journalSwipe"],
 "calendar":["kwd","kdn","hijriDate","kct","kfl","kbs","ktd","calendarWeekend","calendarWeekdays","eventLabel","eventGregorianDate","eventHijriDate","eventInfo"],"settings":["sbg","shd","sit","sbt","sln"]
};
const FONT_KEYS=new Set(["placeholderText","timePicker","twd","tdd","categoriesLabel","app","yr","mo","ar","nm","dt","wd","cn","tw","ts","wk","rl","dcl","dcv","dcs","dhd","dhr","dhp","kwd","kdn","kct","calendarWeekend","eventLabel","eventGregorianDate","eventHijriDate","eventInfo","hijriDate","jhead","jdate","jtoday","jtime","jtext","jcl","jcv","journalSwipe","hcf","shd","sit","sbt","selectedItem","actionSymbol"]);
const SEPARATE_SIZE_KEYS=new Set([...FONT_KEYS].filter(k=>EL.some(e=>e[0]===k&&e[2])));
SEPARATE_SIZE_KEYS.add("actionSymbol");
const OPACITY_KEYS=new Set(["eventAddButton","actionSymbol","placeholderText","twd","tdd","app","yr","mo","ar","nm","dt","wd","tk","we","td","st","hd","ln","cn","tw","ts","wb","wk","rl","dcb","dcl","dcv","dcs","dhd","dhr","dhp","kwd","kdn","kct","kfl","kbs","ktd","calendarWeekend","eventLabel","eventGregorianDate","eventHijriDate","eventInfo","hijriDate","jhead","jdate","jtoday","jtime","jtext","jline","jcardbg","jcardborder","jcl","jcv","journalSwipe","jblank","jwritten","write","hcb","hcf","dch","sbg","shd","sit","sbt","sln","symbolGlobal","milestoneTicked","milestoneUntick"]);
/* Theme Installer draft palette — separate from active UI customisations. */
const THEME_DRAFT_KEY="traku_theme_installer_draft_v1";
const THEME_ROLE_DEFS=[
 {id:"main-bg",name:"Main Background",hint:"Main page background"},
 {id:"secondary-bg",name:"Secondary Background",hint:"Secondary areas and page sections"},
 {id:"surface",name:"Surface / Card",hint:"Cards, panels and containers"},
 {id:"primary-text",name:"Primary Text",hint:"Main readable text"},
 {id:"secondary-text",name:"Secondary Text",hint:"Supporting and less prominent text"},
 {id:"accent",name:"Accent",hint:"Highlights and key interactive details"},
 {id:"border",name:"Border / Detail",hint:"Separators and component outlines"}
];
function readThemeDraft(){try{const v=JSON.parse(localStorage.getItem(THEME_DRAFT_KEY)||"[]");return THEME_ROLE_DEFS.map((_,i)=>/^#[0-9a-fA-F]{6}$/.test(v[i]||"")?v[i].toUpperCase():"")}catch(e){return THEME_ROLE_DEFS.map(()=> "")}}
let themeDraft=readThemeDraft(),themeOpenRole=null;
let themeDraftHistory=THEME_ROLE_DEFS.map((_,i)=>[themeDraft[i]||"#808080"]),themeDraftHistoryIndex=THEME_ROLE_DEFS.map(()=>0);
function themeUpdateHistoryButtons(i){const row=document.querySelector('[data-theme-role-row="'+i+'"]');if(!row)return;const undo=row.querySelector('[data-theme-undo]'),redo=row.querySelector('[data-theme-redo]');if(undo)undo.disabled=themeDraftHistoryIndex[i]<=0;if(redo)redo.disabled=themeDraftHistoryIndex[i]>=themeDraftHistory[i].length-1}
function themeMoveHistory(i,step){const next=themeDraftHistoryIndex[i]+step;if(next<0||next>=themeDraftHistory[i].length)return;themeDraftHistoryIndex[i]=next;themeDraft[i]=themeDraftHistory[i][next];saveThemeDraft();themeUpdateRow(i);themeUpdateHistoryButtons(i)}
function saveThemeDraft(){try{localStorage.setItem(THEME_DRAFT_KEY,JSON.stringify(themeDraft))}catch(e){}}
function themeSetDraft(i,value){if(i<0||i>=themeDraft.length)return;const v=String(value||"").trim();if(/^#?[0-9a-fA-F]{6}$/.test(v)){const color=(v.startsWith("#")?v:"#"+v).toUpperCase();if(color!==themeDraft[i]){themeDraftHistory[i]=themeDraftHistory[i].slice(0,themeDraftHistoryIndex[i]+1);themeDraftHistory[i].push(color);themeDraftHistoryIndex[i]=themeDraftHistory[i].length-1;}themeDraft[i]=color;saveThemeDraft();themeUpdateRow(i);themeUpdateHistoryButtons(i)}}
function themeUpdateRow(i){const row=document.querySelector('[data-theme-role-row="'+i+'"]');if(!row)return;const color=themeDraft[i];const input=row.querySelector("[data-theme-cc]"),preview=row.querySelector(".theme-color-preview");if(input&&document.activeElement!==input)input.value=color;if(preview)preview.style.background=color||"transparent";if(themeOpenRole===i)themeSyncPicker(i)}
function themeSyncPicker(i){const row=document.querySelector('[data-theme-role-row="'+i+'"]');if(!row)return;const color=themeDraft[i]||"#808080",[h,s,v]=x2h(color);const hue=row.querySelector("[data-theme-h]"),sat=row.querySelector("[data-theme-s]"),bri=row.querySelector("[data-theme-b]");if(!hue||!sat||!bri)return;hue.value=h;sat.value=s*100;bri.value=v*100;const gray=h2x(h,0,v),full=h2x(h,1,v),bright=h2x(h,s,1);row.querySelector(".theme-sat-track").style.background="linear-gradient(to right,"+gray+","+full+")";row.querySelector(".theme-bri-track").style.background="linear-gradient(to right,#000,"+bright+")";row.querySelector('[data-theme-h-out]').textContent=Math.round(h)+"°";row.querySelector('[data-theme-s-out]').textContent=Math.round(s*100)+"%";row.querySelector('[data-theme-b-out]').textContent=Math.round(v*100)+"%"}
function themeInstallerMarkup(){return '<div class="theme-installer">'+THEME_ROLE_DEFS.map((role,i)=>{const color=themeDraft[i]||"",open=themeOpenRole===i;return '<div class="theme-role-row" data-theme-role-row="'+i+'"><div class="theme-role-head"><span class="theme-role-name" data-theme-toggle="'+i+'">'+role.name+'</span><input class="theme-cc-input" type="text" maxlength="7" placeholder="#______" value="'+color+'" data-theme-cc="'+i+'" aria-label="'+role.name+' color code" spellcheck="false" autocapitalize="characters"><i class="theme-color-preview color-preview-square" style="background:'+(color||"transparent")+'" aria-label="Color preview"></i><button class="theme-role-toggle" type="button" data-theme-toggle="'+i+'" aria-expanded="'+open+'" aria-label="'+(open?"Close":"Open")+' '+role.name+' color picker">'+(open?"⌄":">")+'</button></div>'+(open?'<div class="theme-role-picker"><label>Hue <output data-theme-h-out>0°</output></label><div class="theme-hue-track"><input type="range" min="0" max="360" step="any" value="0" data-theme-h="'+i+'" aria-label="'+role.name+' hue"></div><label>Saturation <output data-theme-s-out>0%</output></label><div class="theme-sat-track"><input type="range" min="0" max="100" step="any" value="0" data-theme-s="'+i+'" aria-label="'+role.name+' saturation"></div><label>Brightness <output data-theme-b-out>50%</output></label><div class="theme-bri-track"><input type="range" min="0" max="100" step="any" value="50" data-theme-b="'+i+'" aria-label="'+role.name+' brightness"></div><p class="theme-role-hint">'+role.hint+'</p><div class="theme-role-history"><button type="button" class="mb" data-theme-undo="'+i+'" disabled>Undo</button><button type="button" class="mb" data-theme-redo="'+i+'" disabled>Redo</button></div></div>':"")+'</div>'}).join("")+'</div><div class="theme-installer-actions"><button type="button" class="btn confirm-button" data-theme-cancel>'+actionText("cancel")+'</button><button type="button" class="btn" disabled title="Available after color mapping and full UI preview are ready">Preview Layout</button><button type="button" class="btn" disabled title="Available after color mapping and full UI preview are ready">Install Theme</button></div><p class="theme-installer-note">Preview Layout and Install Theme will be enabled after Color Mapping and Full UI Preview are completed.</p>'}
/* 07 — Settings navigation and controls */
const CALENDAR_TAG_CATEGORIES=[{"label":"Birthday","key":"evBirthday","color":"#E6A23C"},{"label":"Anniversary","key":"evAnniversary","color":"#B56BC7"},{"label":"Public Holiday","key":"evPublicHoliday","color":"#D94B4B"},{"label":"Islamic Event","key":"evIslamicEvent","color":"#2F9D72"},{"label":"Religious Festival","key":"evReligiousFestival","color":"#8B65C7"},{"label":"Cultural Festival","key":"evCulturalFestival","color":"#D47A38"},{"label":"National Day","key":"evNationalDay","color":"#3976C8"},{"label":"International Day","key":"evInternationalDay","color":"#2696A5"},{"label":"Awareness Day","key":"evAwarenessDay","color":"#C45B91"},{"label":"Family & Appreciation","key":"evFamilyAppreciation","color":"#A07855"}];
const CALENDAR_EVENT_CATEGORY_KEYS=Object.fromEntries(CALENDAR_TAG_CATEGORIES.map(item=>[item.label,item.key]));
function calendarEventCategories(){return [...CALENDAR_TAG_CATEGORIES,...(S.eventCategories||[]).map(c=>({label:c.name,key:"evc_"+c.id,color:c.color,id:c.id,custom:true}))]}
function syncEventCategoryTokens(){for(const item of calendarEventCategories()){if(!EL.some(e=>e[0]===item.key))EL.push([item.key,"--c-"+item.key,12,7,40]);SEPARATE_SIZE_KEYS.add(item.key)}}
syncEventCategoryTokens();
let eventCategoryDeleteSelection=new Set(),eventCategoryDeleteConfirm=false,eventDraftDate=new Date(),eventDraftCategory="evBirthday",eventDraftRepeat="never",editingEventId=null,eventSettingsOpenId=null,eventDeleteConfirmId=null;
function eventCategoryDeleteMarkup(){if(eventCategoryDeleteConfirm)return '<div class="reset-confirm-row"><span class="reset-confirm-warning">Are you sure?</span><div class="reset-confirm-actions confirm-actions confirm-pair confirm-no-yes"><button type="button" class="confirm-button" data-event-category-delete-no>'+actionText("cancel","No")+'</button><button type="button" class="confirm-button" data-event-category-delete-yes>'+actionText("save","Yes")+'</button></div></div>';const rows=(S.eventCategories||[]).map(c=>'<button type="button" class="nr event-category-delete-choice" data-event-category-delete-pick="'+esc(c.id)+'" aria-pressed="'+eventCategoryDeleteSelection.has(c.id)+'"><span>'+esc(c.name)+'</span><i class="setting-color-preview color-preview-square" style="background:'+c.color+'" aria-hidden="true"></i></button>').join("");return '<div class="nl dashboard-settings">'+(rows||'<p class="sub">No custom categories.</p>')+'<div class="category-chooser-actions confirm-actions confirm-pair confirm-cancel-delete"><button type="button" class="btn confirm-button" data-event-category-delete-cancel>'+actionText("cancel","Cancel")+'</button><button type="button" class="btn confirm-button" data-event-category-delete-next>'+actionText("save","Delete")+'</button></div></div>'}
const FONT_OPTIONS=FONTS;
function renderSet(){
 if(pkK!==null){pk.remove();pkK=null;}
 syncEventCategoryTokens();
 const l=L(),u=S.ui||(S.ui={col:{},sz:{},fonts:{},opacity:{}}),pg=setStack[setStack.length-1]||"";
 if(!u.col)u.col={};if(!u.sz)u.sz={};if(!u.fonts)u.fonts={};if(!u.opacity)u.opacity={};if(u.col.actionSymbol){if(!u.col.actionDark)u.col.actionDark=u.col.actionSymbol;if(!u.col.actionLight)u.col.actionLight=u.col.actionSymbol;delete u.col.actionSymbol;}
 const backupActions=document.querySelector(".backup-actions");if(backupActions)backupActions.hidden=pg!=="system:backup";
 const nav=(go,label,val="")=>`<button class="nr" data-go="${go}">${String(go).endsWith(":color")?`<span class="color-setting-icon" aria-hidden="true"></span>`:""}<span>${label}</span>${val!==""?`<em>${val}</em>`:""}</button>`;
 const list=items=>`<div class="nl">${items.join("")}</div>`;
 const inlinePanel=(key,setting)=>{
  const e=EL.find(x=>x[0]===key),d=e&&e[2],a=e&&e[3],b=e&&e[4];
  if(key==="tk"&&setting==="shape")return `<div class="fs tick-shapes">${["circle","square","x","box","check"].map((k,i)=>`<button type="button" data-ts="${k}" aria-label="${l["s"+(i+1)]}" title="${l["s"+(i+1)]}" aria-pressed="${(u.tick||"circle")===k}"><span class="shp shp-${k}"></span></button>`).join("")}</div>`;
  if(key==="tk"&&setting==="animation")return `<div class="fs tick-animation-options"><button type="button" data-tick-animation="bubble" aria-pressed="${(u.tickAnimation||"bubble")==="bubble"}">bubble</button><button type="button" data-tick-animation="light" aria-pressed="${u.tickAnimation==="light"}">light</button></div>`;
  if(key==="tk"&&setting==="sound"){const current=["pixel","soft","coin"].includes(u.tickSound)?u.tickSound:"pixel",options=[["pixel","8-bit Pixel"],["soft","Soft Click"],["coin","Game Coin"]];return `<div class="tick-sound-library"><p class="lb">${l.soundLibrary}</p>${options.map(([id,name])=>`<div class="tick-sound-item" aria-current="${current===id}"><span class="tick-sound-name"><button type="button" class="tick-sound-select" data-tick-sound="${id}" aria-pressed="${current===id}">${name}</button></span><span class="tick-sound-status">${current===id?l.inUse:""}</span><button type="button" class="tick-sound-preview" data-tick-sound-preview="${id}">${l.preview}</button></div>`).join("")}</div>`;}
  if(setting==="font"){
   return `<p class="lb">Font Family</p><div class="fs">${FONT_OPTIONS.map(font=>`<button type="button" class="font-preview" style="font-family:&quot;${font}&quot;,system-ui,sans-serif!important" data-efc="${key}:${font}" aria-pressed="${(u.fonts[key]||(key==="twd"||key==="tdd"?u.fonts.wd:"")||DEFAULT_FONT)===font}"><span>${font}</span></button>`).join("")}</div>`;
  }
  if(setting==="size"&&key==="placeholderText")return `<div class="rw"><div class="rh"><span>Size</span><output>${u.sz.placeholderText||14}px</output></div><div class="sz"><input type="range" min="8" max="24" step="1" value="${u.sz.placeholderText||14}" data-z="placeholderText" aria-label="Placeholder text size"><output>${u.sz.placeholderText||14}px</output></div></div>`;
  if(setting==="size"&&key==="ln")return `<div class="rw"><div class="rh"><span>Thickness</span><output>${u.ln||1}px</output></div><div class="sz"><input type="range" min="0.5" max="4" step="0.5" value="${u.ln||1}" data-z="ln" aria-label="Thickness"><output>${u.ln||1}px</output></div></div>`;
  if(setting==="size"&&d)return `<div class="rw"><div class="rh"><span>Size</span><output>${u.sz[key]||d}px</output></div><div class="sz"><input type="range" min="${a}" max="${b}" step="1" value="${u.sz[key]||d}" data-z="${key}" aria-label="Size"><output>${u.sz[key]||d}px</output></div></div>`;
  if(setting==="opacity"&&key==="selectedItem")return `<div class="rw"><div class="rh"><span>Opacity</span><output>${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="1" value="${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}" data-opacity="selectedItem" aria-label="Selected item opacity"><output>${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}%</output></div><div class="sz"><button type="button" class="setting-copy setting-reset" data-oreset="selectedItem" aria-label="Reset opacity" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`;
  if(setting==="opacity"&&key==="ln")return `<div class="rw"><div class="rh"><span>Opacity</span><output>${u.lo!=null?u.lo:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="5" value="${u.lo!=null?u.lo:100}" data-lo="1" aria-label="Opacity"><output>${u.lo!=null?u.lo:100}%</output></div></div>`;
  if(setting==="opacity"&&OPACITY_KEYS.has(key))return `<div class="rw"><div class="rh"><span>Opacity</span><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="1" value="${u.opacity[key]!=null?u.opacity[key]:100}" data-opacity="${key}" aria-label="Opacity"><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div><div class="sz"><button type="button" class="setting-copy" data-oreset="${key}" aria-label="Reset opacity" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`;
  return "";
 };
 const labelFor=k=>{const custom={selectedItem:"Selected Item",hd:"Background",we:"Weekend Background",td:"Today Cell",ln:"Grid Line",rl:"Row",nm:"Habit",cn:"Category",wd:"Weekday Letters",dhd:"Section Titles",wk:"Week Number",dt:"Dates",twd:"Today Letter",tdd:"Today Date",jblank:"Empty",jwritten:"Written",write:"Write",journalSwipe:"Swipe Indicator",bar:"Background",jhead:"Title",jdate:"Day & Date",jtoday:"TODAY TEXT",jtime:"Time",jtext:"Writing Text",jline:"Writing Lines",jcardbg:"Card Background",jcardborder:"Card Border",jcl:"Card Label",jcv:"Card Time Values",kwd:"Weekdays",kdn:"Gregorian Date",hijriDate:"Hijri Date",kct:"Day Ticks",eventLabel:"Label",eventGregorianDate:"Gregorian Date",eventHijriDate:"Hijri Date",eventInfo:"Info",sbg:"Background",shd:"Pages Label",sit:"Default Item",sbt:"Bullet Point",sln:"Dividers",habitTitle:"New Habit",categoriesLabel:"Categories",placeholderText:"Placeholder Text",milestoneTicked:"Ticked",milestoneUntick:"Untick",info:"Info",infoIcon:"Icon",infoBackground:"Background",infoContent:"Content"};if(custom[k])return custom[k];if(k==="timePicker")return "Time & Date";const i=EL.findIndex(e=>e[0]===k);return i>=0?l.el[i]:k};
 const settingRow=(k,displayName)=>{
  const name=typeof displayName==="string"?displayName:labelFor(k),hasFont=FONT_KEYS.has(k),hasColor=!["timePicker","habitTitle","categoriesLabel"].includes(k),hasOpacity=OPACITY_KEYS.has(k);
   const group=(label,area,copy,paste,reset,pasteDisabled,showReset=true)=>`<span class="setting-mini setting-mini-${area}${showReset?"":" no-reset"}"><button type="button" class="setting-open${activeInlineSetting===k+":"+area?" is-selected":""}" ${area==="color"?`data-sw="${k}" aria-label="Color"`:`data-inline-setting="${k}:${area}" aria-label="${label}"`}>${area==="color"?`<span class="color-setting-icon" aria-hidden="true"></span>`:`<span class="setting-symbol-icon icon-${area}" aria-hidden="true"></span>`}<span class="traku-sr-only">${label}</span></button><span class="setting-mini-label">${label}</span><button type="button" class="setting-copy setting-tool-copy" data-${copy}="${k}" aria-label="Copy ${label.toLowerCase()}" title="Copy">${iconMarkup("copy","Copy")}</button><button type="button" class="setting-copy setting-tool-paste" data-${paste}="${k}" ${pasteDisabled?"disabled":""} aria-label="Paste ${label.toLowerCase()}" title="Paste">${iconMarkup("paste","Paste")}</button><button type="button" class="setting-copy setting-history" data-sundo="${k}:${area}" aria-label="Undo ${label.toLowerCase()}" title="Undo" disabled>${iconMarkup("undo","Undo")}</button><button type="button" class="setting-copy setting-history" data-sredo="${k}:${area}" aria-label="Redo ${label.toLowerCase()}" title="Redo" disabled>${iconMarkup("redo","Redo")}</button>${showReset?`<button type="button" class="setting-copy setting-reset" data-${reset}="${k}" aria-label="Reset ${label.toLowerCase()}" title="Reset">${iconMarkup("reset","Reset")}</button>`:""}</span>${activeInlineSetting===k+":"+area&&area!=="color"?`<div class="setting-inline-panel" data-inline-panel="${k}:${area}">${inlinePanel(k,area)}</div>`:""}`;
  if(k==="tk"){
   const mini=(label,area)=>{const id="tk:"+area,icon=area==="shape"?"shape":area==="animation"?"animation":"sound";return `<span class="setting-mini setting-mini-${area}"><button type="button" class="setting-open${activeInlineSetting===id?" is-selected":""}" data-inline-setting="${id}" aria-label="${label}"><span class="setting-symbol-icon icon-${icon}" aria-hidden="true"></span><span class="traku-sr-only">${label}</span></button><span class="setting-mini-label">${label}</span><button type="button" class="setting-copy setting-tool-copy" data-special-copy="${area}" aria-label="Copy ${label.toLowerCase()}" title="Copy">${iconMarkup("copy","Copy")}</button><button type="button" class="setting-copy setting-tool-paste" data-special-paste="${area}" ${clipSpecial[area]==null?"disabled":""} aria-label="Paste ${label.toLowerCase()}" title="Paste">${iconMarkup("paste","Paste")}</button><button type="button" class="setting-copy setting-history" data-sundo="tk:${area}" aria-label="Undo ${label.toLowerCase()}" title="Undo" disabled>${iconMarkup("undo","Undo")}</button><button type="button" class="setting-copy setting-history" data-sredo="tk:${area}" aria-label="Redo ${label.toLowerCase()}" title="Redo" disabled>${iconMarkup("redo","Redo")}</button><button type="button" class="setting-copy setting-reset" data-special-reset="${area}" aria-label="Reset ${label.toLowerCase()}" title="Reset">${iconMarkup("reset","Reset")}</button></span>${activeInlineSetting===id?`<div class="setting-inline-panel" data-inline-panel="${id}">${inlinePanel("tk",area)}</div>`:""}`};
   const expanded=expandedSettingRow==="r-tk",active=activeInlineSetting&&activeInlineSetting.startsWith("tk:")?activeInlineSetting.split(":")[1]:null;
   return `<div class="setting-list-row has-subsettings tick-settings-row${expanded?" is-expanded":""}" id="r-tk"><span class="setting-name"><button type="button" class="setting-layer-toggle" data-layer-toggle="1" aria-expanded="${expanded}"><span class="element-label-arrow" aria-hidden="true">></span><span class="element-label-text">Tick</span></button><i class="setting-color-preview color-preview-square" style="background:var(--c-tk,var(--ink))" aria-hidden="true"></i></span>${group("Color","color","cp","ps","creset",!clipC)}${group("Size","size","szc","szp","szreset",clipS==null)}${group("Opacity","opacity","ocp","ops","oreset",clipO==null)}${mini("Shape","shape")}${mini("Animation","animation")}${mini(L().sound,"sound")}</div>`;
  }
  const actionContrastPreviews=k==="actionSymbol"?`<span class="action-contrast-previews" aria-label="Light and dark symbol color previews"><i class="setting-color-preview color-preview-square active-contrast-preview" data-preview-for="actionLight" style="background:${u.col.actionLight||"#d8d6c9"}" aria-hidden="true"></i><i class="setting-color-preview color-preview-square active-contrast-preview" data-preview-for="actionDark" style="background:${u.col.actionDark||"#000000"}" aria-hidden="true"></i></span>`:"";
  const colorPreview=(k==="timePicker"||k==="actionSymbol")?"":`<i class="setting-color-preview color-preview-square" style="background:var(${k==="selectedItem"?"--c-selectedItem":(EL.find(e=>e[0]===k)||[])[1]||"--ink"},var(--ink))" aria-hidden="true"></i>`;
  const hasSize=SEPARATE_SIZE_KEYS.has(k)||k==="placeholderText"||k==="eventAddButton";
  const sizeGroup=hasSize?group("Size","size","szc","szp","szreset",clipS==null):"";
  const fontGroup=hasFont?group("Font","font","fcopy","fpaste","freset",!clipFont):"";
  const colorGroup=hasColor?group("Color","color","cp","ps","creset",!clipC,true):"";
  const opacityGroup=hasOpacity?group("Opacity","opacity","ocp","ops","oreset",clipO==null):"";
  const milestoneFollowGroup=k==="milestoneTicked"?`<div class="milestone-follow-wrap"><button type="button" class="nr milestone-follow-category${u.milestoneFollowCategory!==false?" is-selected":""}" data-milestone-follow-category="1" aria-pressed="${u.milestoneFollowCategory!==false}"><span>Follow Category</span><span class="milestone-follow-state"><span class="traku-action-icon" data-icon="${u.milestoneFollowCategory!==false?"enable":"disable"}" aria-hidden="true"></span><span class="traku-sr-only">${u.milestoneFollowCategory!==false?"On":"Off"}</span></span></button></div>`:"";
  const thicknessGroup=k==="ln"?group("Thickness","size","szc","szp","szreset",clipS==null):"";
  const actionContrastGroup=k==="actionSymbol"?["actionLight","actionDark"].map((key,i)=>`<span class="setting-mini setting-mini-color setting-mini-contrast"><button type="button" class="setting-open${activeInlineSetting==="actionSymbol:"+key?" is-selected":""}" data-sw="${key}" aria-label="${i?"Dark on light":"Light on dark"} color"><span class="color-setting-icon" aria-hidden="true"></span></button><span class="setting-mini-label">${i?"Dark on light":"Light on dark"}</span><button type="button" class="setting-copy setting-tool-copy" data-cp="${key}" aria-label="Copy color" title="Copy">${iconMarkup("copy","Copy")}</button><button type="button" class="setting-copy setting-tool-paste" data-ps="${key}" ${clipC?"":"disabled"} aria-label="Paste color" title="Paste">${iconMarkup("paste","Paste")}</button><button type="button" class="setting-copy setting-history" data-sundo="${key}:color" aria-label="Undo color" title="Undo" disabled>${iconMarkup("undo","Undo")}</button><button type="button" class="setting-copy setting-history" data-sredo="${key}:color" aria-label="Redo color" title="Redo" disabled>${iconMarkup("redo","Redo")}</button><button type="button" class="setting-copy setting-reset" data-creset="${key}" aria-label="Reset color" title="Reset">${iconMarkup("reset","Reset")}</button></span>`).join(""):"";
  const subsettingGroups=k==="actionSymbol"?actionContrastGroup+fontGroup+sizeGroup+opacityGroup:colorGroup+fontGroup+sizeGroup+opacityGroup+thicknessGroup+milestoneFollowGroup;
  const expanded=expandedSettingRow==="r-"+k,active=activeInlineSetting&&activeInlineSetting.startsWith(k+":")&&!["actionLight","actionDark"].includes(activeInlineSetting.split(":").slice(1).join(":"))?activeInlineSetting.split(":").slice(1).join(":"):null;
  return `<div class="setting-list-row has-subsettings${hasFont&&hasOpacity&&!sizeGroup?" has-opacity-row":""}${sizeGroup?" has-size-row":""}${expanded?" is-expanded":""}" id="r-${k}"><span class="setting-name"><button type="button" class="setting-layer-toggle" data-layer-toggle="1" aria-expanded="${expanded}"><span class="element-label-arrow" aria-hidden="true">></span><span class="element-label-text">${name}</span></button>${colorPreview}${actionContrastPreviews}</span>${subsettingGroups}${k==="app"?`<span class="setting-mini setting-mini-app-toggle"><span class="setting-open" aria-hidden="true"><span class="setting-symbol-icon icon-disenable"></span></span><span class="setting-mini-label">Enable / Disable</span><button type="button" class="setting-app-toggle" data-app-enable="1" aria-label="Enable" aria-pressed="${u.appEnabled!==false}"><span class="traku-action-icon" data-icon="enable" aria-hidden="true"></span><span class="traku-sr-only">Enable</span></button><button type="button" class="setting-app-toggle" data-app-disable="1" aria-label="Disable" aria-pressed="${u.appEnabled===false}"><span class="traku-action-icon" data-icon="disable" aria-hidden="true"></span><span class="traku-sr-only">Disable</span></button></span>`:""}</div>`;
 };
 const bubbleSettingRow=(k,name)=>{const v=u.col[k]||(k==="holdMain"?(u.col.ad||"#111111"):"#555555");const expanded=expandedSettingRow==="r-"+k;return `<div class="setting-list-row has-subsettings${expanded?" is-expanded":""}" id="r-${k}"><span class="setting-name"><button type="button" class="setting-layer-toggle" data-layer-toggle="1" aria-expanded="${expanded}"><span class="element-label-arrow" aria-hidden="true">></span><span class="element-label-text">${name}</span></button><i class="setting-color-preview bubble-color-preview color-preview-square" style="background-color:${v}" aria-hidden="true"></i></span><span class="setting-mini setting-mini-color"><button type="button" class="setting-open setting-open-color" data-sw="${k}" aria-label="Color"><span class="color-setting-icon" aria-hidden="true"></span></button><span class="setting-mini-label">Color</span><button type="button" class="setting-copy setting-tool-copy" data-cp="${k}" aria-label="Copy color" title="Copy">${iconMarkup("copy","Copy")}</button><button type="button" class="setting-copy setting-tool-paste" data-ps="${k}" ${clipC?"":"disabled"} aria-label="Paste color" title="Paste">${iconMarkup("paste","Paste")}</button><button type="button" class="setting-copy setting-history" data-sundo="${k}:color" aria-label="Undo color" title="Undo" disabled>${iconMarkup("undo","Undo")}</button><button type="button" class="setting-copy setting-history" data-sredo="${k}:color" aria-label="Redo color" title="Redo" disabled>${iconMarkup("redo","Redo")}</button><button type="button" class="setting-copy setting-reset" data-creset="${k}" aria-label="Reset color" title="Reset">${iconMarkup("reset","Reset")}</button></span></div>`;};
 const key=pg.startsWith("cat:")?"cat_"+pg.split(":")[1]:pg.split(":")[1],setting=pg.split(":")[2],isSetting=(pg.startsWith("el:")&&["font","size","opacity","color"].includes(setting)&&(EL.some(e=>e[0]===key)||key==="placeholderText"||key==="selectedItem"))||(pg.startsWith("cat:")&&setting==="color"&&!!catOf(key)),isElement=pg.startsWith("el:")&&!isSetting;
 const titles={"hl":"Layout","":"Settings","ui":"UI","theme-installer":"Theme Installer","pages":"Pages","cats":"Categories","timepicker":"Time & Date Picker","home":"Home","settings":"Settings Appearance","settings:symbol:general":"Global","settings:symbol:active":"Active","tick:shape":"Shape","tick:animation":"Animation","home:header":"Header","home:table":"Table","home:bar":"Bottom Bar","settings:header":"Header","settings:bar":"Bottom Bar","settings:info":"Info","dash":"Dashboard","dash:cards":"Cards","dash:graph":"Graph","dash:list":"List","journal":"Journal","calendar":"Calendar","calendar:tag":"Tag","calendar:startDay":"Start Day","popup":"Popup Bubble","themes":"Save Themes","system":"System","system:lang":l.lg,"system:backup":"Backup Files"};
 const ttl=isElement?labelFor(key):isSetting?({font:"Font",size:"Size",opacity:"Opacity",color:"Color"}[setting]):(titles[pg]||(pg.startsWith("cat:")?l.ca:l.se));
 $("#ssT").innerHTML=(pg?`<button class="bkb" data-bk="1" aria-label="${l.bk}">\u2039</button>`:"")+ttl;

 let h="";
 if(pg==="")h=list([nav("ui","UI"),nav("system","System")]);
 else if(pg==="ui")h=list([nav("pages","Pages"),nav("theme-installer","Theme Installer"),nav("themes","Save Themes")]);
  else if(pg==="pages")h=list([nav("home","Home"),nav("dash","Dashboard"),nav("journal","Journal"),nav("calendar","Calendar"),nav("milestone","Milestone"),nav("cats","Categories"),nav("settings","Settings")]);

 else if(pg==="home")h=`<div class="nl dashboard-settings"><p class="lb">Table</p>${["tk","bg","we","td","ln","wb"].map(settingRow).join("")}<p class="lb">Label</p>${["rl","nm","cn","wd","wk","dt","twd","tdd","tw","ts"].map(settingRow).join("")}<p class="lb">Journal Icon</p>${["jblank","jwritten","write"].map(settingRow).join("")}<p class="lb">Clock</p>${settingRow("timePicker")}</div>`;
 else if(pg==="settings:header"||pg==="home:header")h=`<div class="nl dashboard-settings"><p class="lb">Header</p>${[settingRow("hd","Background"),...SETTING_ELEMENTS["home:header"].filter(k=>k!=="hd").map(settingRow)].join("")}<p class="lb">Card</p>${[settingRow("hcb","Background"),settingRow("hcf","Text"),nav("hl","Layout")].join("")}</div>`;
 else if(pg==="home:table")h=`<div class="nl dashboard-settings"><p class="lb">Table</p>${["tk","bg","we","td","ln","wb"].map(settingRow).join("")}<p class="lb">Label</p>${["rl","nm","cn","wd","wk","dt","twd","tdd","tw","ts"].map(settingRow).join("")}<p class="lb">Journal Icon</p>${["jblank","jwritten","write"].map(settingRow).join("")}<p class="lb">Clock</p>${settingRow("timePicker")}</div>`;
 else if(pg==="settings:bar"||pg==="home:bar")h=`<div class="nl dashboard-settings">${SETTING_ELEMENTS["home:bar"].map(settingRow).join("")}${bubbleSettingRow("holdMain","Selected Bubble")+bubbleSettingRow("holdSecond","Other Bubble")}</div>`;
 else if(pg==="settings:info")h=`<div class="nl dashboard-settings">${["infoIcon","infoBackground","infoContent"].map(settingRow).join("")}</div>`;
 else if(pg==="settings")h=`<div class="nl dashboard-settings"><p class="lb">Global</p>${[settingRow("sbg","Background"),nav("settings:header","Header"),nav("settings:bar","Bottom Bar"),nav("settings:info","Info"),...SETTING_ELEMENTS[pg].slice(1,3).map(settingRow),settingRow("selectedItem","Selected Item"),settingRow("dhd","Section Titles"),...SETTING_ELEMENTS[pg].slice(3).map(settingRow),settingRow("placeholderText")].join("")}<p class="lb">Symbol</p>${[settingRow("symbolGlobal","Global"),settingRow("actionSymbol","Active")].join("")}</div>`;
 else if(pg==="milestone")h=`<div class="nl dashboard-settings">${settingRow("milestoneTicked","Ticked")}${settingRow("milestoneUntick","Untick")}</div>`;
 else if(pg==="journal")h=`<div class="nl dashboard-settings"><p class="lb">Journal</p>${[settingRow("jhead","Title"),settingRow("jdate","Day & Date"),settingRow("jtoday","Today Text"),settingRow("jtime","Time"),settingRow("jtext","Writing Text"),settingRow("jline","Writing Lines"),settingRow("jcardbg","Card Background"),settingRow("jcardborder","Card Border"),settingRow("jcl","Card Label"),settingRow("jcv","Card Time Values"),settingRow("journalSwipe","Swipe Indicator")].join("")}</div>`;
 else if(pg==="settings:symbol:active")h=list([settingRow("actionSymbol","Active")]);
 else if(pg==="dash")h=`<div class="nl dashboard-settings"><p class="lb">Cards</p>${SETTING_ELEMENTS["dash:cards"].map(settingRow).join("")}<p class="lb setting-section-title">Graph</p>${SETTING_ELEMENTS["dash:graph"].map(settingRow).join("")}<p class="lb">List</p>${settingRow("dhr")} ${settingRow("dhp","Percentage")}</div>`;
 else if(pg==="calendar")h=`<div class="nl dashboard-settings"><p class="lb">General</p>${[`<button type="button" class="nr calendar-setting-nav" data-go="calendar:startDay"><span>Start Day</span></button>`,settingRow("eventAddButton","Add Event Button"),settingRow("kfl","Fill In Color"),settingRow("ktd","Today Outline"),settingRow("kbs","Today Background"),settingRow("kwd","Weekday Letters"),settingRow("calendarWeekdays","Weekdays Background"),settingRow("calendarWeekend","Weekend Background"),settingRow("kdn","Gregorian Date"),settingRow("hijriDate","Hijri Date"),settingRow("kct","Day Ticks")].join("")}<p class="lb">Event</p>${[settingRow("eventLabel","Label"),settingRow("eventGregorianDate","Gregorian Date"),settingRow("eventHijriDate","Hijri Date"),settingRow("eventInfo","Info")].join("")}<button type="button" class="nr calendar-setting-nav" data-go="calendar:tag"><span>Tag</span></button></div>`;
 else if(pg==="calendar:tag")h=`<div class="nl dashboard-settings">${calendarEventCategories().map(item=>settingRow(item.key,item.label)).join("")}<button type="button" class="nr" data-go="calendar:tag:delete"><span>DELETE CATEGORY</span></button></div>`;
 else if(pg==="calendar:tag:delete")h=eventCategoryDeleteMarkup();
 else if(pg==="calendar:startDay"){const startDay=u.startDay||"monday";h=list(["sunday","monday","friday"].map(day=>`<button type="button" class="nr lr calendar-start-day-choice" data-start-day="${day}" aria-pressed="${startDay===day}"><span>${day[0].toUpperCase()+day.slice(1)}</span></button>`));}
 else if(SETTING_ELEMENTS[pg])h=list(SETTING_ELEMENTS[pg].map(settingRow));

 else if(pg==="theme-installer")h=themeInstallerMarkup();
 else if(pg==="themes")h=renderThemes();
 else if(pg==="system")h=clearDataConfirmStep===1?
 '<div class="reset-confirm-row"><span class="reset-confirm-warning">Clear all data?<br>Action can&#39;t be undone.</span><div class="reset-confirm-actions confirm-actions confirm-triple"><button type="button" class="confirm-button" data-clear-cancel>'+actionText("cancel","Cancel")+'</button><button type="button" class="confirm-button" data-clear-backup>'+actionText("export","Export Backup")+'</button><button type="button" class="confirm-button" data-clear-yes>'+actionText("save","Yes")+'</button></div></div>':clearDataConfirmStep===2?
 '<div class="reset-confirm-row"><span class="reset-confirm-warning">Are you sure?</span><div class="reset-confirm-actions confirm-actions confirm-pair confirm-cancel-proceed"><button type="button" class="confirm-button" data-clear-cancel>'+actionText("cancel","Cancel")+'</button><button type="button" class="confirm-button" data-clear-proceed>'+actionText("save","Proceed")+'</button></div></div>':resetConfirmStep===1?
 '<div class="reset-confirm-row"><span class="reset-confirm-warning">Reset all settings to default? Customisations will be lost. Your habit data will remain.</span><div class="reset-confirm-actions confirm-actions confirm-pair confirm-cancel-reset"><button type="button" class="confirm-button" data-reset-cancel>'+actionText("cancel")+'</button><button type="button" class="confirm-button" data-reset-next>'+actionText("save","Reset")+'</button></div></div>':resetConfirmStep===2?
 '<div class="reset-confirm-row"><span class="reset-confirm-warning">PROCEED TO RESET?</span><div class="reset-confirm-actions confirm-actions confirm-pair confirm-no-yes"><button type="button" class="confirm-button" data-reset-no>'+actionText("cancel","No")+'</button><button type="button" class="confirm-button" data-reset-yes>'+actionText("save","Yes")+'</button></div></div>':
 '<div class="nl system-grid">'+[nav("system:lang",l.lg),nav("system:backup","Backup Files"),'<button class="nr" id="rs" type="button" aria-label="'+esc(l.rs)+'"><span class="reset-label">'+l.rs+'</span></button>','<button class="nr" id="clearAllData" type="button"><span>Clear All Data</span></button>'].join("")+'</div>';
 else if(pg==="system:backup")h="";
 
 else if(pg==="system:lang")h=`<div class="language-options">${[["en","English"],["ms","Bahasa Melayu"]].map(([code,name])=>{const active=S.lang===code,pending=languagePending===code;return `<div class="language-option${active?" is-active":""}${pending?" is-pending":""}"><button type="button" class="language-choice" data-lang="${code}" aria-pressed="${active}">${name}</button>${pending?`<span class="language-actions"><button type="button" class="language-apply" data-lang-apply="1">${iconMarkup("apply","Apply")}</button><button type="button" class="language-cancel" data-lang-cancel="1">${iconMarkup("cancel","Cancel")}</button></span>`:""}${flag(code,"sm")}</div>`}).join("")}</div>`;
 else if(pg==="hl")h=`<div class="hl-settings ${u.hcards===false?"off":""}"><div class="slots">${u.hc.map(id=>`<span>${HCODE[id]}</span>`).join("")}</div>${u.hc.map((cu,i)=>`<div class="rw"><div class="rh"><span>${i+1} · ${l["n_"+cu]}</span></div><div class="fs sl2">${HC.map(id=>`<button type="button" data-hs="${i}:${id}" aria-pressed="${cu===id}">${l["s_"+id]}</button>`).join("")}</div></div>`).join("")}</div>`;
 else if(pg==="weekend")h=rowHTML("we");
 else if(pg==="tick:shape")h=`<div class="fs tick-shapes">${["circle","square","x","box","check"].map((k,i)=>`<button type="button" data-ts="${k}" aria-label="${l["s"+(i+1)]}" title="${l["s"+(i+1)]}" aria-pressed="${(u.tick||"circle")===k}"><span class="shp shp-${k}"></span></button>`).join("")}</div>`;
 else if(pg==="tick:animation")h=`<div class="fs tick-animation-options"><button type="button" data-tick-animation="bubble" aria-pressed="${(u.tickAnimation||"bubble")==="bubble"}">bubble</button><button type="button" data-tick-animation="light" aria-pressed="${u.tickAnimation==="light"}">light</button></div>`;
 else if(pg==="cats")h='<div class="category-add-row"><button type="button" class="category-settings-name category-add-toggle" data-ac="1" aria-expanded="'+String(categoryAddOpen)+'"><span class="element-label-arrow" aria-hidden="true">></span><span class="element-label-text"><i class="add2-inline-icon" aria-hidden="true"></i>'+esc(l.ac)+'</span></button>'+(categoryAddOpen?'<div class="category-inline-panel category-rename-row"><input id="categorySettingsNewName" type="text" maxlength="30" placeholder="'+L().phNewCategory+'" aria-label="New category name"><button type="button" class="theme-action-text" data-cat-add-save="1">Save</button><button type="button" class="theme-action-text" data-cat-add-cancel="1">Cancel</button></div>':'')+'</div>'+S.cats.map(c=>{const selected=categoryExpandedId===c.id,mode=selected?categoryActiveSetting:null;let body="";if(mode==="rename")body='<div class="category-editor"><div class="category-editor-actions confirm-actions"><button type="button" class="theme-action-text" data-cat-edit-cancel="'+esc(c.id)+'" aria-label="Cancel" title="Cancel">'+iconMarkup("cancel","Cancel")+'</button><button type="button" class="theme-action-text" data-cat-edit-save="'+esc(c.id)+'" aria-label="Save" title="Save">'+iconMarkup("save","Save")+'</button></div></div>';else if(mode==="color")body='<div class="category-editor"><div class="category-inline-panel category-color-row" id="r-cat_'+esc(c.id)+'"></div></div>';else if(mode==="delete")body=categoryDeleteConfirmStep===1?'<div class="category-delete-warning"><p>Are you sure? This can\'t be undone.</p><div class="category-editor-actions confirm-actions"><button type="button" class="theme-action-text" data-cat-delete-no="'+esc(c.id)+'" aria-label="No" title="No">'+iconMarkup("no","No")+'</button><button type="button" class="theme-action-text" data-cat-delete-yes="'+esc(c.id)+'" aria-label="Yes" title="Yes">'+iconMarkup("yes","Yes")+'</button></div></div>':'<div class="category-delete-warning"><p>Proceed?</p><div class="category-editor-actions confirm-actions"><button type="button" class="theme-action-text" data-cat-delete-cancel="'+esc(c.id)+'" aria-label="Cancel" title="Cancel">'+iconMarkup("cancel","Cancel")+'</button><button type="button" class="theme-action-text" data-cat-delete-confirm="'+esc(c.id)+'" aria-label="Save" title="Save">'+iconMarkup("save","Save")+'</button></div></div>';return '<div class="category-settings-row'+(selected?' is-expanded is-selected':'')+'" id="cat-row-'+esc(c.id)+'"><div class="category-settings-heading">'+(mode==="rename"?'<input id="categoryRenameName" type="text" maxlength="30" placeholder="'+L().phRenameCategory+'" aria-label="Category name">':'<button type="button" class="category-default-item category-settings-name" data-cat-select="'+esc(c.id)+'" data-cat-toggle="'+esc(c.id)+'" aria-expanded="'+selected+'"><span class="element-label-arrow" aria-hidden="true">></span><span class="element-label-text">'+esc(c.n)+'</span></button>')+(mode==="rename"?'':'<i class="category-settings-preview color-preview-square" style="background:'+c.col+'" aria-hidden="true"></i>')+'</div>'+(selected&&!mode?'<div class="category-subsetting-buttons"><button type="button" class="theme-action-text" data-cat-action="rename" data-cat-id="'+esc(c.id)+'" aria-label="Rename" title="Rename">'+iconMarkup("rename","Rename")+'</button><button type="button" class="theme-action-text" data-cat-action="color" data-cat-id="'+esc(c.id)+'" aria-label="Color" title="Color">'+iconMarkup("color","Color")+'</button><button type="button" class="theme-action-text" data-cat-action="delete" data-cat-id="'+esc(c.id)+'" aria-label="Delete" title="Delete">'+iconMarkup("delete","Delete")+'</button></div>':'')+body+'</div>'}).join("");
 else if(pg.startsWith("cat:")&&setting==="color"){const c=catOf(key);h=c?`<div class="category-rename-row"><input id="categoryRenameName" type="text" maxlength="30" placeholder="Rename category" aria-label="Rename category"><button type="button" class="theme-symbol-action" data-crename-save="${c.id}" aria-label="Save category name" title="Save">S</button><button type="button" class="theme-symbol-action" data-crename-cancel="1" aria-label="Cancel rename" title="Cancel">X</button></div><div class="rw" id="r-${key}"><div class="rh"><button class="swb" data-sw="${key}" style="background:${c.col}" aria-label="${esc(c.n)} color"></button></div></div>`:"";}

 else if(isElement&&key==="ar"){const e=EL.find(x=>x[0]===key),d=e&&e[2],available=[nav("el:ar:font","Font")];if(d)available.push(nav("el:ar:size","Size"));available.push(nav("el:ar:color","Color"));h=list(available);}
  else if(isElement){const e=EL.find(x=>x[0]===key),d=e&&e[2],available=[];if(FONT_KEYS.has(key))available.push(nav("el:"+key+":font","Font"));if(d&&(!FONT_KEYS.has(key)||SEPARATE_SIZE_KEYS.has(key)))available.push(nav("el:"+key+":size","Size"));if(OPACITY_KEYS.has(key)&&(!FONT_KEYS.has(key)||key==="selectedItem"||key==="journalSwipe"))available.push(nav("el:"+key+":opacity","Opacity"));if(key!=="timePicker")available.push(nav("el:"+key+":color","Color"));h=list(available);}
 else if(isSetting&&(EL.some(e=>e[0]===key)||key==="timePicker"||key==="placeholderText"||key==="selectedItem")){
  const e=EL.find(x=>x[0]===key),d=e&&e[2],a=e&&e[3],b=e&&e[4];
  if(setting==="font"){h=`<p class="lb">Font Family</p><div class="fs">${FONT_OPTIONS.map(font=>`<button class="font-preview" style="font-family:&quot;${font}&quot;,system-ui,sans-serif!important" data-efc="${key}:${font}" aria-pressed="${(u.fonts[key]||(key==="twd"||key==="tdd"?u.fonts.wd:"")||DEFAULT_FONT)===font}"><span>${font}</span></button>`).join("")}</div>`;if(d&&!SEPARATE_SIZE_KEYS.has(key))h+=`<div class="rw"><div class="rh"><span>Size</span><output>${u.sz[key]||d}px</output></div><div class="sz"><input type="range" min="${a}" max="${b}" step="1" value="${u.sz[key]||d}" data-z="${key}" aria-label="Size"><output>${u.sz[key]||d}px</output></div></div>`;if(OPACITY_KEYS.has(key)&&key!=="selectedItem")h+=`<div class="rw"><div class="rh"><span>Opacity</span><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="1" value="${u.opacity[key]!=null?u.opacity[key]:100}" data-opacity="${key}" aria-label="Opacity"><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div></div>`;}
  if(setting==="size"&&key==="placeholderText")h=`<div class="rw"><div class="rh"><span>Size</span><output>${u.sz.placeholderText||14}px</output></div><div class="sz"><input type="range" min="8" max="24" step="1" value="${u.sz.placeholderText||14}" data-z="placeholderText" aria-label="Placeholder text size"><output>${u.sz.placeholderText||14}px</output></div></div>`;
  else if(setting==="size"&&key==="ln")h=`<div class="rw"><div class="rh"><span>Thickness</span><output>${u.ln||1}px</output></div><div class="sz"><input type="range" min="0.5" max="4" step="0.5" value="${u.ln||1}" data-z="ln" aria-label="Thickness"><output>${u.ln||1}px</output></div></div>`;
   else if(setting==="size"&&d)h=`<div class="rw"><div class="rh"><span>Size</span><output>${u.sz[key]||d}px</output></div><div class="sz"><input type="range" min="${a}" max="${b}" step="1" value="${u.sz[key]||d}" data-z="${key}" aria-label="Size"><output>${u.sz[key]||d}px</output></div></div>`;
  if(setting==="opacity"&&key==="selectedItem")h=`<div class="rw"><div class="rh"><span>Opacity</span><output>${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="1" value="${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}" data-opacity="selectedItem" aria-label="Selected item opacity"><output>${u.opacity.selectedItem!=null?u.opacity.selectedItem:100}%</output></div><div class="sz"><button type="button" class="setting-copy setting-reset" data-oreset="selectedItem" aria-label="Reset opacity" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`;
   else if(setting==="opacity"&&key==="ln")h=`<div class="rw"><div class="rh"><span>Opacity</span><output>${u.lo!=null?u.lo:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="5" value="${u.lo!=null?u.lo:100}" data-lo="1" aria-label="Opacity"><output>${u.lo!=null?u.lo:100}%</output></div></div>`;
  else if(setting==="opacity"&&OPACITY_KEYS.has(key))h=`<div class="rw"><div class="rh"><span>Opacity</span><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div><div class="sz"><input type="range" min="0" max="100" step="1" value="${u.opacity[key]!=null?u.opacity[key]:100}" data-opacity="${key}" aria-label="Opacity"><output>${u.opacity[key]!=null?u.opacity[key]:100}%</output></div><div class="sz"><button type="button" class="setting-copy" data-oreset="${key}" aria-label="Reset opacity" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`;
  if(setting==="color"){const category=catOf(key),color=category?category.col:u.col[key]||(key==="holdMain"?(u.col.ad||"#111111"):key==="holdSecond"?"#555555":e&&e[1]?curHex(e[1]):"#555555");h=`<div class="rw" id="r-${key}"><div class="rh"><span>Color</span><button class="swb" data-sw="${key}" style="background:${color}" aria-label="Color"></button><button type="button" class="setting-copy" data-cp="${key}" aria-label="Copy color" title="Copy">C</button><button type="button" class="setting-copy" data-ps="${key}" ${clipC?"":"disabled"} aria-label="Paste color" title="Paste">P</button><button type="button" class="setting-copy setting-history" data-sundo="${key}:color" aria-label="Undo color" title="Undo" disabled>${iconMarkup("undo","Undo")}</button><button type="button" class="setting-copy setting-history" data-sredo="${key}:color" aria-label="Redo color" title="Redo" disabled>${iconMarkup("redo","Redo")}</button><button type="button" class="setting-copy setting-reset" data-creset="${key}" aria-label="Reset color" title="Reset">${iconMarkup("reset","Reset")}</button></div></div>`;}
 }
 $("#sb").innerHTML=h;
 if(pg==="theme-installer"&&themeOpenRole!==null)themeSyncPicker(themeOpenRole);
 const resetButton=$("#rs");if(resetButton){const resetLabel=resetButton.querySelector(".reset-label");if(resetLabel)resetLabel.textContent=l.rs;resetButton.hidden=pg!=="system";}
 if(setting==="color"&&(EL.some(e=>e[0]===key)||key==="placeholderText"||key==="selectedItem"||catOf(key)))openPk(key);
 if(pg==="popup:main"||pg==="popup:secondary")openPk(pg==="popup:main"?"holdMain":"holdSecond");
}$("#sh")?.addEventListener("input",e=>{const ssl=e.target.dataset.ssl;if(!ssl)return;const [categoryId,subId]=ssl.split(":"),category=S.cats.find(c=>c.id===categoryId),sub=category&&(category.subs||[]).find(x=>x.id===subId);if(!sub)return;sub.s=+e.target.value;$("#sso").textContent=sub.s+"%";const dot=$("#sp [data-sb=\""+subId+"\"]");if(dot)dot.style.background=mixc(category.col,sub.s)});$("#sh")?.addEventListener("change",e=>{if(e.target.dataset.ssl)save()});
$("#sb")?.addEventListener("input",e=>{const cc=e.target.dataset.themeCc;if(cc!==undefined){const v=e.target.value.trim();if(/^#?[0-9a-fA-F]{6}$/.test(v))themeSetDraft(+cc,v);return}const th=e.target.dataset.themeH,ts=e.target.dataset.themeS,tb=e.target.dataset.themeB;if(th!==undefined||ts!==undefined||tb!==undefined){const i=+(th!==undefined?th:ts!==undefined?ts:tb),row=document.querySelector('[data-theme-role-row="'+i+'"]');if(!row)return;const h=+(row.querySelector("[data-theme-h]")||{}).value||0,s=+(row.querySelector("[data-theme-s]")||{}).value||0,b=+(row.querySelector("[data-theme-b]")||{}).value||0;themeSetDraft(i,h2x(h,s/100,b/100));return}const jlo=e.target.dataset.jlo;if(jlo){S.ui.jlo=+e.target.value;e.target.nextElementSibling.textContent=e.target.value+"%";applyUI();save();return}const aw=e.target.dataset.aw;if(aw){S.ui.aw=+e.target.value;e.target.nextElementSibling.textContent=e.target.value;applyUI();save();return}const lo=e.target.dataset.lo;if(lo){S.ui.lo=+e.target.value;e.target.nextElementSibling.textContent=e.target.value+"%";applyUI();save();return}const w=e.target.dataset.w;if(w){S.ui.wo=+e.target.value;e.target.closest(".rw").querySelector("output").textContent=wLbl(L(),S.ui.wo);applyUI();save();return}const ssl=e.target.dataset.ssl;if(ssl){const q=ssl.split(":"),c=S.cats.find(x=>x.id===q[0]),x=c&&(c.subs||[]).find(y=>y.id===q[1]);if(x){x.s=+e.target.value;e.target.nextElementSibling.textContent=x.s+"%";const dt=e.target.closest(".rw").querySelector(".dotc");if(dt)dt.style.background=mixc(c.col,x.s);save();render();const selected=$("#sp [aria-pressed=true]");if(selected)selected.style.background=mixc(c.col,x.s)}return}const cn=e.target.dataset.cn;if(cn){S.cats.find(c=>c.id===cn).n=e.target.value;save();render();return}const op=e.target.dataset.opacity;if(op){S.ui.opacity=S.ui.opacity||{};S.ui.opacity[op]=+e.target.value;e.target.nextElementSibling.textContent=e.target.value+"%";applyUI();save();return}const z=e.target.dataset.z;if(!z)return;const n=+e.target.value;if(z==="ln")S.ui.ln=n;else S.ui.sz[z]=n;e.target.nextElementSibling.textContent=n+"px";applyUI();save()});
/* 08 — Date and time picker */
let tsW=null,tsOriginalK=null,tsBaseDate=null,tsHour=6,tsMinute=0,tsAp="am";
function syncAp(){document.querySelectorAll("[data-ap]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.ap===tsAp)))}
const tsDateKey=d=>key(d);
const TS_ROW=22,TS_PAD=22,tsWheelTimers=new WeakMap();
function tsDaysInMonth(y,m){return new Date(y,m+1,0).getDate()}
function tsWheelMarkup(values,selected){return '<div class="ts-wheel-pad" style="height:'+TS_PAD+'px"></div>'+values.map(v=>'<div class="ts-wheel-item" data-value="'+v.value+'" aria-selected="'+(v.value===selected?'true':'false')+'">'+v.label+'</div>').join("")+'<div class="ts-wheel-pad" style="height:'+TS_PAD+'px"></div><div class="ts-wheel-selection" style="top:'+TS_PAD+'px"></div>'}
function tsSetWheel(id,values,selected){const el=$("#"+id);el.innerHTML=tsWheelMarkup(values,selected);el.scrollTop=Math.max(0,values.findIndex(v=>v.value===selected))*TS_ROW;tsWheelPaint(el)}
function tsWheelValues(id){return Array.from($("#"+id).querySelectorAll(".ts-wheel-item"))}
function tsWheelRead(id){const el=$("#"+id),items=tsWheelValues(id);if(!items.length)return NaN;const index=Math.max(0,Math.min(items.length-1,Math.round(el.scrollTop/TS_ROW)));return Number(items[index].dataset.value)}
function tsWheelPaint(el){const items=tsWheelValues(el.id),pos=el.scrollTop/TS_ROW;items.forEach((item,i)=>{const d=i-pos,dist=Math.abs(d),angle=Math.max(-68,Math.min(68,d*19)),scale=Math.pow(.78,dist);item.style.transform='rotateX('+(-angle)+'deg) scale('+scale+') translateZ(0)';item.style.opacity=String(scale);item.setAttribute("aria-selected",String(dist<.5))})}
function tsUpdateDateFromWheel(kind){const day=tsWheelRead("tsDayWheel"),month=tsWheelRead("tsMonthWheel"),year=tsWheelRead("tsYearWheel"),days=tsDaysInMonth(year,month),d=Math.min(day,days),dayItems=tsWheelValues("tsDayWheel");tsBaseDate=new Date(year,month,d);if(dayItems.length!==days||d!==day)tsSetWheel("tsDayWheel",Array.from({length:days},(_,i)=>({value:i+1,label:String(i+1)})),d);$("#tsErr").textContent=""}
function tsInitWheels(){const y=tsBaseDate.getFullYear(),m=tsBaseDate.getMonth(),d=tsBaseDate.getDate(),minYear=Math.min(1900,y-100),maxYear=Math.max(2100,y+20),months=Array.from({length:12},(_,i)=>({value:i,label:new Date(2020,i,1).toLocaleDateString(S.lang==="ms"?"ms-MY":"en-MY",{month:"short"})}));tsSetWheel("tsDayWheel",Array.from({length:tsDaysInMonth(y,m)},(_,i)=>({value:i+1,label:String(i+1)})),d);tsSetWheel("tsMonthWheel",months,m);tsSetWheel("tsYearWheel",Array.from({length:maxYear-minYear+1},(_,i)=>({value:minYear+i,label:String(minYear+i)})),y);tsSetWheel("tsHourWheel",Array.from({length:12},(_,i)=>({value:i+1,label:p2(i+1)})),tsHour);tsSetWheel("tsMinuteWheel",Array.from({length:60},(_,i)=>({value:i,label:p2(i)})),tsMinute);tsSetWheel("tsApWheel",[{value:0,label:"AM"},{value:1,label:"PM"}],tsAp==="pm"?1:0)}
const tsWheelTouching=new WeakSet();
function tsWheelCommit(el){
 const items=tsWheelValues(el.id);if(!items.length)return;
 const idx=Math.max(0,Math.min(items.length-1,Math.round(el.scrollTop/TS_ROW)));
 const target=idx*TS_ROW;if(Math.abs(el.scrollTop-target)>.5)el.scrollTop=target;
 tsWheelPaint(el);
 const kind=el.dataset.wheel;
 if(kind==="eventday"||kind==="eventmonth"||kind==="eventyear"){eventWheelCommit(el);return}
 if(kind==="day")tsBaseDate=new Date(tsWheelRead("tsYearWheel"),tsWheelRead("tsMonthWheel"),tsWheelRead("tsDayWheel"));
 else if(kind==="month"||kind==="year")tsUpdateDateFromWheel(kind);
 else if(kind==="hour")tsHour=tsWheelRead("tsHourWheel");
 else if(kind==="minute")tsMinute=tsWheelRead("tsMinuteWheel");
 else if(kind==="ap")tsAp=tsWheelRead("tsApWheel")===1?"pm":"am";
}
function tsOnWheelScroll(el){
 tsWheelPaint(el);const old=tsWheelTimers.get(el);if(old)clearTimeout(old);
 tsWheelTimers.set(el,setTimeout(()=>{if(!tsWheelTouching.has(el))tsWheelCommit(el)},700))
}
document.querySelectorAll(".ts-wheel").forEach(el=>{
 el.addEventListener("scroll",()=>tsOnWheelScroll(el),{passive:true});
 el.addEventListener("scrollend",()=>{if(!tsWheelTouching.has(el))tsWheelCommit(el)},{passive:true})
});

document.querySelectorAll(".ts-wheel").forEach(el=>el.addEventListener("click",e=>{const item=e.target.closest(".ts-wheel-item");if(!item)return;const idx=tsWheelValues(el.id).indexOf(item);if(idx<0)return;el.scrollTop=idx*TS_ROW;tsWheelPaint(el);const kind=el.dataset.wheel;if(kind==="eventday"||kind==="eventmonth"||kind==="eventyear")eventWheelCommit(el);else if(kind==="day")tsBaseDate=new Date(tsWheelRead("tsYearWheel"),tsWheelRead("tsMonthWheel"),tsWheelRead("tsDayWheel"));else if(kind==="month"||kind==="year")tsUpdateDateFromWheel(kind);else if(kind==="hour")tsHour=tsWheelRead("tsHourWheel");else if(kind==="minute")tsMinute=tsWheelRead("tsMinuteWheel");else if(kind==="ap")tsAp=tsWheelRead("tsApWheel")===1?"pm":"am";}));
function tsWheelStopOnHold(el){
 el.addEventListener("touchstart",()=>{tsWheelTouching.add(el);const t=tsWheelTimers.get(el);if(t)clearTimeout(t)},{passive:true});
 el.addEventListener("touchend",()=>{tsWheelTouching.delete(el)},{passive:true});
 el.addEventListener("touchcancel",()=>{tsWheelTouching.delete(el)},{passive:true})
}
document.querySelectorAll(".ts-wheel").forEach(tsWheelStopOnHold);
function openTime(w,k){
 const l=L(),entry=S.tm[k]||{},t=entry[w];tsW=w;tsOriginalK=k;
 const now=new Date(),dateKey=entry[w+"Date"]||k,[cellYear,cellMonth,cellDay]=dateKey.split("-").map(Number);tsBaseDate=new Date(cellYear,cellMonth-1,cellDay);
 const saved=typeof t==="string"&&/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(t)?t:null;
 const h=saved?Number(saved.split(":")[0]):now.getHours(),m=saved?Number(saved.split(":")[1]):now.getMinutes();
 tsHour=h%12||12;tsAp=h<12?"am":"pm";tsMinute=m;
 $("#tsErr").textContent="";
 $("#tsT").textContent=w==="w"?l.tmw:l.tms;
 $("#tsv").innerHTML=actionText("save");$("#tcl").innerHTML=actionText("clear",l.tcl);$("#tcn").innerHTML=actionText("cancel");$("#tcl").hidden=!t;
 $("#tsh").hidden=false;$("#tsh").getBoundingClientRect();tsInitWheels()}
function saveTime(){
 ["tsDayWheel","tsMonthWheel","tsYearWheel","tsHourWheel","tsMinuteWheel","tsApWheel"].forEach(id=>tsWheelPaint($("#"+id)));
 tsHour=tsWheelRead("tsHourWheel");tsMinute=tsWheelRead("tsMinuteWheel");tsAp=tsWheelRead("tsApWheel")===1?"pm":"am";
 const selectedYear=tsWheelRead("tsYearWheel"),selectedMonth=tsWheelRead("tsMonthWheel"),selectedDay=Math.min(tsWheelRead("tsDayWheel"),tsDaysInMonth(selectedYear,selectedMonth));
 tsBaseDate=new Date(selectedYear,selectedMonth,selectedDay);
 const h=tsHour%12+(tsAp==="pm"?12:0),m=tsMinute,value=p2(h)+":"+p2(m);

 const entry=S.tm[tsOriginalK]||(S.tm[tsOriginalK]={});
 entry[tsW]=value;entry[tsW+"Date"]=tsDateKey(tsBaseDate);save();$("#tsh").hidden=true;render()}
function clearTime(){
 if(S.tm[tsOriginalK]){delete S.tm[tsOriginalK][tsW];delete S.tm[tsOriginalK][tsW+"Date"];if(!S.tm[tsOriginalK].w&&!S.tm[tsOriginalK].s)delete S.tm[tsOriginalK]}
 save();$("#tsh").hidden=true;render()}
/* 09 — Dashboard, charts and analytics */
let pgN="table",dashRange="30d",dashHabit=null,dashSort=0;
const SWIPE_ROUTE=["milestone","dash","table","journal","cal"];
let swipePointer=null,swipeStartX=0,swipeStartY=0,swipeGestureConsumed=false;
const DASH_CARD_IDS=["p1","p2","p3","p4","wake","sleep","duration","overslept","lateSleep","bestStreak","activeStreak","perfectDays","totalTicks","bestWeekday","bestDay","bestMonth","topHabit","topLazy"];
function dashSorted(){const a=dashSort===0?S.cats.flatMap(c=>{const hs=S.habits.filter(h=>h.cat===c.id),direct=hs.filter(h=>!h.sub),nested=(c.subs||[]).flatMap(sub=>hs.filter(h=>h.sub===sub.id)),unmatched=hs.filter(h=>h.sub&&!(c.subs||[]).some(sub=>sub.id===h.sub));return [...direct,...nested,...unmatched]}).concat(S.habits.filter(h=>!S.cats.some(c=>c.id===h.cat))):S.habits.slice();if(dashSort===1)a.sort((x,y)=>hPct(y,3)-hPct(x,3));if(dashSort===2)a.sort((x,y)=>hPct(x,3)-hPct(y,3));if(dashSort===3)a.sort((x,y)=>streaks(y)[0]-streaks(x)[0]||hPct(y,3)-hPct(x,3));return a}
const IC={add:'<path d="M12 5v14M5 12h14"/>',dash:'<path d="M5 20V10M12 20V4M19 20v-7"/>',tbl:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5.5 9.5V21h13V9.5M9.5 21v-7h5v7"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>'};
function activeNavigationPage(){
 if(!$("#journalPage").hidden)return "journal";
 if(!$("#milestone").hidden)return "milestone";
 if(orgOn)return "table";
 return pgN==="dash"?"dash":pgN==="cal"?"cal":"table";
}
function barUI(){
 const root=document.documentElement;root.dataset.pg=pgN;
 const soundToggle=document.querySelector("[data-sound-toggle]");
 if(soundToggle){const muted=!!(S.ui&&S.ui.soundMuted);soundToggle.innerHTML=iconMarkup(muted?"unmute":"mute",muted?"Unmute sound":"Mute sound");soundToggle.setAttribute("aria-label",muted?"Unmute sound":"Mute sound");soundToggle.setAttribute("title",muted?"Unmute sound":"Mute sound");soundToggle.setAttribute("aria-pressed",String(muted));}
 const page=activeNavigationPage();
 const labels={table:L().add,dash:"Dashboard",journal:"Journal",cal:"Calendar",milestone:"Milestone"};
 const icons={table:"add-icon",dash:"dashboard-icon",journal:"journal-icon",cal:"calendar-icon",milestone:"milestone-icon"};
 const addButton=$("#ad"),addIcon=addButton&&addButton.querySelector(".add");
 if(addIcon){const mark=document.createElement("span");mark.className=icons[page]||"add-icon";mark.setAttribute("aria-hidden","true");addIcon.replaceChildren(mark);}
 if(addButton){addButton.setAttribute("aria-label",labels[page]||"Home");addButton.disabled=false;addButton.dataset.navPage=page;}
}
function setPage(n){
 if(n!=="table"&&orgOn)exitOrg();
 pgN=n;$("#v").hidden=n!=="table";$("#dash").hidden=n!=="dash";$("#cal").hidden=n!=="cal";$("#milestone").hidden=n!=="milestone";
 scrollTo(0,0);render();if(n==="table")scheduleStartupTableFit();
}
function showSwipeSettings(){
 setStack=[];expandedSettingRow=null;activeInlineSetting=null;
 renderSet();$("#ss").hidden=false;barUI();
}
function navigateSwipePage(destination){
 const current=activeNavigationPage();
 if(current==="journal"&&destination!=="journal"){requestJournalClose(destination);return;}
 $("#ss").hidden=true;
 if(destination==="milestone"){
  if(orgOn)exitOrg();
  $("#journalPage").hidden=true;document.body.classList.remove("journal-open");
  setPage("milestone");return;
 }
 if(destination==="journal"){
  if(orgOn)exitOrg();$("#milestone").hidden=true;openJournal(key(new Date()),true);barUI();return;
 }
 if(orgOn&&destination!=="table")exitOrg();
 $("#milestone").hidden=true;
 setPage(destination==="dash"?"dash":destination==="cal"?"cal":"table");
}
function swipeNavigate(delta){
 const index=SWIPE_ROUTE.indexOf(activeNavigationPage());if(index<0)return;
 const next=SWIPE_ROUTE[index+(delta>0?-1:1)];if(next)navigateSwipePage(next);
}
function goSwipeHome(){
 const page=activeNavigationPage();
 if(page==="journal"){requestJournalClose("table");return;}
 if(page==="settings")$("#ss").hidden=true;
 if(page==="milestone")$("#milestone").hidden=true;
 if(orgOn)exitOrg();
 $("#ss").hidden=true;$("#milestone").hidden=true;
 if(!$("#journalPage").hidden)closeJournal();
 setPage("table");barUI();
}
const dayPct=(k,ids)=>{if(!ids.length)return 0;const st=new Set(ids);let n=0;for(const id of (S.logs[k]||[]))if(st.has(id))n++;return n/ids.length};
const hPct=(h,p)=>{const ks=rng(p);let n=0;for(const k of ks)if((S.logs[k]||[]).includes(h.id))n++;return ks.length?Math.round(100*n/ks.length):0};
const hcl=h=>{const c=S.cats.find(x=>x.id===h.cat);return c?mixc(c.col,subSat(c,h.sub)):"var(--ink)"};
function trendData(r,hid){
 const tableHabits=hid?[S.habits.find(h=>h.id===hid)].filter(Boolean):[...S.cats.flatMap(c=>catHabits(c)),...S.habits.filter(h=>!S.cats.some(c=>c.id===h.cat))],ids=tableHabits.map(h=>h.id),t=new Date(),today=new Date(t.getFullYear(),t.getMonth(),t.getDate()),out=[];
 const colorsFor=keys=>{const checked=new Set();for(const k of keys)for(const id of (S.logs[k]||[]))if(ids.includes(id))checked.add(id);return tableHabits.filter(h=>checked.has(h.id)).map(h=>hcl(h)).reverse()};
 const period=(start,end)=>{const keys=[];for(let d=new Date(start);d<=end;d.setDate(d.getDate()+1))keys.push(key(d));return keys};
 const ticks=k=>{const st=new Set(ids);let n=0;for(const id of (S.logs[k]||[]))if(st.has(id))n++;return n};
 if(r==="30d"){for(let i=39;i>=0;i--){const d=new Date(today);d.setDate(d.getDate()-i);const k=key(d);out.push({day:String(d.getDate()),month:d.getMonth(),year:d.getFullYear(),monthLabel:L().mo[d.getMonth()],monthKey:d.getFullYear()+"-"+d.getMonth(),v:ticks(k),colors:colorsFor([k])})}}
 else if(r==="12w"){const mon=new Date(today);mon.setDate(mon.getDate()-((mon.getDay()+6)%7));
  for(let w=11;w>=0;w--){const s0=new Date(mon);s0.setDate(s0.getDate()-w*7);const e0=new Date(s0);e0.setDate(e0.getDate()+6);const end=e0>today?today:e0,keys=period(s0,end);let sum=0;for(const k of keys)sum+=ticks(k);out.push({day:String(s0.getDate()),month:s0.getMonth(),year:s0.getFullYear(),monthLabel:L().mo[s0.getMonth()],monthKey:s0.getFullYear()+"-"+s0.getMonth(),v:keys.length?sum/keys.length:0,colors:colorsFor(keys)})}}
 else{for(let q=11;q>=0;q--){const s0=new Date(today.getFullYear(),today.getMonth()-q,1),e0=new Date(s0.getFullYear(),s0.getMonth()+1,0),end=e0>today?today:e0,keys=period(s0,end);let sum=0;for(const k of keys)sum+=ticks(k);out.push({l:L().mo[s0.getMonth()].slice(0,3),v:keys.length?sum/keys.length:0,colors:colorsFor(keys)})}}
 return out}
function monthBands(data,xAt,yLine,yText){let indicators="",names="",i=0;while(i<data.length){let j=i;while(j+1<data.length&&data[j+1].monthKey===data[i].monthKey)j++;const x1=xAt(i),x2=xAt(j),mid=(x1+x2)/2,span=x2-x1,label=span<42?data[i].monthLabel.slice(0,3):data[i].monthLabel;indicators+='<path d="M'+x1.toFixed(1)+' '+yLine+'v3 M'+x1.toFixed(1)+' '+(yLine+3)+'H'+x2.toFixed(1)+' M'+x2.toFixed(1)+' '+(yLine+3)+'v-3" fill="none" stroke="currentColor" stroke-opacity=".45" stroke-width=".8"/>';names+='<text x="'+mid.toFixed(1)+'" y="'+yText+'" text-anchor="middle" font-size="6" fill="var(--c-dclb)">'+label+'</text>';i=j+1}return {indicators,names}}
function chartSVG(data){
 const axisFont=FONT_OPTIONS.includes(S.ui&&S.ui.fonts&&S.ui.fonts.dhd)?S.ui.fonts.dhd:DEFAULT_FONT;
 const W=340,pl=48,pr=8,pt=6,pb=42,iw=W-pl-pr,n=data.length,maxScale=Math.max(1,S.habits.length),gap=2,pixel=4.5,monthBoundaryGap=8.5,unit=pixel+gap,ih=maxScale*pixel+(maxScale-1)*gap,Ht=pt+ih+pb,bw=pixel,offset=58,base=pt+ih;
 const grid=Array.from({length:maxScale},(_,i)=>{const v=i+1,yy=base-v*unit+gap;return `<line x1="${pl}" x2="${W-pr}" y1="${yy}" y2="${yy}" stroke="currentColor" stroke-width=".5" stroke-opacity=".12" shape-rendering="crispEdges"/><text x="${pl-6}" y="${yy+2.2}" text-anchor="end" font-size="6" fill="var(--c-dclb)">${v}</text>`}).join("");
 const xAt=i=>offset+i*(bw+gap)+data.slice(1,i+1).reduce((n,z,k)=>n+(z.monthKey&&z.monthKey!==data[k].monthKey?monthBoundaryGap-gap:0),0)+bw/2;
 let bars="";
 data.forEach((d,i)=>{const count=Math.min(maxScale,Math.max(0,Math.round(d.v))),x=xAt(i)-bw/2;for(let q=0;q<count;q++){const y=base-(q+1)*pixel-q*gap,color=d.colors&&d.colors[q]?d.colors[q]:"var(--ac)";bars+=`<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${pixel.toFixed(1)}" height="${pixel.toFixed(1)}" fill="${color}" shape-rendering="crispEdges"/>`}});
 const labelY=base+20,lab=data.map((d,i)=>{const cx=xAt(i)+1.5;return `<text x="${cx.toFixed(1)}" y="${labelY}" text-anchor="middle" transform="rotate(-90 ${cx.toFixed(1)} ${labelY})" font-size="6" fill="var(--c-dclb)">${d.day||d.l}</text>`}).join("");const bands=data[0]&&data[0].monthKey?monthBands(data,xAt,base+7,base+34):{indicators:"",names:""};
 return `<svg viewBox="0 0 ${W} ${Ht}" class="chart" style="font-family:&quot;${axisFont}&quot;,system-ui,sans-serif" role="img" aria-label="Pixel meter bars showing daily tick counts out of ${maxScale} habits">${grid}<line x1="${pl}" x2="${pl}" y1="${pt}" y2="${base}" stroke="currentColor" stroke-width="1" stroke-opacity=".5" shape-rendering="crispEdges"/><text x="8" y="${(pt+base)/2}" text-anchor="middle" dominant-baseline="middle" transform="rotate(-90 8 ${(pt+base)/2})" font-size="7" fill="var(--c-dclb)">Total Habit</text> <line x1="${pl}" x2="${W-pr}" y1="${base}" y2="${base}" stroke="currentColor" stroke-width="1" stroke-opacity=".5" shape-rendering="crispEdges"/>${bars}${bands.indicators}${lab}${bands.names}</svg>`}
function sleepChartSVG(){
 const axisFont=FONT_OPTIONS.includes(S.ui&&S.ui.fonts&&S.ui.fonts.dhd)?S.ui.fonts.dhd:DEFAULT_FONT;
 const W=340,pl=48,pr=8,pt=12,pb=42,ph=156,base=pt+ph/2,pixel=4.5,gap=2,monthBoundaryGap=8.5,unit=pixel+gap,days=[],offset=pl+8;
 const end=new Date(),today=new Date(end.getFullYear(),end.getMonth(),end.getDate());
 let endDate=new Date(today);
 const actualTimes={};
  for(const [recordDate,entry] of Object.entries(S.tm||{})){
   if(!entry||typeof entry!=="object")continue;
   for(const type of ["w","s"]){
    const value=entry[type],stamp=parseTimeStamp(value,entry[type+"Date"]||recordDate);if(stamp===null)continue;
    const date=new Date(stamp);if(date>endDate)endDate=new Date(date.getFullYear(),date.getMonth(),date.getDate());
    const dateKey=key(date);(actualTimes[dateKey]||(actualTimes[dateKey]={}))[type]=value;
   }
  }
  const start=new Date(endDate);start.setDate(endDate.getDate()-39);
 for(let i=0;i<40;i++){const d=new Date(start);d.setDate(start.getDate()+i);const k=key(d),tm=actualTimes[k]||{};days.push({k,day:String(d.getDate()),month:d.getMonth(),year:d.getFullYear(),monthLabel:L().mo[d.getMonth()],monthKey:d.getFullYear()+"-"+d.getMonth(),w:tm.w||null,s:tm.s||null})}
 const x=i=>offset+i*unit+days.slice(1,i+1).reduce((n,z,k)=>n+(z.monthKey!==days[k].monthKey?monthBoundaryGap-gap:0),0)+pixel/2;
 const mins=t=>{const q=t.split(":").map(Number);return q[0]*60+q[1]};
  const ticks=Array.from({length:25},(_,i)=>{const h=i-12,hour=(12+h+24)%24;return {h,hour,label:String(hour%12||12),meridiem:hour===12?"PM":hour===0?"AM":""}});
  // 6 AM and 7 PM use the same visual emphasis as the 12 PM centre line.
  const grid=ticks.map(t=>{const yy=base-t.h*unit,hour=(12+t.h+24)%24,opacity=t.h===0?".38":(t.h===-6||t.h===7?".69":(t.h>0?".15":".10"));return '<line data-hour-grid="'+hour+'" x1="'+(pl-3)+'" x2="'+(W-pr)+'" y1="'+yy+'" y2="'+yy+'" stroke="currentColor" stroke-width="1" stroke-opacity="'+opacity+'" shape-rendering="crispEdges"/><text data-hour-label="'+hour+'" x="'+(pl-7)+'" y="'+(yy+2.2)+'" text-anchor="end" font-size="6" fill="var(--c-dclb)">'+t.label+'</text>'+((t.h===0||Math.abs(t.h)===12)?'<text data-hour-meridiem="'+((12+t.h+24)%24)+'" x="'+(pl-32)+'" y="'+(yy+2.2)+'" text-anchor="end" font-size="6" fill="var(--c-dclb)">'+(t.h===0?"PM":"AM")+'</text>':"")+((t.h===-6||t.h===0||t.h===7||t.h===10||t.h===-9)?(()=>{const name=t.h===-6?"sunrise":t.h===0?"sun2":t.h===7?"sunset":t.h===10?"moonrise":"moonset";const id="sleep-symbol-global-mask-"+name;return '<svg class="chart-symbol-global" data-symbol-slot="'+name+'" data-hour="'+((12+t.h+24)%24)+'" data-grid-y="'+yy+'" x="'+(pl-27)+'" y="'+(yy-4.5)+'" width="9" height="9" viewBox="0 0 9 9" aria-hidden="true"><defs><mask id="'+id+'" style="mask-type:alpha" mask-type="alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="9" height="9"><image href="./assets/icons/'+name+'.svg?v=409" x="0" y="0" width="9" height="9" preserveAspectRatio="xMidYMid meet"/></mask></defs><rect width="9" height="9" fill="var(--c-symbolGlobal,var(--ink))" mask="url(#'+id+')"/></svg>'})():"")}).join("");
 const pixels=(type,color)=>days.map((d,i)=>{
  const value=d[type];if(!value)return "";
  const delta=(mins(value)-720)/60,cx=x(i),xx=cx-pixel/2,abs=Math.abs(delta),count=Math.floor(abs),fraction=abs-count;
  let out="";
  for(let q=0;q<count;q++){const yy=delta>=0?base-(q+1)*unit:base+1+q*unit;out+='<rect x="'+xx.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+pixel+'" height="'+pixel+'" fill="'+color+'" shape-rendering="crispEdges"/>'}
  if(fraction>0.001){const yy=delta>=0?base-(count+1)*unit+pixel*(1-fraction):base+1+count*unit;out+='<rect x="'+xx.toFixed(1)+'" y="'+yy.toFixed(1)+'" width="'+pixel+'" height="'+(pixel*fraction).toFixed(2)+'" fill="'+color+'" shape-rendering="crispEdges"/>'}
  return out;
 }).join("");
 const labelY=pt+ph+20;
 const labels=days.map((d,i)=>{const cx=x(i)+1.5;return '<text x="'+cx.toFixed(1)+'" y="'+labelY+'" text-anchor="middle" transform="rotate(-90 '+cx.toFixed(1)+' '+labelY+')" font-size="6" fill="var(--c-dclb)">'+d.day+'</text>'}).join("");
 const bands=monthBands(days,x,pt+ph+7,pt+ph+34);
 return '<div class="sleep-legend" style="font-family:&quot;'+axisFont+'&quot;,system-ui,sans-serif"><span><i style="--sc:var(--c-tw)"></i>'+L().tmw+'</span><span><i style="--sc:var(--c-ts)"></i>'+L().tms+'</span></div><svg viewBox="0 0 '+W+' '+(pt+ph+pb)+'" class="sleep-chart" style="font-family:&quot;'+axisFont+'&quot;,system-ui,sans-serif" role="img" aria-label="Wake and sleep pixel columns on a 24-hour scale centred on 12 PM. Hours above the centre are PM and hours below are AM. Each pixel represents one hour.">'+grid+'<line x1="'+pl+'" x2="'+pl+'" y1="'+pt+'" y2="'+(pt+ph)+'" stroke="currentColor" stroke-width="1" stroke-opacity=".5" shape-rendering="crispEdges"/><line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+base+'" y2="'+base+'" stroke="currentColor" stroke-width="1" stroke-opacity=".5" shape-rendering="crispEdges"/>'+pixels("s","var(--c-ts)")+pixels("w","var(--c-tw)")+bands.indicators+labels+bands.names+'</svg>';
}
function parseTimeStamp(value,dateKey){if(typeof value!=="string"||!/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(value))return null;const parts=String(dateKey||"").split("-").map(Number);if(parts.length!==3||!parts.every(Number.isInteger))return null;const [y,m,d]=parts;if(m<1||m>12||d<1||d>31)return null;const [hh,mm]=value.split(":").map(Number),date=new Date(y,m-1,d,hh,mm);if(date.getFullYear()!==y||date.getMonth()!==m-1||date.getDate()!==d)return null;return date.getTime()}
function last30TimeStats(type,threshold){const today=new Date(),end=new Date(today.getFullYear(),today.getMonth(),today.getDate()),start=new Date(end);start.setDate(start.getDate()-29);const from=key(start),to=key(end),days=new Set();for(const [recordDate,entry] of Object.entries(S.tm||{})){if(!entry||typeof entry!=="object")continue;const date=entry[type+"Date"]||recordDate,stamp=parseTimeStamp(entry[type],date);if(stamp===null)continue;const actual=new Date(stamp),day=key(actual),minutes=actual.getHours()*60+actual.getMinutes();if(day>=from&&day<=to&&minutes>threshold)days.add(day)}return {count:days.size,percent:days.size/30*100}}
function durAvg(p){const range=new Set(rng(p)),sleeps=[],wakes=[];for(const [recordDate,entry] of Object.entries(S.tm||{})){if(!entry||typeof entry!=="object")continue;for(const type of ["s","w"]){const stamp=parseTimeStamp(entry[type],entry[type+"Date"]||recordDate);if(stamp===null)continue;(type==="s"?sleeps:wakes).push({date:key(new Date(stamp)),stamp})}}wakes.sort((a,b)=>a.stamp-b.stamp);let total=0,count=0;for(const sl of sleeps){if(!range.has(sl.date))continue;const next=wakes.find(w=>w.stamp>sl.stamp);if(!next)continue;const minutes=(next.stamp-sl.stamp)/60000;if(minutes>0&&minutes<960){total+=minutes;count++}}if(!count)return "\u2013";const minutes=Math.round(total/count);return Math.floor(minutes/60)+"h "+p2(minutes%60)+"m"}
function perfectDays(){const ids=S.habits.map(h=>h.id);if(!ids.length)return 0;let c=0;for(const k of rng(3))if(dayPct(k,ids)===1)c++;return c}
function latestPerfectDayDates(){const ids=S.habits.map(h=>h.id);if(!ids.length)return "";return rng(3).filter(k=>dayPct(k,ids)===1).reverse().slice(0,3).map(k=>{const d=new Date(k+"T00:00:00");return d.getDate()+" "+L().mo[d.getMonth()].slice(0,3)}).join(" · ")}
function totalTicks(){const ids=new Set(S.habits.map(h=>h.id));let n=0;for(const k in S.logs)for(const id of S.logs[k])if(ids.has(id))n++;return n}
function bestWd(){const ids=S.habits.map(h=>h.id),sum=Array(7).fill(0),cnt=Array(7).fill(0),t=new Date(),today=new Date(t.getFullYear(),t.getMonth(),t.getDate());
 for(let i=0;i<84;i++){const d=new Date(today);d.setDate(d.getDate()-i);sum[d.getDay()]+=dayPct(key(d),ids);cnt[d.getDay()]++}
 let b=0,bv=-1;for(let i=0;i<7;i++){const v=cnt[i]?sum[i]/cnt[i]:0;if(v>bv){bv=v;b=i}}return [b,Math.round(bv*100)]}
function renderDash(){
 const l=L(),H=S.habits.length,pn=[l.p1,l.p2,l.p3,l.p4],today=new Date(),monthYear=today.getFullYear(),monthIndex=today.getMonth(),monthEnd=today.getDate(),monthIds=new Set(S.habits.map(h=>h.id));
 let monthTicks=0;for(let day=1;day<=monthEnd;day++){const k=key(new Date(monthYear,monthIndex,day));for(const id of (S.logs[k]||[]))if(monthIds.has(id))monthTicks++}
 const monthDays=new Date(monthYear,monthIndex+1,0).getDate(),monthTotal=H*monthDays,monthPercent=pct(monthTicks,monthTotal);
 const monthHeading=pn[2];
 const dashCardInfo={
  p1:S.lang==="ms"?"Jumlah tabiat yang ditanda hari ini berbanding jumlah tabiat aktif.":"Habits ticked today compared with all active habits.",
  p2:S.lang==="ms"?"Jumlah tick yang selesai minggu ini berbanding semua tick yang sepatutnya.":"Completed habit ticks this week compared with all possible ticks.",
  p3:S.lang==="ms"?"Jumlah tick dari awal bulan hingga hari ini berbanding semua tick yang sepatutnya.":"Completed habit ticks from the start of this month through today, versus all possible ticks.",
  p4:S.lang==="ms"?"Jumlah tick yang selesai tahun ini berbanding semua tick yang sepatutnya.":"Completed habit ticks this year compared with all possible ticks.",
  wake:S.lang==="ms"?"Purata masa bangun bagi rekod dalam 30 hari terkini.":"Average wake-up time from records in the last 30 days.",
  sleep:S.lang==="ms"?"Purata masa tidur bagi rekod dalam 30 hari terkini.":"Average sleep time from records in the last 30 days.",
  duration:S.lang==="ms"?"Purata tempoh antara masa tidur dan masa bangun seterusnya dalam 30 hari terkini.":"Average time between going to sleep and the next recorded wake-up in the last 30 days.",
  overslept:S.lang==="ms"?"Bilangan hari dalam 30 hari terkini dengan masa bangun selepas 6:00 pagi.":"Days in the last 30 days with a recorded wake-up after 6:00 AM.",
  lateSleep:S.lang==="ms"?"Bilangan hari dalam 30 hari terkini dengan masa tidur selepas 12:00 tengah malam.":"Days in the last 30 days with a recorded sleep time after 12:00 AM.",
  bestStreak:S.lang==="ms"?"Streak paling panjang yang pernah dicapai oleh tabiat dengan rekod terbaik.":"The longest consecutive-day streak achieved by the habit with the highest personal record.",
  activeStreak:S.lang==="ms"?"Bilangan tabiat yang sedang mempunyai streak aktif berbanding jumlah tabiat aktif.":"Active habits with a current streak, compared with the total number of active habits.",
  perfectDays:S.lang==="ms"?"Bilangan hari dalam 30 hari terkini apabila semua tabiat aktif berjaya ditanda.":"Days in the last 30 days when every active habit was ticked.",
  totalTicks:S.lang==="ms"?"Jumlah semua tick yang direkodkan untuk tabiat yang masih aktif.":"All recorded ticks belonging to habits that are currently active.",
  bestWeekday:S.lang==="ms"?"Hari dalam seminggu dengan purata kadar penyelesaian tertinggi sepanjang 84 hari terkini.":"The weekday with the highest average completion rate over the last 84 days.",
  bestDay:S.lang==="ms"?"Tarikh dengan kadar penyelesaian harian tertinggi dalam semua rekod yang disimpan.":"The date with the highest daily completion rate across saved records.",
  bestMonth:S.lang==="ms"?"Bulan dengan kadar penyelesaian tertinggi dalam semua rekod yang disimpan.":"The month with the highest completion rate across saved records.",
  topHabit:S.lang==="ms"?"Tabiat dengan kadar penyelesaian tertinggi dalam 30 hari terkini.":"The habit with the highest completion rate in the last 30 days.",
  topLazy:S.lang==="ms"?"Tabiat dengan kadar penyelesaian terendah dalam 30 hari terkini.":"The habit with the lowest completion rate in the last 30 days."
 };
 const card=(id,a,b,c,tx,index)=>`<div class="fc${tx?" t":""}" data-dash-card="${id}"><button type="button" class="dash-card-info-button" data-dash-info aria-label="Info: ${esc(a)}" aria-expanded="false"><span class="traku-action-icon" data-icon="info" aria-hidden="true"></span></button><div class="dash-card-info-popup" hidden>${esc(dashCardInfo[id]||"")}</div><small>${a}</small><b>${b}</b><span>${c||"&nbsp;"}</span></div>`;
 const all=topStreaks(H),best=all[0],run=all.filter(x=>x[1][1]>0).length;
 const overslept=last30TimeStats("w",360),lateSleep=last30TimeStats("s",0),note30=n=>n.percent.toFixed(1)+"% · "+l.last30;
 const hr=S.habits.map(h=>[h,hPct(h,3)]).sort((a,b)=>b[1]-a[1]);
 const bw=bestWd(),bd0=bestDay(),bm0=bestMonth(),dd0=bd0?new Date(bd0.k+"T00:00:00"):null;
 const d1=doneTot(1),d2=doneTot(2),yearDays=(Date.UTC(monthYear+1,0,1)-Date.UTC(monthYear,0,1))/86400000,d4=[doneTot(4)[0],H*yearDays];
 const defs=[
  ["p1",pn[0],pct(d1[0],d1[1])+"%",d1[0]+" / "+d1[1],false],
  ["p2",pn[1],pct(d2[0],d2[1])+"%",d2[0]+" / "+d2[1],false],
  ["p3",monthHeading,monthPercent+"%",`${l.mo[monthIndex]} ${monthYear} · ${monthTicks.toLocaleString()} / ${monthTotal.toLocaleString()}`,false],
  ["p4",pn[3],pct(d4[0],d4[1])+"%",d4[0]+" / "+d4[1],false],
  ["wake",l.tmw,fmtA(avgTm("w",3)),l.p2+" "+fmtA(avgTm("w",2))+" · "+l.p4+" "+fmtA(avgTm("w",4)),false],
  ["sleep",l.tms,fmtA(avgTm("s",3)),l.p2+" "+fmtA(avgTm("s",2))+" · "+l.p4+" "+fmtA(avgTm("s",4)),false],
  ["duration",l.dsd,durAvg(3),l.p2+" "+durAvg(2),false],
  ["overslept",l.overslept,overslept.count+" / 30",note30(overslept),false],
  ["lateSleep",l.lateSleep,lateSleep.count+" / 30",note30(lateSleep),false],
  ["bestStreak",l.dbs,best&&best[1][0]?best[1][0]+l.dy:"–",best?esc(best[0].n):"",false],
  ["activeStreak",l.das,run+" / "+H,all.filter(x=>x[1][1]>0).map(x=>esc(x[0].n)).join(" · "),false],
  ["perfectDays",l.dpd,perfectDays(),latestPerfectDayDates(),false],
  ["totalTicks",l.dta,totalTicks(),(S.lang==="ms"?"daripada ":"out of ")+(H*(new Date(new Date().getFullYear()+1,0,1)-new Date(new Date().getFullYear(),0,1))/86400000).toLocaleString(),false],
  ["bestWeekday",l.dbw,H?l.wdf[bw[0]]:"–",H?bw[1]+"%":"",true],
  ["bestDay",l.d_bd,dd0?dd0.getDate()+" "+l.mo[dd0.getMonth()].slice(0,3):"–",bd0?l.wdf[dd0.getDay()]+" · "+bd0.p+"%":"",true],
  ["bestMonth",l.d_bm,bm0?monthShort(bm0.m):"–",bm0?bm0.p+"% · "+bm0.y:"",true],
  ["topHabit",l.dtp,hr.length?esc(hr[0][0].n):"–",hr.length?hr[0][1]+"%":"",true],
  ["topLazy",l.dlh,hr.length?esc(hr[hr.length-1][0].n):"–",hr.length?hr[hr.length-1][1]+"%":"",true]
 ];
 const byId=new Map(defs.map(x=>[x[0],x])),order=DASH_CARD_IDS;
 const cards=order.map((id,index)=>{const d=byId.get(id);return d?card(...d,index):""}).join("");
 const sel=S.habits.find(h=>h.id===dashHabit);if(dashHabit&&!sel)dashHabit=null;
 $("#dash").innerHTML=`<div class="dwrap"><div class="fcg">${cards}</div>
 
 <p class="dh"><span class="global-symbol icon-graph" aria-hidden="true"></span>${l.n_ws} · 40 ${S.lang==="ms"?"hari":"days"}</p>${sleepChartSVG()}
 <div class="fs drp"><p class="dh"><span class="global-symbol icon-graph" aria-hidden="true"></span>${l.dtr} · ${sel?esc(sel.n):l.dall} · ${l['dr'+(['30d','12w','12m'].indexOf(dashRange)+1)]}</p><button data-dr="cycle" aria-label="${l['dr'+(['30d','12w','12m'].indexOf(dashRange)+1)]}" title="${l['dr'+(['30d','12w','12m'].indexOf(dashRange)+1)]}"><span class="action-symbol icon-change" aria-hidden="true"></span></button></div>
 ${chartSVG(trendData(dashRange,sel?sel.id:null))}
 <div class="fs drp"><p class="dh"><span class="global-symbol icon-milestone" aria-hidden="true"></span>${l.dbh} · ${["Default","Most active","Least active","Most consistent"][dashSort]}</p><button data-dsort="cycle" aria-label="${["Default","Most active","Least active","Most consistent"][dashSort]}" title="${["Default","Most active","Least active","Most consistent"][dashSort]}"><span class="action-symbol icon-change" aria-hidden="true"></span></button></div>
 ${dashSorted().map(h=>{const v=hPct(h,3);return `<button class="hb${dashHabit===h.id?" on":""}" data-dh="${h.id}" style="--ck:${hcl(h)}"><span class="hb-label">${esc(h.n)}</span><i class="hb-bar"><u style="width:${v}%"></u></i><span class="hb-pct">${v}%</span></button>`}).join("")}</div>`}

/* 10 — Calendar and Malaysian event list */
const CAL_EVENTS_2027=[
["01-01","New Year's Day","Melaka, Negeri Sembilan, Pahang, Perak, Penang, Sabah, Sarawak, Selangor, Federal Territories","holiday"],
["01-06","Isra and Mi'raj","Kedah, Negeri Sembilan, Perlis, Terengganu","holiday","hijri"],
["01-14","Birthday of the Yang di-Pertuan Besar of Negeri Sembilan","Negeri Sembilan","holiday"],
["01-22","Thaipusam","Johor, Kuala Lumpur, Putrajaya, Negeri Sembilan, Perak, Penang, Selangor","holiday"],
["02-01","Federal Territory Day","Kuala Lumpur, Labuan, Putrajaya","holiday"],
["02-06","Chinese New Year","All states","holiday"],
["02-07","Chinese New Year (Second Day)","All states except Kelantan and Terengganu; state holiday in Kelantan and Terengganu","holiday"],
["02-08","Beginning of Ramadan","Johor, Kedah","holiday","hijri"],
["02-20","Independence Date Proclamation Day","Melaka","holiday"],
["02-24","Nuzul Al-Quran","Kuala Lumpur, Labuan, Putrajaya, Kelantan, Pahang, Perak, Perlis, Penang, Selangor, Terengganu","holiday","hijri"],
["03-04","Anniversary of the Installation of the Sultan of Terengganu","Terengganu","holiday"],
["03-08","International Women's Day","International observance","important"],
["03-10","Hari Raya Aidilfitri","All states (subject to official confirmation)","holiday","hijri"],
["03-11","Hari Raya Aidilfitri (Second Day)","All states (subject to official confirmation)","holiday","hijri"],
["03-12","Hari Raya Aidilfitri (Third Day)","Melaka","holiday","hijri"],
["03-23","Birthday of the Sultan of Johor","Johor","holiday"],
["03-26","Good Friday","Sabah, Sarawak","holiday"],
["03-30","Birthday of the Governor of Sabah","Sabah","holiday"],
["04-22","Earth Day","International observance","important"],
["04-26","Birthday of the Sultan of Terengganu","Terengganu","holiday"],
["05-01","Labour Day","All states","holiday"],
["05-16","Day of Arafah","Kelantan, Terengganu","holiday","hijri"],
["05-17","Hari Raya Haji","All states (subject to official confirmation)","holiday","hijri"],
["05-17","Birthday of the Raja of Perlis","Perlis","holiday"],
["05-18","Hari Raya Haji (Second Day)","Kelantan, Terengganu; subject to state holiday arrangements in Kedah and Perlis","holiday","hijri"],
["05-20","Wesak Day","All states","holiday"],
["05-22","Hol Day of the Late Sultan Ahmad Shah","Pahang","holiday"],
["05-30","Kaamatan Festival","Sabah, Labuan","holiday"],
["05-31","Kaamatan Festival (Second Day)","Sabah, Labuan","holiday"],
["06-01","Gawai Dayak Festival","Sarawak","holiday"],
["06-02","Gawai Dayak Festival (Second Day)","Sarawak","holiday"],
["06-05","World Environment Day","International observance","important"],
["06-06","Awal Muharram (Islamic New Year)","All states","holiday","hijri"],
["06-07","Official Birthday of the Yang di-Pertuan Agong","All states","holiday"],
["06-20","Birthday of the Sultan of Kedah","Kedah","holiday"],
["07-07","Anniversary of George Town's UNESCO World Heritage Inscription","Penang","holiday"],
["07-10","Birthday of the Governor of Penang","Penang","holiday"],
["07-11","Hol Day of the Late Sultan Iskandar","Johor","holiday"],
["07-22","Sarawak Independence Day","Sarawak","holiday"],
["07-30","Birthday of the Sultan of Pahang","Pahang","holiday"],
["08-15","Mawlid (Prophet Muhammad's Birthday)","All states","holiday","hijri"],
["08-24","Birthday of the Governor of Melaka","Melaka","holiday"],
["08-31","National Day","All states","holiday"],
["09-08","International Literacy Day","International observance","important"],
["09-16","Malaysia Day","All states","holiday"],
["09-29","Birthday of the Sultan of Kelantan","Kelantan","holiday"],
["09-30","Birthday of the Sultan of Kelantan (Second Day)","Kelantan","holiday"],
["10-09","Birthday of the Governor of Sarawak","Sarawak","holiday"],
["10-28","Deepavali","All states except Sarawak (subject to official confirmation)","holiday"],
["11-05","Birthday of the Sultan of Perak","Perak","holiday"],
["11-20","World Children's Day","International observance","important"],
["12-01","World AIDS Day","International observance","important"],
["12-11","Birthday of the Sultan of Selangor","Selangor","holiday"],
["12-25","Christmas Day","All states","holiday"],
["12-26","Isra and Mi'raj","Kedah, Negeri Sembilan, Perlis, Terengganu","holiday","hijri"]
];
const HIJRI_2027_STARTS=[
 ["2027-01-01",22,"Rajab",1448],
 ["2027-01-10",1,"Sha'ban",1448],
 ["2027-02-08",1,"Ramadan",1448],
 ["2027-03-10",1,"Shawwal",1448],
 ["2027-04-09",1,"Dhu al-Qadah",1448],
 ["2027-05-08",1,"Dhu al-Hijjah",1448],
 ["2027-06-06",1,"Muharram",1449],
 ["2027-07-06",1,"Safar",1449],
 ["2027-08-04",1,"Rabi' al-Awwal",1449],
 ["2027-09-02",1,"Rabi' al-Thani",1449],
 ["2027-10-02",1,"Jumada al-Awwal",1449],
 ["2027-10-31",1,"Jumada al-Thani",1449],
 ["2027-11-30",1,"Rajab",1449],
 ["2027-12-29",1,"Sha'ban",1449]
];
const HIJRI_MONTH_SHORT=Object.freeze({muharram:"mhr",safar:"sfr",rabialawwal:"raw",rabialthani:"rak",jumadaalawwal:"jaw",jumadaalthani:"jak",rajab:"rjb",shaban:"syb",ramadan:"rmd",shawwal:"swl",dhualqadah:"zkd",dhualhijjah:"zhj"});
function hijriMonthShort(month){const normalized=String(month||"").toLowerCase().replace(/[^a-z]/g,"");return HIJRI_MONTH_SHORT[normalized]||month}
function hijriDateForKey(dateKey){
 const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(dateKey);
 if(!match)return null;
 const date=new Date(Date.UTC(Number(match[1]),Number(match[2])-1,Number(match[3]),12));
 try{
  const parts=new Intl.DateTimeFormat("en-u-ca-islamic-umalqura-nu-latn",{day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}).formatToParts(date);
  const get=type=>parts.find(part=>part.type===type)?.value;
  const day=Number(get("day")),year=Number(get("year")),month=get("month");
  return Number.isFinite(day)&&Number.isFinite(year)&&month?{day,month,year}:null;
 }catch(error){return null}
}
function calendarEventCategory(event){
 const name=String(event&&event[1]||"").toLowerCase();
 if(/isra and mi'raj|beginning of ramadan|nuzul al-quran|hari raya aidilfitri|hari raya haji|day of arafah|awal muharram|mawlid/.test(name))return "Islamic Event";
 if(/birthday/.test(name))return "Birthday";
 if(/thaipusam|good friday|wesak|deepavali|christmas/.test(name))return "Religious Festival";
 if(/chinese new year|kaamatan|gawai dayak/.test(name))return "Cultural Festival";
 if(/federal territory day|independence date|sarawak independence|national day|malaysia day|labour day|george town/.test(name))return "National Day";
 if(/international women's day|earth day|international literacy day|world environment day/.test(name))return "International Day";
 if(/world children's day|world aids day/.test(name))return "Awareness Day";
 if(/mother's day|father's day|global day of parents/.test(name))return "Family & Appreciation";
 return event&&event[3]==="holiday"?"Public Holiday":"International Day";
}

function eventCategoryInfo(key){return calendarEventCategories().find(item=>item.key===key)||null}
function eventCategoryColor(key,fallback){const item=eventCategoryInfo(key);return (S.ui&&S.ui.col&&S.ui.col[key])||(item&&item.color)||fallback||"#888888"}
function eventDateKey(date){return key(date)}
function eventWheelCommit(){const year=tsWheelRead("eventYearWheel"),month=tsWheelRead("eventMonthWheel"),day=tsWheelRead("eventDayWheel"),days=tsDaysInMonth(year,month),validDay=Math.min(day,days);eventDraftDate=new Date(year,month,validDay);if(validDay!==day)tsSetWheel("eventDayWheel",Array.from({length:days},(_,i)=>({value:i+1,label:String(i+1)})),validDay)}
function initEventDateWheels(){const y=eventDraftDate.getFullYear(),m=eventDraftDate.getMonth(),d=eventDraftDate.getDate(),minYear=Math.min(1900,y-100),maxYear=Math.max(2100,y+20),months=Array.from({length:12},(_,i)=>({value:i,label:new Date(2020,i,1).toLocaleDateString(S.lang==="ms"?"ms-MY":"en-MY",{month:"short"})})),set=(id,values,selected)=>{tsSetWheel(id,values,selected);const el=$("#"+id),index=values.findIndex(v=>v.value===selected),top=Math.max(0,index)*TS_ROW;el.scrollTop=top;requestAnimationFrame(()=>{if(!$("#eventSheet").hidden){el.scrollTop=top;tsWheelPaint(el)}})};set("eventDayWheel",Array.from({length:tsDaysInMonth(y,m)},(_,i)=>({value:i+1,label:String(i+1)})),d);set("eventMonthWheel",months,m);set("eventYearWheel",Array.from({length:maxYear-minYear+1},(_,i)=>({value:minYear+i,label:String(minYear+i)})),y)}
function updateEventCategoryButton(){const item=eventCategoryInfo(eventDraftCategory),color=eventCategoryColor(eventDraftCategory,item&&item.color),preview=$("#eventCategoryButton i");preview.style.backgroundColor=color;$("#eventCategoryButton").style.setProperty("--event-category-color",color)}
function openEventSheet(event=null){editingEventId=event&&event.id?event.id:null;eventSettingsOpenId=null;eventDeleteConfirmId=null;if(event){const parts=String(event.date||"").split("-").map(Number);eventDraftDate=parts.length===3&&parts.every(Number.isFinite)?new Date(parts[0],parts[1]-1,parts[2]):new Date();eventDraftCategory=event.categoryKey||"evBirthday";eventDraftRepeat=event.repeat||"never";$("#eventNameInput").value=event.name||""}else{const now=new Date();eventDraftDate=new Date(now.getFullYear(),now.getMonth(),now.getDate());eventDraftCategory="evBirthday";eventDraftRepeat="never";$("#eventNameInput").value=""}document.querySelectorAll("[data-event-repeat]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.eventRepeat===eventDraftRepeat)));$("#eventSheetTitle").textContent=editingEventId?"EDIT EVENT":"ADD EVENT";$("#eventCancel").innerHTML=actionText("cancel","Cancel");$("#eventSave").innerHTML=actionText("save","Save");updateEventCategoryButton();$("#eventSheet").hidden=false;$("#eventSheet").getBoundingClientRect();requestAnimationFrame(()=>initEventDateWheels());setTimeout(()=>$("#eventNameInput").focus(),80)}
function renderEventCategoryChoices(){const rows=calendarEventCategories().map(item=>'<button type="button" class="nr event-category-choice" data-event-category-pick="'+esc(item.key)+'" aria-pressed="'+(eventDraftCategory===item.key)+'"><span>'+esc(item.label)+'</span><i class="setting-color-preview color-preview-square" style="background:'+eventCategoryColor(item.key,item.color)+'" aria-hidden="true"></i></button>').join("");$("#eventCategoryChoices").innerHTML=rows}
function openEventCategoryPrompt(){renderEventCategoryChoices();$("#eventCategoryAddSub").hidden=true;$("#eventCategoryNewName").value="";$("#eventCategoryAddToggle").setAttribute("aria-expanded","false");$("#eventCategoryPrompt").hidden=false}
function addEventCategory(){const name=$("#eventCategoryNewName").value.trim();if(!name){$("#eventCategoryNewName").focus();return}if(calendarEventCategories().some(item=>item.label.toLowerCase()===name.toLowerCase())){alert("This category already exists.");return}const palette=["#E6A23C","#B56BC7","#D94B4B","#2F9D72","#3976C8","#D47A38","#2696A5","#C45B91","#A07855"],item={id:uid(),name:name.slice(0,30),color:palette[(S.eventCategories||[]).length%palette.length]};S.eventCategories.push(item);S.ui=S.ui||{};S.ui.col=S.ui.col||{};S.ui.col["evc_"+item.id]=item.color;syncEventCategoryTokens();eventDraftCategory="evc_"+item.id;save();renderEventCategoryChoices();updateEventCategoryButton();$("#eventCategoryNewName").value="";$("#eventCategoryAddSub").hidden=true;$("#eventCategoryAddToggle").setAttribute("aria-expanded","false")}
function saveUserEvent(){eventWheelCommit();const name=$("#eventNameInput").value.trim();if(!name){$("#eventNameInput").focus();return}const item=eventCategoryInfo(eventDraftCategory);if(!item)return;const date=eventDateKey(eventDraftDate),color=eventCategoryColor(eventDraftCategory,item.color),values={name:name.slice(0,80),date,categoryKey:eventDraftCategory,categoryName:item.label,categoryColor:color,repeat:eventDraftRepeat};if(editingEventId){const existing=(S.events||[]).find(e=>e.id===editingEventId);if(!existing)return;Object.assign(existing,values)}else S.events.push({id:uid(),...values});editingEventId=null;eventSettingsOpenId=null;eventDeleteConfirmId=null;save();$("#eventSheet").hidden=true;renderCal()}
function eventOccursOn(event,dateKey){const parts=String(event.date||"").split("-").map(Number),target=String(dateKey).split("-").map(Number);if(parts.length!==3||target.length!==3||!parts.every(Number.isInteger)||!target.every(Number.isInteger))return false;const [ey,em,ed]=parts,[y,m,d]=target;if(!ey||em<1||em>12||ed<1||ed>31||d!==ed)return false;if(event.repeat==="monthly")return y>ey||(y===ey&&m>=em);if(event.repeat==="annually")return y>=ey&&m===em;return y===ey&&m===em}
function eventCategorySnapshot(event){const item=eventCategoryInfo(event.categoryKey);return {label:item?item.label:(event.categoryName||"Deleted Category"),color:item?eventCategoryColor(item.key,item.color):(event.categoryColor||"#888888"),key:item?item.key:null}}
function deleteSelectedEventCategories(){const removed=(S.eventCategories||[]).filter(c=>eventCategoryDeleteSelection.has(c.id));for(const c of removed){const k="evc_"+c.id;for(const e of (S.events||[]))if(e.categoryKey===k){e.categoryName=c.name;e.categoryColor=eventCategoryColor(k,c.color)}for(const group of ["col","sz","fonts","opacity"])if(S.ui&&S.ui[group])delete S.ui[group][k]}S.eventCategories=(S.eventCategories||[]).filter(c=>!eventCategoryDeleteSelection.has(c.id));eventCategoryDeleteSelection.clear();eventCategoryDeleteConfirm=false;syncEventCategoryTokens();save();renderCal();renderSet()}

function renderMilestone(){
 const year=new Date().getFullYear();
 const totalDays=(Date.UTC(year+1,0,1)-Date.UTC(year,0,1))/86400000;
 const categories=new Map(S.cats.map(c=>[c.id,c]));
 const orderedHabits=S.cats.flatMap(cat=>catHabits(cat)).concat(S.habits.filter(h=>!S.cats.some(c=>c.id===h.cat)));
 let circles="";
 for(let day=1;day<=totalDays;day++){
  const dateKey=key(new Date(year,0,day)),logged=new Set(S.logs[dateKey]||[]);
  for(const habit of orderedHabits){
   const ticked=logged.has(habit.id),category=categories.get(habit.cat);
   const color=ticked?(category?mixc(category.col,subSat(category,habit.sub)):"var(--c-selectedItem,var(--ink))"):"#808080";
   const followCategory=S.ui?.milestoneFollowCategory!==false;
   const settingColor=ticked?(followCategory?color:`var(--c-milestoneTicked,${color})`):"var(--c-milestoneUntick,#808080)";
   const tickOpacity=ticked&&followCategory?Math.max(0,Math.min(100,Number(S.ui?.opacity?.milestoneTicked??100)))/100:1;
   circles+=`<span class="milestone-dot${ticked?" is-ticked":""}" data-date="${dateKey}" data-habit-id="${esc(habit.id)}" style="--milestone-dot-color:${settingColor};${ticked&&followCategory?`opacity:${tickOpacity}`:""}" aria-hidden="true"></span>`;
  }
 }
 $("#milestone").innerHTML=circles;
}
function renderCal(){
 const l=L(),y=cur.getFullYear(),m=cur.getMonth(),n=new Date(y,m+1,0).getDate(),startDay=({sunday:0,monday:1,friday:5}[S.ui&&S.ui.startDay]??1),first=(new Date(y,m,1).getDay()-startDay+7)%7,tk=key(new Date()),ids=S.habits.map(h=>h.id),categories=calendarEventCategories();
 let cells="";for(let i=0;i<first;i++)cells+="<span></span>";
 for(let d=1;d<=n;d++){const k=y+"-"+p2(m+1)+"-"+p2(d),we=[0,6].includes(new Date(y,m,d).getDay()),fu=k>tk,p=Math.round(100*dayPct(k,ids)),cnt=(S.logs[k]||[]).filter(id=>ids.includes(id)).length;
  const staticEvents=y===2027?CAL_EVENTS_2027.filter(e=>e[0]===p2(m+1)+"-"+p2(d)).map(e=>({name:e[1],category:calendarEventCategory(e),key:CALENDAR_EVENT_CATEGORY_KEYS[calendarEventCategory(e)]})):[],personalEvents=(S.events||[]).filter(e=>eventOccursOn(e,k)).map(e=>({name:e.name,category:eventCategorySnapshot(e).label,key:e.categoryKey,color:eventCategorySnapshot(e).color}));
  const dayEvents=staticEvents.concat(personalEvents),tags=dayEvents.map(e=>'<i class="cd-event-tag" style="--event-tag-color:'+(e.color||eventCategoryColor(e.key))+'" aria-hidden="true"></i>').join("");
  const hijri=hijriDateForKey(k),hijriMarkup=hijri?'<span class="cd-hijri" title="'+hijri.day+" "+hijri.month+" "+hijri.year+' AH" aria-label="Hijri date '+hijri.day+" "+hijri.month+" "+hijri.year+'">'+hijri.day+'</span>':"";
  cells+='<div class="cd'+(we?" we":"")+(k===tk?" td":"")+(fu?" fu":"")+(dayEvents.length?" has-events":"")+'" style="--p:'+p+'%">'+tags+'<b>'+d+'</b>'+hijriMarkup+(fu||!ids.length?"":'<small>'+cnt+'/'+ids.length+'</small>')+'</div>';
 }
 const rows=[];
 if(y===2027)for(const e of CAL_EVENTS_2027){const mm=Number(e[0].slice(0,2))-1;if(mm===m){const category=calendarEventCategory(e),keyName=CALENDAR_EVENT_CATEGORY_KEYS[category];rows.push({date:y+"-"+e[0].slice(0,2)+"-"+e[0].slice(3,5),name:e[1],category,info:e[2],color:eventCategoryColor(keyName)})}}
 for(const e of (S.events||[])){for(let d=1;d<=n;d++){const dateKey=y+"-"+p2(m+1)+"-"+p2(d);if(eventOccursOn(e,dateKey)){const snap=eventCategorySnapshot(e);rows.push({date:dateKey,name:e.name,category:snap.label,info:"",color:snap.color,userEventId:e.id});break}}}
 rows.sort((a,b)=>a.date.localeCompare(b.date)||a.name.localeCompare(b.name));
 const eventRows=rows.map(e=>{const dateParts=e.date.split("-"),dd=dateParts[2],hijri=hijriDateForKey(e.date),id=e.userEventId,actions=id?'<div class="cevent-actions"><button type="button" class="cevent-action" data-event-edit="' +esc(id)+'"' +(eventSettingsOpenId===id?"":" hidden")+' aria-label="Edit event">'+actionText("rename","Edit")+'</button><button type="button" class="cevent-action" data-event-delete="' +esc(id)+'"' +(eventSettingsOpenId===id?"":" hidden")+' aria-label="Delete event">'+actionText("delete","Delete")+'</button><button type="button" class="cevent-settings" data-event-settings="' +esc(id)+'" aria-label="Event settings" aria-expanded="' +(eventSettingsOpenId===id)+'"><span class="traku-action-icon" data-icon="setting3" aria-hidden="true"></span></button></div>':"";const warning=id&&eventDeleteConfirmId===id?'<div class="reset-confirm-row cevent-delete-warning"><span class="reset-confirm-warning">Are you sure?</span><div class="reset-confirm-actions confirm-actions confirm-pair confirm-no-yes"><button type="button" class="confirm-button" data-event-delete-no="' +esc(id)+'">'+actionText("no","No")+'</button><button type="button" class="confirm-button" data-event-delete-yes="' +esc(id)+'">'+actionText("yes","Yes")+'</button></div></div>':"";return '<div class="cevent" data-event-row="' +(id?esc(id):"")+'"><i class="cevent-pixel" style="--event-tag-color:'+e.color+'"></i><span class="cevent-dates"><time class="cevent-date cevent-gregorian-date">'+dd+" "+l.mo[m].slice(0,3)+'</time>'+(hijri?'<time class="cevent-hijri-date">'+hijri.day+" "+hijriMonthShort(hijri.month)+'</time>':"")+'</span><div class="cevent-main"><div class="cevent-heading"><span class="cevent-name-label">'+esc(e.name)+'</span><small class="cevent-meta">'+esc(e.category)+(e.info?" · "+esc(e.info):"")+'</small>'+actions+'</div></div>'+warning+'</div>'}).join("");
 const eventSection='<section class="cevents" aria-label="Events"><div class="cevents-title-row"><h2 class="cevents-title"><span class="global-symbol icon-calendar" aria-hidden="true"></span>'+y+' · Events</h2></div><div class="cevent-list">'+(eventRows||'<div class="cevent-empty">No events listed for this month.</div>')+'</div></section>';
 const indicatorRows=categories.map(item=>'<div class="cindicator-row" data-category="'+item.key+'" style="--indicator-font-size:var(--s-'+item.key+',12px)"><i class="cevent-pixel" style="--event-tag-color:'+eventCategoryColor(item.key,item.color)+'" aria-hidden="true"></i><span class="cindicator-label">'+esc(item.label)+'</span></div>').join("");
 const indicatorSection='<section class="cevents cindicator" aria-label="Indicator"><h2 class="cevents-title"><span class="global-symbol icon-handright" aria-hidden="true"></span>Indicator</h2><div class="cindicator-list">'+indicatorRows+'</div></section>';
 $("#cal").innerHTML='<div class="cwrap"><div class="cwh">'+Array.from({length:7},(_,i)=>'<i>'+l.wd[(i+startDay)%7]+'</i>').join("")+'</div><div class="cg">'+cells+'</div></div>'+eventSection+indicatorSection;
}

/* 11 — Dashboard cards and statistics */
const BOXK=["a","b","c","d","e","f"];
const fmtA=t=>{if(!t)return "\u2013";const q=t.split(":").map(Number);return (((q[0]+11)%12)+1)+":"+p2(q[1])+(q[0]<12?"AM":"PM")};
function pStart(p){const t=new Date(),d=new Date(t.getFullYear(),t.getMonth(),t.getDate());if(p===2)d.setDate(d.getDate()-((d.getDay()+6)%7));else if(p===3)d.setDate(1);else if(p===4)d.setMonth(0,1);return d}
function rng(p){const t=new Date(),e=new Date(t.getFullYear(),t.getMonth(),t.getDate()),o=[];for(let d=pStart(p);d<=e;d.setDate(d.getDate()+1))o.push(key(d));return o}
function doneTot(p){const ids=new Set(S.habits.map(h=>h.id)),ks=rng(p);let n=0;for(const k of ks)for(const id of (S.logs[k]||[]))if(ids.has(id))n++;return [n,S.habits.length*ks.length]}
function avgTm(w,p){const range=new Set(rng(p));let total=0,count=0;for(const [recordDate,entry] of Object.entries(S.tm||{})){if(!entry||typeof entry!=="object")continue;const date=entry[w+"Date"]||recordDate;if(!range.has(date))continue;const stamp=parseTimeStamp(entry[w],date);if(stamp===null)continue;const d=new Date(stamp);let minutes=d.getHours()*60+d.getMinutes();if(w==="s"&&minutes<720)minutes+=1440;total+=minutes;count++}if(!count)return null;const minutes=Math.round(total/count)%1440;return p2(Math.floor(minutes/60))+":"+p2(minutes%60)}
function streaks(h){const ks=Object.keys(S.logs).filter(k=>(S.logs[k]||[]).includes(h.id)).sort();let best=0,run=0,prev=null;
 for(const k of ks){const d=new Date(k+"T00:00:00");run=prev&&Math.round((d-prev)/864e5)===1?run+1:1;if(run>best)best=run;prev=d}
 const t=new Date(),d=new Date(t.getFullYear(),t.getMonth(),t.getDate());let c=0;if(!(S.logs[key(d)]||[]).includes(h.id))d.setDate(d.getDate()-1);
 while((S.logs[key(d)]||[]).includes(h.id)){c++;d.setDate(d.getDate()-1)}return [best,c]}
const topStreaks=n=>S.habits.map(h=>[h,streaks(h)]).sort((a,b)=>b[1][0]-a[1][0]).slice(0,n);
const pct=(x,t)=>t?Math.round(1000*x/t)/10:0;
const HC=["pd","ws","sd","st","tt","bd","th"],HCODE={pd:"%",ws:"W/S",sd:"SD",st:"STK",tt:"TOT",bd:"BEST",th:"T/W"};let cyc={};
function bestDay(){const ids=S.habits.map(h=>h.id);if(!ids.length)return null;let bk=null,bp=-1;for(const k of Object.keys(S.logs).sort()){const p=dayPct(k,ids);if(p>=bp){bp=p;bk=k}}return bk&&bp>0?{k:bk,p:Math.round(bp*100)}:null}
function bestMonth(){const ids=S.habits.map(h=>h.id);if(!ids.length)return null;const m={},t=new Date(),cu=t.getFullYear()+"-"+p2(t.getMonth()+1);
 for(const k of Object.keys(S.logs)){const q=k.slice(0,7);m[q]=m[q]||0;m[q]+=S.logs[k].filter(id=>ids.includes(id)).length}
 let bq=null,bp=-1;for(const q in m){const y=+q.slice(0,4),mo=+q.slice(5)-1,days=q===cu?t.getDate():new Date(y,mo+1,0).getDate(),p=m[q]/(ids.length*days);if(p>bp){bp=p;bq=q}}
 return bq&&bp>0?{y:+bq.slice(0,4),m:+bq.slice(5)-1,p:Math.round(bp*100)}:null}
function cardItems(id){
 const l=L(),H=S.habits.length,pn=[l.p1,l.p2,l.p3,l.p4],M=l.mo,dh="\u2013";
 if(id==="pd")return [1,2,3,4].map(p=>{const d=doneTot(p);return {l:pn[p-1],v:pct(d[0],d[1])+"%",s:d[0]+"/"+d[1]}});
 if(id==="ws")return [{l:l.tmw,v:fmtA(avgTm("w",3)),s:"W "+fmtA(avgTm("w",2))},{l:l.tms,v:fmtA(avgTm("s",3)),s:"W "+fmtA(avgTm("s",2))}];
 if(id==="sd")return [{l:l.f_sd,v:durAvg(3),s:"W "+durAvg(2)}];
 if(id==="st"){const all=topStreaks(H),run=all.filter(x=>x[1][1]>0).length,o=all.map((x,i)=>({l:l.bs+" #"+(i+1),v:x[1][0]+l.dy,s:esc(x[0].n)}));o.push({l:l.f_rn,v:run+"/"+H,s:l.f_h});return o}
 if(id==="tt")return [{l:l.f_tt,v:totalTicks(),s:l.f_k}];
 if(id==="bd"){const bd=bestDay(),bw=bestWd(),bm=bestMonth(),dd=bd?new Date(bd.k+"T00:00:00"):null;
  return [bd?{l:l.f_bd,v:dd.getDate()+" "+M[dd.getMonth()].slice(0,3),s:l.wdf[dd.getDay()].slice(0,3)+" "+bd.p+"%"}:{l:l.f_bd,v:dh,s:""},
   H?{l:l.f_bw,v:l.wdf[bw[0]].slice(0,3),s:bw[1]+"%"}:{l:l.f_bw,v:dh,s:""},
   bm?{l:l.f_bm,v:monthShort(bm.m),s:bm.p+"% "+bm.y}:{l:l.f_bm,v:dh,s:""}]}
 if(id==="th"){const hr=S.habits.map(h=>[h,hPct(h,3)]).sort((x,y)=>y[1]-x[1]);return hr.length?[{l:l.dtp,v:hr[0][1]+"%",s:esc(hr[0][0].n)},{l:l.dlh,v:hr[hr.length-1][1]+"%",s:esc(hr[hr.length-1][0].n)}]:[{l:l.dtp,v:dh,s:""}]}
 return [{l:"",v:dh,s:""}]}
function renderStats(){
 const l=L(),hc=S.ui.hc;
 $("#hst").hidden=S.ui.hcards===false;
 $("#hst").innerHTML=`<div class="hgrid">${hc.map((id,i)=>{const it=cardItems(id),c=it[(cyc[id]||0)%it.length];return `<button class="sb" data-stat="${id}" style="grid-column:${i+1}" aria-label="${l["n_"+id]}"><small>${c.l}</small><b>${c.v}</b>${c.s?`<small>${c.s}</small>`:""}</button>`}).join("")}</div>`}
/* 12 — Table organisation and drag-and-drop */
let orgOn=false,dragging=false,orgFitCleanup=null;
let tableFitFrame=0;
function updateTableEdgeLock(tw){
 const max=tw.scrollHeight-tw.clientHeight;
 tw.classList.toggle("at-bottom",max>1&&tw.scrollTop>=max-1);
}
function fitTableViewport(){
 const tw=$("#tw"),bar=$(".bar"),vv=window.visualViewport;
 if(!tw||!bar||!tw.getClientRects().length||document.documentElement.classList.contains("org"))return;
 const tableRect=tw.getBoundingClientRect(),barTop=bar.getBoundingClientRect().top;
 // iOS can move the visual viewport without firing a window resize. Keep the
 // table's scroll viewport inside both the visible screen and the fixed bar.
 const visibleBottom=vv?Math.min(barTop,vv.offsetTop+vv.height):Math.min(barTop,innerHeight);
 tw.style.height=Math.max(0,Math.floor(visibleBottom-tableRect.top))+"px";
 updateTableEdgeLock(tw);
}
function scheduleTableViewportFit(){
 cancelAnimationFrame(tableFitFrame);
 tableFitFrame=requestAnimationFrame(fitTableViewport);
}
// iOS standalone PWA can report an unsettled visual viewport during first paint.
// Refit after the initial layout has had two frames to settle, then once more
// after applying the measured height so the first Home view matches page returns.
function scheduleStartupTableFit(){
 const fit=()=>{if(pgN==="table"&&!$("#v").hidden)fitTableViewport()};
 requestAnimationFrame(()=>requestAnimationFrame(()=>{
  fit();
  requestAnimationFrame(fit);
 }));
 // iOS may settle the standalone visual viewport after the first paint frames.
 setTimeout(fit,120);
 setTimeout(fit,360);
}
addEventListener("resize",scheduleTableViewportFit,{passive:true});
window.visualViewport?.addEventListener("resize",scheduleTableViewportFit,{passive:true});
window.visualViewport?.addEventListener("scroll",scheduleTableViewportFit,{passive:true});
document.fonts?.ready.then(scheduleTableViewportFit);
if(typeof ResizeObserver!=="undefined"){
 const tableFitObserver=new ResizeObserver(scheduleTableViewportFit);
 const observeTableFitTargets=()=>[".stk","#hst",".bar"].forEach(sel=>{const el=$(sel);if(el)tableFitObserver.observe(el)});
 if(document.readyState==="loading")addEventListener("DOMContentLoaded",observeTableFitTargets,{once:true});else observeTableFitTargets();
}
function enterOrg(){if(pgN!=="table")setPage("table");
 const l=L();$("#ss").hidden=true;orgOn=true;
 document.documentElement.classList.add("org");
 $("#ocn").innerHTML=actionText("cancel");$("#osv").innerHTML=actionText("save");$("#obar").style.removeProperty("display");$("#obar").hidden=false;
 // Size only the existing scroll viewport to the real space between the table and Organize bar.
 let raf=0;const tw=$("#tw"),bar=$("#obar"),vv=window.visualViewport;
 const fit=()=>{if(!orgOn||!tw||!bar)return;
  const r=tw.getBoundingClientRect(),b=bar.getBoundingClientRect();
  const visibleBottom=vv?Math.min(b.top,vv.offsetTop+vv.height):Math.min(b.top,innerHeight);
  const sticky=$(".stk"),visibleTop=Math.max(r.top,sticky?sticky.getBoundingClientRect().bottom:r.top);
  const h=Math.max(120,Math.floor(visibleBottom-visibleTop));
  tw.style.height=h+"px";tw.style.flex="0 0 "+h+"px";tw.style.maxHeight="none";tw.style.paddingBottom="0px";
 };
 const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>requestAnimationFrame(fit))};
 fit();schedule();addEventListener("resize",schedule,{passive:true});
 vv?.addEventListener("resize",schedule,{passive:true});vv?.addEventListener("scroll",schedule,{passive:true});
 const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(schedule):null;
 if(ro){const sticky=$(".stk"),history=$("#hst");if(sticky)ro.observe(sticky);if(history)ro.observe(history);ro.observe(bar)}
 orgFitCleanup=()=>{cancelAnimationFrame(raf);removeEventListener("resize",schedule);vv?.removeEventListener("resize",schedule);vv?.removeEventListener("scroll",schedule);ro?.disconnect();tw?.style.removeProperty("height");tw?.style.removeProperty("flex");tw?.style.removeProperty("max-height");tw?.style.removeProperty("padding-bottom")};
}
function exitOrg(){orgFitCleanup?.();orgFitCleanup=null;orgOn=false;document.documentElement.classList.remove("org");$("#obar").hidden=true;$("#obar").style.setProperty("display","none","important")}
function cancelOrg(){exitOrg();render()}
function saveOrg(){
 const ids=[...document.querySelectorAll("#tw tbody.grp")].map(x=>x.dataset.cid).filter(Boolean);
 const slots=S.cats.map((c,i)=>ids.includes(c.id)?i:-1).filter(i=>i>=0),out=S.cats.slice();
 slots.forEach((i,k)=>{out[i]=S.cats.find(c=>c.id===ids[k])});S.cats=out;
 const pos=new Map([...document.querySelectorAll("#tw tr[data-hid]")].map((x,i)=>[x.dataset.hid,i]));
 S.habits.sort((a,b)=>(pos.has(a.id)?pos.get(a.id):1e9)-(pos.has(b.id)?pos.get(b.id):1e9));
 exitOrg();save();render()}
function beginDrag(tr,isCh,x0,y0,tw){
 const g=tr.closest("tbody.grp");let items,unit,cellsOf;
 if(isCh){if(!g.dataset.cid)return;items=[...$("#tw table").querySelectorAll("tbody.grp")].filter(x=>x.dataset.cid);unit=g;cellsOf=x=>[...x.querySelectorAll("th,td")]}
 else{const k=tr.dataset.es;items=[...g.children].filter(x=>x.dataset&&x.dataset.hid&&x.dataset.es===k);unit=tr;cellsOf=x=>[...x.children]}
 const i0=items.indexOf(unit);if(i0<0||items.length<2)return;
 const viewport=tw.getBoundingClientRect(),scrollTop=tw.scrollTop;
 const tp=items.map(x=>x.getBoundingClientRect().top-viewport.top+scrollTop),hh=items.map(x=>x.getBoundingClientRect().height),cs=items.map(cellsOf),H0=hh[i0],hi=items.length-1;
 const pointerOrigin=y0-viewport.top+scrollTop;
 let py=y0,up=0,dn=0,fin=0,raf=0;dragging=true;
 cs.forEach((a,j)=>a.forEach(q=>{q.style.transition=j===i0?"none":"transform .22s cubic-bezier(.2,.8,.2,1)"}));
 cs[i0].forEach(q=>q.classList.add("dg"));
 const place=()=>{
  const dy=py-viewport.top+tw.scrollTop-pointerOrigin;
  const bounded=Math.max(tp[0]-tp[i0],Math.min(dy,tp[hi]+hh[hi]-tp[i0]-H0));
  cs[i0].forEach(q=>{q.style.transform=`translateY(${bounded}px)`});
  const center=tp[i0]+H0/2+bounded;up=0;dn=0;fin=0;
  items.forEach((x,j)=>{if(j===i0)return;let offset=0;
   if(j>i0&&center>tp[j]+hh[j]/2){offset=-H0;up++;fin+=hh[j]}
   else if(j<i0&&center<tp[j]+hh[j]/2){offset=H0;dn++;fin-=hh[j]}
   cs[j].forEach(q=>{q.style.transform=offset?`translateY(${offset}px)`:""})})};
 const mv=ev=>{py=ev.clientY;place()};
 const tick=()=>{const r=tw.getBoundingClientRect(),head=$(".stk"),bottom=Math.min(r.bottom,innerHeight),top=Math.min(bottom,Math.max(r.top,head?head.getBoundingClientRect().bottom:r.top));if(py>bottom-90)tw.scrollTop=Math.min(tw.scrollHeight-tw.clientHeight,tw.scrollTop+12);else if(py<top+50)tw.scrollTop=Math.max(0,tw.scrollTop-12);place();raf=requestAnimationFrame(tick)};
 raf=requestAnimationFrame(tick);
 const end=()=>{dragging=false;cancelAnimationFrame(raf);removeEventListener("pointermove",mv);removeEventListener("pointerup",end);removeEventListener("pointercancel",end);
  cs[i0].forEach(q=>{q.style.transition="transform .22s cubic-bezier(.2,.8,.2,1)";q.style.transform=`translateY(${fin}px)`});
  setTimeout(()=>{const par=unit.parentNode,anc=items[hi].nextSibling,arr=items.filter(x=>x!==unit);arr.splice(i0+up-dn,0,unit);arr.forEach(x=>par.insertBefore(x,anc));
   cs.forEach(a=>a.forEach(q=>{q.style.transition="none";q.style.transform="";q.classList.remove("dg")}));
   requestAnimationFrame(()=>cs.forEach(a=>a.forEach(q=>{q.style.transition=""})))},230)};
 addEventListener("pointermove",mv);addEventListener("pointerup",end);addEventListener("pointercancel",end)}
$("#v")?.addEventListener("pointerdown",e=>{
 if(!orgOn||dragging||(e.pointerType==="mouse"&&e.button!==0))return;
 const handle=e.target.closest("th.nm, tbody.grp tr.ch > th");if(!handle)return;
 const tr=handle.closest("tbody.grp tr");if(!tr||tr.classList.contains("cs"))return;
 const isCh=tr.classList.contains("ch");if(isCh&&!e.target.closest(".cl"))return;if(!isCh&&!tr.dataset.hid)return;
 const x0=e.clientX,y0=e.clientY,tw=$("#tw"),root=e.currentTarget;
 if(root.setPointerCapture&&e.pointerId!=null){try{root.setPointerCapture(e.pointerId)}catch(err){}}
 const off=()=>{clearTimeout(tm);removeEventListener("pointermove",chk);removeEventListener("pointerup",off);removeEventListener("pointercancel",off)};
 const chk=ev=>{if(Math.hypot(ev.clientX-x0,ev.clientY-y0)>9)off()};
 const tm=setTimeout(()=>{off();beginDrag(tr,isCh,x0,y0,tw)},230);
 addEventListener("pointermove",chk);addEventListener("pointerup",off);addEventListener("pointercancel",off)});
document.addEventListener("touchmove",ev=>{if(dragging)ev.preventDefault()},{passive:false});
// iOS Safari pinch policy: disable zoom on Dashboard, Calendar and Journal only.
const viewportMeta=document.querySelector('meta[name="viewport"]');if(viewportMeta)viewportMeta.setAttribute("content","width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover");
const blockSafariPinch=ev=>ev.preventDefault();document.addEventListener("gesturestart",blockSafariPinch,{capture:true,passive:false});document.addEventListener("gesturechange",blockSafariPinch,{capture:true,passive:false});document.addEventListener("gestureend",blockSafariPinch,{capture:true,passive:false});document.addEventListener("touchmove",ev=>{if(ev.touches&&ev.touches.length>1)ev.preventDefault()},{capture:true,passive:false});
/* 13 — Habit and category dialogs */
let pendingHabitName="",pendingCatId=null;
function openSheet(id){
 const l=L(),h=S.habits.find(x=>x.id===id),isNew=!h;
 $("#sh").classList.toggle("is-add-habit",isNew);$("#sh").classList.toggle("is-edit-habit",!isNew);
 pendingHabitName="";pendingCatId=null;ed=id;dz=false;sCat=h&&h.cat||null;$("#cl").textContent=L().ca;catChips();$("#ncw").hidden=true;$("#nci").value="";$("#nci").placeholder=L().nc;$("#ncb").innerHTML=actionText("save");$("#ncc").innerHTML=actionText("cancel");sSub=h&&h.sub||null;subUI();
 $("#shT").textContent=h?l.ed:l.nw;$("#deleteWarning").hidden=true;$("#deleteWarningText").textContent="Are you sure?";$("#in").value=h?h.n:"";$("#in").placeholder=h?l.phRenameHabit:l.ph;$("#in").setAttribute("aria-label",h?l.phRenameHabit:l.ph);
 $("#er").textContent="";$("#cl").hidden=isNew;$("#cp").hidden=isNew;$("#sw").hidden=isNew;
 $("#sv").innerHTML=isNew?actionText("save",S.lang==="ms"?"Teruskan":"Proceed"):actionText("save");$("#sv").classList.add("confirm-button");$("#sv").classList.remove("is-selected");
 $("#shCancel").hidden=false;$("#shCancel").classList.add("confirm-slot-a");$("#shCancel").innerHTML=actionText("cancel");$("#shCancel").setAttribute("aria-label","Cancel");$("#dl").classList.add("confirm-slot-b");$("#dl").innerHTML=iconMarkup("delete","Delete habit");$("#dl").setAttribute("aria-label","Delete habit");$("#dl").classList.remove("delete-armed","is-selected");$("#dl").hidden=isNew;$("#dl").classList.add("confirm-button");
 $("#sh").hidden=false;decorateActionIcons($("#sh"));setTimeout(()=>$("#in").focus({preventScroll:true}),60)}
const closeSheet=()=>{$("#sh").hidden=true};
function finishSaveSheet(catId){
 const n=pendingHabitName||$("#in").value.trim();if(!n)return;
 if(ed){const h=S.habits.find(x=>x.id===ed);if(!h)return;h.n=n;h.cat=catId;h.sub=catId&&sCat===catId?sSub:null}else S.habits.push({id:uid(),n,cat:catId,sub:null});
 pendingHabitName="";pendingCatId=null;save();$("#catPrompt").hidden=true;closeSheet();render()}
function openCategoryPrompt(){
 const ms=S.lang==="ms";pendingHabitName=$("#in").value.trim();pendingCatId=ed?(S.habits.find(x=>x.id===ed)||{}).cat||null:null;if(pkK!==null){pk.remove();pkK=null;}categoryPromptDraft=null;
 $("#catPromptTitle").textContent=ms?"Pilih kategori":"Choose Category";
 $("#catPromptCancel").innerHTML=actionText("cancel");$("#catPromptSave").innerHTML=actionText("save");
 renderCategoryChoices();$("#catPrompt").hidden=false;
}
function renderCategoryChoices(){
 const editor='<div class="category-prompt-editor"><input id="catPromptInput" maxlength="30" autocomplete="off" placeholder="'+esc(L().phNewCategory)+'" aria-label="New category name"><div class="category-prompt-color" id="r-cat_prompt"></div></div>';
 const choices=S.cats.map(c=>'<div class="category-choice category-choice-row'+(pendingCatId===c.id?' is-selected':'')+'"><div class="category-choice-heading"><button type="button" class="category-choice-name" data-assign-cat="'+esc(c.id)+'" aria-pressed="'+(pendingCatId===c.id)+'"><span class="element-label-text">'+esc(c.n)+'</span></button><i class="category-settings-preview setting-color-preview color-preview-square" style="background:'+c.col+'" aria-hidden="true"></i></div></div>').join("");
 const add=categoryPromptDraft?.id==="new"?editor:'<div class="category-add-row"><button type="button" class="category-add-toggle" data-cat-add-toggle="1"><i class="add2-inline-icon" aria-hidden="true"></i><span class="category-add-label">'+(S.lang==="ms"?"Tambah kategori baharu":"Add New Category")+'</span></button></div>';
 $("#catPromptChoices").innerHTML=add+(choices||'<p class="sub">'+(S.lang==="ms"?"Belum ada kategori.":"No categories yet.")+"</p>");
}
function saveSheet(){const n=$("#in").value.trim();if(!n){$("#er").textContent=L().err;$("#in").focus();return}if(!ed&&S.habits.length>=50){$("#er").textContent=S.lang==="ms"?"Maksimum 50 tabiat sahaja.":"You can add up to 50 habits.";return}if(!ed){openCategoryPrompt();return}pendingHabitName=n;finishSaveSheet(sCat)}
function addPromptCategory(){const n=$("#catPromptInput")?.value.trim();if(!n){$("#catPromptInput")?.focus();return}const c={id:uid(),n:n.slice(0,30),col:categoryPromptDraft?.col||CATCOL[S.cats.length%CATCOL.length],subs:[]};S.cats.push(c);pendingCatId=c.id;categoryPromptDraft=null;if(pkK!==null){pk.remove();pkK=null;}save();renderCategoryChoices()}
function saveCategoryPrompt(){if(!pendingCatId){$("#catPromptTitle").textContent=S.lang==="ms"?"Pilih satu kategori dahulu":"Select a category first";return}categoryPromptDraft=null;if(pkK!==null){pk.remove();pkK=null;}finishSaveSheet(pendingCatId)}
function delHabit(){
 $("#deleteWarning").hidden=false;$("#deleteWarningText").textContent="Are you sure?";$("#deleteWarningNo").innerHTML=actionText("no","No");$("#deleteWarningYes").innerHTML=actionText("yes","Yes");$("#dl").hidden=true;$("#shCancel").hidden=true;$("#sv").hidden=true;$("#deleteWarningYes").focus();decorateActionIcons($("#sh"));}
function confirmDeleteHabit(){
 S.habits=S.habits.filter(h=>h.id!==ed);
 for(const k in S.logs)S.logs[k]=S.logs[k].filter(i=>i!==ed);
 save();closeSheet();render()}

document.querySelector("#v")?.addEventListener("click",e=>{const b=e.target.closest("[data-journal],[data-journal-edit]");if(!b)return;if(b.dataset.journalEdit){openJournal(b.dataset.journalEdit,true);return}openJournal(b.dataset.journal,false)});

/* 14 — Saved themes and journal interactions */
let themeDeleteMode=false,themeDeleteConfirm=false,themeAddOpen=false,themeSelectedId=null,themeRenameId=null,themePendingAction=null,themeActionMode=null;
const selectedThemeDeletes=new Set();

 $("#journalEdit")?.addEventListener("click",editJournal);$("#journalConfirmSave")?.addEventListener("click",saveJournal);$("#journalConfirmCancel")?.addEventListener("click",cancelJournalEdit);["journalTitle","journalText"].forEach(id=>$("#"+id).addEventListener("input",updateJournalConfirmBar));
let journalTouchX=0,journalTouchY=0;const journalPage=$("#journalPage");journalPage?.addEventListener("touchstart",e=>{if(e.touches.length!==1)return;journalTouchX=e.touches[0].clientX;journalTouchY=e.touches[0].clientY},{passive:true});journalPage?.addEventListener("touchend",e=>{if(e.changedTouches.length!==1||journalPage.hidden)return;const dx=e.changedTouches[0].clientX-journalTouchX,dy=e.changedTouches[0].clientY-journalTouchY;if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.25)return;if(activeJournalEditable&&journalHasChanges()){updateJournalConfirmBar();return}activeJournalEditable=false;const d=new Date(activeJournalKey+"T00:00:00");d.setDate(d.getDate()+(dx>0?-1:1));openJournal(key(d),false)},{passive:true});
let calendarTouchX=0,calendarTouchY=0;const calendarPage=$("#cal");calendarPage?.addEventListener("touchstart",e=>{if(pgN!=="cal"||e.touches.length!==1)return;calendarTouchX=e.touches[0].clientX;calendarTouchY=e.touches[0].clientY},{passive:true});calendarPage?.addEventListener("touchend",e=>{if(pgN!=="cal"||e.changedTouches.length!==1)return;const dx=e.changedTouches[0].clientX-calendarTouchX,dy=e.changedTouches[0].clientY-calendarTouchY;if(Math.abs(dx)<55||Math.abs(dx)<Math.abs(dy)*1.25)return;cur=new Date(cur.getFullYear(),cur.getMonth()+(dx>0?-1:1),1);scr=true;render()},{passive:true});
/* 15 — Floating navigation and delegated actions */
let addHoldTimer=null,addHoldConsumed=false,holdMenu=[],holdPointer=null,holdOrigin=null,holdTargets={},holdMoved=false,holdStartX=0,holdStartY=0;
function addHabitClick(){
 if(swipeGestureConsumed){swipeGestureConsumed=false;return}
 if(addHoldConsumed){addHoldConsumed=false;return}
 if(activeNavigationPage()==="table"&&!orgOn){if(!$("#journalPage").hidden)requestJournalClose();else openSheet(null)}
}
 const closeHoldMenu=()=>{holdMenu.forEach(b=>b.remove());holdMenu=[];holdTargets={};holdOrigin=null;holdMoved=false};
 const updateHoldMenu=(x,y)=>{
  if(!holdMenu.length)return;
  if(Math.hypot(x-holdOrigin.x,y-holdOrigin.y)>22)holdMoved=true;
  if(!holdMoved){holdMenu.forEach(b=>{b.style.transform="translate(-50%,-50%) scale(1)";b.classList.remove("chosen")});return}
  let nearest=null,best=Infinity;
  Object.keys(holdTargets).forEach(id=>{const p=holdTargets[id],d=Math.hypot(x-p.x,y-p.y);if(d<best){best=d;nearest=id}});
  const order=holdMenu.map(b=>b.dataset.choice),center=order.indexOf(nearest);
  holdMenu.forEach(b=>{const id=b.dataset.choice,dist=Math.abs(order.indexOf(id)-center),scale=dist===0?1.5:dist===1?.8:.5;b.style.transform="translate(-50%,-50%) scale("+scale+")";b.classList.toggle("chosen",id===nearest)});
 };
 const showHoldMenu=(x,y)=>{
  addHoldConsumed=true;
  const r=$("#ad .add").getBoundingClientRect(),ox=r.left+r.width/2,oy=r.top+r.height/2;holdOrigin={x:ox,y:oy};
  const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
  const currentPage=activeNavigationPage();
  const choices=currentPage==="table"?["settings","organize"]:currentPage==="cal"?["settings","add-event","home"]:["settings","home"];
  const crown=ids=>{const layouts={2:[[-58,-88],[58,-88]],3:[[-76,-84],[0,-112],[76,-84]]},offsets=layouts[ids.length]||layouts[2],out={};ids.forEach((id,i)=>{const [dx,dy]=offsets[i];out[id]={x:clamp(ox+dx,34,innerWidth-34),y:clamp(oy+dy,34,innerHeight-34)}});return out};
  holdTargets=crown(choices);
  const iconClass={settings:"settings-icon",organize:"organize-icon",home:"home-icon","add-event":"event-add-icon"};
  const labels={settings:"Settings",organize:"Organize Mode",home:"Back to Home","add-event":"Add Event"};
  choices.forEach(id=>{const b=document.createElement("button");b.type="button";b.className="hold-orb shown opening";b.dataset.choice=id;b.setAttribute("aria-label",labels[id]);b.innerHTML=`<span class="${iconClass[id]}" aria-hidden="true"></span>`;b.style.left=ox+"px";b.style.top=oy+"px";document.body.appendChild(b);holdMenu.push(b)});
  requestAnimationFrame(()=>{Object.keys(holdTargets).forEach(id=>{const b=holdMenu.find(q=>q.dataset.choice===id),p=holdTargets[id];if(b){b.style.left=p.x+"px";b.style.top=p.y+"px"}});updateHoldMenu(x,y);setTimeout(()=>holdMenu.forEach(b=>b.classList.remove("opening")),420)});
 };
 $("#ad")?.addEventListener("pointerdown",e=>{if(e.button!==0)return;holdPointer=e.pointerId;holdStartX=e.clientX;holdStartY=e.clientY;holdMoved=false;clearTimeout(addHoldTimer);addHoldTimer=setTimeout(()=>showHoldMenu(e.clientX,e.clientY),320)},{passive:true});
 document.addEventListener("pointermove",e=>{if(holdPointer!==e.pointerId)return;if(holdMenu.length){e.preventDefault();updateHoldMenu(e.clientX,e.clientY);return}if(Math.hypot(e.clientX-holdStartX,e.clientY-holdStartY)>14){clearTimeout(addHoldTimer);holdPointer=null}},{passive:false});
 document.addEventListener("pointerup",e=>{if(holdPointer!==e.pointerId)return;clearTimeout(addHoldTimer);if(holdMenu.length){let chosen=null;if(holdMoved){let best=Infinity;Object.keys(holdTargets).forEach(id=>{const p=holdTargets[id],d=Math.hypot(e.clientX-p.x,e.clientY-p.y);if(d<best){best=d;chosen=id}})}closeHoldMenu();if(chosen==="settings")showSwipeSettings();else if(chosen==="organize"&&activeNavigationPage()==="table")enterOrg();else if(chosen==="add-event"&&activeNavigationPage()==="cal")openEventSheet();else if(chosen==="home")goSwipeHome();if(!e.target.closest("#ad"))addHoldConsumed=false}holdPointer=null},{passive:true});
 document.addEventListener("pointercancel",e=>{if(holdPointer!==e.pointerId)return;clearTimeout(addHoldTimer);closeHoldMenu();addHoldConsumed=false;holdPointer=null},{passive:true});

// Fixed page navigation: recognize horizontal gestures from every part of the Bottom Bar.
function attachSwipeGesture(target){
 if(!target)return;
 // Capture phase is required because child controls (such as the Info button) stop bubbling.
 target.addEventListener("pointerdown",e=>{
  if(e.button!==0||e.target.closest(".obar"))return;
  swipePointer=e.pointerId;swipeStartX=e.clientX;swipeStartY=e.clientY;swipeGestureConsumed=false;
 },{capture:true,passive:true});
 // Listen for release at document level so a swipe can finish outside the fixed bar.
 document.addEventListener("pointerup",e=>{
  if(swipePointer!==e.pointerId)return;
  if(holdMenu.length){swipePointer=null;return}
  const dx=e.clientX-swipeStartX,dy=e.clientY-swipeStartY;swipePointer=null;
  if(Math.abs(dx)>=28&&Math.abs(dx)>Math.abs(dy)*1.15){clearTimeout(addHoldTimer);holdPointer=null;swipeGestureConsumed=true;swipeNavigate(dx);setTimeout(()=>{swipeGestureConsumed=false},450);}
 },{passive:true});
 document.addEventListener("pointercancel",e=>{if(swipePointer===e.pointerId)swipePointer=null},{passive:true});
}
attachSwipeGesture(document.querySelector(".bar"));

const dashInfoRoot=$("#dash");
if(dashInfoRoot){
 dashInfoRoot.addEventListener("click",e=>{
  const button=e.target.closest("[data-dash-info]");
  if(!button)return;
  e.preventDefault();e.stopPropagation();
  const card=button.closest(".fc"),popup=card?.querySelector(".dash-card-info-popup");
  if(!popup)return;
  const open=popup.hidden;
  dashInfoRoot.querySelectorAll(".dash-card-info-popup").forEach(item=>item.hidden=true);
  dashInfoRoot.querySelectorAll("[data-dash-info]").forEach(item=>item.setAttribute("aria-expanded","false"));
  popup.hidden=!open;
  button.setAttribute("aria-expanded",String(open));
 });
 document.addEventListener("click",e=>{
  if(e.target.closest("#dash .fc"))return;
  dashInfoRoot.querySelectorAll(".dash-card-info-popup").forEach(item=>item.hidden=true);
  dashInfoRoot.querySelectorAll("[data-dash-info]").forEach(item=>item.setAttribute("aria-expanded","false"));
 });
 document.addEventListener("keydown",e=>{
  if(e.key!=="Escape")return;
  dashInfoRoot.querySelectorAll(".dash-card-info-popup").forEach(item=>item.hidden=true);
  dashInfoRoot.querySelectorAll("[data-dash-info]").forEach(item=>item.setAttribute("aria-expanded","false"));
 });
}
const barInfoButton=document.querySelector("[data-bar-info]");
const barInfoPopup=document.querySelector("#barInfoPopup");
if(barInfoButton&&barInfoPopup){
 const closeBarInfo=()=>{barInfoPopup.hidden=true;barInfoButton.setAttribute("aria-expanded","false")};
 barInfoButton.addEventListener("pointerdown",e=>e.stopPropagation());
 barInfoButton.addEventListener("click",e=>{
  e.preventDefault();e.stopPropagation();
  const open=barInfoPopup.hidden;
  barInfoPopup.hidden=!open;
  barInfoButton.setAttribute("aria-expanded",String(open));
 });
 document.addEventListener("click",e=>{if(!e.target.closest("[data-bar-info],#barInfoPopup"))closeBarInfo()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!barInfoPopup.hidden)closeBarInfo()});
}

// Swipe Indicator uses the shared color picker and Copy/Paste action router.
// Central action router: keep action order explicit to avoid double handling.
  document.addEventListener("click",e=>{
  if(addHoldConsumed){addHoldConsumed=false;return}
 const t=e.target.closest("[data-tick-sound-preview],[data-tick-sound],[data-sound-toggle],[data-app-enable],[data-app-disable],[data-special-copy],[data-special-paste],[data-special-reset],[data-theme-toggle],[data-theme-cancel],[data-theme-undo],[data-theme-redo],[data-app-toggle],[data-milestone-follow-category],[data-layer-toggle],[data-inline-setting],[data-start-day],[data-t],[data-tick-animation],[data-event-repeat],[data-event-category-pick],[data-event-category-delete-pick],#eventAddButton,#eventCategoryButton,#eventCategoryAddToggle,#eventCategoryAddSave,#eventCategoryAddCancel,#eventCategoryCancel,#eventCategoryConfirm,#eventSave,#eventCancel,[data-event-category-delete-cancel],[data-event-category-delete-next],[data-event-category-delete-no],[data-event-category-delete-yes],[data-event-settings],[data-event-edit],[data-event-delete],[data-event-delete-no],[data-event-delete-yes],[data-edit],[data-dr],[data-dsort],[data-dh],[data-szc],[data-szp],[data-stat],[data-hs],[data-bs],#stx,[data-ap],[data-ocp],[data-ops],#tsv,#tcl,#tcn,[data-org],#ocn,[data-sw],[data-f],[data-cp],[data-ps],[data-pkcopy],[data-pkpaste],[data-au],[data-cd],[data-crename-save],[data-crename-cancel],[data-cat-delete],[data-cat-delete-cancel],[data-cat-delete-confirm],[data-ac],[data-cc],[data-nc],[data-lang],[data-ts],[data-go],[data-bk],[data-ssa],[data-ssx],[data-sb],[data-sa],[data-hcards],[data-fc],[data-efc],[data-fcopy],[data-fpaste],[data-freset],[data-creset],[data-oreset],[data-szreset],[data-tkcolorreset],[data-tksizereset],[data-tpf],[data-bu],[data-tnew],[data-theme-add-toggle],[data-theme-add-cancel],[data-tconfirm-yes],[data-tconfirm-no],[data-cat-toggle],[data-cat-action],[data-cat-delete-no],[data-cat-delete-yes],[data-cat-add-save],[data-cat-add-cancel],[data-cat-rename],[data-cat-edit-save],[data-cat-edit-cancel],[data-cat-edit-delete],[data-cat-prompt-save],[data-cat-prompt-cancel],[data-cat-select],[data-cat-action],[data-cat-delete-no],[data-cat-delete-yes],[data-cat-delete-cancel],[data-cat-delete-confirm],[data-theme-action],[data-pkundo],[data-pkredo],[data-sundo],[data-sredo],[data-tselect],.setting-mini-label,[data-tunselect],[data-tload],[data-tover],[data-trename],[data-trename-save],[data-trename-cancel],[data-tdelete],[data-tmode],[data-tpick],[data-tcancelselect],[data-tproceed],[data-tno],[data-tyes],[data-assign-cat],[data-cat-add-toggle],#shCancel,#deleteWarningNo,#deleteWarningYes,[data-reset-cancel],[data-reset-next],[data-reset-no],[data-reset-yes],[data-clear-yes],[data-clear-backup],[data-clear-cancel],[data-clear-proceed],#clearAllData,#catPromptAdd,#catPromptAddCancel,#catPromptSave,#catPromptCancel,#sdl,#osv,#ocl,#ncb,#ncc,#pv,#nx,#rs,#sv,#dl,.bk");
 if(!t)return;if(t.classList.contains("setting-mini-label")){const opener=t.closest(".setting-mini")?.querySelector(".setting-open");if(opener){opener.click();return}}if(orgOn&&t.id!=="ocn"&&t.id!=="osv")return;const d=t.dataset;
 if(t.classList.contains("setting-copy")&&(d.cp!==undefined||d.ps!==undefined||d.szc!==undefined||d.szp!==undefined||d.ocp!==undefined||d.ops!==undefined||d.fcopy!==undefined||d.fpaste!==undefined||d.pkcopy!==undefined||d.pkpaste!==undefined||d.specialCopy!==undefined||d.specialPaste!==undefined||d.specialReset!==undefined)){document.querySelectorAll(".setting-copy.is-selected-action").forEach(b=>b.classList.remove("is-selected-action"));t.classList.add("is-selected-action")}
  if(d.soundToggle!==undefined){S.ui=S.ui||{};S.ui.soundMuted=S.ui.soundMuted!==true;save();barUI();return}
 if(t.id==="eventAddButton"){openEventSheet();return}
 if(d.eventSettings){eventSettingsOpenId=eventSettingsOpenId===d.eventSettings?null:d.eventSettings;eventDeleteConfirmId=null;renderCal();return}
 if(d.eventEdit){const event=(S.events||[]).find(e=>e.id===d.eventEdit);if(event)openEventSheet(event);return}
 if(d.eventDelete){eventDeleteConfirmId=d.eventDelete;eventSettingsOpenId=d.eventDelete;renderCal();return}
 if(d.eventDeleteNo){eventDeleteConfirmId=null;renderCal();return}
 if(d.eventDeleteYes){S.events=(S.events||[]).filter(e=>e.id!==d.eventDeleteYes);eventDeleteConfirmId=null;eventSettingsOpenId=null;save();renderCal();return}
 if(t.id==="eventCategoryButton"){openEventCategoryPrompt();return}
 if(t.id==="eventCancel"){editingEventId=null;eventSettingsOpenId=null;eventDeleteConfirmId=null;$("#eventSheet").hidden=true;renderCal();return}
 if(t.id==="eventSave"){saveUserEvent();return}
 if(d.eventRepeat){eventDraftRepeat=d.eventRepeat;document.querySelectorAll("[data-event-repeat]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.eventRepeat===d.eventRepeat)));return}
 if(d.eventCategoryPick){eventDraftCategory=d.eventCategoryPick;updateEventCategoryButton();renderEventCategoryChoices();return}
 if(t.id==="eventCategoryAddToggle"){const open=$("#eventCategoryAddSub").hidden;$("#eventCategoryAddSub").hidden=!open;t.setAttribute("aria-expanded",String(open));if(open)$("#eventCategoryNewName").focus();return}
 if(t.id==="eventCategoryAddSave"){addEventCategory();return}
 if(t.id==="eventCategoryAddCancel"){$("#eventCategoryNewName").value="";$("#eventCategoryAddSub").hidden=true;$("#eventCategoryAddToggle").setAttribute("aria-expanded","false");return}
 if(t.id==="eventCategoryCancel"){$("#eventCategoryPrompt").hidden=true;return}
 if(t.id==="eventCategoryConfirm"){updateEventCategoryButton();$("#eventCategoryPrompt").hidden=true;return}
 if(d.eventCategoryDeletePick){if(eventCategoryDeleteSelection.has(d.eventCategoryDeletePick))eventCategoryDeleteSelection.delete(d.eventCategoryDeletePick);else eventCategoryDeleteSelection.add(d.eventCategoryDeletePick);renderSet();return}
 if(t.hasAttribute("data-event-category-delete-cancel")){eventCategoryDeleteSelection.clear();eventCategoryDeleteConfirm=false;setStack.pop();renderSet();return}
 if(t.hasAttribute("data-event-category-delete-next")){if(eventCategoryDeleteSelection.size){eventCategoryDeleteConfirm=true;renderSet()}return}
 if(t.hasAttribute("data-event-category-delete-no")){eventCategoryDeleteConfirm=false;renderSet();return}
 if(t.hasAttribute("data-event-category-delete-yes")){setStack.pop();deleteSelectedEventCategories();return}
 if(d.milestoneFollowCategory!==undefined){S.ui=S.ui||{};S.ui.milestoneFollowCategory=S.ui.milestoneFollowCategory===false;save();renderSet();if(pgN==="milestone")renderMilestone();return}
 if(d.layerToggle!==undefined){categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;categoryDeleteConfirmId=null;themeSelectedId=null;themeActionMode=null;themePendingAction=null;const row=t.closest(".setting-list-row.has-subsettings");if(!row)return;const open=!row.classList.contains("is-expanded");if(open){document.querySelectorAll("#ss #sb .setting-list-row.has-subsettings.is-expanded").forEach(other=>{if(other!==row){other.classList.remove("is-expanded");const name=other.querySelector(".setting-layer-toggle");if(name)name.setAttribute("aria-expanded","false");other.querySelector(".setting-inline-panel")?.remove();}});if(pkK!==null){pk.remove();pkK=null;}document.querySelectorAll("#ss #sb .setting-inline-panel").forEach(panel=>panel.remove());expandedSettingRow=row.id;activeInlineSetting=null;row.classList.add("is-expanded");t.setAttribute("aria-expanded","true");}else{expandedSettingRow=null;activeInlineSetting=null;row.classList.remove("is-expanded");t.setAttribute("aria-expanded","false");row.querySelector(".setting-inline-panel")?.remove();if(pkK===row.id.replace(/^r-/,"")||(row.id==="r-actionSymbol"&&["actionDark","actionLight"].includes(pkK))){pk.remove();pkK=null;}}return}
 if(d.startDay){S.ui=S.ui||{};S.ui.startDay=d.startDay;save();renderSet();renderCal();return}
 if(d.themeUndo!==undefined){themeMoveHistory(+d.themeUndo,-1);return}
  if(d.themeRedo!==undefined){themeMoveHistory(+d.themeRedo,1);return}
  if(d.themeToggle!==undefined){const i=+d.themeToggle;themeOpenRole=themeOpenRole===i?null:i;if(themeOpenRole!==null){themeDraftHistory[i]=[themeDraft[i]||"#808080"];themeDraftHistoryIndex[i]=0;}renderSet();return}
 if(d.themeCancel!==undefined){themeDraft=THEME_ROLE_DEFS.map(()=> "");saveThemeDraft();themeOpenRole=null;setStack.pop();renderSet();return}
 if(d.assignCat){pendingCatId=d.assignCat;categoryPromptDraft=null;if(pkK!==null){pk.remove();pkK=null;}renderCategoryChoices();return}
 if(d.catAddToggle){categoryPromptDraft={id:"new",n:"",col:CATCOL[S.cats.length%CATCOL.length],subs:[]};renderCategoryChoices();openPk("cat_prompt");$("#catPromptInput")?.focus();return}
 if(d.catPromptSave){addPromptCategory();return}
 if(d.catPromptCancel){categoryPromptDraft=null;if(pkK!==null){pk.remove();pkK=null;}renderCategoryChoices();return}
 if(t.id==="catPromptSave"){saveCategoryPrompt();return}
 if(t.id==="catPromptCancel"){categoryPromptDraft=null;if(pkK!==null){pk.remove();pkK=null;}$("#catPrompt").hidden=true;return}
 if(d.specialCopy){clipSpecial[d.specialCopy]=settingValue("tk",d.specialCopy);document.querySelectorAll(`[data-special-paste="${d.specialCopy}"]`).forEach(b=>b.disabled=clipSpecial[d.specialCopy]==null);return}
  if(d.specialPaste){const area=d.specialPaste,value=clipSpecial[area];if(value==null)return;const before=settingValue("tk",area);applySettingHistoryValue("tk",area,value);settingHistoryRecord("tk",area,before);applyUI();save();render();renderSet();return}
  if(d.specialReset){resetSettingToOriginal("tk",d.specialReset);return}
  if(d.t){const a=S.logs[d.k]||[],i=a.indexOf(d.t);i<0?a.push(d.t):a.splice(i,1);S.logs[d.k]=a;
  t.setAttribute("aria-pressed",i<0);t.textContent=i<0?"•":"";wiggleTick(t);if(i<0){playTickBurst(t);playTickSound((S.ui&&S.ui.tickSound)||"pixel")}save();renderStats();return}
 if(d.tickSoundPreview){playTickSound(d.tickSoundPreview);return}
 if(d.tickSound){S.ui=S.ui||{};const before=settingValue("tk","sound");S.ui.tickSound=["pixel","soft","coin"].includes(d.tickSound)?d.tickSound:"pixel";settingHistoryRecord("tk","sound",before);save();renderSet();return}
 if(d.tickAnimation){S.ui=S.ui||{};const before=settingValue("tk","animation");S.ui.tickAnimation=d.tickAnimation;settingHistoryRecord("tk","animation",before);save();renderSet();return}
 if(d.ts){const before=settingValue("tk","shape");S.ui.tick=d.ts;settingHistoryRecord("tk","shape",before);applyUI();save();document.querySelectorAll("[data-ts]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.ts===d.ts));return}
 if(d.catToggle){categoryExpandedId=categoryExpandedId===d.catToggle?null:d.catToggle;categoryActiveSetting=null;categoryEditOriginal=null;categoryDeleteConfirmStep=0;if(pkK!==null){pk.remove();pkK=null;}renderSet();return}
 if(d.catSelect){if(categoryEditOriginal){const old=S.cats.find(x=>x.id===categoryEditOriginal.id);if(old){old.n=categoryEditOriginal.n;old.col=categoryEditOriginal.col}}categoryExpandedId=categoryExpandedId===d.catSelect?null:d.catSelect;categoryActiveSetting=null;categoryEditOriginal=null;categoryDeleteConfirmStep=0;if(pkK!==null){pk.remove();pkK=null;}render();renderSet();return}
 if(d.catAction){restoreCategoryDraft();const id=d.catId,category=S.cats.find(x=>x.id===id);if(!category)return;categoryExpandedId=id;categoryActiveSetting=d.catAction;categoryDeleteConfirmStep=d.catAction==="delete"?1:0;categoryEditOriginal={id:category.id,n:category.n,col:category.col};if(pkK!==null){pk.remove();pkK=null;}renderSet();if(d.catAction==="color")openPk("cat_"+id);if(d.catAction==="rename")$("#categoryRenameName")?.focus();return}
 if(d.catEditSave){const category=S.cats.find(x=>x.id===d.catEditSave);if(!category)return;if(categoryActiveSetting==="color"){categoryEditOriginal=null;categoryExpandedId=d.catEditSave;categoryActiveSetting=null;categoryDeleteConfirmStep=0;if(pkK!==null){pk.remove();pkK=null;}save();render();renderSet();return}const input=$("#categoryRenameName"),name=input&&input.value.trim();if(!name){input?.focus();return}category.n=name.slice(0,30);categoryEditOriginal=null;categoryExpandedId=d.catEditSave;categoryActiveSetting=null;categoryDeleteConfirmStep=0;if(pkK!==null){pk.remove();pkK=null;}save();render();renderSet();return}
 if(d.catEditCancel){const category=S.cats.find(x=>x.id===d.catEditCancel);if(category&&categoryEditOriginal){category.n=categoryEditOriginal.n;category.col=categoryEditOriginal.col}categoryEditOriginal=null;categoryExpandedId=d.catEditCancel;categoryActiveSetting=null;categoryDeleteConfirmStep=0;if(pkK!==null){pk.remove();pkK=null;}render();renderSet();return}
 if(d.catDeleteNo||d.catDeleteCancel){categoryEditOriginal=null;categoryActiveSetting=null;categoryDeleteConfirmStep=0;renderSet();return}
 if(d.catDeleteYes){categoryDeleteConfirmStep=2;renderSet();return}
 if(d.catDeleteConfirm){const id=d.catDeleteConfirm;S.cats=S.cats.filter(x=>x.id!==id);categoryEditOriginal=null;categoryExpandedId=null;categoryActiveSetting=null;categoryDeleteConfirmStep=0;save();render();renderSet();return}
  if(d.ac){restoreCategoryDraft();categoryAddOpen=!categoryAddOpen;categoryExpandedId=null;categoryActiveSetting=null;themeSelectedId=null;themeActionMode=null;themePendingAction=null;renderSet();if(categoryAddOpen)$("#categorySettingsNewName")?.focus();return}
  if(d.catAddSave){const input=$("#categorySettingsNewName"),name=input&&input.value.trim();if(!name){input?.focus();return}const c={id:uid(),n:name.slice(0,30),col:CATCOL[S.cats.length%CATCOL.length]};S.cats.push(c);categoryAddOpen=false;save();render();renderSet();return}
  if(d.catAddCancel){categoryAddOpen=false;renderSet();return}
  
  if(d.catDelete){const box=pk.querySelector(".category-delete-confirm");if(box){box.hidden=false;const trigger=pk.querySelector("[data-cat-delete]");if(trigger)trigger.hidden=true;}return}
  if(d.catDeleteCancel){const box=pk.querySelector(".category-delete-confirm");if(box)box.hidden=true;const trigger=pk.querySelector("[data-cat-delete]");if(trigger)trigger.hidden=false;return}
  if(d.catDeleteConfirm){const id=d.catDeleteConfirm,category=S.cats.find(x=>x.id===id);if(!category)return;S.cats=S.cats.filter(x=>x.id!==id);setStack=setStack.filter(x=>x!=="cat:"+id+":color");pk.remove();pkK=null;save();render();renderSet();return}
 if(d.inlineSetting){categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;categoryDeleteConfirmId=null;themeSelectedId=null;themeActionMode=null;themePendingAction=null;const row=t.closest(".setting-list-row.has-subsettings");if(!row)return;expandedSettingRow=row.id;const next=d.inlineSetting;activeInlineSetting=activeInlineSetting===next?null:next;row.querySelectorAll(".setting-open").forEach(b=>b.classList.toggle("is-selected",b.dataset.inlineSetting===next&&activeInlineSetting===next));if(pkK!==null){pk.remove();pkK=null;}renderSet();return}
 if(d.go){restoreCategoryDraft();expandedSettingRow=null;activeInlineSetting=null;categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;categoryDeleteConfirmId=null;themeSelectedId=null;themeActionMode=null;themePendingAction=null;if(pkK!==null){pk.remove();pkK=null;}setStack.push(d.go);renderSet();$("#ss .sheet").scrollTop=0;return}
 if(d.bk){restoreCategoryDraft();expandedSettingRow=null;activeInlineSetting=null;categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;categoryDeleteConfirmId=null;themeSelectedId=null;themeActionMode=null;themePendingAction=null;setStack.pop();renderSet();return}
 if(d.ssa){const c=S.cats.find(x=>x.id===d.ssa);if(c){c.subs=c.subs||[];c.subs.push({id:uid(),s:Math.max(20,100-20*(c.subs.length+1))});save();render();renderSet()}return}
 if(d.ssx){const q=d.ssx.split(":"),c=S.cats.find(x=>x.id===q[0]);if(c){c.subs=(c.subs||[]).filter(x=>x.id!==q[1]);save();render();renderSet()}return}
 if(d.edit)return openSheet(d.edit);
 if(d.sw){const row=t.closest(".setting-list-row.has-subsettings");if(row){expandedSettingRow=row.id;row.querySelector(".setting-inline-panel")?.remove();}openPk(d.sw);if(row){activeInlineSetting=["actionDark","actionLight"].includes(d.sw)?"actionSymbol:"+d.sw:row.id.replace(/^r-/,"")+":color";row.querySelectorAll(".setting-open").forEach(b=>{b.classList.toggle("is-selected",b===t);b.closest(".setting-contrast-row")?.classList.toggle("is-selected",b===t)});}return;}
 if(d.cc){sCat=sCat===d.cc?null:d.cc;sSub=null;catChips();subUI();return}
 if(d.sb!==undefined){sSub=d.sb||null;subUI();return}
 if(d.sa){const c=S.cats.find(x=>x.id===sCat);if(c){c.subs=c.subs||[];const n={id:uid(),s:Math.max(20,100-20*(c.subs.length+1))};c.subs.push(n);sSub=n.id;save();render();subUI()}return}
 if(t.id==="sdl"){const c=S.cats.find(x=>x.id===sCat);if(c){c.subs=(c.subs||[]).filter(x=>x.id!==sSub);sSub=null;save();render();subUI()}return}
 if(d.themeAddToggle){themeAddOpen=!themeAddOpen;themeSelectedId=null;themeActionMode=null;themePendingAction=null;themeRenameId=null;categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;categoryDeleteConfirmId=null;expandedSettingRow=null;activeInlineSetting=null;renderSet();if(themeAddOpen)$("#themeName")?.focus();return}
 if(d.themeAddCancel){themeAddOpen=false;renderSet();return}
 if(d.tselect){themeSelectedId=themeSelectedId===d.tselect?null:d.tselect;themeRenameId=null;themeActionMode=null;themePendingAction=null;categoryExpandedId=null;categoryActiveSetting=null;categoryAddOpen=false;expandedSettingRow=null;activeInlineSetting=null;if(pkK!==null){pk.remove();pkK=null;}renderSet();return}
  if(d.themeAction){const id=d.themeId,type=d.themeAction;themeActionMode=themeActionMode===type?null:type;themePendingAction=null;if(type==="rename"){themeRenameId=id}else{themeRenameId=null;if(["apply","overwrite","delete"].includes(type))themePendingAction={type,id}}renderSet();if(type==="rename"){$("#themeRenameName")?.focus();$("#themeRenameName")?.select()}return}
 if(d.tunselect){themeSelectedId=null;renderSet();return}if(d.tdelete){selectedThemeDeletes.clear();selectedThemeDeletes.add(d.tdelete);themeDeleteMode=false;themeDeleteConfirm=true;renderSet();return}
 if(d.tmode){themeDeleteMode=true;themeAddOpen=false;themeDeleteConfirm=false;selectedThemeDeletes.clear();renderSet();return}
 if(d.tpick){if(t.checked)selectedThemeDeletes.add(d.tpick);else selectedThemeDeletes.delete(d.tpick);renderSet();return}
 if(d.tcancelselect){themeDeleteMode=false;themeDeleteConfirm=false;selectedThemeDeletes.clear();renderSet();return}
 if(d.tproceed){if(selectedThemeDeletes.size){themeDeleteConfirm=true;renderSet()}return}
 if(d.tno){themeDeleteConfirm=false;renderSet();return}
 if(d.tyes){if(!themeDeleteConfirm||!selectedThemeDeletes.size)return;const ids=new Set(selectedThemeDeletes);writeThemes(readThemes().filter(x=>!ids.has(x.id)));selectedThemeDeletes.clear();themeDeleteMode=false;themeDeleteConfirm=false;renderSet();return}
  if(d.tconfirmYes){const pending=themePendingAction;if(!pending)return;themePendingAction=null;if(pending.type==="apply"){const theme=allThemes().find(x=>x.id===pending.id);if(theme){applyTheme(theme);themeSelectedId=null;themeActionMode=null}}else if(pending.type==="overwrite")overwriteTheme(pending.id);else if(pending.type==="delete"){writeThemes(readThemes().filter(x=>x.id!==pending.id));themeSelectedId=null;themeActionMode=null;}renderSet();return}
  if(d.tconfirmNo){themePendingAction=null;renderSet();return}
 if(d.tnew){saveThemeAsNew();return}
 if(d.tload){themePendingAction={type:"apply",id:d.tload};renderSet();return}
 if(d.tover){themePendingAction={type:"overwrite",id:d.tover};renderSet();return}
  if(d.trename){themeRenameId=d.trename;themeSelectedId=d.trename;renderSet();$("#themeRenameName")?.focus();$("#themeRenameName")?.select();return}
  if(d.trenameSave){saveRenamedTheme(d.trenameSave);return}
  if(d.trenameCancel){themeRenameId=null;themeActionMode=null;renderSet();return}
 if(d.bu==="export"){exportBackup();return}
 if(d.bu==="import"){$("#backupFile").click();return}
 if(d.stat){cyc[d.stat]=(cyc[d.stat]||0)+1;renderStats();return}
 if(d.appEnable!==undefined||d.appDisable!==undefined){S.ui.appEnabled=d.appEnable===undefined?false:true;save();applyUI();renderSet();return}
 if(d.hs){if(S.ui.hcards===false)return;const q=d.hs.split(":"),i=+q[0],id=q[1],hc=S.ui.hc,j=hc.indexOf(id);if(j>=0)hc[j]=hc[i];hc[i]=id;save();renderStats();renderSet();return}
 if(t.id==="stx"){$("#stt").hidden=true;return}
 if(d.hcards){S.ui.hcards=S.ui.hcards===false;save();renderStats();renderSet();return}
 if(d.bs){const q=d.bs.split(":"),k=q[0],n=+q[1],hl=S.ui.hl,o=BOXK.find(x=>x!==k&&hl[x]===n);if(o)hl[o]=hl[k];hl[k]=n;save();renderStats();renderSet();return}
 if(d.ap){tsAp=d.ap;syncAp();return}
 if(t.id==="tsv")return saveTime();
 if(t.id==="tcl")return clearTime();
 if(t.id==="tcn"){$("#tsh").hidden=true;return}
 if(t.id==="osv")return saveOrg();
 if(t.id==="ocn")return cancelOrg();
 if(d.nc){$("#ncw").hidden=false;$("#nci").focus();return}if(t.id==="ncc"){$("#ncw").hidden=true;$("#nci").value="";return}
 if(d.lang){languagePending=d.lang===S.lang?null:d.lang;renderSet();return}
 if(d.langCancel){languagePending=null;renderSet();return}
 if(d.langApply){if(languagePending){S.lang=languagePending;languagePending=null;save();render();renderSet()}return}
 if(t.id==="ncb")return addCat();
 if(d.ac){S.cats.push({id:uid(),n:L().nc,col:CATCOL[S.cats.length%CATCOL.length]});save();render();renderSet();return}
 if(d.cd){if(t.dataset.arm){S.cats=S.cats.filter(c=>c.id!==d.cd);setStack=setStack.filter(x=>x!=="cat:"+d.cd);save();render();renderSet();return}t.dataset.arm=1;t.textContent=L().dc;return}
 if(d.tkcolorreset){S.ui.col=S.ui.col||{};delete S.ui.col.tk;const sw=$("#r-tk .swb");if(sw)sw.style.background=tkbg();if(pkK==="tk"){[H,Sv,V]=x2h(tk0());pkUI()}applyUI();save();return}
 if(d.tksizereset){S.ui.sz=S.ui.sz||{};delete S.ui.sz.tk;const input=$("#r-tk [data-z=tk]");if(input){input.value=26;input.nextElementSibling.textContent="26px"}applyUI();save();return}
 if(d.au){delete S.ui.col.tk;$("#r-tk .swb").style.background=tkbg();if(pkK==="tk"){syncPickerColor(tk0());pkUI()}applyUI();save();return}
 if(d.szc){const e=EL.find(x=>x[0]===d.szc);if(d.szc!=="ln"&&d.szc!=="placeholderText"&&(!e||!Number.isFinite(e[2])))return;clipS=d.szc==="ln"?(S.ui.ln??1):(S.ui.sz[d.szc]??(d.szc==="placeholderText"?14:e[2]));document.querySelectorAll("[data-szp]").forEach(b=>{b.disabled=false;const v=b.querySelector(".szv");if(v)v.textContent=clipS+"px"});return}
 if(d.szp){if(clipS==null)return;const e=EL.find(x=>x[0]===d.szp);if(d.szp!=="ln"&&d.szp!=="placeholderText"&&d.szp!=="selectedItem"&&(!e||!Number.isFinite(e[3])||!Number.isFinite(e[4])))return;const v=d.szp==="ln"?Math.max(.5,Math.min(4,clipS)):(d.szp==="placeholderText"||d.szp==="selectedItem")?Math.max(8,Math.min(d.szp==="selectedItem"?32:24,clipS)):Math.max(e[3],Math.min(e[4],clipS));const input=document.querySelector('#sb [data-z="'+d.szp+'"]');if(d.szp==="ln")S.ui.ln=v;else S.ui.sz[d.szp]=v;if(input){input.value=v;const output=input.nextElementSibling;if(output)output.textContent=v+"px"}applyUI();save();return}
 if(d.szreset){resetSettingToOriginal(d.szreset,"size");return}
 if(d.ocp){clipO=d.ocp==="ln"?(S.ui.lo!=null?S.ui.lo:100):(S.ui.opacity[d.ocp]!=null?S.ui.opacity[d.ocp]:100);document.querySelectorAll("[data-ops]").forEach(b=>b.disabled=false);return}
if(d.ops){if(clipO==null)return;const k=d.ops,v=Math.max(0,Math.min(100,clipO));if(k==="ln")S.ui.lo=v;else{S.ui.opacity=S.ui.opacity||{};S.ui.opacity[k]=v}const input=k==="ln"?$("#sb [data-lo]"):document.querySelector('#sb [data-opacity="'+k+'"]');if(input){input.value=v;const output=input.nextElementSibling;if(output)output.textContent=v+"%"}applyUI();save();return}
if(d.sundo||d.sredo){const q=(d.sundo||d.sredo).split(":");moveSettingHistory(q[0],q[1],d.sundo?-1:1);return}
  if(d.pkundo){setPickerActionSelected(t);applyPickerHistory(pkHistoryIndex-1);return}
  if(d.pkredo){setPickerActionSelected(t);applyPickerHistory(pkHistoryIndex+1);return}
  if(d.pkcopy){setPickerActionSelected(t);const v=$("#pkCC").value.trim();if(/^#?[0-9a-fA-F]{6}$/.test(v)){clipC=v.startsWith("#")?v:"#"+v;pk.querySelector("[data-pkpaste]").disabled=false}return}
 if(d.pkpaste){setPickerActionSelected(t);if(!clipC)return;$("#pkCC").value=clipC;pk.querySelector("#pkCC").dispatchEvent(new Event("change",{bubbles:true}));return}
 if(d.cp){clipC=pickerBaseColor(d.cp);document.querySelectorAll("[data-ps]").forEach(b=>{b.disabled=false;const i=b.querySelector("i");if(i)i.style.background=clipC});if(pk.querySelector("[data-pkpaste]"))pk.querySelector("[data-pkpaste]").disabled=false;return}
 if(d.ps){if(!clipC)return;if(catOf(d.ps)){catOf(d.ps).col=clipC;render()}else S.ui.col[d.ps]=clipC;const sw=$("#r-"+d.ps+" .swb");if(sw)sw.style.background=clipC;const bubblePreview=$("#r-"+d.ps+" .bubble-color-preview");if(bubblePreview)bubblePreview.style.backgroundColor=clipC;if(pkK===d.ps){[H,Sv,V]=x2h(clipC);pkUI()}applyUI();save();return}
 if(d.tpf){S.ui.fonts=S.ui.fonts||{};S.ui.fonts.timePicker=d.tpf;applyUI();save();renderSet();return}
 if(d.freset){resetSettingToOriginal(d.freset,"font");if(["shd","sit","stx","sbt"].includes(d.freset)){const original=originalSettingValue("settings","font");if(original==null)delete S.ui.fonts.settings;else S.ui.fonts.settings=original}if(d.freset==="sit"){const original=originalSettingValue("stx","font");if(original==null)delete S.ui.fonts.stx;else S.ui.fonts.stx=original}applyUI();save();renderSet();return}
 if(d.creset){resetSettingToOriginal(d.creset,"color");return}
  if(d.oreset){resetSettingToOriginal(d.oreset,"opacity");return}
 if(d.fcopy){clipFont=S.ui.fonts[d.fcopy]||(["twd","tdd"].includes(d.fcopy)?(S.ui.fonts.wd||DEFAULT_FONT):DEFAULT_FONT);renderSet();return}
 if(d.fpaste){if(!clipFont)return;S.ui.fonts=S.ui.fonts||{};S.ui.fonts[d.fpaste]=clipFont;applyUI();save();renderSet();return}
 if(d.efc){const q=d.efc.split(":"),id=q.shift(),font=q.join(":");S.ui.fonts=S.ui.fonts||{};S.ui.fonts[id]=font;if(id==="sit")delete S.ui.fonts.stx;if(["shd","sit","stx","sbt"].includes(id))S.ui.fonts.settings=font;applyUI();save();renderSet();return}
 if(d.fc){const q=d.fc.split(":"),id=q.shift(),font=q.join(":");S.ui.fonts=S.ui.fonts||{};S.ui.fonts[id]=font;applyUI();save();renderSet();return}
 if(d.f){S.ui.font=d.f;applyUI();save();document.querySelectorAll("[data-f]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.f===d.f));return}
 if(t.id==="clearAllData"){clearDataConfirmStep=1;renderSet();return}
 if("clearYes" in d){clearDataConfirmStep=2;renderSet();return}
 if("clearBackup" in d){if(exportBackup()){clearDataConfirmStep=2;renderSet()}return}
 if("clearCancel" in d){clearDataConfirmStep=0;renderSet();return}
 if("clearProceed" in d){S.habits=[];S.logs={};S.journals={};S.tm={};S.cats=[];for(const c of (S.eventCategories||[])){const k="evc_"+c.id;for(const group of ["col","sz","fonts","opacity"])if(S.ui&&S.ui[group])delete S.ui[group][k]}S.events=[];S.eventCategories=[];eventCategoryDeleteSelection.clear();eventCategoryDeleteConfirm=false;activeJournalKey=null;activeJournalEditable=false;save();clearDataConfirmStep=0;resetConfirmStep=0;$("#journalPage").hidden=true;$("#journalConfirmBar").hidden=true;render();renderSet();return}
 if(t.id==="rs"){resetConfirmStep=1;renderSet();return}
  if("resetCancel" in d||"resetNo" in d){resetConfirmStep=0;renderSet();return}
  if("resetNext" in d){resetConfirmStep=2;renderSet();return}
  if("resetYes" in d){resetConfirmStep=0;applyTheme(originalTheme());return}
 if(t.id==="pv"||t.id==="nx"){cur=new Date(cur.getFullYear(),cur.getMonth()+(t.id==="pv"?-1:1),1);scr=true;render();return}
   if(d.dsort){dashSort=(dashSort+1)%4;renderDash();return}
 if(d.dr){dashRange=["30d","12w","12m"][((["30d","12w","12m"].indexOf(dashRange))+1)%3];renderDash();return}
 if(d.dh){dashHabit=dashHabit===d.dh?null:d.dh;renderDash();return}
 
 if(t.id==="dl")return ed?delHabit():closeSheet();if(t.id==="shCancel")return closeSheet();if(t.id==="deleteWarningNo"){ $("#deleteWarning").hidden=true;$("#dl").hidden=false;$("#shCancel").hidden=false;$("#sv").hidden=false;decorateActionIcons($("#sh"));return}if(t.id==="deleteWarningYes")return confirmDeleteHabit();
 if(t.classList.contains("bk")){if(t.closest("#eventCategoryPrompt")){$("#eventCategoryPrompt").hidden=true;return}if(t.closest("#eventSheet")){$("#eventSheet").hidden=true;return}closeSheet();$("#catPrompt").hidden=true;$("#ss").hidden=true;$("#tsh").hidden=true;$("#stt").hidden=true}});
document.addEventListener("click",e=>{const button=e.target.closest&&e.target.closest("#sv");if(!button)return;e.preventDefault();e.stopImmediatePropagation();saveSheet()},true);
$("#backupFile")?.addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)importBackup(f);e.target.value=""});
document.addEventListener("keydown",e=>{const layer=e.target.closest&&e.target.closest("[data-layer-toggle]");if(layer&&(e.key==="Enter"||e.key===" ")){e.preventDefault();layer.click();return}if(e.key==="Escape"&&!$("#eventCategoryPrompt").hidden){$("#eventCategoryPrompt").hidden=true;return}if(e.key==="Escape"&&!$("#eventSheet").hidden){$("#eventSheet").hidden=true;return}if(e.key==="Escape"&&!$("#catPrompt").hidden)$("#catPrompt").hidden=true;if(e.key==="Escape"&&!$("#sh").hidden)closeSheet();if(e.key==="Enter"&&e.target.id==="in")saveSheet();if(e.key==="Enter"&&e.target.id==="nci")addCat();if(e.key==="Enter"&&e.target.id==="catPromptInput")addPromptCategory()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden){render();scheduleStartupTableFit()}});
window.addEventListener("pageshow",scheduleStartupTableFit);
window.addEventListener("focus",scheduleStartupTableFit);

function decorateActionIcons(root=document){
 const rules=[
  ['[data-freset],[data-creset],[data-oreset],[data-szreset],[data-tkcolorreset],[data-tksizereset],[data-reset-next]','reset','Reset'],
  ['[data-cat-action="color"]','color','Color'],
  ['[data-theme-action="overwrite"]','overwrite','Overwrite'],
  ['[data-theme-action="rename"],[data-cat-action="rename"]','rename','Rename'],
  ['[data-theme-action="delete"],[data-cat-action="delete"],#dl,[data-tdelete]','delete','Delete'],
  ['[data-trename-save],[data-crename-save],[data-cat-add-save],[data-tnew]','save','Save'],
  ['[data-trename-cancel],[data-crename-cancel],[data-cat-add-cancel],[data-theme-add-cancel]','cancel','Cancel'],
  ['[data-cat-delete-no],[data-tconfirm-no],[data-tno],[data-reset-cancel],[data-clear-cancel]','cancel','Cancel'],
  ['[data-cat-delete-yes],[data-tconfirm-yes],[data-tyes],[data-clear-proceed]','save','Confirm'],
  ['[data-cp],[data-szc],[data-fcopy],[data-ocp],[data-pkcopy]','copy','Copy'],
  ['[data-ps],[data-szp],[data-fpaste],[data-ops],[data-pkpaste]','paste','Paste'],
  ['[data-pkundo],[data-theme-undo]','undo','Undo'],
  ['[data-pkredo],[data-theme-redo]','redo','Redo'],
  ['[data-sundo]','undo','Undo'],
  ['[data-sredo]','redo','Redo']
 ];
 const scan=el=>{
  if(!el)return;
  const groups=[];if(el.nodeType===1&&el.matches(".confirm-actions"))groups.push(el);if(el.querySelectorAll)groups.push(...el.querySelectorAll(".confirm-actions"));groups.forEach(group=>{const all=[...group.querySelectorAll(":scope > button")];all.forEach(btn=>{btn.classList.add("confirm-button");btn.classList.remove("confirm-slot-a","confirm-slot-b","confirm-slot-c")});const buttons=all.filter(btn=>!btn.hidden);if(group.matches(".habit-delete-confirm-actions")){group.querySelector("#deleteWarningNo")?.classList.add("confirm-slot-a");group.querySelector(".confirm-warning-icon")?.classList.add("confirm-slot-b");group.querySelector("#deleteWarningYes")?.classList.add("confirm-slot-c");return}if(group.parentElement?.id==="obar"){const cancel=buttons.find(btn=>/cancel|close|back|no/.test([btn.id,btn.getAttribute("aria-label"),btn.title,Object.keys(btn.dataset).join(" ")].join(" ").toLowerCase()))||buttons[0];const primary=buttons.find(btn=>btn!==cancel&&/save|proceed|continue|confirm|yes|apply|reset/.test([btn.id,btn.getAttribute("aria-label"),btn.title,Object.keys(btn.dataset).join(" ")].join(" ").toLowerCase()))||buttons.find(btn=>btn!==cancel);cancel?.classList.add("confirm-slot-a");primary?.classList.add("confirm-slot-c");return}if(group.matches(".confirm-time-picker")){group.querySelector("#tcn")?.classList.add("confirm-slot-a");group.querySelector("#tcl")?.classList.add("confirm-slot-b");group.querySelector("#tsv")?.classList.add("confirm-slot-c");return}if(group.matches(".editor-cancel-delete-save")){group.querySelector("#shCancel")?.classList.add("confirm-slot-a");if(group.closest("#sh")?.classList.contains("is-edit-habit"))group.querySelector("#dl")?.classList.add("confirm-slot-b");group.querySelector("#sv")?.classList.add("confirm-slot-c");return}const describe=btn=>[btn.id,btn.getAttribute("aria-label"),btn.title,Object.keys(btn.dataset).join(" "),btn.textContent].join(" ").toLowerCase();const cancel=buttons.find(btn=>/(cancel|close|back|\bno\b)/.test(describe(btn)))||buttons[0];const primary=buttons.find(btn=>btn!==cancel&&/(save|proceed|continue|confirm|\byes\b|apply|reset)/.test(describe(btn)))||buttons.find(btn=>btn!==cancel&&/(delete|remove|clear)/.test(describe(btn)))||buttons[buttons.length-1];const middle=buttons.filter(btn=>btn!==cancel&&btn!==primary);if(buttons.length===2){cancel?.classList.add("confirm-slot-a");primary?.classList.add("confirm-slot-c");let spacer=group.querySelector(":scope > .confirm-slot-b");if(!spacer){spacer=[...group.children].find(node=>node.tagName==="SPAN"&&!node.matches("button"))||document.createElement("span");spacer.classList.add("confirm-slot-b");spacer.setAttribute("aria-hidden","true");if(!spacer.parentElement)cancel?.after(spacer)}else spacer.classList.add("confirm-slot-b");if(group.closest(".reset-confirm-row,.habit-delete-warning,.cevent-delete-warning,.category-delete-warning")){spacer.classList.add("confirm-warning-icon");spacer.textContent="!";spacer.setAttribute("aria-label","Warning")}}else if(buttons.length>=3){cancel?.classList.add("confirm-slot-a");primary?.classList.add("confirm-slot-c");(middle[0]||buttons.find(btn=>btn!==cancel&&btn!==primary))?.classList.add("confirm-slot-b")}});
  const labelButton=btn=>{if(!btn)return;if(btn.classList.contains("confirm-button")&&!btn.querySelector(".traku-action-icon")){const label=(btn.textContent||btn.getAttribute("aria-label")||btn.id||"").trim();const low=label.toLowerCase();const icon=/(cancel|close|back)/.test(low)?"cancel":/no$/.test(low)?"no":/(save|done|apply)/.test(low)?"save":/(confirm|continue|ok)/.test(low)?"tick":/yes$/.test(low)?"yes":/(delete|remove|clear)/.test(low)?"delete":"tick";btn.innerHTML=iconMarkup(icon,label||icon);if(!btn.hasAttribute("aria-label"))btn.setAttribute("aria-label",label||icon)}if(btn.querySelector(".traku-action-icon")&&!btn.hasAttribute("aria-label")){const text=btn.querySelector(".traku-sr-only")?.textContent||"";btn.setAttribute("aria-label",text.replace(/^>/,"").replace(/<$/,""))}};
  if(el.nodeType===1&&el.matches("button"))labelButton(el);
  if(el.querySelectorAll)el.querySelectorAll("button").forEach(labelButton);
  for(const [selector,name,label] of rules){
   if(el.nodeType===1&&el.matches(selector))apply(el,name,label);
   el.querySelectorAll(selector).forEach(btn=>apply(btn,name,label));
  }
 };
 const apply=(btn,name,label)=>{
  if(btn.dataset.trakuIconReady==="1")return;
  const keep=[...btn.children].filter(child=>child.tagName==="I"||child.classList.contains("szv"));
  btn.innerHTML=iconMarkup(name,label);
  if(!btn.hasAttribute("aria-label"))btn.setAttribute("aria-label",label);
  keep.forEach(child=>btn.appendChild(child));
  btn.dataset.trakuIconReady="1";
 };
 scan(root);
}

decorateActionIcons();
new MutationObserver(records=>{records.forEach(record=>{decorateActionIcons(record.target);record.addedNodes.forEach(node=>{if(node.nodeType===1)decorateActionIcons(node)})});syncAllSettingHistoryButtons()}).observe(document.body,{childList:true,subtree:true});
try{render();window.__TRAKU_BOOT_COMPLETE__=true;scheduleStartupTableFit()}catch(error){const box=document.getElementById("trakuBootError");if(box){box.hidden=false;box.textContent="Traku startup error: "+String(error&&error.message||error)}throw error}
