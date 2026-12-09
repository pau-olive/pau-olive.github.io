/* Pinta los proyectos desde data/proyectos.json (lo genera porfolio-github/perfil/generar_web.py)
   con el mismo formato de rejilla y filtros que el resto de la web (tema Leven + Shuffle). */
(function ($) {
  var $grid = $("#portfolio-grid");
  var $filtros = $("#pf-filtros");
  if (!$grid.length) return;

  function esc(t) {
    return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function figura(p) {
    var img = p.cover || "img/default-project.png";
    return '<figure class="item standard" data-groups=\'' + esc(JSON.stringify([p.categoria])) + '\'>' +
      '<div class="portfolio-item-img">' +
      '<img loading="lazy" src="' + esc(img) + '" alt="' + esc(p.titulo) + '" onerror="this.onerror=null;this.src=\'img/default-project.png\'">' +
      '<a href="' + esc(p.repo) + '" target="_blank" rel="noopener"></a>' +
      "</div>" +
      '<i class="fab fa-github"></i>' +
      '<h4 class="name">' + esc(p.titulo) + "</h4>" +
      '<span class="category">' + esc(p.resumen || p.descripcion || "Proyecto técnico") + "</span>" +
      "</figure>";
  }

  $.getJSON("data/proyectos.json?v=" + Date.now()).done(function (datos) {
    var lista = datos.proyectos || [];
    var cats = (datos.categorias || []).filter(function (c) {
      return lista.some(function (p) { return p.categoria === c; });
    });

    $filtros.html('<li class="active"><a class="filter" data-group="all">Todos</a></li>' +
      cats.map(function (c) { return '<li><a class="filter" data-group="' + esc(c) + '">' + esc(c) + "</a></li>"; }).join(""));
    $grid.html(lista.map(figura).join(""));

    $grid.imagesLoaded(function () {
      $grid.shuffle({ speed: 450, itemSelector: "figure" });
    });

    $filtros.on("click", ".filter", function (e) {
      e.preventDefault();
      $filtros.find("li").removeClass("active");
      $(this).parent().addClass("active");
      $grid.shuffle("shuffle", $(this).attr("data-group"));
    });
  }).fail(function () {
    $grid.html('<p>No se han podido cargar los proyectos. Están todos en <a href="https://github.com/pau-olive">github.com/pau-olive</a>.</p>');
  });
})(jQuery);
