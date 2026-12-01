# Muze-X — Observatoire des temporalités documentaires

Version 0.1.0 — méthode publique, données fictives, analyse locale.

L'interface permet de passer des chronologies locales à la synthèse globale, de comparer des assertions sourcées et de qualifier les inconnues. Elle n'est ni une expertise ni une décision juridique.

## Utilisation
- Ouvrir `index.html` (hors ligne recommandé pour les dossiers sensibles), ou utiliser GitHub Pages après activation.
- Explorer le jeu fictif ; importer un JSON v1 préparé à partir d'un dossier local.
- Filtrer par branche, rechercher une donnée, examiner les écarts et les sources.
- Réinitialiser pour effacer les données de la mémoire de l'onglet. Aucun stockage persistant ni téléversement par le code fourni.
- Pour les originaux, conserver le ZIP, XLSX et PDF séparément, hors GitHub. Le JSON n'est qu'une projection de lecture.

## Déploiement
Settings → Pages → Deploy from a branch → main → / (root). Vérifier l'URL servie. Aucun workflow ne publie automatiquement. Validation : `node --test tests/*.test.cjs`.

## Documentation
- [Méthode](docs/METHODE.md)
- [Contrat JSON](docs/FORMAT.md)
- [Adaptateur DPE](docs/DPE.md)
- [Protection des données](docs/CONFIDENTIALITE.md)

Les exemples réels nécessitent une revue spécifique avant toute publication. La licence du code reste à définir par le propriétaire.
