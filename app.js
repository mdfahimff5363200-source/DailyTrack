const STORAGE_KEY = "dailytrack_transactions_v1";
const PREF_KEY = "dailytrack_preferences_v1";

const translations = {
  en: {
    subtitle:"Your money, in control", overview:"YOUR FINANCIAL OVERVIEW", addTransaction:"Add transaction",
    income:"Income", expense:"Expense", totalIncome:"Total income", totalExpense:"Total expense",
    quickAction:"QUICK ACTION", manageMoney:"Manage your money", addIncome:"Add income",
    recordMoneyIn:"Record money in", addExpense:"Add expense", recordMoneyOut:"Record money out",
    activity:"ACTIVITY", recentTransactions:"Recent transactions", search:"Search transactions...",
    allTypes:"All types", nothingYet:"Nothing here yet", startByAdding:"Start by adding your first income or expense.",
    insights:"INSIGHTS", spendingSnapshot:"Spending snapshot", spent:"spent", yourData:"YOUR DATA",
    backupTools:"Backup tools", exportBackup:"Export backup", restoreBackup:"Restore backup",
    printReport:"Print / Save PDF", offlineNote:"Private by design · Data stays on this device",
    transactionName:"Transaction name", amount:"Amount (BDT)", category:"Category", date:"Date",
    noteOptional:"Note (optional)", saveTransaction:"Save transaction", updated:"Updated just now",
    addIncomeTitle:"Add income", addExpenseTitle:"Add expense", saved:"Transaction saved",
    deleted:"Transaction deleted", imported:"Backup restored", exported:"Backup downloaded",
    noResults:"No matching transactions found.", confirmDelete:"Delete this transaction?",
    edit:"Edit", delete:"Delete", cancel:"Cancel", salary:"Salary", business:"Business",
    gift:"Gift", other:"Other", food:"Food", transport:"Transport", shopping:"Shopping",
    bills:"Bills", health:"Health", education:"Education", entertainment:"Entertainment",
    home:"Home", dateToday:"Today", greetingMorning:"Good morning", greetingAfternoon:"Good afternoon",
    greetingEvening:"Good evening", insightEmpty:"Add transactions to see your spending insights.",
    insightPositive:"Great! Your income is higher than your expenses.", insightNegative:"Your expenses are higher than your income. Review your spending.",
    insightNeutral:"Your income and expenses are currently balanced.", invalidAmount:"Enter a valid amount greater than zero.",
    required:"Please enter a transaction name and amount.", invalidBackup:"This backup file is not valid.",
    topCategories:"TOP CATEGORIES", catEmpty:"No expenses recorded yet."
  },
  bn: {
    subtitle:"আপনার টাকার হিসাব, আপনার নিয়ন্ত্রণে", overview:"আপনার আর্থিক অবস্থা", addTransaction:"লেনদেন যোগ করুন",
    income:"আয়", expense:"খরচ", totalIncome:"মোট আয়", totalExpense:"মোট খরচ",
    quickAction:"দ্রুত কাজ", manageMoney:"আপনার টাকার হিসাব রাখুন", addIncome:"আয় যোগ করুন",
    recordMoneyIn:"আয়ের তথ্য লিখুন", addExpense:"খরচ যোগ করুন", recordMoneyOut:"খরচের তথ্য লিখুন",
    activity:"লেনদেন", recentTransactions:"সাম্প্রতিক লেনদেন", search:"লেনদেন খুঁজুন...",
    allTypes:"সব ধরনের", nothingYet:"এখনো কিছু নেই", startByAdding:"প্রথম আয় বা খরচ যোগ করে শুরু করুন।",
    insights:"বিশ্লেষণ", spendingSnapshot:"খরচের চিত্র", spent:"খরচ", yourData:"আপনার ডেটা",
    backupTools:"ব্যাকআপ টুল", exportBackup:"ব্যাকআপ ডাউনলোড", restoreBackup:"ব্যাকআপ ফিরিয়ে আনুন",
    printReport:"প্রিন্ট / PDF সেভ", offlineNote:"আপনার গোপনীয়তা গুরুত্বপূর্ণ · ডেটা এই ডিভাইসেই থাকে",
    transactionName:"লেনদেনের নাম", amount:"পরিমাণ (টাকা)", category:"ক্যাটাগরি", date:"তারিখ",
    noteOptional:"নোট (ঐচ্ছিক)", saveTransaction:"লেনদেন সেভ করুন", updated:"এইমাত্র আপডেট হয়েছে",
    addIncomeTitle:"আয় যোগ করুন", addExpenseTitle:"খরচ যোগ করুন", saved:"লেনদেন সেভ হয়েছে",
    deleted:"লেনদেন মুছে ফেলা হয়েছে", imported:"ব্যাকআপ ফিরিয়ে আনা হয়েছে", exported:"ব্যাকআপ ডাউনলোড হয়েছে",
    noResults:"কোনো মিল পাওয়া যায়নি।", confirmDelete:"এই লেনদেনটি মুছে ফেলবেন?",
    edit:"এডিট", delete:"মুছুন", cancel:"বাতিল", salary:"বেতন", business:"ব্যবসা",
    gift:"উপহার", other:"অন্যান্য", food:"খাবার", transport:"যাতায়াত", shopping:"কেনাকাটা",
    bills:"বিল", health:"স্বাস্থ্য", education:"শিক্ষা", entertainment:"বিনোদন",
    home:"বাসা", dateToday:"আজ", greetingMorning:"শুভ সকাল", greetingAfternoon:"শুভ দুপুর",
    greetingEvening:"শুভ সন্ধ্যা", insightEmpty:"খরচের বিশ্লেষণ দেখতে লেনদেন যোগ করুন।",
    insightPositive:"দারুণ! আপনার আয় খরচের চেয়ে বেশি।", insightNegative:"আপনার খরচ আয়ের চেয়ে বেশি। খরচগুলো পর্যালোচনা করুন।",
    insightNeutral:"আপনার আয় ও খরচের পরিমাণ প্রায় সমান।", invalidAmount:"শূন্যের চেয়ে বড় সঠিক পরিমাণ লিখুন।",
    required:"লেনদেনের নাম ও পরিমাণ লিখুন।", invalidBackup:"ব্যাকআপ ফাইলটি সঠিক নয়।",
    topCategories:"প্রধান ক্যাটাগরি", catEmpty:"এখনো কোনো খরচ নেই।"
  }
};

const categories = {
  INCOME: ["Salary","Business","Gift","Other"],
  EXPENSE: ["Food","Transport","Shopping","Bills","Health","Education","Entertainment","Home","Other"]
};

let transactions = loadTransactions();
let preferences = loadPreferences();
let currentType = "INCOME";
let deferredInstallPrompt = null;
let toastTimer;

const $ = id => document.getElementById(id);
const money = value => "৳" + Number(value || 0).toLocaleString(preferences.language === "bn" ? "bn-BD" : "en-BD", {minimumFractionDigits:2, maximumFractionDigits:2});
const t = key => (translations[preferences.language] || translations.en)[key] || key;

function loadTransactions(){
  try { const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"); return Array.isArray(data) ? data : []; }
  catch(e){ return []; }
}
function loadPreferences(){
  try { return Object.assign({theme:"dark",language:"bn"}, JSON.parse(localStorage.getItem(PREF_KEY) || "{}")); }
  catch(e){ return {theme:"dark",language:"bn"}; }
}
function persist(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  localStorage.setItem(PREF_KEY, JSON.stringify(preferences));
}
function toast(message){
  const el = $("toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(()=>el.classList.remove("show"),2200);
}
function escapeHTML(value){
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function dateISO(){
  const d = new Date(); return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10);
}
function applyPreferences(){
  document.body.classList.toggle("light", preferences.theme === "light");
  $("themeBtn").textContent = preferences.theme === "dark" ? "☼" : "☾";
  $("languageBtn").textContent = preferences.language === "bn" ? "English" : "বাংলা";
  document.documentElement.lang = preferences.language;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key = el.getAttribute("data-i18n"); if(translations[preferences.language][key]) el.textContent = t(key);
  });
  document.querySelectorAll("[data-placeholder]").forEach(el=>el.placeholder=t(el.dataset.placeholder));
  $("brand-subtitle").textContent=t("subtitle");
  $("todayLabel").textContent=t("overview");
  $("balanceLabel").textContent=preferences.language==="bn" ? "মোট ব্যালেন্স" : "Total balance";
  $("balanceFoot").textContent=t("updated");
  $("dialogTitle").textContent=currentType==="INCOME"?t("addIncomeTitle"):t("addExpenseTitle");
  $("incomeTypeBtn").innerHTML="＋ "+t("income");
  $("expenseTypeBtn").innerHTML="− "+t("expense");
  $("dateText").textContent=new Intl.DateTimeFormat(preferences.language==="bn"?"bn-BD":"en-BD",{weekday:"long",year:"numeric",month:"long",day:"numeric"}).format(new Date());
  const hour=new Date().getHours();
  $("greeting").textContent=hour<12?t("greetingMorning"):hour<17?t("greetingAfternoon"):t("greetingEvening");
  updateCategoryOptions($("categoryInput").value);
}
function updateCategoryOptions(selected){
  const list=categories[currentType];
  $("categoryInput").innerHTML=list.map(c=>`<option value="${c}">${t(c.toLowerCase())}</option>`).join("");
  if(selected && list.includes(selected)) $("categoryInput").value=selected;
}
function setType(type){
  currentType=type;
  $("incomeTypeBtn").classList.toggle("active",type==="INCOME");
  $("expenseTypeBtn").classList.toggle("active",type==="EXPENSE");
  $("dialogTitle").textContent=type==="INCOME"?t("addIncomeTitle"):t("addExpenseTitle");
  updateCategoryOptions();
}
function openDialog(type="INCOME", item=null){
  setType(item ? item.type : type);
  $("transactionForm").reset();
  $("editId").value=item?item.id:"";
  $("titleInput").value=item?item.title:"";
  $("amountInput").value=item?item.amount:"";
  $("dateInput").value=item?item.date:dateISO();
  $("noteInput").value=item?item.note||"":"";
  updateCategoryOptions(item?item.category:"");
  $("formError").textContent="";
  $("dialogEyebrow").textContent=item?(preferences.language==="bn"?"লেনদেন পরিবর্তন":"EDIT TRANSACTION"):(preferences.language==="bn"?"নতুন লেনদেন":"NEW TRANSACTION");
  $("saveBtn").textContent=t("saveTransaction");
  $("transactionDialog").showModal();
}
function saveTransaction(event){
  event.preventDefault();
  const title=$("titleInput").value.trim();
  const amount=Number($("amountInput").value);
  if(!title || !Number.isFinite(amount)){ $("formError").textContent=t("required"); return; }
  if(amount<=0){ $("formError").textContent=t("invalidAmount"); return; }
  const id=$("editId").value;
  const item={id:id||String(Date.now())+"-"+Math.random().toString(16).slice(2),title,amount,type:currentType,
    category:$("categoryInput").value,date:$("dateInput").value||dateISO(),note:$("noteInput").value.trim(),updatedAt:Date.now()};
  if(id){ const index=transactions.findIndex(x=>x.id===id); if(index>=0) transactions[index]=item; }
  else transactions.unshift(item);
  persist(); $("transactionDialog").close(); render(); toast(t("saved"));
}
function removeTransaction(id){
  if(!confirm(t("confirmDelete"))) return;
  transactions=transactions.filter(x=>x.id!==id); persist(); render(); toast(t("deleted"));
}
function editTransaction(id){
  const item=transactions.find(x=>x.id===id); if(item) openDialog(item.type,item);
}
function renderCategoryBreakdown(){
  const expenses=transactions.filter(x=>x.type==="EXPENSE");
  const totals={};
  expenses.forEach(x=>{ totals[x.category||"Other"]=(totals[x.category||"Other"]||0)+Number(x.amount); });
  const rows=Object.entries(totals).sort((a,b)=>b[1]-a[1]).slice(0,5);
  const wrap=$("catBreakdown"), empty=$("catEmpty");
  if(!rows.length){ wrap.innerHTML=""; empty.style.display="block"; return; }
  empty.style.display="none";
  const max=rows[0][1];
  wrap.innerHTML=rows.map(([cat,sum])=>`
    <div class="cat-row">
      <div class="cat-row-top"><span>${escapeHTML(t((cat||"other").toLowerCase()))}</span><b>${money(sum)}</b></div>
      <div class="cat-bar"><i style="width:${Math.round(sum/max*100)}%"></i></div>
    </div>`).join("");
}
function render(){
  const income=transactions.filter(x=>x.type==="INCOME").reduce((s,x)=>s+Number(x.amount),0);
  const expense=transactions.filter(x=>x.type==="EXPENSE").reduce((s,x)=>s+Number(x.amount),0);
  $("balanceValue").textContent=money(income-expense);
  $("incomeValue").textContent=money(income);
  $("expenseValue").textContent=money(expense);
  $("legendIncome").textContent=money(income); $("legendExpense").textContent=money(expense);
  $("expenseDonutValue").textContent=money(expense).replace(".00","");
  const total=income+expense, ratio=total?expense/total:0;
  $("donut").style.background=`conic-gradient(var(--red) ${ratio*360}deg, var(--surface3) 0deg)`;
  $("insightNote").textContent=total===0?t("insightEmpty"):income>expense?t("insightPositive"):expense>income?t("insightNegative"):t("insightNeutral");
  renderCategoryBreakdown();
  const query=$("searchInput").value.trim().toLowerCase(), filter=$("typeFilter").value;
  const shown=transactions.filter(x=>(filter==="ALL"||x.type===filter)&&
    (x.title.toLowerCase().includes(query)||(x.category||"").toLowerCase().includes(query)||(x.note||"").toLowerCase().includes(query)));
  $("transactionCount").textContent=shown.length;
  $("emptyState").style.display=shown.length?"none":"block";
  if(!shown.length) $("emptyState").querySelector("p").textContent=transactions.length?t("noResults"):t("startByAdding");
  $("transactionList").innerHTML=shown.map(x=>{
    const isIncome=x.type==="INCOME";
    const date=new Date((x.date||dateISO())+"T00:00:00");
    const dateLabel=new Intl.DateTimeFormat(preferences.language==="bn"?"bn-BD":"en-BD",{day:"numeric",month:"short",year:"numeric"}).format(date);
    const cat=t((x.category||"Other").toLowerCase());
    return `<article class="transaction-item">
      <div class="transaction-icon ${isIncome?"income":"expense"}">${isIncome?"↙":"↗"}</div>
      <div class="transaction-info"><b>${escapeHTML(x.title)}</b><small>${escapeHTML(cat)} · ${escapeHTML(dateLabel)}${x.note?" · "+escapeHTML(x.note):""}</small></div>
      <div class="transaction-right"><strong class="${isIncome?"income":"expense"}">${isIncome?"+":"−"}${money(x.amount)}</strong>
      <div class="row-actions"><button class="mini-btn" data-edit="${escapeHTML(x.id)}">${t("edit")}</button><button class="mini-btn" data-delete="${escapeHTML(x.id)}">${t("delete")}</button></div></div>
    </article>`;
  }).join("");
}
function exportBackup(){
  const data={app:"DailyTrack",version:1,exportedAt:new Date().toISOString(),transactions,preferences};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
  const url=URL.createObjectURL(blob), a=document.createElement("a");
  a.href=url;a.download="dailytrack-backup-"+dateISO()+".json";a.click();URL.revokeObjectURL(url);toast(t("exported"));
}
function importBackup(file){
  const reader=new FileReader();
  reader.onload=()=>{
    try{
      const data=JSON.parse(reader.result);
      if(!data||!Array.isArray(data.transactions)) throw new Error("invalid");
      const clean=data.transactions.filter(x=>x&&typeof x.title==="string"&&Number(x.amount)>0&&["INCOME","EXPENSE"].includes(x.type))
        .map(x=>({id:String(x.id||Date.now()+Math.random()),title:x.title.slice(0,60),amount:Number(x.amount),type:x.type,category:String(x.category||"Other"),date:String(x.date||dateISO()),note:String(x.note||"").slice(0,160)}));
      transactions=clean;
      if(data.preferences) preferences=Object.assign(preferences,data.preferences);
      persist();applyPreferences();render();toast(t("imported"));
    }catch(e){toast(t("invalidBackup"));}
    $("importFile").value="";
  };
  reader.readAsText(file);
}
function bindEvents(){
  $("addTopBtn").addEventListener("click",()=>openDialog("INCOME"));
  $("addIncomeBtn").addEventListener("click",()=>openDialog("INCOME"));
  $("addExpenseBtn").addEventListener("click",()=>openDialog("EXPENSE"));
  $("incomeTypeBtn").addEventListener("click",()=>setType("INCOME"));
  $("expenseTypeBtn").addEventListener("click",()=>setType("EXPENSE"));
  $("transactionForm").addEventListener("submit",saveTransaction);
  $("closeDialog").addEventListener("click",()=>$("transactionDialog").close());
  $("themeBtn").addEventListener("click",()=>{preferences.theme=preferences.theme==="dark"?"light":"dark";persist();applyPreferences();});
  $("languageBtn").addEventListener("click",()=>{preferences.language=preferences.language==="bn"?"en":"bn";persist();applyPreferences();render();});
  $("searchInput").addEventListener("input",render); $("typeFilter").addEventListener("change",render);
  $("transactionList").addEventListener("click",e=>{
    const edit=e.target.closest("[data-edit]"), del=e.target.closest("[data-delete]");
    if(edit) editTransaction(edit.dataset.edit); if(del) removeTransaction(del.dataset.delete);
  });
  $("exportBtn").addEventListener("click",exportBackup);
  $("importBtn").addEventListener("click",()=>$("importFile").click());
  $("importFile").addEventListener("change",e=>{if(e.target.files[0])importBackup(e.target.files[0]);});
  $("printBtn").addEventListener("click",()=>window.print());
  window.addEventListener("beforeprint",()=>{
    const income=transactions.filter(x=>x.type==="INCOME").reduce((s,x)=>s+Number(x.amount),0);
    const expense=transactions.filter(x=>x.type==="EXPENSE").reduce((s,x)=>s+Number(x.amount),0);
    document.title="DailyTrack — "+(preferences.language==="bn"?"ব্যালেন্স":"Balance")+" "+money(income-expense);
  });
  window.addEventListener("afterprint",()=>{ document.title="DailyTrack — Money Manager"; });
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstallPrompt=e;$("installBtn").hidden=false;});
  $("installBtn").addEventListener("click",async()=>{
    if(!deferredInstallPrompt)return;
    deferredInstallPrompt.prompt();await deferredInstallPrompt.userChoice;deferredInstallPrompt=null;$("installBtn").hidden=true;
  });
}
bindEvents();applyPreferences();render();
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
