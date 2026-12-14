---
name: Al-Qawā'id (surfaces publiques)
description: La feuille de QCM à cocher, encrée aux couleurs de chaque institut, pour la vitrine, l'examen, la révision et les résultats.
colors:
  ink-navy: "#1F2A5C"
  ink-navy-light: "#2F3E82"
  copy-paper: "#EEF0F7"
  sheet-white: "#FCFCFE"
  text-ink: "#1F2433"
  muted-pencil: "#596077"
  graphite: "#2B2D33"
  correct-green: "#0F7B4F"
  incorrect-red: "#B3261E"
  medium-amber: "#965A00"
typography:
  display:
    fontFamily: "'Noto Serif', 'Noto Serif Arabic', serif"
    fontSize: "clamp(2.25rem, 5vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "normal"
  title:
    fontFamily: "'Noto Serif', 'Noto Serif Arabic', serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "normal"
  arabic:
    fontFamily: "Amiri, 'Noto Naskh Arabic', serif"
    fontSize: "1rem"
    lineHeight: 1.9
rounded:
  md: "6px"
  lg: "8px"
  full: "9999px"
spacing:
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.copy-paper}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.ink-navy-light}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.md}"
    padding: "10px 20px"
    height: "44px"
  sheet-row:
    backgroundColor: "{colors.sheet-white}"
    textColor: "{colors.text-ink}"
    rounded: "{rounded.lg}"
    padding: "16px 20px"
  bubble:
    backgroundColor: "transparent"
    textColor: "{colors.ink-navy}"
    rounded: "{rounded.full}"
    size: "32px"
  bubble-on:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.copy-paper}"
  bubble-ok:
    backgroundColor: "{colors.correct-green}"
    textColor: "#FFFFFF"
  bubble-ko:
    backgroundColor: "{colors.incorrect-red}"
    textColor: "#FFFFFF"
  tab-rail-tab:
    backgroundColor: "{colors.ink-navy}"
    textColor: "{colors.copy-paper}"
    width: "52px"
---

# Design System: Al-Qawā'id (surfaces publiques)

Portée : tout ce qui est sous `.sheet` (vitrine, examen, révision, espace élève, résultats). L'admin garde son thème sombre marine et or, défini sur `:root`, hors de ce document.

## Overview

**Creative North Star: "La feuille de QCM"**

Le parcours élève est la copie à cocher qu'il connaît : papier de copie blanc froid, encre de l'institut pour tout ce qui est structure, crayon graphite pour la réponse tenue. Chaque institut imprime la même feuille avec son encre : `--c-accent` est le seul réglage par tenant (marine par défaut, posé inline par `PublicLayout` depuis `tenants.accent_color`).

La densité est calme et lisible : lignes pleines détachées du papier par un trait d'encre fin, numéros tabulaires, grand corps pour le texte et surtout pour l'arabe. Le mouvement vient de kinetics.colorion.co : ressorts et glissements courts qui confirment un geste (cocher, ouvrir), jamais décoratifs.

**Key Characteristics:**
- Papier froid (#EEF0F7) + feuille (#FCFCFE), encre par institut, graphite pour la sélection.
- Alvéoles rondes numérotées ou lettrées ; coche dessinée au trait.
- Rail d'onglets étagés sur la tranche (≥768px), hauteur proportionnelle à l'étendue de la matière.
- Repères d'enregistrement carrés (14px, encre) aux deux coins hauts de `main`.
- Aucune ombre, aucun flou : la profondeur est un trait et un ton.

## Colors

Palette de papier et d'encre : deux neutres froids, une encre variable, un graphite, trois tons sémantiques sombres.

### Primary
- **Encre marine** (`ink-navy`, #1F2A5C) : valeur par défaut de `--c-accent` et `--c-primary` dans `.sheet`. Titres, boutons pleins, contours d'alvéoles, rail, repères. Remplacée par l'encre de l'institut. `ink-navy-light` (#2F3E82) : survol des boutons ; suit l'encre de l'institut.

### Neutral
- **Papier de copie** (`copy-paper`, #EEF0F7) : fond de page.
- **Feuille** (`sheet-white`, #FCFCFE) : lignes, cartes, champs.
- **Encre de texte** (`text-ink`, #1F2433) : texte courant (porté par le jeton `white`/`ink`, inversé en `.sheet`).
- **Crayon estompé** (`muted-pencil`, #596077) : méta, descriptions, états vides.
- **Graphite** (`graphite`, #2B2D33) : alvéole cochée, uniquement.

### Semantic
- **Vert correct** (#0F7B4F), **rouge faux** (#B3261E), **ambre moyenne** (#965A00) : correction, difficulté, mention. Ambre et vert/rouge servent aussi la difficulté facile/moyenne/difficile.

### Named Rules
**The Own Ink Rule.** Dans `.sheet`, une couleur d'institut = `--c-accent` ; ne jamais coder une teinte de marque en dur. Tout accent passe par les jetons Tailwind (`accent`, `primary`).

**The Graphite Hold Rule.** La réponse choisie avant validation est graphite, pas encre : l'encre structure, le crayon coche.

## Typography

**Display Font:** Noto Serif (repli Noto Serif Arabic)
**Body Font:** Manrope (sans-serif)
**Arabic:** Amiri, repli Noto Naskh Arabic

**Character:** serif sobre multilingue pour les titres, sans humaniste pour la lecture ; l'arabe est servi en Amiri grand corps, interligne 1.9, dès que `dir='rtl'` ou `.font-arabic`.

### Hierarchy
- **Display** (600, 36px à 48px, 1.25) : « Choisissez votre matière », en encre, casse normale.
- **Score** (600, 60px à 72px, tabulaire) : note finale ; dénominateur 24px en encre.
- **Title** (600, 20px, 1.4) : nom de matière, question (18 à 20px, interligne relâché), bilans (18px).
- **Body** (400, 16px, 1.625) : options, justifications, descriptions.
- **Label** (600, 14px) : méta, difficulté, numéro de question, retours « Bonne réponse ».
- Plancher : 13px (0.8125rem). `.sheet` relève tout `text-[9px|10px|11px]` à 13px.

### Named Rules
**The Plain Case Rule.** Pas de capitales espacées dans la feuille : `.sheet` annule `uppercase` et `tracking-*`. Phrase normale, lisible en français et en arabe.

**The Tabular Rule.** Les chiffres sont tabulaires dans toute la portée (`font-variant-numeric`).

## Layout

Colonne unique centrée : `max-w-4xl` pour la vitrine, `max-w-2xl` pour les résultats, gouttières 16px mobile / 24px dès `sm`. Rythme vertical : 12px entre lignes de matières, 12 à 16px entre options, 40px sous l'en-tête de page. Sur la vitrine, la liste prend la largeur et le rail d'onglets occupe la tranche droite dès 768px ; en dessous il disparaît et la ligne porte seule le lien. Le bouton « Commencer » n'apparaît qu'à partir de `sm`. Pied de page centré, texte 14px estompé.

## Elevation & Depth

Plat par défaut. `.sheet .card` retire ombre et flou ; la séparation est un trait d'encre à 22 à 25 % d'opacité (`sheet-row`, bordure de carte) et la différence de ton papier / feuille. Seule la sélection monte : l'alvéole cochée grossit à 1.1 avec un ressort. Aucune ombre dans la portée publique.

### Named Rules
**The Hairline Rule.** Une ligne se détache du papier par un trait d'encre fin, jamais par une ombre.

## Shapes

Coins nets et modestes : lignes, cartes, options et retours à 8px ; boutons à 6px ; alvéoles en cercle plein (32px, bordure 2px à 55 % d'encre) ; onglets du rail carrés à gauche, arrondis à 8px à droite. Les repères d'enregistrement sont des carrés de 14px, sans rayon.

## Components

### Buttons
- **Primary :** fond encre, texte papier, 44px minimum, 6px, 14px casse normale, sans ombre. Survol : encre claire. Pression : échelle 0.98.
- **Secondary :** transparent, texte et trait d'encre à 35 %, mêmes dimensions ; survol : voile d'encre 10 %.

### Rows (vitrine)
Ligne feuille 8px, trait d'encre fin, alvéole numérotée à gauche, nom en Title qui passe à l'encre au survol, description en estompé, compteurs en 14px. Survol : voile d'encre 5 %.

### Bubble (alvéole de QCM)
32px, lettre A à D ou numéro. États : repos (trait d'encre), coché (graphite, lettre masquée, coche tracée en 0.32s `--glide`, échelle 1.1 en 0.3s `--spring`), correct (vert) et faux (rouge) après validation, blanc sur fond plein, sans échelle. La réponse cochée est tenue jusqu'à « Valider ».

### Option row
Ligne pleine 8px : repos feuille, survol voile d'encre 5 %, sélection voile 10 %, correcte voile vert 10 %, choisie fausse voile rouge 10 %, autres à 60 % d'opacité. Le retour est aussi écrit (« Bonne réponse », « Votre choix »), jamais par la couleur seule. `role="radio"` sur un `radiogroup`.

### Tab rail
Un onglet par matière, 52px de large, hauteur 2.25rem + jusqu'à 4rem selon exams + cours. Repos : décalé de -1rem, fond encre 12 %. Survol, focus, courant : glisse à 0 en 0.35s `--glide`, fond encre plein.

### Feedback, progress, score
Panneau de correction à trait vert ou rouge 30 % et voile 5 %, titre en Title. Progression : filet 6px, remplissage d'encre, 0.7s. Compteur de réussites : étiquette voile d'encre 10 %. Mention finale : pastille à bordure 2px dans le ton sémantique.

### Institute header
Logo (48px de haut, proportionnel) + nom en Title d'encre ; rien si l'hôte est inconnu.

### Motion
Ressorts : `--spring` cubic-bezier(0.34, 1.56, 0.64, 1) pour les gestes qui rebondissent (alvéole, chevron) ; `--glide` cubic-bezier(0.16, 1, 0.3, 1) pour les entrées et le tracé. `prefers-reduced-motion` ramène les transitions à 0.01ms et supprime l'échelle de l'alvéole.

## Do's and Don'ts

### Do:
- **Do** passer par les jetons Tailwind (`bg-surface`, `text-accent`, `text-muted`, `text-correct`, `text-incorrect`) : ils basculent d'eux-mêmes entre admin et `.sheet`.
- **Do** envelopper toute surface publique dans `PublicLayout` pour obtenir la portée `.sheet` et l'encre du tenant.
- **Do** écrire l'état (« Bonne réponse », « Votre choix ») en plus de la couleur.
- **Do** garder 44px minimum pour les cibles, 13px minimum pour le texte, Amiri à 1.9 pour l'arabe.
- **Do** dessiner le mouvement avec `--spring` / `--glide` et respecter `prefers-reduced-motion`.

### Don't:
- **Don't** utiliser le or, les ombres `shadow-gold/card`, le flou ou le motif de losanges dans la portée publique : ils sont du thème admin.
- **Don't** coder une couleur d'institut en dur ; l'encre est `--c-accent`.
- **Don't** utiliser les capitales espacées ni du texte sous 13px.
- **Don't** colorer la sélection non validée en encre : elle est graphite.
- **Don't** étendre ces tokens au thème admin ; il reste le défaut de `:root`.
