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