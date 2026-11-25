document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  initStickyNavbar();
  initCounters();
  initWordByWordText();
  initLetterByLetterText();
  initAnimUp();
});

/**
 * Mobile menu toggle, link close, and outside-click close
 */
function initMobileMenu() {
  const menuBtn = document.getElementById("menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconHamburger = document.getElementById("icon-hamburger");
  const iconClose = document.getElementById("icon-close");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  if (!menuBtn || !mobileMenu) return;

  const toggleMenu = (forceClose = false) => {
    const isHidden = forceClose
      ? true
      : mobileMenu.classList.contains("hidden");

    if (forceClose || !isHidden) {
      mobileMenu.classList.add("hidden");
      iconHamburger?.classList.remove("hidden");
      iconClose?.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    } else {
      mobileMenu.classList.remove("hidden");
      iconHamburger?.classList.add("hidden");
      iconClose?.classList.remove("hidden");
      menuBtn.setAttribute("aria-expanded", "true");
    }
  };

  menuBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMenu();
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(true));
  });

  document.addEventListener("click", (e) => {
    if (!mobileMenu.contains(e.target) && !menuBtn.contains(e.target)) {
      toggleMenu(true);
    }
  });
}

/**
 * Adds a dark frosted background to the sticky navbar when scrolled
 */
function initStickyNavbar() {
  const navbar = document.getElementById("main-navbar");
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add("bg-[#2c1836]/90", "backdrop-blur-md", "shadow-lg");
    } else {
      navbar.classList.remove(
        "bg-[#2c1836]/90",
        "backdrop-blur-md",
        "shadow-lg",
      );
    }
  };

  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });
}

/**
 * Animates numbers from 0 to their target value (e.g., 2,000+ and 100+)
 * Usage: add `data-count="2000"` and optional `data-suffix="+"`
 */
function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const formatNumber = (num) => Math.round(num).toLocaleString("en-US");

  const animateCounter = (el) => {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = parseFloat(el.dataset.count || "0");
    const suffix = el.dataset.suffix ?? "+";
    const duration = parseInt(el.dataset.duration || "1600", 10);

    if (prefersReducedMotion || target <= 0) {
      el.textContent = `${formatNumber(target)}${suffix}`;
      return;
    }

    const startTime = performance.now();
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    const update = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutCubic(progress);
      const currentValue = target * easedProgress;

      el.textContent = `${formatNumber(currentValue)}${progress === 1 ? suffix : ""}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = `${formatNumber(target)}${suffix}`;
      }
    };

    requestAnimationFrame(update);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 },
  );

  counters.forEach((counter) => observer.observe(counter));
}

/**
 * Splits text nodes inside `[data-word-animate]` elements into words
 * and reveals them one by one with a staggered transition.
 */
function initWordByWordText() {
  const targets = document.querySelectorAll("[data-word-animate]");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const stepDelay = 90;

  const prepareWords = (el) => {
    if (el.dataset.wordPrepared === "true") return [];
    el.dataset.wordPrepared = "true";

    const createdSpans = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];

    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        textNodes.push(node);
      }
    }

    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      const parts = textNode.nodeValue.split(/(\s+)/);

      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const wordSpan = document.createElement("span");
          wordSpan.className = "word-reveal";
          wordSpan.textContent = part;
          fragment.appendChild(wordSpan);
          createdSpans.push(wordSpan);
        }
      });

      textNode.parentNode.replaceChild(fragment, textNode);
    });

    return createdSpans;
  };

  const revealWords = (spans, baseDelay = 120) => {
    spans.forEach((span, index) => {
      const delay = prefersReducedMotion ? 0 : baseDelay + index * stepDelay;
      setTimeout(() => {
        span.classList.add("is-visible");
      }, delay);
    });
  };

  targets.forEach((el) => {
    const spans = prepareWords(el);
    if (!spans.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealWords(spans, 0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealWords(spans, 140);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
  });
}

/**
 * Splits text nodes inside `[data-letter-animate]` elements into individual
 * letters (grouped by word so line wraps stay clean) and reveals them smoothly.
 */
function initLetterByLetterText() {
  const targets = document.querySelectorAll("[data-letter-animate]");
  if (!targets.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  const stepDelay = 38;

  const prepareLetters = (el) => {
    if (el.dataset.letterPrepared === "true") return [];
    el.dataset.letterPrepared = "true";

    const createdSpans = [];
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    const textNodes = [];

    let node;
    while ((node = walker.nextNode())) {
      if (node.nodeValue && node.nodeValue.trim().length > 0) {
        textNodes.push(node);
      }
    }

    textNodes.forEach((textNode) => {
      const fragment = document.createDocumentFragment();
      const parts = textNode.nodeValue.split(/(\s+)/);

      parts.forEach((part) => {
        if (!part) return;
        if (/^\s+$/.test(part)) {
          fragment.appendChild(document.createTextNode(part));
        } else {
          const wordWrapper = document.createElement("span");
          wordWrapper.className = "letter-word";

          Array.from(part).forEach((char) => {
            const charSpan = document.createElement("span");
            charSpan.className = "letter-reveal";
            charSpan.textContent = char;
            wordWrapper.appendChild(charSpan);
            createdSpans.push(charSpan);
          });

          fragment.appendChild(wordWrapper);
        }
      });

      textNode.parentNode.replaceChild(fragment, textNode);
    });

    return createdSpans;
  };

  const revealLetters = (spans, baseDelay = 120) => {
    spans.forEach((span, index) => {
      const delay = prefersReducedMotion ? 0 : baseDelay + index * stepDelay;
      setTimeout(() => {
        span.classList.add("is-visible");
      }, delay);
    });
  };

  targets.forEach((el) => {
    const spans = prepareLetters(el);
    if (!spans.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealLetters(spans, 0);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealLetters(spans, 120);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 },
    );

    observer.observe(el);
  });
}

// Fade-up animation for elements with `.anim-up`
function initAnimUp() {
  const items = document.querySelectorAll(".anim-up");
  if (!items.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05 },
  );

  items.forEach((el) => observer.observe(el));
}
