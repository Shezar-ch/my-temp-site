/* The Skin Aesthetics — interactions */
(function () {
  "use strict";

  // ----- Year -----
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // ----- Theme toggle (persisted) -----
  const root = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const stored = localStorage.getItem("tsa-theme");
  if (stored === "dark") root.setAttribute("data-theme", "dark");
  themeBtn?.addEventListener("click", () => {
    const isDark = root.getAttribute("data-theme") === "dark";
    if (isDark) { root.removeAttribute("data-theme"); localStorage.setItem("tsa-theme", "light"); }
    else { root.setAttribute("data-theme", "dark"); localStorage.setItem("tsa-theme", "dark"); }
  });

  // ----- Sticky nav shadow -----
  const nav = document.getElementById("nav");
  const onScroll = () => {
    if (!nav) return;
    nav.classList.toggle("scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ----- Mobile menu -----
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  menuBtn?.addEventListener("click", () => navLinks?.classList.toggle("open"));
  navLinks?.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );

  // ----- Reveal on scroll -----
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("visible"));
  }

  // ----- Contact form (no backend — opens WhatsApp prefilled) -----
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    const phone = (data.get("phone") || "").toString().trim();
    if (!name || !phone) {
      status.textContent = "Please enter your name and phone number.";
      return;
    }
    const message = [
      `Hi! I'd like to book a consultation.`,
      `Name: ${name}`,
      `Phone: ${phone}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
      `Treatment: ${data.get("treatment") || "—"}`,
      data.get("message") ? `Note: ${data.get("message")}` : "",
    ].filter(Boolean).join("\n");
    status.textContent = "Opening WhatsApp…";
    window.open(`https://wa.me/923079909732?text=${encodeURIComponent(message)}`, "_blank", "noopener");
    setTimeout(() => { status.textContent = "Thanks! We'll be in touch shortly."; form.reset(); }, 800);
  });
})();
