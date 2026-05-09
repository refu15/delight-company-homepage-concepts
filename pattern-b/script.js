document.documentElement.classList.add("js-enabled");

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", (event) => {
    const targetId = anchor.getAttribute("href");
    if (!targetId || targetId === "#") return;
    const target = document.querySelector(targetId);
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

function wireFilter(buttonSelector, itemSelector, attributeName) {
  const buttons = document.querySelectorAll(buttonSelector);
  const items = document.querySelectorAll(itemSelector);

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.getAttribute(attributeName) || "all";
      buttons.forEach((item) => item.classList.remove("is-active"));
      button.classList.add("is-active");

      items.forEach((item) => {
        const category = item.getAttribute("data-category");
        item.classList.toggle("is-hidden", filter !== "all" && category !== filter);
      });
    });
  });
}

wireFilter("[data-filter]", '[data-filter-list="stores"] [data-category]', "data-filter");
wireFilter("[data-news-filter]", '[data-filter-list="news"] [data-category]', "data-news-filter");

const contactForm = document.querySelector("[data-contact-form]");
const statusText = document.querySelector(".form-status");

if (contactForm && statusText) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!(form instanceof HTMLFormElement)) return;

    if (!form.checkValidity()) {
      statusText.textContent = "未入力または形式が正しくない項目があります。";
      form.reportValidity();
      return;
    }

    statusText.textContent = "デモ送信を受け付けました。実際の送信処理は未接続です。";
    form.reset();
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});
