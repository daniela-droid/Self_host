const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.classList.toggle("open");
  navigation.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navigation.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    menuToggle.classList.remove("open");
    navigation.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".main-nav a");

const updateActiveLink = () => {
  let current = "inicio";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 140) current = section.id;
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", updateActiveLink, { passive: true });

const contactForm = document.querySelector("#contact-form");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Consulta de ${formData.get("name")}`);
  const body = encodeURIComponent(
    `Nombre: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`
  );
  const submitButton = contactForm.querySelector('button[type="submit"]');
  submitButton.firstChild.textContent = "Mensaje preparado ";
  contactForm.reset();
  window.location.href = `mailto:hola@pandepueblo.es?subject=${subject}&body=${body}`;
  setTimeout(() => {
    submitButton.firstChild.textContent = "Enviar mensaje ";
  }, 2400);
});
