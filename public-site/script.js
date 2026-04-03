const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".site-nav");
const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = [...document.querySelectorAll("main section[id], footer[id]")];
const currentPage = document.body.dataset.page;

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

const setPageActiveLink = () => {
  if (!currentPage) {
    return;
  }

  navLinks.forEach((link) => {
    const active = link.dataset.nav === currentPage;
    link.classList.toggle("is-active", active);
  });
};

const setSectionActiveLink = () => {
  if (currentPage !== "home" || sections.length === 0) {
    return;
  }

  const marker = window.scrollY + window.innerHeight * 0.25;
  let currentId = sections[0]?.id;

  sections.forEach((section) => {
    if (section.offsetTop <= marker) {
      currentId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href?.startsWith("#") || href?.includes("#")) {
      const active = href.endsWith(`#${currentId}`);
      if (active) {
        link.classList.add("is-active");
      }
    }
  });
};

setPageActiveLink();
setSectionActiveLink();
window.addEventListener("scroll", setSectionActiveLink, { passive: true });
