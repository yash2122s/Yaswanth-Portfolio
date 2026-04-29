const profile = {
  name: "Yaswanth Veeravalli",
  initials: "YV",
  title: "I like building and understanding systems.",
  email: "yaswanth.veeravalli1@gmail.com",
  location: "Hyderabad Area",
  linkedin: "https://www.linkedin.com/in/yaswanth-veeravalli-f7/",
  github: "https://github.com/yash2122s",
};

document.title = `Portfolio | ${profile.name}`;
document.querySelectorAll(".brand-name, #footer-name").forEach((item) => {
  item.textContent = profile.name;
});

const contactLinks = document.querySelectorAll(".contact-panel a");
contactLinks[0].textContent = profile.email;
contactLinks[0].href = `mailto:${profile.email}`;
contactLinks[1].textContent = profile.location;
contactLinks[2].href = profile.linkedin;
contactLinks[3].href = profile.github;

document.getElementById("year").textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll(
  ".metrics div, .section-heading, .project-card, .skill-item, .education-card, .grade-grid div, .timeline-item, .contact > div"
);

if ("IntersectionObserver" in window) {
  revealItems.forEach((item) => item.classList.add("reveal"));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
