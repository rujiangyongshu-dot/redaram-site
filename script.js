const GOOGLE_FORM_CONFIG = {
  formAction: "https://docs.google.com/forms/d/e/1FAIpQLSeiFDzGaGy9BkRd5ZT9-ComPEsMr6WFKLF-j8fj2HhStbpMYw/formResponse",
  fields: {
    company: "entry.932195510",
    name: "entry.98913840",
    phone: "entry.907831825",
    message: "entry.709055440"
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initializeMobileMenu();
  initializeFaq();
  initializeContactForm();
});

function initializeMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const mobilePanel = document.getElementById("mobilePanel");
  if (!menuToggle || !mobilePanel) return;

  menuToggle.addEventListener("click", () => {
    mobilePanel.classList.toggle("open");
    menuToggle.textContent = mobilePanel.classList.contains("open") ? "✕" : "☰";
  });

  mobilePanel.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobilePanel.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}

function initializeFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-q");
    if (!trigger) return;
    trigger.addEventListener("click", () => {
      item.classList.toggle("open");
    });
  });
}

function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");
  const formSuccess = document.getElementById("formSuccess");
  if (!contactForm) return;

  contactForm.action = GOOGLE_FORM_CONFIG.formAction;
  contactForm.target = "hidden_iframe";
  contactForm.method = "POST";

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const company = document.getElementById("company")?.value.trim() || "";
    const name = document.getElementById("name")?.value.trim() || "";
    const phone = document.getElementById("phone")?.value.trim() || "";
    const message = document.getElementById("message")?.value.trim() || "";

    if (!company || !name || !phone || !message) {
      alert("必須項目をご入力ください。");
      return;
    }

    contactForm.querySelectorAll('input[type="hidden"]').forEach((el) => el.remove());

    contactForm.appendChild(buildHiddenInput(GOOGLE_FORM_CONFIG.fields.company, company));
    contactForm.appendChild(buildHiddenInput(GOOGLE_FORM_CONFIG.fields.name, name));
    contactForm.appendChild(buildHiddenInput(GOOGLE_FORM_CONFIG.fields.phone, phone));
    contactForm.appendChild(buildHiddenInput(GOOGLE_FORM_CONFIG.fields.message, message));

    contactForm.submit();
    contactForm.reset();
    if (formSuccess) formSuccess.classList.add("show");
  });
}

function buildHiddenInput(name, value) {
  const input = document.createElement("input");
  input.type = "hidden";
  input.name = name;
  input.value = value;
  return input;
}