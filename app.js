const menu = document.querySelector("#menu");
const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = window.matchMedia("(max-width: 760px)");

function setMenu(open) {
  menu.hidden = mobileNav.matches && !open;
  menuToggle.setAttribute("aria-expanded", String(mobileNav.matches && open));
}

function syncNavigation() {
  menuToggle.hidden = !mobileNav.matches;
  setMenu(false);
}

syncNavigation();
mobileNav.addEventListener("change", syncNavigation);
menuToggle.addEventListener("click", () => setMenu(menu.hidden));
menu.addEventListener("click", (event) => {
  if (mobileNav.matches && event.target.closest("a")) {
    setMenu(false);
    menuToggle.focus({ preventScroll: true });
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobileNav.matches && !menu.hidden) {
    setMenu(false);
    menuToggle.focus();
  }
});

const config = window.coderHubContact;
if (config && /^[1-9]\d{6,14}$/.test(config.whatsappNumber)) {
  const whatsapp = new URL("https://wa.me/" + config.whatsappNumber);
  if (config.whatsappMessage) whatsapp.searchParams.set("text", config.whatsappMessage);
  document.querySelector("[data-whatsapp]").href = whatsapp.href;
}

const form = document.querySelector("#contact-form");
const status = document.querySelector("#form-status");
for (const link of document.querySelectorAll("[data-interest]")) {
  link.addEventListener("click", () => {
    form.elements.interes.value = link.dataset.interest;
    status.textContent = "";
  });
}

form.addEventListener("input", () => {
  status.textContent = "";
  form.elements.nombre.setCustomValidity("");
  form.elements.mensaje.setCustomValidity("");
});
form.addEventListener("submit", (event) => {
  event.preventDefault();
  for (const field of [form.elements.nombre, form.elements.mensaje]) {
    if (field.value.trim()) continue;
    field.setCustomValidity("Escribe al menos un carácter distinto de un espacio.");
    field.reportValidity();
    return;
  }
  form.reset();
  status.textContent = "Formulario validado. No se envió ni se guardó ningún dato.";
});
document.querySelector("#contact-fields").disabled = false;
