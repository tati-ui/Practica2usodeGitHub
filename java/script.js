/* ============================================================
   MENÚ RESPONSIVE
   ============================================================ */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  nav.classList.toggle("nav-open");
  menuBtn.classList.toggle("open");
});


/* ============================================================
   SCROLL SUAVE A SECCIONES
   ============================================================ */

document.querySelectorAll("a[href^='#']").forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 60,
        behavior: "smooth"
      });

      // Cerrar menú móvil al seleccionar un link
      nav.classList.remove("nav-open");
      menuBtn.classList.remove("open");
    }
  });
});


/* ============================================================
   VALIDACIÓN SENCILLA DEL FORMULARIO
   ============================================================ */

const form = document.querySelector(".contact-form");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();
    const email = form.querySelector("input[type='email']").value.trim();

    if (!name || !email) {
      alert("Por favor completá los campos obligatorios.");
      return;
    }

    alert("Mensaje enviado con éxito ✨");
    form.reset();
  });
}


/* ============================================================
   ANIMACIÓN SUAVE AL CARGAR ELEMENTOS
   ============================================================ */

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("fade-in");
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll("section, .card, .plan, .stat").forEach(el => {
  observer.observe(el);
});

