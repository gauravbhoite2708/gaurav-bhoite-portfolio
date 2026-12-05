const deptData = {
 overview:{labels:["HR","Accounts","Billing","Purchase","Stores","Planning","Tender","Admin","Ops"],values:[72,91,83,67,76,58,48,42,71],title:"Department reporting map",eyebrow:"CROSS-FUNCTIONAL VIEW",kpis:["09","9 / 9","Monthly"],insight:"Bring departmental KPIs into a common reporting layer, helping leadership review business performance without switching between disconnected files.",bullets:["Track key metrics by department","Spot exceptions and follow-ups","Review trends over time"]},
 finance:{labels:["Revenue","Purchase","Direct cost","Indirect cost","Gross profit","Net profit"],values:[95,62,48,28,55,31],title:"Financial performance indicators",eyebrow:"ACCOUNTS & FINANCE",kpis:["6","6 metrics","Monthly"],insight:"Review revenue, purchase, cost composition and profitability together. Drill into trends and compare performance across reporting periods.",bullets:["Revenue and purchase movement","Direct vs indirect expense mix","Gross and net profitability"]},
 people:{labels:["Payroll","Headcount","Entity CTC","Dept cost","Site cost"],values:[78,64,82,57,69],title:"Workforce & payroll view",eyebrow:"HUMAN RESOURCES",kpis:["5","5 indicators","Monthly"],insight:"Connect employee strength and payroll cost to business performance with entity, department and site-level perspectives.",bullets:["Payroll cost and payroll-to-sales","Entity-wise CTC distribution","Department and site cost analysis"]},
 billing:{labels:["PO value","Certified","Billed","Expense","Utilisation"],values:[94,72,64,49,61],title:"Project billing control",eyebrow:"BILLING DEPARTMENT",kpis:["5","5 indicators","Monthly"],insight:"Monitor the movement from purchase order to certified billing, while keeping site expenses and billing projections visible.",bullets:["PO and certified amount tracking","Project-wise billing status","Monthly billing projections"]},
 purchase:{labels:["MRN raised","Completed","Pending","PO value","MRN gap"],values:[89,75,34,82,51],title:"Procurement & MRN tracking",eyebrow:"PURCHASE DEPARTMENT",kpis:["5","5 indicators","Monthly"],insight:"Understand procurement workload and process status with MRN completion, pending requests, PO values and processing gaps.",bullets:["Pending vs completed MRNs","Site-wise PO status","MRN-to-PO turnaround review"]},
 store:{labels:["Stock value","Issued value","Current stock","Consumption","Top items"],values:[92,81,38,69,75],title:"Inventory & material movement",eyebrow:"CENTRAL STORE",kpis:["5","5 indicators","Monthly"],insight:"Track inventory value and quantity, material issue and consumption patterns, and high-value stock categories.",bullets:["Current vs issued stock","Material consumption by head","High-value inventory monitoring"]},
 planning:{labels:["Projects","Planned","Actual","Behind plan","Completed"],values:[78,86,63,41,25],title:"Project progress monitoring",eyebrow:"PLANNING DEPARTMENT",kpis:["5","5 indicators","Monthly"],insight:"Compare planned and actual project progress, identify projects behind schedule and focus follow-up on critical gaps.",bullets:["Planned vs actual progress","Progress gap identification","Project status and ownership"]},
 tender:{labels:["Bidding","Quote sent","Finalised","Regretted"],values:[82,54,34,18],title:"Tender pipeline overview",eyebrow:"TENDERING DEPARTMENT",kpis:["4","4 statuses","Monthly"],insight:"Understand tender pipeline movement and status distribution to support business development follow-up and pipeline reviews.",bullets:["Bidding in process","Quote submission status","Finalised and regretted tenders"]},
 admin:{labels:["Rent","IT assets","Services","Office","Telecom","Other"],values:[92,57,38,22,17,12],title:"Administrative expense mix",eyebrow:"ADMIN DEPARTMENT",kpis:["6","6 categories","Monthly"],insight:"Review administrative expenditure by head and identify major recurring cost categories for budget monitoring.",bullets:["Expense by head","Major recurring cost drivers","Monthly spend review"]}
};
const periodScale={oct:1,sep:.93,trend:.86};
function renderDept(dept,period="oct"){
 const d=deptData[dept]||deptData.overview, scale=periodScale[period]||1;
 document.getElementById("chartTitle").textContent=d.title;
 document.getElementById("chartEyebrow").textContent=d.eyebrow;
 document.getElementById("kpi1").textContent=d.kpis[0];
 document.getElementById("kpi2").textContent=d.kpis[1];
 document.getElementById("kpi3").textContent=period==="trend"?"Quarterly":d.kpis[2];
 document.getElementById("insightTitle").textContent=dept==="overview"?"Management visibility":d.eyebrow.toLowerCase().replace(/\b\w/g,c=>c.toUpperCase());
 document.getElementById("insightText").textContent=d.insight;
 document.getElementById("insightList").innerHTML=d.bullets.map((b,i)=>`<div><b>0${i+1}</b><span>${b}</span></div>`).join("");
 document.getElementById("chartArea").innerHTML=d.labels.map((label,i)=>{const v=Math.round(d.values[i]*scale);return `<div class="bar-wrap"><span class="bar-value">${v}%</span><div class="bar" style="--h:${v}%"></div><span class="bar-label">${label}</span></div>`}).join("");
 document.querySelectorAll(".dash-tab").forEach(b=>b.classList.toggle("active",b.dataset.dept===dept));
}
document.querySelectorAll(".dash-tab").forEach(b=>b.addEventListener("click",()=>renderDept(b.dataset.dept,document.getElementById("periodSelect").value)));
document.getElementById("periodSelect").addEventListener("change",e=>{const active=document.querySelector(".dash-tab.active");renderDept(active?active.dataset.dept:"overview",e.target.value)});
document.querySelectorAll(".filter-btn").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".filter-btn").forEach(x=>x.classList.remove("active"));btn.classList.add("active");document.querySelectorAll(".project-card").forEach(card=>card.classList.toggle("hidden",btn.dataset.filter!=="all"&&card.dataset.category!==btn.dataset.filter))}));
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent=new Date().getFullYear();
renderDept("overview");


// Expand Python reconciliation visuals in an accessible lightbox.
(() => {
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  const close = document.getElementById('modalClose');
  if (!modal || !modalImage || !close) return;
  document.querySelectorAll('.reco-project-card').forEach((button) => {
    button.addEventListener('click', () => {
      modalImage.src = button.dataset.full;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
    button.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); button.click(); }
    });
  });
  const hide = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    modalImage.src = '';
    document.body.style.overflow = '';
  };
  close.addEventListener('click', hide);
  modal.addEventListener('click', (event) => { if (event.target === modal) hide(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') hide(); });
})();
