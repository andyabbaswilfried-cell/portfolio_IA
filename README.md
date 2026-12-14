# Portfolio IA · Le club de Raimon

Portfolio étudiant réalisé par prompts avec HTML, CSS et JavaScript natif. Aucun outil de compilation, bibliothèque ou service externe requis.

## Voir le portfolio · Étape 3

Ouvrir [index.html](index.html) dans un navigateur. L’accueil s’inspire de la [maquette validée](docs/maquettes/accueil-raimon.png). « À propos » mène à la [fiche de joueur](index.html#a-propos) puis aux [techniques spéciales](index.html#competences) inspirées de la [maquette A](docs/maquettes/profil-a-joueur.png). Le CV complet, les avis et le contact restent en attente. Le soleil est décoratif.

La [démonstration de l’étape 1](palette.html) est accessible depuis le premier projet. Son logo ramène à l’accueil.

## Organisation

| Fichier ou dossier | Rôle |
| --- | --- |
| `index.html`, `palette.html` | Accueil et démonstration de la palette |
| `css/base.css` | Palette, polices locales, dimensions et focus clavier |
| `css/components.css` | En-tête, navigation, titres et bouton éclair |
| `css/hero.css`, `css/sections.css`, `css/animations.css` | Accueil responsive, sections et animations facultatives |
| `css/profile.css` | Carte de joueur, techniques, légende et disposition des panneaux |
| `js/skills.js` | Remplissage des écussons à partir des notes écrites |
| `js/navigation.js` | Menu mobile, clavier et changement de largeur |
| `css/preview.css` | Décor et nuancier de démonstration |
| `js/palette.js` | Affichage et copie des codes couleur |
| `assets/icons/`, `assets/images/` | Écusson, médaillons et illustrations locales |
| [docs/prompts.md](docs/prompts.md) | Journal de conception et de tests |

## Vérifier l’accueil

1. Tester à 320, 390, 768, 900 et 1440 px. Les trois visages et les deux boutons doivent rester lisibles sans défilement horizontal.
2. Ouvrir le menu au clavier avec Entrée, le fermer avec Échap puis vérifier le retour du focus au bouton. Recommencer en activant « Projets ». Le menu se ferme et le projet devient visible.
3. Contrôler « À propos », « Retour en haut », « Voir mes projets » et « Explorer la palette ». Le contact en attente ne doit ni envoyer de données ni ouvrir de formulaire.
4. Désactiver JavaScript. Les liens doivent rester visibles et utilisables. Avec la réduction des animations activée, les entrées et les reflets doivent disparaître.
5. Tester le zoom à 200 % et 400 %. Après Échap dans le menu mobile, rétablir le zoom à 100 % sur grand écran. Entrée doit alors mener aux projets.
6. Pour reproduire les mesures, servir le dossier sur localhost puis lancer Lighthouse en mode Navigation et Mobile sur l’accueil. Les résultats locaux et leurs limites figurent dans le journal.

## Mettre à jour et vérifier les compétences

Dans `index.html`, chercher `id="competences"`. Chaque élément `details` regroupe le nom, la technique, la note et l’explication d’une technologie. Modifier uniquement le texte de `.level` pour changer une note sur trois. La virgule décimale est acceptée. Le script recalcule les écussons à chaque chargement.

1. Suivre « À propos » puis « Voir mes compétences ». Vérifier les deux panneaux côte à côte à 1 024 px et l’empilement à 768 px. Tester aussi 320 px et le zoom à 200 %.
2. Contrôler que les noms et notes restent lisibles avant d’ouvrir les volets. La note de 1,5/3 correspond à un écusson plein, un demi-écusson et un écusson vide.
3. Utiliser Tab, Entrée et Espace. Vérifier le focus, le changement de direction du chevron, la lecture des explications et le lien de retour en haut.
4. Sans JavaScript, vérifier les notes écrites et les volets natifs. Seuls les écussons de progression nécessitent le script des compétences.

## Vérifier la démonstration de la palette

1. Réduire la largeur jusqu’à 320 px. Vérifier la lisibilité du menu et du titre, sans défilement horizontal.
2. Utiliser Tab, Entrée puis Tab pour passer du lien « Aller au contenu » au bouton « Voir la maquette ». Le focus doit être visible.
3. Ouvrir la maquette et revenir à la page. Contrôler que « Journal des prompts » permet de récupérer le document Markdown.
4. Si le navigateur autorise le presse-papiers, sélectionner une couleur et coller le résultat dans un champ de texte. Le code doit correspondre à la valeur affichée. En cas de refus, la page indique le code à copier manuellement.
5. Désactiver JavaScript. Le menu, la maquette et les échantillons restent accessibles. Les valeurs hexadécimales et la copie automatique nécessitent JavaScript.
