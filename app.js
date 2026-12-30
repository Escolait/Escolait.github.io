/* Rendu du portfolio à partir de data.js. Pas besoin de modifier ce fichier pour changer le contenu. */
(function () {
  "use strict";
  const D = window.PORTFOLIO;
  const page = document.body.dataset.page;
  const main = document.getElementById("contenu");

  /* ---------- utilitaires ---------- */
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // `code` → <code>, ==surligné== → <mark>
  const fmt = (s) =>
    esc(s)
      .replace(/`([^`]+)`/g, "<code>$1</code>")
      .replace(/==([^=]+)==/g, "<mark>$1</mark>");
  const has = (v) =>
    Array.isArray(v) ? v.length > 0 : v && typeof v === "object" ? Object.values(v).some(has) : String(v ?? "").trim() !== "";
  const STATUS = { fait: "Rédigé", "en-cours": "En cours", "a-faire": "À rédiger" };
  const badge = (statut) => {
    const s = STATUS[statut] ? statut : "a-faire";
    return `<span class="badge badge-${s}">${s === "fait" ? '<span class="dot" aria-hidden="true"></span>' : ""}${STATUS[s]}</span>`;
  };
  const todo = (label = "À rédiger") => `<p class="todo">${label}</p>`;
  const todoInline = (label = "à rédiger") => `<span class="todo-inline">${label}</span>`;
  const para = (v, label) => (has(v) ? `<p class="prose">${fmt(v)}</p>` : todo(label));
  const comp = (id) => D.competences.find((c) => c.id === id);
  const code = (id) => id.toUpperCase();
  const chip = (id) => {
    const c = comp(id);
    return `<a class="chip" href="competences.html#${esc(id)}" title="${esc(c ? c.titre : id)}">${code(id)}</a>`;
  };
  const fullName = () => [D.etudiant.prenom, D.etudiant.nom].filter(Boolean).join(" ");
  const safeHref = (h) => (/^(https?:|mailto:|[\w./?=#-]+$)/i.test(h || "") && !/^javascript:/i.test(h) ? h : "#");
  const MONTHS = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];

  /* Toutes les preuves reliées aux compétences : AP, missions de stage, tutos, veille */
  function evidence() {
    const items = [];
    D.realisations.forEach((r) =>
      items.push({ kind: "AP", label: r.titre, sub: r.cadre, href: `realisations.html#${r.id}`, competences: r.competences || {} })
    );
    D.stages.forEach((s) =>
      (s.missions || []).forEach((m, i) =>
        items.push({ kind: "Stage", label: m.titre, sub: s.titre, href: `stages.html#${s.id}-m${i + 1}`, competences: m.competences || {} })
      )
    );
    D.tutos.forEach((t) => {
      if (has(t.competences))
        items.push({ kind: "Tuto", label: t.titre, sub: "production personnelle", href: `tuto.html?id=${t.id}`, competences: t.competences });
    });
    if (has(D.veille.competences))
      items.push({ kind: "Veille", label: D.veille.sujet, sub: "veille technologique", href: "veille.html", competences: D.veille.competences });
    return items;
  }

  /* ---------- en-tête et pied de page ---------- */
  const NAV = [
    ["index", "index.html", "Accueil"],
    ["competences", "competences.html", "Compétences"],
    ["realisations", "realisations.html", "Réalisations"],
    ["stages", "stages.html", "Stages"],
    ["tutos", "tutos.html", "Tutos"],
    ["veille", "veille.html", "Veille"]
  ];
  const current = page === "tuto" ? "tutos" : page;
  document.getElementById("site-header").outerHTML = `
    <header class="nav">
      <div class="wrap nav-inner">
        <a class="wordmark" href="index.html"><strong>${esc(fullName())}</strong><span>Portfolio BTS SIO</span></a>
        <nav aria-label="Navigation principale">
          <ul class="nav-links">
            ${NAV.map(([id, href, label]) => `<li><a href="${href}"${id === current ? ' aria-current="page"' : ""}>${label}</a></li>`).join("")}
          </ul>
        </nav>
      </div>
    </header>`;
  document.getElementById("site-footer").outerHTML = `
    <footer class="footer">
      <div class="wrap">
        <p class="footer-links">${NAV.map(([, href, label]) => `<a href="${href}">${label}</a>`).join('<span aria-hidden="true"> · </span>')}</p>
        <p class="footer-legal">© 2026 ${esc(fullName())} · ${esc(D.etudiant.formation)} · portfolio en construction
          <span class="legend">${badge("fait")} ${badge("en-cours")} ${badge("a-faire")}</span></p>
      </div>
    </footer>`;

  /* ---------- pages ---------- */
  const R = {};

  R.index = () => {
    const e = D.etudiant;
    const ev = evidence();
    const compDone = D.competences.filter((c) => has(c.definition)).length;
    const compShown = D.competences.filter((c) => ev.some((x) => c.id in x.competences)).length;
    const notes = D.veille.decouvertes || [];
    const progress = [
      ["Compétences expliquées", "competences.html", compDone, D.competences.length],
      ["Compétences démontrées", "competences.html#synthese", compShown, D.competences.length],
      ["Réalisations terminées", "realisations.html", D.realisations.filter((x) => x.statut === "fait").length, D.realisations.length],
      ["Stages rédigés", "stages.html", D.stages.filter((x) => x.statut === "fait").length, D.stages.length],
      ["Tutos publiés", "tutos.html", D.tutos.filter((x) => x.statut === "fait").length, D.tutos.length]
    ];
    const identity = [e.annee, e.session, e.etablissement].filter(Boolean).join(" · ");

    return `
      <section class="hero wrap${has(e.photo) ? " hero-photo" : ""}" aria-labelledby="titre">
        <div class="hero-text">
          <h1 id="titre">${esc(fullName())}, étudiant en <mark>${esc(e.formation)}</mark>.</h1>
          <p class="hero-sub">${esc(identity)}</p>
          ${para(e.presentation, "Présentation à rédiger")}
          <div class="actions">
            <a class="btn btn-primary" href="competences.html">Voir mes compétences</a>
            <a class="btn btn-text" href="${esc(safeHref(e.cv))}" download>Télécharger mon CV</a>
          </div>
        </div>
        ${has(e.photo) ? `<img class="portrait" src="${esc(safeHref(e.photo))}" alt="Portrait de ${esc(fullName())}" width="480" height="600">` : ""}
      </section>

      <section class="wrap">
        <div class="sheet progress" aria-labelledby="t-avancement">
          <h2 id="t-avancement" class="sheet-title">Où en est ce portfolio</h2>
          <ul>
            ${progress
              .map(
                ([label, href, n, total]) => `
              <li>
                <a href="${href}">${label}</a>
                <span class="bar" role="img" aria-label="${n} sur ${total}"><span style="width:${total ? Math.round((n / total) * 100) : 0}%"></span></span>
                <span class="count">${n} sur ${total}</span>
              </li>`
              )
              .join("")}
            <li><a href="veille.html">Notes de veille</a><span></span><span class="count">${notes.length}</span></li>
          </ul>
        </div>
      </section>

      <section class="split wrap" aria-labelledby="t-sommaire">
        <h2 id="t-sommaire">Ce que vous trouverez ici</h2>
        <ul class="intro-links">
          <li><a href="competences.html">Compétences</a> : les six compétences du bloc 1 expliquées en détail, les ateliers et stages qui les démontrent, et le tableau de synthèse.</li>
          <li><a href="realisations.html">Réalisations</a> : les ateliers de professionnalisation, ce que j'y ai fait, les outils et les livrables.</li>
          <li><a href="stages.html">Stages</a> : l'entreprise, son service informatique et mes missions.</li>
          <li><a href="tutos.html">Tutos</a> : des procédures que j'ai écrites et testées moi-même.</li>
          <li><a href="veille.html">Veille</a> : mon sujet, pourquoi je l'ai choisi, mes outils, ma méthode et ce que j'ai trouvé.</li>
        </ul>
      </section>

      <section class="split wrap" aria-labelledby="t-projet">
        <h2 id="t-projet">Projet professionnel</h2>
        ${para(e.projet_pro, "Projet professionnel à rédiger")}
      </section>

      <section class="split wrap" aria-labelledby="t-contact">
        <h2 id="t-contact">Contact</h2>
        <dl class="facts facts-compact">
          <dt>E-mail</dt><dd>${has(e.email) ? `<a href="mailto:${esc(e.email)}">${esc(e.email)}</a>` : todoInline("à compléter")}</dd>
          <dt>LinkedIn</dt><dd>${has(e.linkedin) ? `<a href="${esc(safeHref(e.linkedin))}">${esc(e.linkedin.replace(/^https?:\/\/(www\.)?/, ""))}</a>` : todoInline("à compléter")}</dd>
          <dt>GitHub</dt><dd>${has(e.github) ? `<a href="${esc(safeHref(e.github))}">${esc(e.github.replace(/^https?:\/\//, ""))}</a>` : todoInline("à compléter")}</dd>
        </dl>
      </section>`;
  };

  R.competences = () => {
    const ev = evidence();
    const blocks = D.competences
      .map((c) => {
        const proofs = ev.filter((x) => c.id in x.competences);
        return `
        <article class="sheet comp" id="${esc(c.id)}" aria-labelledby="h-${esc(c.id)}">
          <header class="comp-head">
            <span class="comp-code">${code(c.id)}</span>
            <h2 id="h-${esc(c.id)}">${esc(c.titre)}</h2>
          </header>
          <h3>Ce que c'est</h3>
          ${has(c.definition) ? `<div class="comp-def">${c.definition.map((p) => para(p)).join("")}</div>` : todo()}
          <h3>Ce que ça comprend</h3>
          <ul class="criteria">${c.referentiel
            .map((r) => `<li><strong>${esc(r.critere)}</strong><p>${has(r.explication) ? fmt(r.explication) : todoInline()}</p></li>`)
            .join("")}</ul>
          <h3>Exemples</h3>
          ${has(c.exemples) ? `<ul class="dash prose">${c.exemples.map((x) => `<li>${fmt(x)}</li>`).join("")}</ul>` : todo()}
          <h3>Où je l'ai mise en œuvre</h3>
          ${
            proofs.length
              ? `<ul class="proofs">${proofs
                  .map(
                    (p) => `
                <li>
                  <span class="kind">${p.kind}</span>
                  <div>
                    <a href="${p.href}">${esc(p.label)}</a> <span class="mute">· ${esc(p.sub)}</span>
                    ${has(p.competences[c.id]) ? `<p>${fmt(p.competences[c.id])}</p>` : `<p>${todoInline("ce que j'y ai fait : à rédiger")}</p>`}
                  </div>
                </li>`
                  )
                  .join("")}</ul>`
              : todo("Aucune réalisation reliée pour l'instant")
          }
        </article>`;
      })
      .join("");

    const matrix = `
      <section class="sheet" id="synthese" aria-labelledby="t-synthese">
        <h2 id="t-synthese" class="sheet-title">Tableau de synthèse</h2>
        <p class="prose mute">Chaque ligne est une réalisation. Un point indique une compétence démontrée ; le détail est sur la page de la réalisation.</p>
        <div class="table-scroll" tabindex="0" role="region" aria-labelledby="t-synthese">
          <table class="matrix">
            <thead><tr><th scope="col">Réalisation</th>${D.competences
              .map((c) => `<th scope="col"><a href="#${c.id}" title="${esc(c.titre)}">${code(c.id)}</a></th>`)
              .join("")}</tr></thead>
            <tbody>${ev
              .map(
                (x) => `<tr><th scope="row"><a href="${x.href}">${esc(x.label)}</a><span class="mute">${x.kind} · ${esc(x.sub)}</span></th>${D.competences
                  .map((c) =>
                    c.id in x.competences
                      ? `<td class="on"><span class="dot-on" role="img" aria-label="oui"></span></td>`
                      : `<td><span class="sr-only">non</span></td>`
                  )
                  .join("")}</tr>`
              )
              .join("")}</tbody>
          </table>
        </div>
      </section>`;

    return `
      <section class="page-head wrap">
        <h1>Compétences</h1>
        <p class="hero-sub">Bloc 1 · Support et mise à disposition de services informatiques</p>
        <p class="prose">Pour chaque compétence : ce que c'est, ce qu'elle comprend, puis des exemples et les travaux où je l'ai mise en œuvre.</p>
        <nav class="jump" aria-label="Aller à une compétence">
          ${D.competences.map((c) => `<a href="#${c.id}" title="${esc(c.titre)}">${code(c.id)}</a>`).join("")}
          <a href="#synthese">Synthèse</a>
        </nav>
      </section>
      <div class="wrap stack">${blocks}${matrix}</div>`;
  };

  R.realisations = () => {
    const list = D.realisations
      .map((r) => {
        const keys = Object.keys(r.competences || {});
        return `
        <article class="sheet" id="${esc(r.id)}" data-comp="${keys.join(" ")}">
          <header class="item-head">
            <h2>${esc(r.titre)}</h2>
            <p class="meta">${esc(r.cadre)}${has(r.periode) ? ` · ${esc(r.periode)}` : ""} ${badge(r.statut)}</p>
          </header>
          <dl class="facts">
            <dt>Contexte</dt><dd>${has(r.contexte) ? fmt(r.contexte) : todoInline()}</dd>
            <dt>Objectifs</dt><dd>${has(r.objectifs) ? `<ul class="dash">${r.objectifs.map((o) => `<li>${fmt(o)}</li>`).join("")}</ul>` : todoInline()}</dd>
            <dt>Ce que j'ai fait</dt><dd>${has(r.actions) ? `<ol class="num">${r.actions.map((a) => `<li>${fmt(a)}</li>`).join("")}</ol>` : todoInline()}</dd>
            <dt>Outils</dt><dd>${has(r.outils) ? `<ul class="tags">${r.outils.map((o) => `<li>${esc(o)}</li>`).join("")}</ul>` : todoInline()}</dd>
            <dt>Compétences</dt><dd>${
              keys.length
                ? `<ul class="comp-notes">${keys
                    .map((k) => `<li>${chip(k)}<span>${has(r.competences[k]) ? fmt(r.competences[k]) : todoInline()}</span></li>`)
                    .join("")}</ul>`
                : todoInline()
            }</dd>
            <dt>Livrables</dt><dd>${
              has(r.livrables)
                ? `<ul class="dash">${r.livrables
                    .map((l) => (has(l.href) ? `<li><a href="${esc(safeHref(l.href))}">${esc(l.label)}</a></li>` : `<li>${esc(l.label)} ${todoInline("à joindre")}</li>`))
                    .join("")}</ul>`
                : todoInline("à joindre")
            }</dd>
          </dl>
          ${has(r.schema) ? `<figure class="diagram"><pre role="img" aria-label="Schéma du projet">${esc(r.schema)}</pre></figure>` : ""}
          ${has(r.captures) ? `<div class="captures">${r.captures.map((im) => `<figure class="shot"><a href="${esc(safeHref(im.src))}" title="Agrandir l'image"><img src="${esc(safeHref(im.src))}" alt="${esc(im.alt)}"${im.w ? ` width="${+im.w}" height="${+im.h}"` : ""} loading="lazy" decoding="async"></a><figcaption>${esc(im.legende || "")}${im.legende ? " · cliquer pour agrandir" : ""}</figcaption></figure>`).join("")}</div>` : ""}
        </article>`;
      })
      .join("");

    return `
      <section class="page-head wrap">
        <h1>Réalisations</h1>
        <p class="hero-sub">Ateliers de professionnalisation</p>
        <p class="prose">Les projets menés en formation, seul ou en équipe. Pour chacun : le contexte, ce que j'ai fait moi-même et les compétences qu'il démontre.</p>
        <div class="filter" role="group" aria-label="Filtrer par compétence">
          <span class="filter-label">Filtrer :</span>
          <button type="button" aria-pressed="true" data-filter="">Toutes</button>
          ${D.competences.map((c) => `<button type="button" aria-pressed="false" data-filter="${c.id}" title="${esc(c.titre)}">${code(c.id)}</button>`).join("")}
        </div>
        <p class="filter-count mute" aria-live="polite"></p>
      </section>
      <div class="wrap stack">${list}</div>`;
  };

  R.stages = () => {
    const dl = (pairs) => `<dl class="facts">${pairs.map(([k, v]) => `<dt>${k}</dt><dd>${has(v) ? fmt(v) : todoInline()}</dd>`).join("")}</dl>`;
    const list = D.stages
      .map(
        (s) => `
      <article class="sheet" id="${esc(s.id)}" aria-labelledby="h-${esc(s.id)}">
        <header class="item-head">
          <h2 id="h-${esc(s.id)}">${esc(s.titre)} · ${esc(s.entreprise_nom)}</h2>
          <p class="meta">${esc(s.dates)}${has(s.tuteur) ? ` · tuteur : ${esc(s.tuteur)}` : ""} ${badge(s.statut)}</p>
        </header>
        <h3>L'entreprise</h3>
        ${dl([["Activité", s.entreprise.activite], ["Secteur", s.entreprise.secteur], ["Effectif", s.entreprise.effectif], ["Lieu", s.entreprise.localisation]])}
        <h3>Le service informatique</h3>
        ${dl([["Organisation", s.service.organisation], ["Parc", s.service.parc], ["Infrastructure", s.service.infrastructure], ["Outils", s.service.outils]])}
        ${has(s.schema) ? `<figure class="diagram"><pre role="img" aria-label="Schéma de l'infrastructure">${esc(s.schema)}</pre></figure>` : ""}
        <h3>Missions réalisées</h3>
        ${
          has(s.missions)
            ? s.missions
                .map(
                  (m, i) => `
            <section class="mission" id="${esc(s.id)}-m${i + 1}">
              <h4>${esc(m.titre)}</h4>
              ${para(m.description)}
              <ul class="comp-notes">${Object.keys(m.competences || {})
                .map((k) => `<li>${chip(k)}<span>${has(m.competences[k]) ? fmt(m.competences[k]) : todoInline()}</span></li>`)
                .join("")}</ul>
            </section>`
                )
                .join("")
            : todo("Missions à rédiger")
        }
        <h3>Bilan</h3>
        ${para(s.bilan)}
        ${has(s.rapport) ? `<p class="prose"><a href="${esc(safeHref(s.rapport))}">Lire mon rapport de stage (PDF)</a></p>` : ""}
      </article>`
      )
      .join("");

    return `
      <section class="page-head wrap">
        <h1>Stages</h1>
        <p class="hero-sub">${D.stages.length} périodes en entreprise</p>
        <p class="prose">Pour chaque stage : l'entreprise, l'organisation de son service informatique et les missions que j'y ai réalisées, reliées aux compétences du BTS.</p>
        <nav class="jump" aria-label="Aller à un stage">${D.stages.map((s) => `<a href="#${s.id}">${esc(s.titre)}</a>`).join("")}</nav>
      </section>
      <div class="wrap stack">${list}</div>`;
  };

  R.tutos = () => `
    <section class="page-head wrap">
      <h1>Tutos</h1>
      <p class="hero-sub">Procédures écrites et testées par moi</p>
      <p class="prose">Chaque tuto a été réalisé sur mon lab avant d'être publié. L'environnement de test est indiqué en tête.</p>
    </section>
    <section class="wrap">
      <ul class="sheet tuto-list">
        ${D.tutos
          .map(
            (t) => `
          <li>
            <div>
              ${t.statut === "a-faire" ? `<span class="tuto-title">${esc(t.titre)}</span>` : `<a class="tuto-title" href="tuto.html?id=${encodeURIComponent(t.id)}">${esc(t.titre)}</a>`}
              <p class="meta">${[t.niveau, t.duree, t.date].filter(Boolean).map(esc).join(" · ")}</p>
              ${has(t.objectif) ? `<p>${fmt(t.objectif)}</p>` : ""}
            </div>
            ${badge(t.statut)}
          </li>`
          )
          .join("")}
      </ul>
    </section>`;

  R.tuto = () => {
    const id = new URLSearchParams(location.search).get("id");
    const t = D.tutos.find((x) => x.id === id);
    if (!t)
      return `<section class="page-head wrap"><h1>Tuto introuvable</h1><p class="prose">Ce tuto n'existe pas ou a été renommé. <a href="tutos.html">Voir la liste des tutos</a>.</p></section>`;
    document.title = `${t.titre} · Tutos`;
    return `
      <div class="wrap">
        <p class="back"><a href="tutos.html">← Tous les tutos</a></p>
        <article class="sheet tuto">
          <header class="item-head">
            <h1>${esc(t.titre)}</h1>
            <p class="meta">${[t.niveau, t.duree, t.date].filter(Boolean).map(esc).join(" · ")} ${badge(t.statut)}</p>
            ${has(t.teste) ? `<p class="meta">Testé sur : ${esc(t.teste)}</p>` : ""}
          </header>
          <h2>Objectif</h2>
          ${para(t.objectif)}
          <h2>Prérequis</h2>
          ${has(t.prerequis) ? `<ul class="dash prose">${t.prerequis.map((p) => `<li>${fmt(p)}</li>`).join("")}</ul>` : todo()}
          <h2>Étapes</h2>
          ${
            has(t.etapes)
              ? `<ol class="steps">${t.etapes
                  .map(
                    (s, i) => `
              <li>
                <h3><span class="step-n">${i + 1}</span>${esc(s.titre)}</h3>
                ${has(s.texte) ? `<p class="prose">${fmt(s.texte)}</p>` : ""}
                ${
                  has(s.code)
                    ? `<div class="codeblock"><pre id="code-${i}">${esc(s.code)}</pre><button class="copy" type="button" data-copy="#code-${i}" aria-label="Copier les commandes de l'étape ${i + 1}">Copier</button></div>`
                    : ""
                }
                ${(s.images || [])
                  .map(
                    (im) =>
                      `<figure class="shot"><img src="${esc(safeHref(im.src))}" alt="${esc(im.alt)}"${im.w ? ` width="${+im.w}" height="${+im.h}"` : ""} loading="lazy" decoding="async"></figure>`
                  )
                  .join("")}
              </li>`
                  )
                  .join("")}</ol>`
              : todo("Étapes à rédiger")
          }
          ${has(t.a_savoir) ? `<aside class="note" aria-label="À savoir"><strong>À savoir</strong><p>${fmt(t.a_savoir)}</p></aside>` : ""}
          <h2>Sources</h2>
          ${has(t.sources) ? `<ul class="dash prose">${t.sources.map((s) => `<li><a href="${esc(safeHref(s.href))}">${esc(s.label)}</a></li>`).join("")}</ul>` : todo("Sources à ajouter")}
        </article>
      </div>`;
  };

  R.veille = () => {
    const v = D.veille;
    /* "2026", "2026-07" ou "2026-07-28" → "2026", "juil. 2026", "28 juil. 2026" */
    const dateText = (d) => {
      const [y, m, j] = String(d || "").split("-");
      const month = MONTHS[Number(m) - 1];
      return [j ? Number(j) : "", month || "", y].filter(Boolean).join(" ");
    };
    const frise = (list) => {
      /* une date sans mois ("2026") se range en fin d'année */
      const key = (d) => (String(d).length === 4 ? `${d}-99` : String(d));
      const sorted = [...list].sort((a, b) => key(a.date).localeCompare(key(b.date)));
      const years = [...new Set(sorted.map((n) => String(n.date).slice(0, 4)))];
      return `<ol class="frise">${years
        .map(
          (y) => `
          <li class="frise-year"><h3>${esc(y)}</h3>
            <ol>${sorted
              .filter((n) => String(n.date).startsWith(y))
              .map(
                (n) => `
              <li class="frise-item">
                <p class="meta"><time datetime="${esc(n.date)}">${esc(dateText(n.date))}</time>${n.source && n.source.type ? ` · ${esc(n.source.type)}` : ""}</p>
                <h4>${esc(n.titre)}</h4>
                <p>${fmt(n.resume)}</p>
                ${
                  n.source && has(n.source.href)
                    ? `<a class="frise-link" href="${esc(safeHref(n.source.href))}" target="_blank" rel="noopener">Consulter la source : ${esc(n.source.label)}<span class="sr-only"> (nouvel onglet)</span></a>`
                    : ""
                }
              </li>`
              )
              .join("")}</ol>
          </li>`
        )
        .join("")}</ol>`;
    };
    return `
      <section class="page-head wrap">
        <h1>Veille technologique</h1>
        <p class="hero-sub">${has(v.sujet) ? fmt(v.sujet) : "Sujet à définir"}</p>
        <nav class="jump" aria-label="Aller à une partie">
          <a href="#pourquoi">Pourquoi</a><a href="#outils">Outils</a><a href="#methode">Méthode</a><a href="#trouve">Frise des sources</a><a href="#synthese-veille">Synthèse</a>
        </nav>
      </section>
      <div class="wrap">
        <section class="split" id="pourquoi" aria-labelledby="t-pq">
          <h2 id="t-pq">Pourquoi ce sujet</h2>
          ${has(v.pourquoi) ? `<ul class="dash prose">${v.pourquoi.map((p) => `<li>${fmt(p)}</li>`).join("")}</ul>` : todo()}
        </section>
        <section class="split" id="outils" aria-labelledby="t-out">
          <h2 id="t-out">Outils</h2>
          ${has(v.outils) ? `<dl class="facts facts-compact">${v.outils.map((o) => `<dt>${esc(o.nom)}</dt><dd>${fmt(o.usage)}</dd>`).join("")}</dl>` : todo()}
        </section>
        <section class="split" id="methode" aria-labelledby="t-met">
          <h2 id="t-met">Méthode</h2>
          ${has(v.methode) ? `<ol class="method">${v.methode.map((m, i) => `<li><span class="step-n">${i + 1}</span><div><strong>${esc(m.etape)}</strong><p>${fmt(m.detail)}</p></div></li>`).join("")}</ol>` : todo()}
        </section>
        <section class="split" id="trouve" aria-labelledby="t-tr">
          <div>
            <h2 id="t-tr">Frise des sources</h2>
            <p class="meta">Chaque source est datée et vérifiée. Le lien l'ouvre dans un nouvel onglet.</p>
          </div>
          <div>
            ${has(v.decouvertes) ? frise(v.decouvertes) : todo("Premières sources à ajouter")}
            ${
              has(v.references)
                ? `<h3 class="frise-refs">Pages de référence, mises à jour en continu</h3><ul class="dash prose">${v.references
                    .map((s) => `<li><a href="${esc(safeHref(s.href))}" target="_blank" rel="noopener">${esc(s.label)}<span class="sr-only"> (nouvel onglet)</span></a></li>`)
                    .join("")}</ul>`
                : ""
            }
            ${v.fiche && has(v.fiche.href) ? `<p class="frise-fiche"><a class="btn btn-primary" href="${esc(safeHref(v.fiche.href))}">${esc(v.fiche.label)}</a></p>` : ""}
          </div>
        </section>
        <section class="split" id="synthese-veille" aria-labelledby="t-syn">
          <h2 id="t-syn">Synthèse</h2>
          ${para(v.synthese)}
        </section>
      </div>`;
  };

  main.innerHTML = (R[page] || R.index)();

  /* ---------- interactions ---------- */
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const label = btn.textContent;
    btn.addEventListener("click", async () => {
      const target = document.querySelector(btn.dataset.copy);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent);
        btn.textContent = "Copié";
      } catch {
        btn.textContent = "Sélectionnez le texte";
      }
      setTimeout(() => (btn.textContent = label), 2000);
    });
  });

  const filter = document.querySelector(".filter");
  if (filter) {
    const count = document.querySelector(".filter-count");
    const cards = [...document.querySelectorAll("[data-comp]")];
    const apply = (id) => {
      let n = 0;
      cards.forEach((c) => {
        const show = !id || c.dataset.comp.split(" ").includes(id);
        c.hidden = !show;
        if (show) n++;
      });
      filter.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === id)));
      count.textContent = id ? `${n} réalisation${n > 1 ? "s" : ""} pour ${code(id)} : ${comp(id).titre}` : "";
    };
    filter.addEventListener("click", (ev) => {
      const b = ev.target.closest("button");
      if (b) apply(b.dataset.filter);
    });
  }

  /* Après le rendu, rejoindre l'ancre demandée (#c3, #stage-1…) */
  if (location.hash) {
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({ behavior: "instant" });
  }
})();
