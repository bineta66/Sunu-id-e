
#  Sunu-Idées

##  Présentation

Sunu-Idées est une application web collaborative permettant aux utilisateurs de partager, consulter et gérer des idées afin d’améliorer leur environnement (campus, communauté, organisation).

Chaque utilisateur peut proposer une idée, la consulter, la filtrer ou la supprimer. L’application fonctionne en **Single Page Application (SPA)** avec HTML, CSS et JavaScript vanilla.

---

## Objectifs

- Favoriser l’intelligence collective
- Permettre le partage d’idées facilement
- Créer une interface moderne et interactive
- Pratiquer le développement front-end (HTML/CSS/JS)
- Manipuler le DOM et le LocalStorage

---

## Technologies utilisées

- HTML5
- CSS3 (Flexbox, Grid, animations)
- JavaScript (Vanilla JS)
- LocalStorage (sauvegarde des données)
- Font Awesome (icônes)
- Google Fonts

---

##  Structure du projet
Sunu-Idées/
│
├── index.html # Structure HTML
├── style.css # Design et styles
├── app.js # Logique JavaScript (CRUD, filtres)
│
├── images/
│ └── boite.png # Image du hero
│
└── README.md # Documentation


---

##  Fonctionnalités

###  Gestion des idées (CRUD)
- Ajouter une idée
- Afficher les idées sous forme de cartes
- Supprimer une idée

###  Recherche et filtres
- Recherche par titre
- Filtre par catégorie :
  - Pédagogie
  - Événement
  - Vie de campus
  - Technique

###  Stockage local
Les idées sont sauvegardées automatiquement dans le navigateur grâce au LocalStorage.

###  Interface dynamique
- Compteur d’idées en temps réel
- Message si aucune idée n’est disponible
- Cartes animées avec hover

---

##  Design

- Interface moderne et responsive
- Hero section attractif
- Navbar animée
- Cartes avec effet hover
- Couleurs principales :
  - Bleu foncé : `#00313C`
  - Rouge : `#CE0033`
  - Gris : `#f4f5f7`

---

## Installation et exécution

### 1. Cloner le projet
```bash
git clone https://github.com/bineta66/sunu-idees.git

2. Accéder au dossier
cd sunu-idees
3. Lancer le projet

Ouvre simplement le fichier :

index.html

dans ton navigateur.

Améliorations possibles
Authentification utilisateur
Système de likes 
Commentaires sur les idées 
Backend (Node.js / Firebase)
Base de données réelle
Version mobile avancée 