const $ = (s, p=document) => p.querySelector(s);
const $$ = (s, p=document) => [...p.querySelectorAll(s)];
$("#year").textContent = new Date().getFullYear();

const roles = ["clear decisions.", "connected reporting.", "better business insight."];
let roleIndex=0;
setInterval(()=>{ roleIndex=(roleIndex+1)%roles.length; $("#typedRole").textContent=roles[roleIndex]; },2600);

const observer = new IntersectionObserver(entries=>{
  entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target);}});
},{threshold:.12});
$$(".reveal").forEach(el=>observer.observe(el));

const progress=$("#progress");
window.addEventListener("scroll",()=>{
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.width=(max>0?scrollY/max*100:0)+"%";
},{passive:true});

$("#menuToggle").addEventListener("click",()=>$("#navLinks").classList.toggle("open"));
$$(".nav-links a").forEach(a=>a.addEventListener("click",()=>$("#navLinks").classList.remove("open")));

const metricObserver=new IntersectionObserver(entries=>entries.forEach(e=>{
 if(e.isIntersecting){const el=e.target;const target=Number(el.dataset.count);let n=0;const step=Math.max(1,Math.ceil(target/35));const timer=setInterval(()=>{n=Math.min(target,n+step);el.textContent=n+(el.dataset.suffix||"")+(el.dataset.suffix?"":"+");if(n>=target)clearInterval(timer);},35);metricObserver.unobserve(el);}
}),{threshold:.7});
$$("[data-count]").forEach(el=>metricObserver.observe(el));

const periods={
 oct:{revenue:"₹ 8.4 Cr",cost:"₹ 5.9 Cr",margin:"29.8%",projects:"24",rev:[4.4,5.2,5.0,6.4,6.1,7.2,8.4],purchase:[2.5,3.0,3.1,3.6,3.8,4.1,4.4],expense:[1.7,1.9,2.0,2.2,2.4,2.7,2.9]},
 nov:{revenue:"₹ 9.1 Cr",cost:"₹ 6.2 Cr",margin:"31.4%",projects:"26",rev:[4.7,5.4,5.6,6.8,6.5,7.7,9.1],purchase:[2.7,3.2,3.3,3.9,4.0,4.4,4.7],expense:[1.8,2.0,2.1,2.4,2.5,2.8,3.0]},
 dec:{revenue:"₹ 7.8 Cr",cost:"₹ 5.4 Cr",margin:"30.6%",projects:"23",rev:[4.1,4.9,4.8,5.9,6.0,6.8,7.8],purchase:[2.3,2.8,2.9,3.4,3.5,3.9,4.1],expense:[1.6,1.8,1.9,2.0,2.2,2.5,2.7]}
};
function drawLine(values,color){
 const pts=values.map((v,i)=>`${25+i*90},${195-v*17}`).join(" ");
 return `<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`+
 values.map((v,i)=>`<circle cx="${25+i*90}" cy="${195-v*17}" r="3.5" fill="${color}"/>`).join("");
}
function updateDashboard(key){
 const d=periods[key];$("#kpiRevenue").textContent=d.revenue;$("#kpiCost").textContent=d.cost;$("#kpiMargin").textContent=d.margin;$("#kpiProjects").textContent=d.projects;
 $("#financeChart").innerHTML=drawLine(d.rev,"#5b9eff")+drawLine(d.purchase,"#9d8bff")+drawLine(d.expense,"#ffa66f");
}
$("#periodSelect").addEventListener("change",e=>updateDashboard(e.target.value));updateDashboard("oct");

const departments=[["Accounts",22,"#5b9eff"],["Purchase",19,"#9d8bff"],["Billing",17,"#ffa66f"],["Stores",15,"#59d5cf"],["HR",11,"#e27bb6"],["Operations",9,"#7296d9"],["Planning",7,"#8dc7b8"]];
$("#donutLegend").innerHTML=departments.slice(0,4).map(d=>`<span style="--c:${d[2]}">${d[0]}</span>`).join("");
$("#deptBars").innerHTML=departments.map(d=>`<div class="dept-row"><span>${d[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${d[1]*3.5}%;background:${d[2]}"></div></div><b>${d[1]}%</b></div>`).join("");
const heatValues=[12,32,48,18,27,39,21,55,16,42,25,33,19,61,30,14,44,22,35,17,50,26,40,12,29,46,23,37,15,52,31,20,43,18,34,57,24,41,13,28,49,21,36,16,54,32,19,45];
$("#heatmap").innerHTML=heatValues.map(v=>`<i style="--a:${.14+v/75}">${v.toFixed(0)}</i>`).join("");
