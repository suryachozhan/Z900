const KEY="z900-dream-garage-v1";
const DEFAULT={target:1200000,entries:[],archivedEntries:[],targetDate:""};
let state=load();
function load(){try{return {...DEFAULT,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...DEFAULT}}}
function save(){localStorage.setItem(KEY,JSON.stringify(state));render()}
const rupees=n=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(n||0);
const today=new Date();document.getElementById("date").value=today.toISOString().slice(0,10);
function render(){
 const total=state.entries.reduce((s,e)=>s+e.amount,0), pct=Math.min(100,total/state.target*100), remaining=Math.max(0,state.target-total);
 document.getElementById("saved").textContent=rupees(total);
 document.getElementById("targetText").textContent=rupees(state.target);
 document.getElementById("fill").style.width=pct+"%";
 document.getElementById("percent").textContent=(total/state.target*100).toFixed(1)+"% completed";
 document.getElementById("remaining").textContent=remaining?rupees(remaining)+" to go":"Target reached!";
 document.getElementById("count").textContent=state.entries.length;
 const month=today.toISOString().slice(0,7);
 document.getElementById("monthTotal").textContent=rupees(state.entries.filter(e=>e.date.slice(0,7)===month).reduce((s,e)=>s+e.amount,0));
 document.getElementById("targetInput").value=state.target;
 const dateInput=document.getElementById("targetDate");
 if(dateInput)dateInput.value=state.targetDate||"";
 renderCountdown();
 const hist=document.getElementById("history");
 const active=[...state.entries].reverse().map(e=>({...e,archived:false}));
 const archived=[...(state.archivedEntries||[])].reverse().map(e=>({...e,archived:true}));
 const all=[...active,...archived];
 if(!all.length){hist.innerHTML='<div class="empty">Your first deposit starts the journey.</div>';return}
 hist.innerHTML=all.map(e=>`<div class="entry"><div><b>${escapeHtml(e.method)}</b>${e.archived?' <span class="archived-tag">(Archived · excluded from total)</span>':''}<small>${escapeHtml(e.date)}${e.note?" · "+escapeHtml(e.note):""}</small></div><strong>${rupees(e.amount)}</strong></div>`).join("");
}
function renderCountdown(){
 const status=document.getElementById("countdownStatus");
 if(!state.targetDate){
  ["days","hours","minutes","seconds"].forEach(k=>document.getElementById(k).textContent="--");
  status.textContent="Choose your Z900 purchase date to start the timer.";
  return;
 }
 const [y,m,d]=state.targetDate.split("-").map(Number);
 const target=new Date(y,m-1,d,0,0,0,0);
 const diff=target.getTime()-Date.now();
 if(diff<=0){
  ["days","hours","minutes","seconds"].forEach(k=>document.getElementById(k).textContent="00");
  status.textContent=diff>-86400000?"Your target date is today!":"Your target date has passed. Set a new date or reset.";
  return;
 }
 const total=Math.floor(diff/1000);
 const values={days:Math.floor(total/86400),hours:Math.floor(total%86400/3600),minutes:Math.floor(total%3600/60),seconds:total%60};
 Object.entries(values).forEach(([k,v])=>document.getElementById(k).textContent=String(v).padStart(2,"0"));
 status.textContent="Time remaining until your planned purchase";
}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
document.getElementById("depositForm").addEventListener("submit",e=>{
 e.preventDefault();const amount=Number(document.getElementById("amount").value);
 if(!Number.isFinite(amount)||amount<=0)return;
 state.entries.push({amount,date:document.getElementById("date").value,method:document.getElementById("method").value,note:document.getElementById("note").value.trim()});
 document.getElementById("amount").value="";document.getElementById("note").value="";save();
});
document.getElementById("targetForm").addEventListener("submit",e=>{e.preventDefault();const n=Number(document.getElementById("targetInput").value);if(n>0){state.target=n;save()}});
document.getElementById("countdownForm").addEventListener("submit",e=>{
 e.preventDefault();const value=document.getElementById("targetDate").value;
 if(value){state.targetDate=value;save()}
});
document.getElementById("resetCountdown").addEventListener("click",()=>{
 if(confirm("Reset the countdown date? Your savings and deposit history will be kept.")){state.targetDate="";save()}
});
document.getElementById("resetDeposits").addEventListener("click",()=>{
 if(!state.entries.length){alert("There are no current deposits to reset.");return}
 if(confirm("Reset all current deposits to ₹0? Your deposit history will be retained as archived. Your target date and payment methods will remain unchanged.")){
  state.archivedEntries=[...(state.archivedEntries||[]),...state.entries.map(e=>({...e}))];
  state.entries=[];
  document.getElementById("amount").value="";
  save();
 }
});
document.getElementById("export").addEventListener("click",()=>{
 const rows=[["Date","Amount INR","Payment method","Note","Status"],...state.entries.map(e=>[e.date,e.amount,e.method,e.note,"Active"]),...(state.archivedEntries||[]).map(e=>[e.date,e.amount,e.method,e.note,"Archived"] )];
 const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="z900-savings.csv";a.click();URL.revokeObjectURL(a.href);
});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
render();
setInterval(renderCountdown,1000);
