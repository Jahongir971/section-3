/* SCROLL REVEAL */
const options = { threshold: 0.18 };
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
    }
  });
}, options);

observer.observe(document.getElementById("about-text"));
observer.observe(document.getElementById("about-img"));
