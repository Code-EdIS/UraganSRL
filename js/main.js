const reveals = document.querySelectorAll(".reveal, .reveal-delay");

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("active");
  });
}, { threshold: 0.15 });

reveals.forEach(r => obs.observe(r));

const bar = document.getElementById("progress-bar");

if (bar) {
  window.addEventListener("scroll", () => {
    const h = document.body.scrollHeight - window.innerHeight;
    bar.style.width = (window.scrollY / h) * 100 + "%";
  });
}