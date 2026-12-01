/* Pinta los proyectos desde data/proyectos.json (lo genera porfolio-github/perfil/generar_web.py). */
(function () {
  var grid = document.getElementById("pf-grid");
  var filtros = document.getElementById("pf-filtros");
  if (!grid) return;

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function tarjeta(p) {
    var stack = (p.stack || []).slice(0, 4).map(function (s) { return '<span class="pf-tag">' + esc(s) + "</span>"; }).join("");
    var enlaces = '<a class="pf-btn" href="' + esc(p.repo) + '" target="_blank" rel="noopener">Código</a>';
    if (p.demo) enlaces += '<a class="pf-btn pf-btn-sec" href="' + esc(p.demo) + '" target="_blank" rel="noopener">Demo</a>';
    var portada = p.cover
      ? '<a class="pf-img" href="' + esc(p.repo) + '" target="_blank" rel="noopener"><img loading="lazy" src="' + esc(p.cover) + '" alt="' + esc(p.titulo) + '" onerror="this.parentNode.classList.add(\'pf-img-vacia\');this.remove()"></a>'
      : '<a class="pf-img pf-img-vacia" href="' + esc(p.repo) + '" target="_blank" rel="noopener"></a>';
    return '<article class="pf-card' + (p.destacado ? " pf-dest" : "") + '" data-cat="' + esc(p.categoria) + '">' +
      portada +
      '<div class="pf-body">' +
      '<div class="pf-meta">' + (p.estado ? '<span class="pf-estado">' + esc(p.estado) + "</span><span>/</span>" : "") + "<span>" + esc(p.categoria) + "</span></div>" +
      "<h3>" + esc(p.titulo) + "</h3>" +
      "<p>" + esc(p.resumen || p.descripcion) + "</p>" +
      '<div class="pf-tags">' + stack + "</div>" +
      '<div class="pf-links">' + enlaces + "</div>" +
      "</div></article>";
  }

  fetch("data/proyectos.json", { cache: "no-cache" })
    .then(function (r) { return r.json(); })
    .then(function (datos) {
      var lista = datos.proyectos || [];
      var cats = ["Todos"].concat(datos.categorias || []);
      grid.innerHTML = lista.map(tarjeta).join("");
      var cuenta = document.getElementById("pf-cuenta");
      if (cuenta) cuenta.textContent = lista.length + " proyectos públicos";
      filtros.innerHTML = cats.map(function (c, i) {
        var n = c === "Todos" ? lista.length : lista.filter(function (p) { return p.categoria === c; }).length;
        return '<button class="pf-filtro' + (i === 0 ? " activo" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + " <small>" + n + "</small></button>";
      }).join("");
      filtros.addEventListener("click", function (e) {
        var b = e.target.closest(".pf-filtro");
        if (!b) return;
        filtros.querySelectorAll(".pf-filtro").forEach(function (x) { x.classList.remove("activo"); });
        b.classList.add("activo");
        var cat = b.getAttribute("data-cat");
        grid.querySelectorAll(".pf-card").forEach(function (card) {
          card.style.display = cat === "Todos" || card.getAttribute("data-cat") === cat ? "" : "none";
        });
      });
    })
    .catch(function (err) {
      grid.innerHTML = '<p>No se han podido cargar los proyectos. Están todos en <a href="https://github.com/pau-olive">github.com/pau-olive</a>.</p>';
      console.error(err);
    });
})();
