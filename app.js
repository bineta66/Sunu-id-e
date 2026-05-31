// Confirguration
const STORAGE_KEY = "sunu-idees";

const CATEGORIES = {
  "Pédagogie": { couleur: "#FF6B6B", icone: "fa-book" },
  "Événement": { couleur: "#FFA94D", icone: "fa-calendar" },
  "Vie de campus": { couleur: "#51CF66", icone: "fa-building" },
  "Technique": { couleur: "#4C9AFF", icone: "fa-code" }
};

// Dom
const modal = document.getElementById("modal");
const formeIdee = document.getElementById("formeIdee");
const listeIdees = document.getElementById("listeIdees");
const etatVide = document.getElementById("etatVide");
const compteurIdees = document.getElementById("compteurIdees");
const ouvrirModal = document.getElementById("ouvrirModal");
const btnPartager = document.getElementById("btnPartager");
const fermerModal = document.getElementById("fermerModal");
const annulerModal = document.getElementById("annulerModal");
const titreModal = document.getElementById("titreModal");
const filtreCategorie = document.getElementById("filtreCategorie");
const recherche = document.getElementById("recherche");
const btnVide = document.getElementById("btnVide");

const champTitre = document.getElementById("titre");
const champCategorie = document.getElementById("categorie");
const champDescription = document.getElementById("description");

let ideeEnCours = null;

// Pagination 
const PAGE_SIZE = 8;
let pageCourante = 1;

const paginationEl = document.getElementById("pagination");

// LocalStorage
function chargerIdees() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}


function sauvegarderIdees(idees) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(idees));
}

function creerID() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// modal
function ouvrirModalForm(idee = null) {
  ideeEnCours = idee;
  
  if (idee) {
    titreModal.textContent = "Modifier l'idée";
    champTitre.value = idee.titre;
    champCategorie.value = idee.categorie;
    champDescription.value = idee.description;
  } else {
    titreModal.textContent = "Ajouter une idée";
    formeIdee.reset();
  }
  
  modal.classList.add("modal--active");
}

function fermerModalForm() {
  modal.classList.remove("modal--active");
  formeIdee.reset();
  ideeEnCours = null;
}

ouvrirModal.addEventListener("click", () => ouvrirModalForm());
btnPartager.addEventListener("click", () => ouvrirModalForm());
btnVide.addEventListener("click", () => ouvrirModalForm());
fermerModal.addEventListener("click", fermerModalForm);
annulerModal.addEventListener("click", fermerModalForm);

//crud 
function showToast(type, message) {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(100%)";
    toast.style.transition = "0.3s ease";
    toast.remove();
  }, 3200);
}

function ajouterOuModifierIdee(e) {
  e.preventDefault();

  const titre = champTitre.value.trim();
  const categorie = champCategorie.value;
  const description = champDescription.value.trim();

  if (!titre || !categorie || !description) {
    alert("Tous les champs sont obligatoires");
    return;
  }

  let idees = chargerIdees();

  if (ideeEnCours) {
    // Modification
    idees = idees.map((idea) =>
      idea.id === ideeEnCours.id
        ? { ...idea, titre, categorie, description }
        : idea
    );
    showToast("edit", "Idée modifiée avec succès ✅");
  } else {
    // Création
    idees.push({
      id: creerID(),
      titre,
      categorie,
      description,
      dateCreation: new Date().toLocaleDateString("fr-FR"),
    });
    showToast("success", "Idée ajoutée avec succès ✅");
  }

  sauvegarderIdees(idees);
  fermerModalForm();
  pageCourante = 1;
  afficherIdees(idees);
}


function supprimerIdee(id) {
  if (confirm("Êtes-vous sûr de vouloir supprimer cette idée ?")) {
    let idees = chargerIdees();
    idees = idees.filter(idea => idea.id !== id);
    sauvegarderIdees(idees);
    afficherIdees(idees);
  }
}

formeIdee.addEventListener("submit", ajouterOuModifierIdee);

// affichage
function creerCarteIdee(idee) {
  const couleur = CATEGORIES[idee.categorie].couleur;
  const icone = CATEGORIES[idee.categorie].icone;

  const carte = document.createElement("div");
  carte.className = "carte";
  carte.style.borderTopColor = couleur;
  carte.style.backgroundColor = couleur + "15";
  
  carte.innerHTML = `
    <div class="carte__entete">
      <div class="carte__categorie">
        <i class="fas ${icone}"></i>
        <span>${idee.categorie}</span>
      </div>
      <span class="carte__date">${idee.dateCreation}</span>
    </div>

    <h3 class="carte__titre">${echapperHTML(idee.titre)}</h3>

    <p class="carte__description">${echapperHTML(idee.description)}</p>

    <div class="carte__actions">
      <button class="btn-action btn-action--edit" title="Éditer">
        <i class="fas fa-pencil"></i>
      </button>
      <button class="btn-action btn-action--delete" title="Supprimer">
        <i class="fas fa-trash"></i>
      </button>
    </div>
  `;

  // Événements
  carte.querySelector(".btn-action--edit").addEventListener("click", () => {
    ouvrirModalForm(idee);
  });

  carte.querySelector(".btn-action--delete").addEventListener("click", () => {
    supprimerIdee(idee.id);
  });

  return carte;
}

function getIdeesFiltrees(idees) {
  let ideesFiltrees = idees;

  const categorieFiltree = filtreCategorie.value;
  if (categorieFiltree) {
    ideesFiltrees = ideesFiltrees.filter((idea) => idea.categorie === categorieFiltree);
  }

  const rechercheMot = recherche.value.toLowerCase();
  if (rechercheMot) {
    ideesFiltrees = ideesFiltrees.filter(
      (idea) =>
        idea.titre.toLowerCase().includes(rechercheMot) ||
        idea.description.toLowerCase().includes(rechercheMot)
    );
  }

  return ideesFiltrees;
}

function afficherPagination(total, page) {
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  if (total <= PAGE_SIZE) {
    paginationEl.style.display = "none";
    paginationEl.innerHTML = "";
    return;
  }

  paginationEl.style.display = "flex";
  paginationEl.innerHTML = "";

  const creerBouton = ({ label, actif, desactive, onClick }) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = label;
    if (actif) btn.classList.add("active");
    if (desactive) btn.disabled = true;
    if (onClick) btn.addEventListener("click", onClick);
    return btn;
  };

  paginationEl.appendChild(
    creerBouton({
      label: "←",
      desactive: page === 1,
      onClick: () => {
        pageCourante = Math.max(1, pageCourante - 1);
        afficherIdees();
      },
    })
  );

  // pages: on affiche max 5 autour de la page courante
  const start = Math.max(1, pageCourante - 2);
  const end = Math.min(totalPages, start + 4);
  const startFix = Math.max(1, end - 4);

  for (let p = startFix; p <= end; p++) {
    paginationEl.appendChild(
      creerBouton({
        label: String(p),
        actif: p === pageCourante,
        onClick: () => {
          pageCourante = p;
          afficherIdees();
        },
      })
    );
  }

  paginationEl.appendChild(
    creerBouton({
      label: "→",
      desactive: pageCourante >= totalPages,
      onClick: () => {
        pageCourante = Math.min(totalPages, pageCourante + 1);
        afficherIdees();
      },
    })
  );
}

function afficherIdees(idees = chargerIdees()) {
  // Remet page à 1 si on est sur une page “trop grande” (ex: après filtre)
  const ideesFiltrees = getIdeesFiltrees(idees);

  // compteur = nombre total filtré
  compteurIdees.textContent = ideesFiltrees.length;


  if (ideesFiltrees.length === 0) {
    listeIdees.innerHTML = "";
    etatVide.style.display = "flex";
    paginationEl.style.display = "none";
    paginationEl.innerHTML = "";
    return;
  }

  etatVide.style.display = "none";

  const totalPages = Math.max(1, Math.ceil(ideesFiltrees.length / PAGE_SIZE));
  if (pageCourante > totalPages) pageCourante = totalPages;

  const debut = (pageCourante - 1) * PAGE_SIZE;
  const fin = debut + PAGE_SIZE;
  const pageItems = ideesFiltrees.slice(debut, fin);

  listeIdees.innerHTML = "";
  pageItems.forEach((idee) => listeIdees.appendChild(creerCarteIdee(idee)));

  afficherPagination(ideesFiltrees.length, pageCourante);
}


function echapperHTML(texte) {
  const div = document.createElement("div");
  div.textContent = texte;
  return div.innerHTML;
}

// filtre
filtreCategorie.addEventListener("change", () => {
  pageCourante = 1;
  afficherIdees();
});
recherche.addEventListener("input", () => {
  pageCourante = 1;
  afficherIdees();
});


// cliquer extrerne
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    fermerModalForm();
  }
});

// initialisations
document.addEventListener("DOMContentLoaded", () => {
  afficherIdees();
});
