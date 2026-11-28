const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("is-open", !open);
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

const lightbox = document.querySelector(".lightbox");
const dialog = lightbox.querySelector(".lightbox-dialog");
const photo = lightbox.querySelector("img");
const caption = lightbox.querySelector("figcaption");
const closeButton = lightbox.querySelector(".lightbox-close");
const prevButton = lightbox.querySelector(".lightbox-prev");
const nextButton = lightbox.querySelector(".lightbox-next");

let shots = [];
let index = 0;
let lastFocus = null;

function show(i) {
  index = (i + shots.length) % shots.length;
  const shot = shots[index];
  photo.src = shot.dataset.src;
  photo.alt = shot.dataset.alt || "";
  caption.textContent = shot.dataset.alt || "";
  prevButton.hidden = shots.length < 2;
  nextButton.hidden = shots.length < 2;
}

function openGallery(list, start) {
  shots = list;
  lastFocus = document.activeElement;
  show(start);
  lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  closeButton.focus();
}

function closeGallery() {
  lightbox.hidden = true;
  document.body.classList.remove("lightbox-open");
  photo.removeAttribute("src");
  if (lastFocus) lastFocus.focus();
}

document.querySelectorAll("[data-gallery]").forEach((gallery) => {
  const list = [...gallery.querySelectorAll(".shot")];
  list.forEach((shot, i) => {
    if (!shot.getAttribute("aria-label")) {
      shot.setAttribute("aria-label", shot.dataset.alt || "Open photograph");
    }
    shot.addEventListener("click", () => openGallery(list, i));
  });
});

closeButton.addEventListener("click", closeGallery);
prevButton.addEventListener("click", () => show(index - 1));
nextButton.addEventListener("click", () => show(index + 1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeGallery();
});

document.addEventListener("keydown", (event) => {
  if (lightbox.hidden) return;
  if (event.key === "Escape") closeGallery();
  if (event.key === "ArrowLeft") show(index - 1);
  if (event.key === "ArrowRight") show(index + 1);
});

dialog.addEventListener("keydown", (event) => {
  if (event.key !== "Tab") return;
  const focusable = [...dialog.querySelectorAll("button")].filter((button) => !button.hidden);
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
