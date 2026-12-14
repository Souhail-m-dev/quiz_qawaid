# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Les responsables et administrateurs d’instituts sont les utilisateurs prioritaires :
ils créent les examens, organisent les contenus et suivent les résultats. Les élèves
utilisent la plateforme pour réviser, passer des tests et consulter leur progression.

## Product Purpose

La plateforme permet à plusieurs instituts de gérer leurs examens et leurs quiz de
révision en ligne, puis de faire passer ces évaluations à leurs élèves. Le succès se
mesure par une gestion simple côté institut et un parcours clair côté élève, de la
révision à la consultation des résultats.

## Positioning

Décision ouverte : le mécanisme différenciant à mettre en avant par rapport aux outils
de quiz généralistes reste à préciser.

## Operating Context

Les responsables travaillent dans un espace d’administration pour gérer les examens,
les matières, les cours de révision, les classes, les élèves, les corrections et les
résultats. Les élèves accèdent à leur espace pour consulter les matières qui leur sont
attribuées, réviser et passer leurs examens.

## Capabilities and Constraints

- Interface et textes en français.
- Contenu pédagogique islamique, avec prise en charge de l’arabe.
- Architecture multi-instance : chaque institut dispose de son propre espace et de
  ses contenus.
- La simplicité d’utilisation est une contrainte produit prioritaire.
- L’application existante utilise React, Vite, React Router, Supabase et Tailwind CSS.
- Les rôles, l’isolation des instituts et les parcours admin/élève existants doivent
  être préservés pendant les évolutions visuelles.

## Brand Commitments

- Nom utilisé dans l’interface : Al-Qawā’id.
- Les titres utilisent une serif sobre et multilingue, avec une fallback arabe dédiée.
- Le contenu islamique et les caractères arabes doivent rester lisibles et respectés.

## Evidence on Hand

- Code source de l’application dans `src/`.
- Données et imports pédagogiques présents dans le dépôt.
- Parcours existants : administration, espace élève, examens anonymes et révision.
- Aucun témoignage, benchmark ou preuve marketing externe fourni : ne pas en inventer.

## Product Principles

- Rendre l’administration immédiatement compréhensible pour un responsable d’institut.
- Réduire le nombre de décisions nécessaires pour créer, organiser et suivre un examen.
- Donner aux élèves un parcours calme et évident entre révision, examen et résultats.
- Préserver l’isolation entre les instituts à chaque évolution.
- Respecter la langue, le contenu islamique et les besoins de lecture arabe.

## Accessibility & Inclusion

La simplicité et la lisibilité sont prioritaires. Les textes français et arabes doivent
rester lisibles, les parcours doivent fonctionner au clavier et les états d’erreur, de
chargement et d’absence de contenu doivent être compréhensibles.
