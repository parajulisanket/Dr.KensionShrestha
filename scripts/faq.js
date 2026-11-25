document.addEventListener("DOMContentLoaded", () => {
  try {
    initMobileMenu();
  } catch (e) {
    console.error(e);
  }
  try {
    initStickyNavbar();
  } catch (e) {
    console.error(e);
  }
  try {
    initCounters();
  } catch (e) {
    console.error(e);
  }
  try {
    initWordByWordText();
  } catch (e) {
    console.error(e);
  }
  try {
    initLetterByLetterText();
  } catch (e) {
    console.error(e);
  }
  try {
    initAnimUp();
  } catch (e) {
    console.error(e);
  }
  try {
    initVideoModal();
  } catch (e) {
    console.error(e);
  }
  try {
    initFaqAccordion();
  } catch (e) {
    console.error(e);
  }
});

/**
 * Smooth FAQ accordion that keeps at least one answer open at all times.
 */
function initFaqAccordion() {
  const accordion = document.querySelector("[data-faq-accordion]");
  if (!accordion) return;

  const syncItemState = (item, isOpen) => {
    item.classList.toggle("is-open", isOpen);
    const trigger = item.querySelector(".faq-trigger");
    const icon = item.querySelector(".faq-icon");

    if (trigger) trigger.setAttribute("aria-expanded", String(isOpen));
    if (icon) icon.textContent = isOpen ? "−" : "+";
  };

  // Sync initial state (default first item open if none marked .is-open)
  const initialItems = Array.from(accordion.querySelectorAll(".faq-item"));
  const hasOpen = initialItems.some((item) =>
    item.classList.contains("is-open"),
  );
  initialItems.forEach((item, idx) => {
    syncItemState(
      item,
      hasOpen ? item.classList.contains("is-open") : idx === 0,
    );
  });

  // Delegated click handler inside the accordion
  accordion.addEventListener("click", (e) => {
    const trigger = e.target.closest(".faq-trigger");
    if (!trigger) return;

    const clickedItem = trigger.closest(".faq-item");
    if (!clickedItem || clickedItem.classList.contains("is-open")) return;

    accordion.querySelectorAll(".faq-item").forEach((item) => {
      syncItemState(item, item === clickedItem);
    });
  });
}
