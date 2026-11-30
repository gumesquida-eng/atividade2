// NEXO — interações da Landing Page
const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactForm = document.querySelector("#contact-form");
const feedback = document.querySelector("#form-feedback");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!contactForm.checkValidity()) {
    contactForm.reportValidity();
    feedback.textContent = "Confira os campos e preencha as informações solicitadas.";
    feedback.style.color = "#a33b36";
    return;
  }
  const name = document.querySelector("#name").value.trim();
  feedback.textContent = `Obrigado, ${name}! A demonstração recebeu sua mensagem localmente. Nenhum dado foi enviado.`;
  feedback.style.color = "#4f7e27";
  contactForm.reset();
});
