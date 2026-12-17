# SHINRA: Awakening

Prototype de jeu de combat 3D en navigateur, construit avec JavaScript et Three.js.

## Lancer le jeu

Le jeu est une page web statique. Pour le tester localement, démarre un serveur HTTP depuis la racine du dépôt (par exemple avec l'extension Live Server de ton éditeur), puis ouvre la page servie. Évite d'ouvrir `index.html` directement en `file://`, car les modules JavaScript peuvent être bloqués par le navigateur.

## Modes disponibles

- **Combat CPU** : affronte l'adversaire contrôlé par l'ordinateur.
- **Entraînement** : l'adversaire reste immobile, le chronomètre est désactivé et la cible revient après un K.O.
- **En ligne** : affiché comme fonctionnalité à venir, pas encore jouable.

## Commandes clavier par défaut

| Action | Touche |
| --- | --- |
| Déplacement | Z / Q / S / D |
| Saut | Espace |
| Attaque rapide | J |
| Attaque puissante | K |
| Technique spéciale | L |
| Technique ultime | U |
| Défense | I |
| Esquive | Maj |
| Verrouillage | F |

Les commandes peuvent être modifiées dans le menu **COMMANDES**. Sur écran tactile, les contrôles mobiles s'affichent pendant le combat.

## État du prototype

Le jeu comprend deux combattants procéduraux, un décor avec variantes jour/nuit, des effets, une caméra de combat, des attaques et un mode entraînement. Les modèles 3D externes sont facultatifs : si les fichiers GLB ne sont pas présents, le jeu utilise les personnages procéduraux.

Le multijoueur en ligne, un grand roster, plusieurs arènes réellement différentes et des modèles/animations de qualité production restent à développer. Ce dépôt est un prototype évolutif, pas une reproduction des ressources propriétaires de Jump Force.

## Vérification automatique

GitHub Actions vérifie la syntaxe JavaScript à chaque push et pull request. Cela ne remplace pas un test réel dans un navigateur.


## Direction artistique des combattants

Les personnages procéduraux utilisent maintenant une direction artistique **stylized semi-realistic / mobile MOBA** :
- éclairage toon avec contour lumineux chaud (rim light) ;
- proportions héroïques, épaules larges, taille resserrée et silhouette lisible ;
- visages détaillés, mèches de cheveux, armure asymétrique, ceinture, gants et bottes ;
- accents lumineux liés à l'énergie et palettes différenciées pour Ryuken, Kaizen et Auren ;
- matériaux stylisés et contrastés, avec détails de surface en géométrie légère.

### Limites techniques actuelles

Cette amélioration concerne les modèles procéduraux de secours. Elle ne transforme pas automatiquement le projet en modèles de production de 15 000 à 30 000 triangles avec textures 2K, squelette de 60 à 90 os, blendshapes faciaux, exports FBX et LOD. Ces éléments doivent être créés et riggés dans un logiciel 3D (par exemple Blender) puis exportés en GLB/GLTF avec leurs animations pour le moteur web. Les modèles externes ne remplacent les personnages procéduraux que si les fichiers et animations requis sont présents.
