/* =========================================================
   PORTFOLIO SCRIPT – plain (vanilla) JavaScript, no libraries
   Each feature is in its own numbered block so it is easy to
   read, change or remove.
   ========================================================= */

// JavaScript is running, so remove the "no-js" fallback class
document.documentElement.classList.remove("no-js");

/* ---------- 1. FOOTER YEAR ---------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ---------- 2. DARK / LIGHT MODE TOGGLE ---------- */
const themeToggle = document.getElementById("themeToggle");

// Read a saved theme (wrapped in try/catch because some browsers block storage)
function getSavedTheme() {
  try { return localStorage.getItem("theme"); } catch (e) { return null; }
}
function saveTheme(theme) {
  try { localStorage.setItem("theme", theme); } catch (e) { /* ignore */ }
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const next = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-label", "Switch to " + next + " mode");
}

applyTheme(getSavedTheme() || "dark");

themeToggle.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  const newTheme = current === "dark" ? "light" : "dark";
  applyTheme(newTheme);
  saveTheme(newTheme);
});


/* ---------- 3. HAMBURGER MENU (mobile) ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");
const navbar = document.getElementById("navbar");

function closeMenu() {
  hamburger.classList.remove("open");
  navLinks.classList.remove("open");
  navbar.classList.remove("menu-open");
  hamburger.setAttribute("aria-expanded", "false");
  hamburger.setAttribute("aria-label", "Open menu");
}

hamburger.addEventListener("click", function () {
  const isOpen = navLinks.classList.toggle("open");
  hamburger.classList.toggle("open", isOpen);
  navbar.classList.toggle("menu-open", isOpen);
  hamburger.setAttribute("aria-expanded", String(isOpen));
  hamburger.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
});

// Close the menu after a link is clicked (smooth scrolling itself is done in CSS)
document.querySelectorAll(".nav-link").forEach(function (link) {
  link.addEventListener("click", closeMenu);
});


/* ---------- 4. NAVBAR BACKGROUND + BACK-TO-TOP BUTTON ---------- */
const backToTop = document.getElementById("backToTop");

function onScroll() {
  const y = window.scrollY;
  navbar.classList.toggle("scrolled", y > 30);       // solid navbar after scrolling a bit
  backToTop.classList.toggle("show", y > 500);       // show the button further down
}
window.addEventListener("scroll", onScroll);
onScroll();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


/* ---------- 5. ACTIVE NAVIGATION HIGHLIGHT ---------- */
// Find the section currently in the middle of the screen and highlight its link
const sections = document.querySelectorAll("main section[id]");
const allNavLinks = document.querySelectorAll(".nav-link");

function highlightNav() {
  const middle = window.scrollY + window.innerHeight / 3;
  let currentId = "home";

  sections.forEach(function (section) {
    if (section.offsetTop <= middle) {
      currentId = section.id;
    }
  });

  allNavLinks.forEach(function (link) {
    const matches = link.getAttribute("href") === "#" + currentId;
    // Only change the highlight if this section has a link in the menu
    if (document.querySelector('.nav-link[href="#' + currentId + '"]')) {
      link.classList.toggle("active", matches);
    }
  });
}
window.addEventListener("scroll", highlightNav);
highlightNav();


/* ---------- 6. SCROLL REVEAL ANIMATIONS + SKILL BARS ---------- */
const revealItems = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");

      // If the revealed element contains skill bars, fill them in
      entry.target.querySelectorAll(".skill").forEach(function (skill) {
        skill.querySelector(".bar span").style.width = skill.dataset.level + "%";
      });

      revealObserver.unobserve(entry.target); // animate only once
    }
  });
}, { threshold: 0.12 });

revealItems.forEach(function (item, index) {
  // Small stagger so cards in a row appear one after another
  item.style.transitionDelay = (index % 3) * 0.08 + "s";
  revealObserver.observe(item);
});


/* ---------- 7. TYPING ANIMATION (hero) ---------- */
// EDIT these words to describe yourself
const typingWords = [
  "M.Tech student at CUSAT",
  "aspiring software developer",
  "exploring AI & machine learning",
  "building for the web",
  "always learning"
];

const typingText = document.getElementById("typingText");
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const word = typingWords[wordIndex];

  if (deleting) {
    charIndex--;
  } else {
    charIndex++;
  }
  typingText.textContent = word.slice(0, charIndex);

  let delay = deleting ? 45 : 90;

  if (!deleting && charIndex === word.length) {
    delay = 1600;          // pause when the word is complete
    deleting = true;
  } else if (deleting && charIndex === 0) {
    deleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 350;
  }
  setTimeout(typeLoop, delay);
}

// Users who prefer reduced motion just see the first phrase
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typingText.textContent = typingWords[0];
} else {
  typeLoop();
}


/* ---------- 8. REUSABLE FILTER FUNCTION ---------- */
// Used by both the Achievements and Projects filters.
// buttonsId  = id of the button group
// cardSelector = which cards to show/hide
// attribute  = the data-* attribute to compare (e.g. "category")
function setupFilter(buttonsId, cardSelector, attribute, emptyMsgId) {
  const group = document.getElementById(buttonsId);
  const cards = document.querySelectorAll(cardSelector);
  const emptyMsg = emptyMsgId ? document.getElementById(emptyMsgId) : null;

  group.addEventListener("click", function (event) {
    const button = event.target.closest(".filter-btn");
    if (!button) return;

    // Update which button looks active
    group.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Show matching cards, hide the rest
    const filter = button.dataset.filter;
    let shown = 0;
    cards.forEach(function (card) {
      const match = filter === "all" || card.dataset[attribute] === filter;
      card.classList.toggle("hide", !match);
      if (match) {
        card.classList.add("visible"); // make sure revealed cards are visible
        shown++;
      }
    });

    if (emptyMsg) emptyMsg.hidden = shown > 0;
  });
}

setupFilter("achievementFilters", ".achievement-card", "category", "achievementEmpty");
setupFilter("projectFilters", ".project-card", "tech");


/* ---------- 9. ACHIEVEMENT & PROJECT COUNTERS ---------- */
// Numbers are counted from the cards on the page, so they always stay correct.
function animateCount(element, target) {
  let current = 0;
  const step = Math.max(1, Math.ceil(target / 30));
  const timer = setInterval(function () {
    current = Math.min(current + step, target);
    element.textContent = current;
    if (current >= target) clearInterval(timer);
  }, 40);
}

const statsBox = document.querySelector(".achievement-stats");
const statObserver = new IntersectionObserver(function (entries) {
  if (!entries[0].isIntersecting) return;

  document.querySelectorAll("[data-stat]").forEach(function (el) {
    const category = el.dataset.stat;
    const selector = category === "all"
      ? ".achievement-card"
      : '.achievement-card[data-category="' + category + '"]';
    animateCount(el, document.querySelectorAll(selector).length);
  });
  statObserver.disconnect();
}, { threshold: 0.4 });
statObserver.observe(statsBox);

// "Projects listed" number in the About section
document.querySelectorAll('[data-count="projects"]').forEach(function (el) {
  el.textContent = document.querySelectorAll(".project-card").length;
});


/* ---------- 10. INTERACTIVE PROJECT CARDS (3D tilt) ---------- */
// The card tilts slightly towards the mouse. Only on devices with a real mouse.
if (window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
  document.querySelectorAll(".project-card").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;   // -0.5 to 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform =
        "perspective(800px) rotateY(" + x * 8 + "deg) rotateX(" + -y * 8 + "deg) translateY(-6px)";
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}


/* ---------- 11. CERTIFICATE PREVIEW (modal) ---------- */
const modal = document.getElementById("certModal");
const modalTitle = document.getElementById("modalTitle");
const modalMeta = document.getElementById("modalMeta");
const modalImage = document.getElementById("modalImage");
let lastFocused = null;

function openModal(card) {
  lastFocused = document.activeElement;
  modalTitle.textContent = card.dataset.title;
  modalMeta.textContent = card.dataset.issuer + " · " + card.dataset.date;

  // Show the certificate image if one is set, otherwise a helpful placeholder
  modalImage.innerHTML = "";
  if (card.dataset.img) {
    const img = document.createElement("img");
    img.src = card.dataset.img;
    img.alt = card.dataset.title + " certificate";
    modalImage.appendChild(img);
  } else {
    modalImage.textContent =
      "Certificate image placeholder – add the image path in data-img on this card in index.html.";
  }

  modal.hidden = false;
  document.body.style.overflow = "hidden";        // stop the page scrolling behind the modal
  modal.querySelector(".modal-close").focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

document.querySelectorAll(".view-cert").forEach(function (button) {
  button.addEventListener("click", function () {
    openModal(button.closest(".cert-card"));
  });
});

// Close by clicking the × button or the dark background
modal.addEventListener("click", function (e) {
  if (e.target.hasAttribute("data-close")) closeModal();
});

// Close with the Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});


/* ---------- 12. TOAST MESSAGE + PLACEHOLDER LINKS ---------- */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 2800);
}

// Links marked data-placeholder-link that still point to "#" show a reminder
document.querySelectorAll("[data-placeholder-link]").forEach(function (link) {
  link.addEventListener("click", function (e) {
    if (link.getAttribute("href") === "#") {
      e.preventDefault();
      showToast("Link coming soon – add the real URL in index.html.");
    }
  });
});


/* ---------- 13. PROFILE PHOTO FALLBACK ---------- */
// If images/profile.jpg doesn't exist yet, hide the broken image so the initials show.
document.querySelectorAll(".img-with-fallback").forEach(function (img) {
  function hide() { img.style.display = "none"; }
  if (img.complete && img.naturalWidth === 0) hide();   // already failed before this script ran
  img.addEventListener("error", hide);
});


/* ---------- 14. CONTACT FORM VALIDATION ---------- */
const form = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

// EDIT: the email address messages should go to
const MY_EMAIL = "your.email@example.com";

// Show or clear an error under one field
function setError(input, message) {
  const group = input.parentElement;
  group.querySelector(".error-msg").textContent = message;
  group.classList.toggle("invalid", message !== "");
  group.classList.toggle("valid", message === "");
  input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

// Rules for each field – returns an error message, or "" when valid
function validateField(input) {
  const value = input.value.trim();

  if (value === "") return "This field is required.";

  if (input.id === "name" && value.length < 2) return "Please enter at least 2 characters.";

  if (input.id === "email") {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(value)) return "Please enter a valid email address.";
  }

  if (input.id === "subject" && value.length < 3) return "Subject should be at least 3 characters.";

  if (input.id === "message" && value.length < 10) return "Message should be at least 10 characters.";

  return "";
}

const fields = form.querySelectorAll("input, textarea");

// Check each field when the user leaves it, and re-check while typing after an error
fields.forEach(function (input) {
  input.addEventListener("blur", function () { setError(input, validateField(input)); });
  input.addEventListener("input", function () {
    if (input.parentElement.classList.contains("invalid")) {
      setError(input, validateField(input));
    }
  });
});

form.addEventListener("submit", function (e) {
  e.preventDefault();
  let firstInvalid = null;

  fields.forEach(function (input) {
    const error = validateField(input);
    setError(input, error);
    if (error && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    formStatus.className = "form-status";
    formStatus.textContent = "Please fix the highlighted fields.";
    return;
  }

  // This site has no server, so we don't pretend the message was sent.
  // Instead we open the visitor's email app with everything filled in.
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const subject = document.getElementById("subject").value.trim();
  const message = document.getElementById("message").value.trim();

  const body = message + "\n\n— " + name + " (" + email + ")";
  const mailto = "mailto:" + MY_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  formStatus.className = "form-status success";
  formStatus.textContent =
    "Looks good! Your email app should open with the message ready – press Send there to deliver it.";

  window.location.href = mailto;
});
