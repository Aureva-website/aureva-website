// =========================================================================
// EASY CONFIGURATION: PASTE YOUR WHATSAPP LINK BELOW
// Example: "https://wa.me/923001234567?text=Hi%20AUREVA,%20I%20want%20a%20website!"
// =========================================================================
const WHATSAPP_LINK = "https://wa.me/923000000000?text=Hi%20AUREVA%2C%20I%20want%20to%20discuss%20a%20website%20project.";

// Apply WhatsApp link to all buttons automatically
document.addEventListener("DOMContentLoaded", () => {
  const whatsappButtons = document.querySelectorAll("[data-whatsapp]");
  whatsappButtons.forEach((btn) => {
    btn.setAttribute("href", WHATSAPP_LINK);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });

  // Mobile Menu Toggle
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => mobileMenu.classList.add("hidden"));
    });
  }

  // Scroll Reveal Animation
  const reveals = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  reveals.forEach((el) => revealObserver.observe(el));

  // Animated Counters (970+ and 900+)
  const counters = document.querySelectorAll(".counter");
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const counter = entry.target;
          const target = +counter.getAttribute("data-target");
          const duration = 1600;
          const stepTime = 20;
          const steps = duration / stepTime;
          const increment = target / steps;
          let current = 0;

          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              counter.innerText = target;
              clearInterval(timer);
            } else {
              counter.innerText = Math.floor(current);
            }
          }, stepTime);

          counterObserver.unobserve(counter);
        }
      });
    },
    { threshold: 0.4 }
  );
  counters.forEach((c) => counterObserver.observe(c));
});
