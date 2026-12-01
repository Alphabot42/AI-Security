# Dossier 14c à valider

Ce dossier concerne le notebook 06 : transfert du V1 figé, modèle V1 réentraîné séparément, comparaison avec BERT, contrôle de l'exposition V1 et attaques sur la cohorte commune. Il est préparé pour validation et n'a pas été publié sur GitHub.

## Contenu

- Le dernier notebook transmis, avec ses 31 cellules de code, ses sorties et ses Security Takeaways d'origine conservés.
- Un README propre à 14c, les résultats, la reproduction, l'attribution et une version française des enseignements de sécurité.
- Les cinq vrais exports reçus depuis Cube-AI, dont BERT avec son tokenizer et ses poids, ResNet et le V1 figé.
- L'inventaire complet V1 à l'emplacement attendu par le notebook.
- Les tableaux d'origine, les appartenances aux partitions compressées et les preuves de vérification.

## Vérifications effectuées

Les empreintes reçues ont été comparées au registre d'origine et aux marqueurs disponibles. Les checkpoints, les fichiers BERT, les seuils exacts, les partitions et les liens entre protocole et ouverture du test concordent. Les 798 097 exemples conservent leurs partitions du notebook 05, les groupes ne traversent pas plusieurs partitions et les 100 000 exemples d'entraînement appartiennent au fitting.

L'inventaire V1 contient exactement les 9 785 identifiants attendus, avec les mêmes étiquettes que le fichier publié d'origine et des empreintes de payload cohérentes. Le rapport distingue 7 828 références publiques et la récupération supplémentaire du QR 5837 ; cela ne signifie pas que chaque chaîne possède une référence publique indépendante.

Les cinq modèles se chargent et produisent une prédiction locale dans des processus CPU séparés. Les poids appris BERT des fichiers PyTorch et Safetensors sont identiques. Les fichiers V1 figés correspondent aux empreintes épinglées du notebook. Aucun entraînement ni recalibrage n'a été relancé.

Ces contrôles ne sont pas une nouvelle mesure de performances, une répétition de l'audit du million d'images ou une preuve d'équivalence numérique avec la RTX. Les fichiers absents du sous-ensemble reçu sont explicitement inventoriés dans le reçu de vérification.

## À relire

Commence par `README.md`, puis `docs/RESULTS.md` et `docs/SECURITY_TAKEAWAYS_FR.md`. `models/README.md` donne les commandes de prédiction. Le détail technique est dans `evidence/artifact_verification.json`.

L'archive `.tar.gz` sert au téléchargement et au transfert. La future publication utilisera les fichiers et sous-dossiers extraits.

**14a, 14b et le README racine ne sont pas modifiés par cette préparation.** Après ta validation de 14c, la mise à jour du README racine restera la dernière étape prévue.
