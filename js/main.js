(function () {
  const $ = (sel) => document.querySelector(sel);
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // ---------- Textos simples ----------
  document.querySelectorAll("[data-field]").forEach((el) => {
    el.textContent = DATA[el.dataset.field] ?? "";
  });
  document.title = `${DATA.nombre} — ${DATA.rol}`;
  $("#year").textContent = new Date().getFullYear();

  // ---------- Foto ----------
  $("#heroFoto").innerHTML = DATA.foto
    ? `<img src="${esc(DATA.foto)}" alt="Foto de ${esc(DATA.nombre)}" />`
    : `<span class="hero__initials">${esc(DATA.iniciales)}</span>`;

  // ---------- Sobre mí ----------
  $("#sobreMi").innerHTML = DATA.sobreMi.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#datos").innerHTML = DATA.datos
    .map((d) => `<div><dt>${esc(d.etiqueta)}</dt><dd>${esc(d.valor)}</dd></div>`)
    .join("");

  // ---------- Qué hago ----------
  $("#queHago").innerHTML = DATA.queHago
    .map(
      (c) => `<article class="card">
        <span class="card__icon" aria-hidden="true">${esc(c.icono)}</span>
        <h3>${esc(c.titulo)}</h3>
        <p>${esc(c.texto)}</p>
      </article>`
    )
    .join("");

  // ---------- Experiencia y estudios ----------
  const renderTimeline = (items) =>
    items
      .map(
        (t) => `<li class="timeline__item">
        <span class="timeline__period">${esc(t.periodo)}</span>
        <h3>${esc(t.titulo)}</h3>
        <p class="timeline__place">${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">${esc(t.lugar)} ↗</a>` : esc(t.lugar)}</p>
        <p>${esc(t.texto)}</p>
      </li>`
      )
      .join("");
  $("#experienciaLista").innerHTML = renderTimeline(DATA.experiencia);
  $("#estudiosLista").innerHTML = renderTimeline(DATA.estudios);

  // ---------- Proyectos ----------
  $("#proyectosGrid").innerHTML = DATA.proyectos
    .map(
      (p, i) => `<article class="project">
        <div class="project__media">${
          p.imagen
            ? `<img src="${esc(p.imagen)}" alt="${esc(p.titulo)}" loading="lazy" />`
            : `<span class="project__placeholder" style="--h:${(i * 22) % 88}">${String(i + 1).padStart(2, "0")}</span>`
        }</div>
        <div class="project__body">
          <h3>${esc(p.titulo)}</h3>
          <p>${esc(p.texto)}</p>
          <ul class="tags">${(p.etiquetas || []).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
          <div class="project__links">${(p.links || [])
            .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.texto)} ↗</a>`)
            .join("")}</div>
        </div>
      </article>`
    )
    .join("");

  // ---------- Contacto ----------
  const c = DATA.contacto;
  $("#contactoTexto").textContent = c.texto;
  const mail = $("#contactoEmail");
  mail.textContent = c.email;
  mail.href = `mailto:${c.email}`;
  $("#redes").innerHTML = c.redes
    .map((r) => `<li><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nombre)} ↗</a></li>`)
    .join("");

  // ---------- Menú móvil ----------
  const toggle = $("#navToggle");
  const nav = $("#nav");
  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  };
  toggle.addEventListener("click", () => setOpen(!nav.classList.contains("is-open")));
  document.querySelectorAll("#navMenu a").forEach((a) => a.addEventListener("click", () => setOpen(false)));

  // Sombra de la barra al scrollear
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ---------- Aparición al scrollear ----------
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
