---
version: 1
slug: "src-pages-public-tenanthome-jsx"
primary_target: "src/pages/public/TenantHome.jsx"
related_targets: ["src/pages/exam","src/components/QuestionCard.jsx"]
---

# Surface brief — surfaces publiques (vitrine, inscription élève, examen, révision, résultats)

Mode: Operate (Persuade léger sur la vitrine). Admin hors périmètre. Même socle pour les 2 instances; accent/logo/nom par tenant.

Audience: élèves d'instituts islamiques (FR + arabe), souvent sur mobile; le responsable d'institut voit la vitrine.
Task: choisir une matière, s'inscrire, passer un examen ou réviser, lire son résultat. Simplicité d'abord.
Constraints: FR + arabe lisible (RTL), clavier, états vide/erreur/chargement, isolation tenant intacte, aucune preuve marketing inventée.

## Direction contract
THESIS: le parcours élève est la feuille de QCM à cocher qu'il connaît, au lieu d'une app de cartes sombres or sur marine.
OWN-WORLD: papier de copie blanc froid, encre de drop-out = couleur de l'institut (marine par défaut), crayon graphite pour les coches, alvéoles rondes, numéros tabulaires, tranche avec rail d'onglets étagés, arabe en Noto Naskh/Amiri grand format.
STORY: je vois ma matière sur la tranche, j'ouvre ma copie, je coche, ma réponse reste tenue jusqu'au rendu, je lis mon score en chiffres nets.
FIRST VIEWPORT: vitrine = feuille ouverte; en-tête institut (logo, nom) en haut à gauche, titre « Matières » grand; colonne de matières numérotées à alvéoles; rail d'onglets verticaux sur la tranche droite (un par matière, hauteur selon nombre de cours); action primaire « Commencer » en encre pleine.
FORM: feuille de QCM (position 6 de ma liste; seed 43e6e529) fusionnée avec rail d'onglets du challenger acetate-tab-board.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
