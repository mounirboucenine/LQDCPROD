# LeQuizDuChef.fr — Plateforme de Quiz Multi-Thèmes

Site web responsive de quiz sur différents thèmes, conçu selon la charte graphique et l'architecture visuelle de **LeQuizDuChef.fr** (logo poêle/omelette en CSS pur, palette `#e06d28` / `#2c3e50` / `#f4f5f7`, cartes `#f9f9f9`, barre latérale *Brigade en Ligne* et pied de page sombre).

## Fonctionnalités

- **6 thèmes variés & 12 quiz (60 questions)** : Géographie, Histoire, Sciences, Gastronomie & Cuisine, Cinéma & Culture, Sport & Exploits.
- **Recherche et filtrage par thème** : barre de recherche instantanée, filtres par catégorie et bouton *Quiz surprise*.
- **Expérience de jeu complète** : barre de progression, chronomètre, raccourcis clavier (`1–4` ou `A–D`, puis `Entrée`), correction immédiate avec explications pédagogiques et écran de résultats détaillé avec rang culinaire (*Commis* → *Chef Étoilé*).
- **Sauvegarde automatique (`localStorage`)** : reprise d'un quiz en cours (`En cours`), suivi des meilleurs scores (`Terminé`), historique dans *Mes Scores* et profil de brigade local optionnel.
- **100 % Responsive** : grille 2 colonnes sur ordinateur qui bascule proprement en 1 colonne sur tablette (`<= 900px`) et mobile (`<= 600px`).

## Lancer en local

Ce projet utilise uniquement HTML, CSS et JavaScript (ES Modules), sans étape de build :

```bash
python3 -m http.server 8080
```

Ouvrez ensuite `http://localhost:8080` dans votre navigateur.
