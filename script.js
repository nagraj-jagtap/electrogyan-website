const menuButton=document.querySelector(".menu-toggle");
const nav=document.querySelector(".nav");
menuButton?.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));menuButton.textContent=open?"×":"☰";});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton?.setAttribute("aria-expanded","false");menuButton.textContent="☰";}));
const year=document.getElementById("year");if(year)year.textContent=new Date().getFullYear();

// Hero carousel: four electrical and industrial scenes, with autoplay and manual controls.
const slides=[...document.querySelectorAll(".hero-slide")];
const dots=[...document.querySelectorAll(".slide-dots button")];
const captions=[
 ["INDUSTRY IN MOTION","Automation · Control · Smart Manufacturing"],
 ["POWER TRANSFORMATION","Transformers · Substations · Grid"],
 ["ENERGY GENERATION","Turbines · Generators · Power Plants"],
 ["TRANSMISSION NETWORKS","High Voltage · Protection · Distribution"]
];
let current=0,timer;
function showSlide(index){
 if(!slides.length)return;
 current=(index+slides.length)%slides.length;
 slides.forEach((slide,i)=>slide.classList.toggle("active",i===current));
 dots.forEach((dot,i)=>dot.classList.toggle("active",i===current));
 const count=document.querySelector(".slide-count"),title=document.querySelector(".slide-title"),desc=document.querySelector(".hero-caption small");
 if(count)count.textContent=String(current+1).padStart(2,"0")+" / "+String(slides.length).padStart(2,"0");
 if(title)title.textContent=captions[current][0];
 if(desc)desc.textContent=captions[current][1];
}
function start(){clearInterval(timer);timer=setInterval(()=>showSlide(current+1),5500);}
document.querySelector(".slide-prev")?.addEventListener("click",()=>{showSlide(current-1);start();});
document.querySelector(".slide-next")?.addEventListener("click",()=>{showSlide(current+1);start();});
dots.forEach((dot,i)=>dot.addEventListener("click",()=>{showSlide(i);start();}));
document.querySelector(".hero")?.addEventListener("mouseenter",()=>clearInterval(timer));
document.querySelector(".hero")?.addEventListener("mouseleave",start);
showSlide(0);start();

// Search from either search box and filter the PDF cards by category.
const search=document.getElementById("searchInput"),topSearch=document.getElementById("topSearch"),filter=document.getElementById("categoryFilter"),grid=document.getElementById("resourceGrid");
function applyFilters(){
 if(!grid)return;
 const query=((search?.value||topSearch?.value||"").trim()).toLowerCase();
 const category=filter?.value||"all";let count=0;
 grid.querySelectorAll(".resource-card").forEach(card=>{
  const text=card.textContent.toLowerCase();
  const matchText=!query||text.includes(query);
  const matchCategory=category==="all"||card.dataset.category===category;
  card.hidden=!(matchText&&matchCategory);if(!card.hidden)count++;
 });
 let empty=grid.querySelector(".empty-state");
 if(count===0&&!empty){empty=document.createElement("p");empty.className="empty-state";empty.textContent="No matching study material found. Try another search.";grid.appendChild(empty);}
 if(count>0&&empty)empty.remove();
}
search?.addEventListener("input",()=>{if(topSearch)topSearch.value=search.value;applyFilters();});
topSearch?.addEventListener("input",()=>{if(search)search.value=topSearch.value;applyFilters();document.getElementById("library")?.scrollIntoView({behavior:"smooth",block:"start"});});
filter?.addEventListener("change",applyFilters);

// Security hardening for links opened in a new tab.
document.querySelectorAll('a[target="_blank"]').forEach(link=>{
  const rel=new Set((link.getAttribute("rel")||"").split(/\\s+/).filter(Boolean));
  rel.add("noopener");rel.add("noreferrer");
  link.setAttribute("rel",[...rel].join(" "));
});


// Show a small privacy and safety notice on the first visit to this browser.
const consentLayer=document.getElementById("entryConsent");
const consentButton=document.getElementById("consentAccept");
const consentKey="electrogyan_privacy_notice_accepted_v1";
if(consentLayer){
  let accepted=false;
  try{accepted=localStorage.getItem(consentKey)==="yes";}catch(_error){}
  if(!accepted){consentLayer.hidden=false;document.body.classList.add("consent-locked");}
  consentButton?.addEventListener("click",()=>{
    try{localStorage.setItem(consentKey,"yes");}catch(_error){}
    consentLayer.hidden=true;
    document.body.classList.remove("consent-locked");
  });
}
