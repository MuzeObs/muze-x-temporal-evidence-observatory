# Contrat JSON local v1

Objet JSON : version (nombre 1), title (texte), tables (objet). Chaque table contient headers (tableau de textes) et rows (tableau de lignes, cellules texte/nombre/booléen/null). Cinq clés obligatoires : global, events, issues, intervals, sources. La colonne Branche de events permet le filtrage local. Les lignes restent dans leur ordre d'origine ; aucune déduplication implicite. Les dates conservent leur précision. Limites : 20 Mio par fichier, 20 000 lignes par table, 100 colonnes. Le format n'est pas une preuve d'authenticité. Conserver les sources.

Un exemple complet figure dans demo.js. Ne jamais déposer un JSON privé dans le dépôt public.
