const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const cards = [...document.querySelectorAll(".property-card")];
const chips = [...document.querySelectorAll(".chip")];
const grid = document.getElementById("propertyGrid");
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let activeType = "all";
let activeLocation = "";
let maxPrice = "all";

function filterProperties() {
  let visible = 0;
  cards.forEach(card => {
    const typeMatch = activeType === "all" || card.dataset.type === activeType;
    const locationMatch = !activeLocation || card.dataset.city.includes(activeLocation);
    const priceMatch = maxPrice === "all" || Number(card.dataset.price) <= Number(maxPrice);
    const show = typeMatch && locationMatch && priceMatch;
    card.hidden = !show;
    if (show) visible++;
  });
  resultCount.textContent = `${visible} ${visible === 1 ? "home" : "homes"} found`;
  emptyState.hidden = visible !== 0;
}
chips.forEach(chip => chip.addEventListener("click", () => {
  chips.forEach(item => item.classList.remove("selected"));
  chip.classList.add("selected");
  activeType = chip.dataset.filter;
  filterProperties();
}));
document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  activeLocation = document.getElementById("locationInput").value.trim().toLowerCase();
  maxPrice = document.getElementById("priceInput").value;
  const chosenType = document.getElementById("typeInput").value;
  activeType = chosenType === "all" ? "all" : chosenType;
  chips.forEach(chip => chip.classList.toggle("selected", chip.dataset.filter === activeType));
  filterProperties();
  document.getElementById("properties").scrollIntoView({behavior:"smooth"});
});

const toast = document.getElementById("toast");
let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
document.querySelectorAll("[data-save]").forEach(button => button.addEventListener("click", () => {
  button.classList.toggle("saved");
  button.textContent = button.classList.contains("saved") ? "♥" : "♡";
  showToast(button.classList.contains("saved") ? "Added to your saved homes" : "Removed from saved homes");
}));

const modal = document.getElementById("detailsModal");
const modalTitle = document.getElementById("modalTitle");
document.querySelectorAll("[data-details]").forEach(button => button.addEventListener("click", () => {
  modalTitle.textContent = button.dataset.details;
  modal.showModal();
}));
document.getElementById("modalClose").addEventListener("click", () => modal.close());
document.getElementById("modalContact").addEventListener("click", () => modal.close());
modal.addEventListener("click", event => { if (event.target === modal) modal.close(); });

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formMessage").textContent = "Thanks! Your enquiry has been recorded in this demo.";
  event.target.reset();
});
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("showAll").addEventListener("click", event => {
  event.preventDefault();
  document.getElementById("locationInput").value = "";
  document.getElementById("typeInput").value = "all";
  document.getElementById("priceInput").value = "all";
  activeLocation = ""; activeType = "all"; maxPrice = "all";
  chips.forEach(chip => chip.classList.toggle("selected", chip.dataset.filter === "all"));
  filterProperties();
});
