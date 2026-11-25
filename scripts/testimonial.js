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
  try {
    initTestimonialsCarousel();
  } catch (e) {
    console.error(e);
  }
});

/**
 * Cycles through testimonial slides defined in HTML using previous/next arrows
 * with auto-play that pauses on hover.
 */
function initTestimonialsCarousel() {
  const carousel = document.getElementById("testimonial-carousel");
  const slides = Array.from(
    document.querySelectorAll("[data-testimonial-slide]"),
  );
  const prevBtn = document.getElementById("prev-testimonial");
  const nextBtn = document.getElementById("next-testimonial");

  if (!carousel || slides.length < 2) return;

  let activeIndex = slides.findIndex(
    (slide) => !slide.classList.contains("hidden"),
  );
  if (activeIndex < 0) activeIndex = 0;

  let swapTimeout = null;
  let rafId = null;
  let autoTimer = null;

  const setSlideVisible = (slide, visible) => {
    slide.style.transition = "opacity 260ms ease, transform 260ms ease";
    slide.style.opacity = visible ? "1" : "0";
    slide.style.transform = visible ? "translateX(0)" : "translateX(0)";
  };

  const showSlide = (nextIndex, direction = 1) => {
    if (nextIndex === activeIndex || slides.length < 2) return;

    const currentSlide = slides[activeIndex];
    const incomingSlide = slides[nextIndex];
    const outX = direction >= 0 ? "-16px" : "16px";
    const inX = direction >= 0 ? "16px" : "-16px";

    if (swapTimeout) {
      clearTimeout(swapTimeout);
      swapTimeout = null;
    }
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }

    currentSlide.style.transition = "opacity 180ms ease, transform 180ms ease";
    currentSlide.style.opacity = "0";
    currentSlide.style.transform = `translateX(${outX})`;

    swapTimeout = setTimeout(() => {
      slides.forEach((slide) => {
        slide.classList.add("hidden");
        slide.style.opacity = "0";
        slide.style.transform = "translateX(0)";
      });

      incomingSlide.classList.remove("hidden");
      incomingSlide.style.transition = "none";
      incomingSlide.style.opacity = "0";
      incomingSlide.style.transform = `translateX(${inX})`;

      rafId = requestAnimationFrame(() => {
        incomingSlide.style.transition =
          "opacity 260ms ease, transform 260ms ease";
        incomingSlide.style.opacity = "1";
        incomingSlide.style.transform = "translateX(0)";
      });

      activeIndex = nextIndex;
    }, 180);
  };

  const goNext = () => {
    const nextIndex = (activeIndex + 1) % slides.length;
    showSlide(nextIndex, 1);
  };

  const goPrev = () => {
    const prevIndex = (activeIndex - 1 + slides.length) % slides.length;
    showSlide(prevIndex, -1);
  };

  const startAuto = () => {
    stopAuto();
    autoTimer = setInterval(goNext, 5500);
  };

  const stopAuto = () => {
    if (autoTimer) {
      clearInterval(autoTimer);
      autoTimer = null;
    }
  };

  nextBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    goNext();
    startAuto();
  });

  prevBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    goPrev();
    startAuto();
  });

  carousel.addEventListener("mouseenter", stopAuto);
  carousel.addEventListener("mouseleave", startAuto);

  slides.forEach((slide, idx) => {
    if (idx === activeIndex) {
      slide.classList.remove("hidden");
      setSlideVisible(slide, true);
    } else {
      slide.classList.add("hidden");
      setSlideVisible(slide, false);
    }
  });

  startAuto();
}
