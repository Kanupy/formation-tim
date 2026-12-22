// Arbres et schémas Mermaid : rendus avec une taille de texte lisible.
// - un schéma trop large défile dans son cadre au lieu d'être réduit à l'excès ;
// - « Agrandir » (ou un clic sur le schéma) l'ouvre en plein écran, avec zoom ; les dessins (SVG) aussi ;
// - un dessin animé a un bouton « Pause » ;
// - un arbre de décision se parcourt aussi « pas à pas » : une question à la fois, affichée d'office sur téléphone.
// Mermaid est servi par le site (voir preparer.sh) : aucun appel à un serveur extérieur.
(function () {
  var MINI = 0.8; // réduction maximale dans la page (texte de 16 px : 12,8 px au moins)
  var sources = Array.prototype.slice.call(document.querySelectorAll("pre.tim-schema"));
  var dessins = Array.prototype.slice.call(document.querySelectorAll('.md-content img[src*="/images/"]'));
  if (!sources.length && !dessins.length) return;
  var telephone = window.matchMedia("(max-width: 600px)"); // même seuil que les dessins -mobile.svg (preparer.sh)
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
    if (deborde && !/^\s*flowchart\s+LR/.test(source(s))) s.cadre.scrollLeft = (s.cadre.scrollWidth - s.cadre.clientWidth) / 2;
  }

  // --- Dessins animés ------------------------------------------------------
  // Une animation placée dans <img> ne peut pas être arrêtée. On pose donc par-dessus le même fichier
  // dans un <object>, dont la page peut atteindre le contenu ; l'image reste dessous et garde la place.
  function animable(boite, img) {
    var objet, enPause = false, pret = false;
    var b = bouton("Pause", "", function () { enPause = !enPause; appliquer(); });
    b.className = "tim-pause"; b.hidden = true;
    function appliquer() {
      b.textContent = enPause ? "Reprendre" : "Pause";
      b.setAttribute("aria-label", (enPause ? "Reprendre" : "Mettre en pause") + " l'animation");
      if (pret) objet.contentDocument.documentElement.classList.toggle("en-pause", enPause);
    }
    function charger() {
      var o = document.createElement("object"), src = img.currentSrc || img.src;
      if (objet) { if (objet.data === src) return; objet.remove(); boite.classList.remove("est-anime"); }
      objet = o; pret = false;
      o.type = "image/svg+xml"; o.tabIndex = -1; o.setAttribute("aria-hidden", "true");
      o.addEventListener("load", function () {
        var racine = o.contentDocument && o.contentDocument.documentElement;
        if (o !== objet || !racine || racine.tagName !== "svg") return; // à défaut, l'image reste affichée
        racine.setAttribute("width", "100%"); racine.setAttribute("height", "100%");
        var style = o.contentDocument.createElementNS("http://www.w3.org/2000/svg", "style");
        style.textContent = ".en-pause * { animation-play-state: paused !important; }";
        racine.appendChild(style);
        pret = true; b.hidden = false;
        boite.classList.add("est-anime");
        appliquer();
      });
      o.data = src;
      boite.appendChild(o);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return b; // rien ne bouge : rien à arrêter
    if (img.complete && img.naturalWidth) charger();
    img.addEventListener("load", charger); // aussi quand <picture> change de version
    return b;
  }

  var pauseZoom, fenetre, zone, copie, echelle, courante;
  function zoomer(e) { echelle = Math.min(4, Math.max(0.3, e)); taille(copie, courante.largeur, echelle); }
  function agrandir(s) {
    if (!s.svg) return;
    if (s.dessin) s.largeur = s.svg.getBoundingClientRect().width;
    if (!fenetre) {
      fenetre = document.createElement("dialog");
      fenetre.className = "tim-zoom";
      fenetre.setAttribute("aria-label", "Schéma agrandi");
      var barre = document.createElement("div"); barre.className = "tim-zoom__barre";
      barre.appendChild(bouton("−", "Réduire", function () { zoomer(echelle / 1.25); }));
      barre.appendChild(bouton("+", "Zoomer", function () { zoomer(echelle * 1.25); }));
      barre.appendChild(bouton("Fermer", "", function () { fenetre.close(); }));
      fenetre.addEventListener("close", function () { zone.replaceChildren(); });
      zone = document.createElement("div"); zone.className = "tim-zoom__zone"; zone.tabIndex = 0;
      fenetre.appendChild(barre); fenetre.appendChild(zone);
      document.body.appendChild(fenetre);
    }
    courante = s;
    copie = s.svg.cloneNode(true);
    if (s.dessin) copie.src = s.svg.currentSrc || s.svg.src; // hors de <picture>, garder la version affichée
    if (pauseZoom) { pauseZoom.remove(); pauseZoom = null; }
    if (s.anime) {
      var boite = element("div", "tim-anime");
      zone.replaceChildren(boite);
      boite.appendChild(copie);
      pauseZoom = animable(boite, copie);
      fenetre.firstChild.insertBefore(pauseZoom, fenetre.firstChild.firstChild);
    } else zone.replaceChildren(copie);
    fenetre.showModal();
    var place = largeurUtile(zone) / s.largeur;
    // Un dessin s'ouvre à la largeur de l'écran, mais toujours nettement plus grand que dans la page.
    zoomer(s.dessin ? Math.min(2.5, Math.max(1.6, place)) : Math.min(1.5, Math.max(1, place)));
    zone.scrollTop = 0; zone.scrollLeft = s.dessin ? 0 : (zone.scrollWidth - zone.clientWidth) / 2;
  }

  // Sur téléphone, un schéma horizontal passe à la verticale.
  function source(s) { return telephone.matches ? s.code.replace(/^(\s*flowchart\s+)LR/, "$1TD") : s.code; }
  function rendre(s) {
    return window.mermaid.render("tim-schema-" + numero++, source(s)).then(function (r) {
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

  // --- Mode pas à pas -------------------------------------------------------
  // Lit la partie de la syntaxe Mermaid employée dans les modules : A["…"], A(["…"]), A{"…"},
  // A --> B, A -- "texte" --> B, enchaînements et A & B. Renvoie null si l'arbre ne s'y prête pas.
  function lireArbre(code) {
    if (!/^\s*flowchart/.test(code) || !/\{"/.test(code)) return null;
    var noeuds = {}, ordre = [], valide = true;
    function propre(t) { return t.replace(/<br\s*\/?>/g, " ").replace(/\s+/g, " ").trim(); }
    function noeud(texte) {
      var m = /^(\w+)\s*(?:\(\["(.*)"\]\)|\["(.*)"\]|\{"(.*)"\})?$/.exec(texte.trim());
      if (!m) { valide = false; return null; }
      if (!noeuds[m[1]]) { noeuds[m[1]] = { id: m[1], texte: m[1], suites: [], entrees: 0 }; ordre.push(m[1]); }
      var t = m[2] || m[3] || m[4];
      if (t) noeuds[m[1]].texte = propre(t);
      return noeuds[m[1]];
    }
    code.split("\n").slice(1).forEach(function (ligne) {
      if (!ligne.trim()) return;
      // Les textes entre guillemets sont mis de côté : ils peuvent contenir & ou -->.
      var textes = [];
      var nue = ligne.replace(/"([^"]*)"/g, function (_, t) { textes.push(t); return '"' + (textes.length - 1) + '"'; });
      function remettre(t) { return t.replace(/"(\d+)"/g, function (_, i) { return '"' + textes[i] + '"'; }); }
      var morceaux = nue.split(/\s*(--\s*"\d+"\s*-->|-->)\s*/);
      var avant = null, libelle = "";
      morceaux.forEach(function (m, i) {
        if (i % 2) { var l = /"(\d+)"/.exec(m); libelle = l ? propre(textes[l[1]]) : ""; return; }
        var groupe = m.split("&").map(function (t) { return noeud(remettre(t)); });
        if (!valide) return;
        if (avant) avant.forEach(function (a) { groupe.forEach(function (b) { a.suites.push({ texte: libelle, vers: b }); b.entrees++; }); });
        avant = groupe;
      });
    });
    var debuts = ordre.filter(function (id) { return !noeuds[id].entrees; });
    if (!valide || debuts.length !== 1) return null;
    // Une boucle n'a pas de fin : pas de parcours pas à pas.
    var etat = {};
    function boucle(n) {
      if (etat[n.id]) return etat[n.id] === 1;
      etat[n.id] = 1;
      var b = n.suites.some(function (s) { return boucle(s.vers); });
      etat[n.id] = 2;
      return b;
    }
    return boucle(noeuds[debuts[0]]) ? null : noeuds[debuts[0]];
  }

  // « Voir l'étape 2 », « voir 3.2 », « Voir « Carences » » : retrouve le titre visé dans la page.
  function renvoi(texte, bloc) {
    var titres = Array.prototype.slice.call(document.querySelectorAll(".md-content h2[id], .md-content h3[id]"));
    var m, cherche;
    if ((m = /voir (?:l')?(étape \d)/i.exec(texte))) {
      cherche = m[1].toLowerCase();
      titres = titres.filter(function (t) { return bloc.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING; });
    } else if ((m = /voir (?:l')?(?:arbre )?(\d\.\d)/i.exec(texte)) || (m = /voir « ([^»]+) »/i.exec(texte))) cherche = m[1].trim().toLowerCase();
    if (!cherche) return null;
    return titres.filter(function (t) { return t.textContent.toLowerCase().indexOf(cherche) >= 0; })[0] || null;
  }

  function element(balise, classe, texte) {
    var e = document.createElement(balise);
    if (classe) e.className = classe;
    if (texte) e.textContent = texte;
    return e;
  }

  function pasAPas(s) {
    var racine = lireArbre(s.code);
    if (!racine) return;
    var panneau = element("div", "tim-pas"), reponses = [];
    panneau.setAttribute("role", "group");
    panneau.setAttribute("aria-label", "Arbre pas à pas");

    function dessiner(deplacer) {
      panneau.replaceChildren();
      var liste = element("ol", "tim-pas__suivi"), n = racine, rang = 0, cible = null;
      function ligne(classe, texte) { var li = element("li", classe); li.appendChild(element("span", "", texte)); liste.appendChild(li); return li; }
      for (;;) {
        var question = n.suites.some(function (x) { return x.texte; });
        if (question && rang < reponses.length) {
          var li = ligne("tim-pas__fait", n.texte);
          li.appendChild(element("strong", "", n.suites[reponses[rang]].texte));
          li.appendChild(bouton("Modifier", "Modifier la réponse : " + n.texte, (function (r) {
            return function () { reponses = reponses.slice(0, r); dessiner(true); };
          })(rang)));
          n = n.suites[reponses[rang++]].vers;
          continue;
        }
        if (question) {
          cible = element("p", "tim-pas__question", n.texte);
          panneau.appendChild(liste); panneau.appendChild(cible);
          var choix = element("div", "tim-pas__choix");
          n.suites.forEach(function (x, i) {
            choix.appendChild(bouton(x.texte, "", function () { reponses.push(i); dessiner(true); }));
          });
          panneau.appendChild(choix);
          break;
        }
        if (!n.suites.length) {
          cible = element("div", "tim-pas__resultat");
          cible.appendChild(element("strong", "", n.texte));
          var titre = renvoi(n.texte, s.bloc);
          if (titre) {
            var nom = titre.cloneNode(true);
            nom.querySelectorAll(".headerlink").forEach(function (h) { h.remove(); });
            var a = element("a", "", "Aller à « " + nom.textContent.trim() + " »");
            a.href = "#" + titre.id;
            cible.appendChild(a);
          }
          panneau.appendChild(liste); panneau.appendChild(cible);
          break;
        }
        // Étape sans choix : on la note et on continue. Plusieurs flèches sans texte : une liste à vérifier.
        ligne(n === racine ? "tim-pas__depart" : "tim-pas__etape", n.texte);
        if (n.suites.length > 1) {
          var verif = element("ul");
          n.suites.forEach(function (x) { verif.appendChild(element("li", "", x.vers.texte)); });
          liste.lastChild.appendChild(verif);
          n = n.suites[0].vers;
          if (!n.suites.length) { panneau.appendChild(liste); break; }
        }
        n = n.suites[0].vers;
      }
      if (reponses.length) panneau.appendChild(bouton("Recommencer", "", function () { reponses = []; dessiner(true); }));
      if (!deplacer || !cible) return;
      cible.tabIndex = -1;
      cible.focus({ preventScroll: true });
      var r = panneau.getBoundingClientRect();
      if (r.top < 60 || r.bottom > window.innerHeight) cible.scrollIntoView({ block: "center" });
    }

    var choisi = null; // préférence de l'utilisateur pour ce schéma
    var bascule = bouton("", "", function () { choisi = !s.bloc.classList.contains("est-pas"); afficher(); });
    bascule.className = "tim-bascule";
    function afficher() {
      var pas = choisi === null ? telephone.matches : choisi;
      s.bloc.classList.toggle("est-pas", pas);
      bascule.textContent = pas ? "Voir l'arbre entier" : "Pas à pas";
      ajuster(s);
    }
    s.bloc.insertBefore(panneau, s.bloc.firstChild);
    s.bloc.appendChild(bascule);
    telephone.addEventListener("change", afficher);
    dessiner(false);
    afficher();
  }

  sources.forEach(function (pre) {
    var s = { code: pre.textContent };
    s.bloc = document.createElement("div"); s.bloc.className = "tim-schema-bloc";
    s.cadre = document.createElement("div"); s.cadre.className = "tim-schema-cadre";
    s.cadre.addEventListener("click", function () { agrandir(s); });
    s.bloc.appendChild(s.cadre);
    var plus = bouton("Agrandir", "Agrandir le schéma", function () { agrandir(s); });
    plus.className = "tim-agrandir";
    s.bloc.appendChild(plus);
    pre.replaceWith(s.bloc);
    schemas.push(s);
    pasAPas(s);
  });

  dessins.forEach(function (img) {
    var s = { dessin: true, svg: img, anime: img.hasAttribute("data-anime") };
    s.bloc = document.createElement("div"); s.bloc.className = "tim-schema-bloc tim-dessin";
    var image = img.closest("picture") || img, p = image.parentNode;
    // Le Markdown place l'image seule dans un paragraphe : le bloc le remplace.
    if (p.tagName === "P" && p.textContent.trim() === "" && p.querySelectorAll("img").length === 1) p.replaceWith(s.bloc);
    else image.replaceWith(s.bloc);
    var boite = element("div", "tim-anime");
    s.bloc.appendChild(boite);
    boite.appendChild(image);
    if (s.anime) s.bloc.appendChild(animable(boite, img));
    s.bloc.appendChild(bouton("Agrandir", "Agrandir le dessin : " + img.alt, function () { agrandir(s); }));
    boite.addEventListener("click", function () { agrandir(s); });
  });
  if (!sources.length) return;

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
      telephone.addEventListener("change", function () { rendu = rendu.then(toutRendre); });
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
