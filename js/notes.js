const filterGroup = document.querySelector(".js-note-filter-group");
const filterButtons = document.querySelectorAll(".js-note-filter-btn");
const noteCards = document.querySelectorAll(".js-note-card");
const notesCount = document.querySelector(".js-notes-count");

const activeClasses = [
  "bg-primary",
  "dark:bg-zinc-100",
  "text-on-primary",
  "dark:text-zinc-950"
];
const inactiveClasses = [
  "bg-transparent",
  "text-on-surface-variant",
  "dark:text-zinc-400",
  "hover:text-primary",
  "dark:hover:text-white",
  "border",
  "border-outline-variant/50",
  "dark:border-zinc-700"
];

if (filterGroup) {
  filterGroup.addEventListener("click", (e) => {
    const clickedBtn = e.target.closest(".js-note-filter-btn");
    if (!clickedBtn) return;

    const selectedStage = clickedBtn.dataset.stage;

    // 1. Buttons ki active/inactive styling update karein
    filterButtons.forEach((btn) => {
      btn.classList.remove(...activeClasses);
      btn.classList.add(...inactiveClasses);
      btn.setAttribute("aria-selected", "false");
    });

    clickedBtn.classList.remove(...inactiveClasses);
    clickedBtn.classList.add(...activeClasses);
    clickedBtn.setAttribute("aria-selected", "true");

    // 2. Cards filter karein aur visible count update karein
    let visibleCount = 0;

    noteCards.forEach((card) => {
      const cardStage = card.dataset.stage;
      const isMatch = selectedStage === "all" || cardStage === selectedStage;

      card.classList.toggle("hidden", !isMatch);
      if (isMatch) visibleCount++;
    });

    if (notesCount) {
      notesCount.textContent = `Showing ${visibleCount} Raw Material${visibleCount === 1 ? "" : "s"}`;
    }
  });
}