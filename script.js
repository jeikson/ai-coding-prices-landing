const filters = document.querySelectorAll(".filter");
const cards = document.querySelectorAll(".tool-card");

const visibleFor = {
  all: ["free", "low", "mid", "high"],
  free: ["free"],
  low: ["free", "low"],
  mid: ["free", "low", "mid"],
  high: ["high"],
};

filters.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    const tiers = visibleFor[filter] || visibleFor.all;

    filters.forEach((item) => item.classList.toggle("is-active", item === button));
    cards.forEach((card) => {
      card.classList.toggle("is-hidden", !tiers.includes(card.dataset.tier));
    });
  });
});
