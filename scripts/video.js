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
});

/**
 * Opens a responsive popup modal and embeds the YouTube video on click,
 * cleaning up the iframe on close so playback stops immediately.
 */
function initVideoModal() {
  const openBtn = document.getElementById("open-video-modal");
  const modal = document.getElementById("video-modal");
  const modalCard = document.getElementById("video-modal-card");
  const closeBtn = document.getElementById("close-video-modal");
  const playerContainer = document.getElementById("video-player-container");

  if (!openBtn || !modal || !modalCard || !closeBtn || !playerContainer) return;

  const openModal = () => {
    const videoId = openBtn.dataset.videoId || "I3XCKUXrgaI";
    const startSec = parseInt(openBtn.dataset.start || "0", 10);
    const startParam = startSec > 0 ? `&start=${startSec}` : "";

    playerContainer.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&playsinline=1${startParam}"
        title="Is it Stress or Anxiety? - By Dr. Kenison Shrestha"
        class="w-full h-full border-0"
        referrerpolicy="strict-origin-when-cross-origin"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowfullscreen
      ></iframe>
    `;

    modal.classList.remove("hidden");
    modal.classList.add("flex");
    document.body.style.overflow = "hidden";

    requestAnimationFrame(() => {
      modal.classList.remove("opacity-0");
      modalCard.classList.remove("scale-95");
      modalCard.classList.add("scale-100");
    });
  };

  const closeModal = () => {
    modal.classList.add("opacity-0");
    modalCard.classList.remove("scale-100");
    modalCard.classList.add("scale-95");
    document.body.style.overflow = "";

    setTimeout(() => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
      playerContainer.innerHTML = "";
    }, 250);
  };

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}
