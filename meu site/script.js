
/* ========================================
   CONFIGURAÇÕES
======================================== */

const WHATSAPP_NUMBER = "5565992215837";

/* ========================================
   ANO AUTOMÁTICO
======================================== */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

/* ========================================
   MENU MOBILE
======================================== */

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu a");

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 700) {
            navMenu.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

/* ========================================
   FORMULÁRIO -> WHATSAPP
======================================== */

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim();
        const business = document.getElementById("business")?.value.trim();
        const service = document.getElementById("service")?.value;
        const details = document.getElementById("details")?.value.trim();

        if (!name || !business || !service) {
            if (formMessage) {
                formMessage.textContent = "Preencha os campos obrigatórios.";
            }
            return;
        }

        const message = `
Olá! Meu nome é ${name}.

Meu negócio: ${business}
Serviço desejado: ${service}

Detalhes: ${details || "Não informado"}

Gostaria de saber mais sobre os serviços da LandingPro.
        `;

        const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        if (formMessage) {
            formMessage.textContent = "Abrindo o WhatsApp...";
        }

        window.open(whatsappURL, "_blank", "noopener,noreferrer");
    });
}

/* ========================================
   ANIMAÇÕES DE ENTRADA
======================================== */

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefersReducedMotion) {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
} else {
    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach((element) => {
        observer.observe(element);
    });
}

/* ========================================
   BOTÃO FLUTUANTE DO WHATSAPP
======================================== */

const whatsappFloat = document.getElementById("whatsappFloat");

if (whatsappFloat) {
    const defaultMessage = "Olá! Gostaria de conhecer os serviços da LandingPro.";

    whatsappFloat.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`;
}
