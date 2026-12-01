# Frontière publique / locale

Le dépôt, ses branches, PR, issues, logs et Pages sont publics. N'y déposer ni originaux, ni données personnelles, références judiciaires, adresses, correspondances, identifiants de logements ou d'auteurs. Aucun lien vers un coffre privé. Les exemples réels nécessitent un contrôle distinct des droits de diffusion et du risque de réidentification. La démonstration actuelle est entièrement fictive.

Le code fourni lit un JSON sélectionné via File.text(), affiche les cellules via textContent et n'utilise ni téléversement, ni stockage persistant, ni service externe. CSP connect-src none. Cela ne garantit pas la sécurité du navigateur, des extensions ni d'une future version du site. Pour un dossier sensible : télécharger une révision vérifiée, ouvrir hors ligne, réinitialiser ou fermer l'onglet. Ne pas joindre les pièces privées aux signalements publics.

Le .gitignore et la validation CI sont des garde-fous, pas une protection absolue ; effectuer une revue avant toute écriture publique.

## Coffre local v1 (expérimental)
AES-256-GCM avec IV aléatoire 96 bits et tag 128 bits ; clé dérivée par PBKDF2-HMAC-SHA256, 600 000 itérations et sel aléatoire 128 bits. Pas de mot de passe dans le dépôt. Le fichier chiffré reste hors GitHub, conformément à la frontière existante. Pas d'authentification serveur, pas de révocation ni de récupération du mot de passe ; un tiers disposant du fichier peut tenter une attaque hors ligne. Utiliser une phrase secrète longue et aléatoire. Le verrouillage retire les données de l'affichage, sans garantie d'effacement physique de la mémoire navigateur. Le code téléchargé depuis une page publique peut changer : vérifier la révision et travailler hors ligne. Aucun audit de sécurité indépendant n'a été réalisé.
