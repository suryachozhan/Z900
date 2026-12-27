const KEY="z900-dream-garage-v1";
const DEFAULT={target:1200000,entries:[],targetDate:""};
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
 const countdown=document.getElementById("countdown");
 if(countdown){
  if(!state.targetDate){countdown.textContent="Set your target date to start the countdown."}
  else{
   const end=new Date(state.targetDate+"T00:00:00");
   const now=new Date();now.setHours(0,0,0,0);
   const days=Math.round((end-now)/86400000);
   countdown.textContent=days>0?days+" days remaining":days===0?"Your target date is today!":"Target date passed by "+Math.abs(days)+" days.";
  }
 }
 const hist=document.getElementById("history");
 if(!state.entries.length){hist.innerHTML='<div class="empty">Your first deposit starts the journey.</div>';return}
 hist.innerHTML=[...state.entries].reverse().map(e=>`<div class="entry"><div><b>${escapeHtml(e.method)}</b><small>${escapeHtml(e.date)}${e.note?" · "+escapeHtml(e.note):""}</small></div><strong>${rupees(e.amount)}</strong></div>`).join("");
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
document.getElementById("export").addEventListener("click",()=>{
 const rows=[["Date","Amount INR","Payment method","Note"],...state.entries.map(e=>[e.date,e.amount,e.method,e.note])];
 const csv=rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="z900-savings.csv";a.click();URL.revokeObjectURL(a.href);
});
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
render();
