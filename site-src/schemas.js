// Arbres et schémas Mermaid : rendus avec une taille de texte lisible.
// - un schéma trop large défile dans son cadre au lieu d'être réduit à l'excès ;
// - « Agrandir » (ou un clic sur le schéma) l'ouvre en plein écran, avec zoom.
// Mermaid est servi par le site (voir preparer.sh) : aucun appel à un serveur extérieur.
(function () {
  var MINI = 0.8; // réduction maximale dans la page (texte de 16 px : 12,8 px au moins)
  var sources = Array.prototype.slice.call(document.querySelectorAll("pre.tim-schema"));
  if (!sources.length) return;
  var ici = document.currentScript.src;
  var schemas = [], numero = 0;

  function theme() {
    var sombre = document.body.getAttribute("data-md-color-scheme") === "slate";
    var c = sombre
      ? { fond: "#14303A", noeud: "#1D4450", trait: "#9CCFD8", texte: "#E6F1F3" }
      : { fond: "#FFFFFF", noeud: "#E3F1F3", trait: "#0E5E6F", texte: "#16343C" };
    return {
      startOnLoad: false, theme: "base",
      fontFamily: '"Atkinson Hyperlegible Next", sans-serif',
      themeVariables: {
        darkMode: sombre, fontSize: "16px", background: c.fond, mainBkg: c.noeud, primaryColor: c.noeud,
        primaryBorderColor: c.trait, nodeBorder: c.trait, primaryTextColor: c.texte, textColor: c.texte,
        lineColor: c.trait, edgeLabelBackground: c.fond, secondaryColor: c.fond, tertiaryColor: c.fond
      },
      flowchart: { useMaxWidth: false, nodeSpacing: 28, rankSpacing: 40 },
      mindmap: { useMaxWidth: false }
    };
  }
  function bouton(texte, nom, action) {
    var b = document.createElement("button");
    b.type = "button"; b.textContent = texte;
    if (nom) b.setAttribute("aria-label", nom);
    b.addEventListener("click", action);
    return b;
  }
  function taille(svg, largeur, echelle) { svg.style.maxWidth = "none"; svg.style.height = "auto"; svg.style.width = Math.round(largeur * echelle) + "px"; }
  function largeurUtile(el) { var s = getComputedStyle(el); return el.clientWidth - parseFloat(s.paddingLeft) - parseFloat(s.paddingRight); }

  function ajuster(s) {
    if (!s.svg) return;
    var place = largeurUtile(s.cadre);
    if (place <= 0) return;
    taille(s.svg, s.largeur, Math.min(1, Math.max(MINI, place / s.largeur)));
    var deborde = s.cadre.scrollWidth > s.cadre.clientWidth + 1;
    s.bloc.classList.toggle("deborde", deborde);
    if (deborde) s.cadre.tabIndex = 0; else s.cadre.removeAttribute("tabindex");
    // Un arbre descendant part du milieu : on montre d'abord son point de départ.
    if (deborde && !/^\s*flowchart\s+LR/.test(s.code)) s.cadre.scrollLeft = (s.cadre.scrollWidth - s.cadre.clientWidth) / 2;
  }

  var fenetre, zone, copie, echelle, courante;
  function zoomer(e) { echelle = Math.min(3, Math.max(0.3, e)); taille(copie, courante.largeur, echelle); }
  function agrandir(s) {
    if (!s.svg) return;
    if (!fenetre) {
      fenetre = document.createElement("dialog");
      fenetre.className = "tim-zoom";
      fenetre.setAttribute("aria-label", "Schéma agrandi");
      var barre = document.createElement("div"); barre.className = "tim-zoom__barre";
      barre.appendChild(bouton("−", "Réduire", function () { zoomer(echelle / 1.25); }));
      barre.appendChild(bouton("+", "Zoomer", function () { zoomer(echelle * 1.25); }));
      barre.appendChild(bouton("Fermer", "", function () { fenetre.close(); }));
      zone = document.createElement("div"); zone.className = "tim-zoom__zone"; zone.tabIndex = 0;
      fenetre.appendChild(barre); fenetre.appendChild(zone);
      document.body.appendChild(fenetre);
    }
    courante = s;
    copie = s.svg.cloneNode(true);
    zone.replaceChildren(copie);
    fenetre.showModal();
    zoomer(Math.min(1.5, Math.max(1, largeurUtile(zone) / s.largeur)));
    zone.scrollTop = 0; zone.scrollLeft = (zone.scrollWidth - zone.clientWidth) / 2;
  }

  function rendre(s) {
    return window.mermaid.render("tim-schema-" + numero++, s.code).then(function (r) {
      s.cadre.innerHTML = r.svg;
      s.svg = s.cadre.querySelector("svg");
      s.largeur = s.svg.viewBox.baseVal.width;
      s.bloc.classList.add("est-rendu");
      ajuster(s);
    }).catch(function (e) { console.error("Schéma non affiché", e); });
  }
  function toutRendre() {
    window.mermaid.initialize(theme());
    return schemas.reduce(function (p, s) { return p.then(function () { return rendre(s); }); }, Promise.resolve());
  }

  sources.forEach(function (pre) {
    var s = { code: pre.textContent };
    s.bloc = document.createElement("div"); s.bloc.className = "tim-schema-bloc";
    s.cadre = document.createElement("div"); s.cadre.className = "tim-schema-cadre";
    s.cadre.addEventListener("click", function () { agrandir(s); });
    s.bloc.appendChild(s.cadre);
    s.bloc.appendChild(bouton("Agrandir", "Agrandir le schéma", function () { agrandir(s); }));
    pre.replaceWith(s.bloc);
    schemas.push(s);
  });

  var script = document.createElement("script");
  script.src = ici.replace(/schemas\.js.*$/, "mermaid.min.js");
  script.onload = function () {
    // La police doit être chargée avant la mesure des textes, sinon ils débordent des cases.
    var police = document.fonts ? document.fonts.load('16px "Atkinson Hyperlegible Next"').catch(function () {}) : null;
    var delai = new Promise(function (ok) { setTimeout(ok, 3000); });
    Promise.race([Promise.resolve(police), delai]).then(toutRendre).then(function () {
      var rendu = Promise.resolve();
      new MutationObserver(function () { rendu = rendu.then(toutRendre); })
        .observe(document.body, { attributes: true, attributeFilter: ["data-md-color-scheme"] });
    });
  };
  script.onerror = function () {
    schemas.forEach(function (s) { s.cadre.textContent = "Le schéma n'a pas pu être chargé. Rechargez la page."; });
  };
  document.head.appendChild(script);
  var attente;
  window.addEventListener("resize", function () { clearTimeout(attente); attente = setTimeout(function () { schemas.forEach(ajuster); }, 150); });
})();

// Fiche mémo : bouton d'impression.
(function () {
  var memo = document.querySelector(".tim-memo");
  if (!memo) return;
  var b = document.createElement("button");
  b.type = "button"; b.className = "md-button tim-imprimer"; b.textContent = "Imprimer la fiche";
  b.addEventListener("click", function () { window.print(); });
  memo.parentNode.insertBefore(b, memo);
})();
