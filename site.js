const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#nav");
document.documentElement.classList.add("enhanced");

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("is-open", open);
}

menuButton.addEventListener("click", () => setMenu(menuButton.getAttribute("aria-expanded") !== "true"));
navigation.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menuButton.focus();
  }
});
const desktop = window.matchMedia("(min-width: 721px)");
desktop.addEventListener("change", () => setMenu(false));

const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
function selectTab(selected) {
  for (const tab of tabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectTab(tab));
  tab.addEventListener("keydown", event => {
    const nextIndex = {
      ArrowLeft: (index - 1 + tabs.length) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: tabs.length - 1
    }[event.key];
    if (nextIndex === undefined) return;
    event.preventDefault();
    selectTab(tabs[nextIndex]);
    tabs[nextIndex].focus();
  });
});

const serviceNote = document.querySelector("#service-note");
document.querySelectorAll("[data-service]").forEach(link => {
  link.addEventListener("click", () => {
    serviceNote.textContent = "Serviço de interesse: " + link.dataset.service;
  });
});

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.remove("is-pending");
        observer.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px 16px" });
  for (const item of document.querySelectorAll(".reveal")) {
    if (item.getBoundingClientRect().top > window.innerHeight) {
      item.classList.add("is-pending");
      observer.observe(item);
    }
  }
}
