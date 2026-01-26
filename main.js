// ==============================
// Rubasowndhriya Portfolio JS
// Smooth Reveal + Menu + Loader
// ==============================

const qs = (s, p = document) => p.querySelector(s);
const qsa = (s, p = document) => [...p.querySelectorAll(s)];

/* Loader */
window.addEventListener("load", () => {
  const loader = qs("#loader");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 450);
    setTimeout(() => loader.remove(), 1000);
  }
});

/* Year */
const year = qs("#year");
if (year) year.textContent = new Date().getFullYear();

/* Mobile Menu */
const hamburger = qs("#hamburger");
const mobileMenu = qs("#mobileMenu");

if (hamburger && mobileMenu) {
  hamburger.addEventListener("click", () => {
    mobileMenu.classList.toggle("open");
  });

  // Close when clicking a link
  qsa("#mobileMenu a").forEach((a) => {
    a.addEventListener("click", () => mobileMenu.classList.remove("open"));
  });

  // Close when clicking outside
  document.addEventListener("click", (e) => {
    const clickedInside =
      mobileMenu.contains(e.target) || hamburger.contains(e.target);
    if (!clickedInside) mobileMenu.classList.remove("open");
  });
}

/* Reveal Animation */
const revealEls = qsa(".reveal");

const revealObs = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        revealObs.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

revealEls.forEach((el) => revealObs.observe(el));
function openCert(element) {
  document.getElementById("certModal").style.display = "flex";
  document.getElementById("modalImg").src = element.querySelector("img").src;
}

function closeCert() {
  document.getElementById("certModal").style.display = "none";
}


/* Contact Form Fake Submit (demo) */
const contactForm = qs("#contactForm");
const formNote = qs("#formNote");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (formNote) {
      formNote.textContent =
        "✅ Message sent successfully (Demo). Connect backend to receive emails.";
    }
    contactForm.reset();
  });
}
