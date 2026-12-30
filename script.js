const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");
menuButton?.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});
navigation?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navigation.classList.remove("open");
  menuButton?.setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();

const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resourceGrid = document.getElementById("resourceGrid");
function filterResources() {
  const query = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  let visible = 0;
  resourceGrid.querySelectorAll(".resource-card").forEach(card => {
    const matchesText = card.textContent.toLowerCase().includes(query);
    const matchesCategory = category === "all" || card.textContent.includes(category);
    card.hidden = !(matchesText && matchesCategory);
    if (!card.hidden) visible++;
  });
  const existingEmpty = resourceGrid.querySelector(".empty-state");
  if (!visible && !existingEmpty) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "No matching materials found. Try another search.";
    resourceGrid.appendChild(empty);
  } else if (visible && existingEmpty) existingEmpty.remove();
}
searchInput.addEventListener("input", filterResources);
categoryFilter.addEventListener("change", filterResources);

// Automatic premium hero image carousel
const hero = document.querySelector(".hero-visual");
const heroDots = [...document.querySelectorAll(".hero-dot")];
const heroSlides = [
  {image:"https://images.unsplash.com/photo-1473341304170-971cdfb5e4cc?auto=format&fit=crop&w=1600&q=90",title:"ENERGY IN MOTION"},
  {image:"https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=90",title:"ENGINEERING IN ACTION"},
  {image:"https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?auto=format&fit=crop&w=1600&q=90",title:"SMART INDUSTRIAL SYSTEMS"}
];
let heroIndex=0;
function showHeroSlide(index){
  heroIndex=(index+heroSlides.length)%heroSlides.length;
  hero.style.backgroundImage='linear-gradient(90deg,#0b0c0f 0%,#0b0c0f30 22%,#0b0c0f00 60%),linear-gradient(0deg,#0b0c0f 0%,transparent 38%),url("'+heroSlides[heroIndex].image+'")';
  const title=hero.querySelector(".visual-caption strong");
  const count=hero.querySelector(".visual-caption span");
  if(title) title.textContent=heroSlides[heroIndex].title;
  if(count) count.textContent=String(heroIndex+1).padStart(2,"0")+" / 03";
  heroDots.forEach((dot,i)=>dot.classList.toggle("active",i===heroIndex));
}
document.querySelector(".hero-prev")?.addEventListener("click",()=>showHeroSlide(heroIndex-1));
document.querySelector(".hero-next")?.addEventListener("click",()=>showHeroSlide(heroIndex+1));
heroDots.forEach((dot,i)=>dot.addEventListener("click",()=>showHeroSlide(i)));
let heroTimer=setInterval(()=>showHeroSlide(heroIndex+1),5000);
hero?.addEventListener("mouseenter",()=>clearInterval(heroTimer));
hero?.addEventListener("mouseleave",()=>heroTimer=setInterval(()=>showHeroSlide(heroIndex+1),5000));
