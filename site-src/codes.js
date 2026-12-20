// Repère les codes CIM-10 et les racines de GHM dans le texte en gras et les tableaux,
// pour les afficher dans une police où I, l et 1 ne se confondent pas.
(function () {
  var motif = /\b([A-Z]\d{2}(?:\.(?:\d{1,3}[-+]?|-))?-?|\d{2}[CKMZ]\d{2}[A-Z1-4]?)(?![\w.])/g;
  function marquer(racine) {
    racine.querySelectorAll(".md-content strong, .md-content td").forEach(function (el) {
      if (el.closest(".tim-cim, .mermaid, pre, code")) return;
      var marche = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      var noeuds = [];
      while (marche.nextNode()) noeuds.push(marche.currentNode);
      noeuds.forEach(function (n) {
        if (n.parentElement.closest(".tim-cim")) return;
        var t = n.nodeValue;
        motif.lastIndex = 0;
        if (!motif.test(t)) return;
        motif.lastIndex = 0;
        var frag = document.createDocumentFragment(), dernier = 0, m;
        while ((m = motif.exec(t))) {
          frag.appendChild(document.createTextNode(t.slice(dernier, m.index)));
          var s = document.createElement("span");
          s.className = "tim-cim";
          s.textContent = m[1];
          frag.appendChild(s);
          dernier = m.index + m[1].length;
        }
        frag.appendChild(document.createTextNode(t.slice(dernier)));
        n.parentNode.replaceChild(frag, n);
      });
    });
  }
  if (window.document$) document$.subscribe(function () { marquer(document); });
  else document.addEventListener("DOMContentLoaded", function () { marquer(document); });
})();

// Accueil : les exemples de codes du bandeau (un par module) défilent toutes les 7 s.
// Pause au survol ou au clavier ; pas de défilement si l'utilisateur réduit les animations.
(function () {
  var zone = document.querySelector("[data-tim-exemples]");
  if (!zone) return;
  var figures = zone.querySelectorAll(".tim-code");
  var points = zone.querySelectorAll(".tim-exemples__points button");
  if (figures.length < 2) return;
  var courant = 0, pause = false;
  function montrer(i) {
    figures[courant].setAttribute("aria-hidden", "true");
    figures[courant].classList.remove("est-visible");
    points[courant].removeAttribute("aria-current");
    courant = i;
    figures[courant].removeAttribute("aria-hidden");
    void figures[courant].offsetWidth; // relance l'animation du soulignement
    figures[courant].classList.add("est-visible");
    points[courant].setAttribute("aria-current", "true");
  }
  points.forEach(function (b, i) { b.addEventListener("click", function () { montrer(i); }); });
  zone.addEventListener("mouseenter", function () { pause = true; });
  zone.addEventListener("mouseleave", function () { pause = false; });
  zone.addEventListener("focusin", function () { pause = true; });
  zone.addEventListener("focusout", function () { pause = false; });
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  setInterval(function () { if (!pause) montrer((courant + 1) % figures.length); }, 7000);
})();
