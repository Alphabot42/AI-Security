# Enseignements de sécurité

- **Une bonne détection ne garantit pas la robustesse.** ResNet détecte 66,95 % des exemples malveillants du test avec 5,27 % de faux positifs. À epsilon = 0,05, PGD le contourne sur 116 des 123 QR codes éligibles, tout en conservant le contenu décodable d'origine. Le taux de 94,31 % est conditionnel aux exemples initialement détectés et décodables après redimensionnement.

- **L'apparence seule ne suffit pas dans cette expérience.** Les modèles qui analysent les URL dépassent nettement le modèle d'images retenu. Cela soutient une approche qui décode le QR puis analyse son contenu. Un échec de décodage reste une limite de disponibilité, pas une détection de phishing.

- **Le gain mesuré de BERT reste modeste.** BERT-Tiny atteint 97,99 % de détection avec 5,60 % de faux positifs, contre 97,62 % et 5,53 % pour le V1 réentraîné. Ce résultat ne démontre pas une supériorité statistique décisive à taux de faux positifs strictement égal.

- **La calibration ne garantit pas le taux de fausses alertes sur de nouvelles données.** Les seuils visant 5 % pendant la calibration produisent des taux différents sur le test. Il faut conserver les seuils exacts de l'export, pas les reconstruire à partir d'affichages arrondis.

- **Un modèle figé peut mal se transférer.** Le V1 d'origine conserve son seuil et produit 32,89 % de faux positifs sur le nouveau test, pour 85,28 % de détection. Le V1 réentraîné est un autre modèle, identifié et évalué séparément.

- **Zéro évasion observée s'applique uniquement à la recherche effectuée.** Aucune évasion n'a été trouvée sur 200 sources éligibles par modèle URL dans les modifications de casse du nom d'hôte et d'encodage des caractères non réservés du chemin. Ces transformations sont prises en charge par la normalisation ; d'autres attaques ne sont pas couvertes par ce constat.

- **Les conclusions restent exploratoires.** Les récurrences d'URL/domaines de la V1 ont été exclues par le protocole enregistré, mais les recoupements d'images V1 restent inconnus. Le test 05 avait déjà été inspecté avant cette extension. Les étiquettes des dossiers ne vérifient pas indépendamment le caractère malveillant et les tests numériques ne démontrent pas les performances avec une caméra ou en production.
