/* Comportamentos globais do site — não precisa editar. Config em config.js */
(function () {
  const C = window.SITE_CONFIG || {};

  /* WhatsApp — clínica e empresas */
  const waURL = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.whatsappMsg || "");
  const waEmpURL = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.whatsappMsgEmpresa || "");
  const waPerfilURL = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(C.whatsappMsgPerfil || C.whatsappMsg || "");
  document.querySelectorAll(".js-wa").forEach(a => { a.href = waURL; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-wa-emp").forEach(a => { a.href = waEmpURL; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-wa-perfil").forEach(a => { a.href = waPerfilURL; a.target = "_blank"; a.rel = "noopener"; });

  /* Redes sociais */
  document.querySelectorAll(".js-ig").forEach(a => { a.href = C.instagram; a.target = "_blank"; a.rel = "noopener"; });
  document.querySelectorAll(".js-li").forEach(a => { a.href = C.linkedin; a.target = "_blank"; a.rel = "noopener"; });

  /* Formulários (class="js-form") → FormSubmit
     data-guia="1" no <form> marca o formulário do guia gratuito */
  const dir = location.pathname.replace(/[^/]*$/, "");
  const root = document.body.getAttribute("data-root") || "";
  document.querySelectorAll("form.js-form").forEach(f => {
    f.action = "https://formsubmit.co/" + C.formEmail;
    f.method = "POST";
    const next = document.createElement("input");
    next.type = "hidden"; next.name = "_next";
    next.value = location.origin + dir + root + "obrigado.html" + (f.dataset.guia === "1" ? "?guia=1" : "");
    f.appendChild(next);
  });

  /* Calendly (aparece só se configurado) */
  if (C.calendly) {
    document.querySelectorAll(".js-calendly-wrap").forEach(el => el.style.display = "");
    document.querySelectorAll(".js-calendly").forEach(a => { a.href = C.calendly; a.target = "_blank"; a.rel = "noopener"; });
  }

  /* Menu mobile */
  const burger = document.getElementById("burger");
  const navLinks = document.getElementById("navLinks");
  if (burger && navLinks) {
    burger.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  /* Link ativo na navegação (data-page no <body> ↔ data-nav no link) */
  const page = document.body.getAttribute("data-page");
  if (page) {
    document.querySelectorAll('.nav-links a[data-nav="' + page + '"]').forEach(a => a.classList.add("active"));
  }

  /* Animações de entrada */
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(es => {
      es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } });
    }, { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(el => io.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  /* Ano do rodapé */
  document.querySelectorAll(".js-ano").forEach(el => el.textContent = new Date().getFullYear());
})();
