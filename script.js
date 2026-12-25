/**
 * Skill Nexis Internship - Week 2 Assignment
 * Interactive Image Gallery & Responsive Navigation
 * Concepts: DOM Selection, Event Listeners, Modal State & Keyboard Accessibility
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Collect DOM elements for the Interactive Image Gallery and Lightbox
  const galleryTriggers = Array.from(document.querySelectorAll(".gallery-trigger"));
  const lightbox = document.getElementById("lightbox");
  const lightboxDialog = lightbox.querySelector(".lightbox-dialog");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  const closeButton = document.getElementById("lightbox-close");
  const prevButton = document.getElementById("lightbox-prev");
  const nextButton = document.getElementById("lightbox-next");

  // Mobile navigation elements
  const navToggle = document.getElementById("nav-toggle");
  const primaryNav = document.getElementById("primary-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  // Build gallery metadata list directly from the rendered 8 gallery cards
  const galleryItems = galleryTriggers.map((trigger) => {
    const img = trigger.querySelector(".gallery-img");
    const title = trigger.querySelector(".gallery-item-title");
    const subtitle = trigger.querySelector(".gallery-item-subtitle");

    return {
      src: img.getAttribute("src"),
      alt: img.getAttribute("alt"),
      title: title ? title.textContent.trim() : "",
      subtitle: subtitle ? subtitle.textContent.trim() : "",
    };
  });

  let currentIndex = 0;
  let lastFocusedTrigger = null;

  /**
   * Updates the lightbox image, title, subtitle, and counter for a given index.
   * Wraps around safely so Next/Previous navigation loops across all 8 images.
   */
  function renderLightboxItem(index) {
    if (galleryItems.length === 0) return;

    currentIndex = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentIndex];

    lightboxImage.src = item.src;
    lightboxImage.alt = item.alt;
    lightboxTitle.textContent = item.title;
    lightboxCaption.textContent = item.subtitle;
    lightboxCounter.textContent = `${currentIndex + 1} / ${galleryItems.length}`;
  }

  /**
   * Opens the lightbox modal for the clicked gallery item and prevents background scroll.
   */
  function openLightbox(index, triggerElement) {
    lastFocusedTrigger = triggerElement || null;
    renderLightboxItem(index);
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeButton.focus();
  }

  /**
   * Closes the lightbox modal and restores focus to the card that opened it.
   */
  function closeLightbox() {
    if (lightbox.getAttribute("aria-hidden") === "true") return;

    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";

    if (lastFocusedTrigger) {
      lastFocusedTrigger.focus();
      lastFocusedTrigger = null;
    }
  }

  /**
   * Moves to the previous or next image inside the open lightbox.
   */
  function showPreviousImage() {
    renderLightboxItem(currentIndex - 1);
  }

  function showNextImage() {
    renderLightboxItem(currentIndex + 1);
  }

  // Attach click handlers to all 8 gallery cards
  galleryTriggers.forEach((trigger, index) => {
    trigger.addEventListener("click", () => {
      openLightbox(index, trigger);
    });
  });

  // Lightbox control buttons
  closeButton.addEventListener("click", closeLightbox);
  prevButton.addEventListener("click", showPreviousImage);
  nextButton.addEventListener("click", showNextImage);

  // Close when clicking outside the image card/controls on the dark backdrop
  lightbox.addEventListener("click", (event) => {
    const clickedInsideFigure = event.target.closest(".lightbox-figure");
    const clickedNavOrClose = event.target.closest(".lightbox-nav, .lightbox-close");

    if (!clickedInsideFigure && !clickedNavOrClose) {
      closeLightbox();
    }
  });

  // Prevent accidental click-through inside the dialog frame when clicking the figure itself
  lightboxDialog.addEventListener("click", (event) => {
    if (event.target === lightboxDialog) {
      closeLightbox();
    }
  });

  // Keyboard support: Escape closes lightbox, Left/Right arrows navigate images
  document.addEventListener("keydown", (event) => {
    const isLightboxOpen = lightbox.getAttribute("aria-hidden") === "false";
    if (!isLightboxOpen) return;

    if (event.key === "Escape") {
      closeLightbox();
    } else if (event.key === "ArrowLeft") {
      showPreviousImage();
    } else if (event.key === "ArrowRight") {
      showNextImage();
    }
  });

  // Mobile navigation toggle
  if (navToggle && primaryNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
});
