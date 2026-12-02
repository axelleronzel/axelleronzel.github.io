const PROJETS = [
  {
    "titre": "Le Comptoir Vert",
    "categorie": "web",
    "etiquette": "CONCEPTION WEB",
    "page": "comptoir-vert.html",
    "classe": "project-comptoir",
    "logo": "assets/logo-comptoir.png",
    "logoAlt": "Emblème original doré du Comptoir Vert, main, feuilles et grains",
    "description": "Imaginer une présence digitale chaleureuse pour une épicerie de quartier."
  },
  {
    "titre": "Éditions Lisière",
    "categorie": "web",
    "etiquette": "CONCEPTION WEB",
    "page": "editions-lisiere.html",
    "classe": "project-lisiere",
    "logo": "assets/logo-lisiere.png",
    "logoAlt": "Logo original Éditions Lisière, composition géométrique terracotta",
    "description": "Concevoir un espace de découverte pensé pour les lecteurs et les auteurs."
  },
  {
    "titre": "iTour",
    "categorie": "ux",
    "etiquette": "UX DESIGN",
    "page": "itour.html",
    "classe": "project-itour",
    "logo": "assets/logo-itour.png",
    "logoAlt": "Logo iTour original, tour Eiffel et parcours cuivrés",
    "description": "Découvrir une expérience de voyage pensée pour rapprocher visiteurs et guides locaux."
  },
  {
    "titre": "Signal’Montval",
    "categorie": "ux",
    "etiquette": "UX DESIGN",
    "page": "signal-montval.html",
    "classe": "project-montval",
    "logo": "assets/logo-montval.png",
    "logoAlt": "Blason original Ville de Montval, bleu et ocre",
    "description": "Simplifier l’accès aux démarches et rendre un service municipal plus intuitif."
  },
  {
    "titre": "Les P’tits Plats de Louise",
    "categorie": "management",
    "etiquette": "MANAGEMENT DE PROJET",
    "page": "ptits-plats-de-louise.html",
    "classe": "project-louise",
    "logo": "assets/couverture-louise-sans-sous-titre.png",
    "logoAlt": "Composition issue de la charte graphique Les P’tits Plats de Louise, sans sous-titre",
    "description": "Du besoin au cadrage : structurer, prioriser et planifier un projet digital."
  }
];

const grille = document.getElementById("grille-projets");
if (grille) {
  for (const [index, p] of PROJETS.entries()) {
    const card = document.createElement("a");
    card.href = p.page;
    card.className = `project project-card ${p.classe}`;
    card.dataset.category = p.categorie;
    card.setAttribute("aria-label", `Découvrir ${p.titre}`);

    const stage = document.createElement("div");
    stage.className = "project-stage";

    const img = document.createElement("img");
    img.src = p.logo;
    img.alt = p.logoAlt;
    img.className = p.classe === "project-louise"
      ? "louise-cover"
      : "project-original-logo";

    stage.appendChild(img);

    const num = document.createElement("span");
    num.className = "stage-number";
    num.textContent = String(index + 1).padStart(2, "0");

    const arrow = document.createElement("span");
    arrow.className = "stage-cta";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "↗";

    stage.append(num, arrow);

    const info = document.createElement("div");
    info.className = "project-info";

    const badge = document.createElement("span");
    badge.className = "project-category";
    badge.textContent = p.etiquette;

    const title = document.createElement("h3");
    title.textContent = p.titre;

    const desc = document.createElement("p");
    desc.textContent = p.description;

    const more = document.createElement("span");
    more.className = "project-discover";
    more.textContent = "Explorer l’étude de cas ↗";

    info.append(badge, title, desc, more);
    card.append(stage, info);
    grille.appendChild(card);
  }
}
