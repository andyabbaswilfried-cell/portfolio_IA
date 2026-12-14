# Journal des prompts — Portfolio IA

## 14 décembre 2026 · Cadrage et choix visuel

**Décision validée** — La maquette A de la deuxième série, « Le club de Raimon », sert de référence pour l’accueil. L’architecture, les contenus et l’implémentation restent à valider.

[Ouvrir la maquette retenue](maquettes/accueil-raimon.png)

### Demande initiale résumée

Concevoir par prompts documentés un portfolio étudiant destiné aux futurs clients, avec projets, avis et CV gamifié dans l’univers d’Inazuma Eleven. Prévoir HTML5, CSS3, JavaScript natif et stockage local. Ne rien inventer et attendre la validation avant toute modification majeure. Cette première étape couvre le cadrage et trois propositions visuelles sans code.

### Série 1 · Explorations écartées

Outil utilisé pour les deux séries — ImageGen intégré, six images fixes générées indépendamment.

Chaque génération associe le texte commun et une seule variante, séparés par un retour à la ligne.

**Texte commun**

> Maquette UI haute fidélité, capture plein cadre d’un portfolio étudiant français destiné à des clients, bureau 16:10, sans navigateur. En haut, emblème éclair original, « Portfolio », navigation « Projets », « À propos », « CV », « Avis », « Contact », icône de thème. Titre « Étudiant en informatique » et boutons « Voir mes projets » et « Me contacter ». En bas, début de section « Projets » avec deux flèches. Aucun autre texte, nom, chiffre, logo officiel ou personnage connu. Composition soignée, lisible, contrastée.

> A · Coup d’envoi. Affiche d’anime de football dans l’esprit d’Inazuma Eleven. À gauche, titre bleu nuit gras italique sur fond ivoire, bouton jaune. À droite, illustration originale spectaculaire en cel-shading d’un joueur en tenue bleue et or frappant un ballon au premier plan, éclairs jaunes, ciel bleu et stade ensoleillé. Séparation diagonale, lignes de vitesse.

> B · Tableau tactique. Direction artistique de jeu de stratégie football nocturne, fond bleu encre, typographie géométrique blanche, boutons vert menthe. À gauche, titre et actions. À droite, magnifique terrain de foot isométrique lumineux en verre bleu avec pions, trajectoire de passe en éclair et ballon, tracés techniques fins sur grille discrète. Ambiance de stade sous les projecteurs, interface sobre.

> C · Revue de match. Portfolio éditorial minimaliste sur papier crème, grille de magazine sportif japonais. Immense titre noir condensé sur deux lignes à gauche, actions rouge vermillon et noire, filets fins. À droite, gravure manga originale très détaillée en noir et blanc d’une chaussure de football frappant un ballon, trames d’encre, grand disque rouge derrière, éclair en réserve blanche. Beaucoup d’espace blanc.

### Retour utilisateur

> no it does'nnt look like it's based on inazuma eleven the anime

### Série 2 · Ancrage dans le dessin animé

Chaque génération associe le texte commun et une seule variante, séparés par un retour à la ligne.

**Texte commun**

> Crée une image fixe, maquette haute fidélité de la page d’accueil d’un portfolio français entièrement inspiré du dessin animé INAZUMA ELEVEN original saison 1 (2008), avec les vrais personnages reconnaissables de l'anime, dessins 2D fidèles aux model sheets de la série TV, proportions, coiffures, couleurs et maillots exacts, ombres cel, décors peints. Composition inédite. Capture desktop 16:10 bord à bord, sans cadre. L'interface fait partie de l’univers de Raimon. En haut, emblème de Raimon en éclair et « Portfolio », liens « Projets », « À propos », « CV », « Avis », « Contact », icône soleil. Titre très lisible « Étudiant en informatique » à gauche et boutons « Voir mes projets » et « Me contacter ». En bas, amorce de section « Projets » avec flèches. N’ajoute aucun autre texte ou chiffre. Pas de 3D, pas de style manga générique.

> A · Le club de Raimon. Journée lumineuse sur le terrain en terre du collège Raimon, bâtiment scolaire iconique en arrière-plan, arbres et grands cumulus. À droite, portrait collectif en plan taille du trio d’origine, Mark Evans (Endou Mamoru) souriant au centre avec son large bandeau orange, cheveux bruns, tenue de gardien verte et orange, ballon classique dans ses gants, Axel Blaze (Gouenji) cheveux blancs en pics à gauche, Jude Sharp (Kidou) lunettes rondes de sport et cape bleue à droite, maillots jaunes et bleus de Raimon. Ambiance générique de début. À gauche, lettrage jaune dégradé orange à contour bleu épais façon titre de l’anime, boutons bleus biseautés, petites touches éclair, barre du haut blanc et bleu ciel.

> B · Main céleste. Illustration héroïque de Mark Evans (Endou Mamoru) seul, large bandeau orange, cheveux bruns en pics, visage déterminé, maillot de gardien vert et orange et gants, exécutant la Main céleste (God Hand). Son gigantesque gant d’énergie dorée translucide à cinq doigts arrête un ballon noir et blanc dans un éclat de lumière devant le filet du but. Vue en contre-plongée, personnage à droite, paume lumineuse bien visible au centre, ciel bleu profond, rayons dorés. À gauche, titre blanc sur panneau bleu roi à bord éclair, boutons or et bleu. En-tête bleu nuit et cartouche de section à la manière des titres d’épisodes de l’anime.

> C · Tornade de feu. Axel Blaze (Gouenji Shuuya) bien reconnaissable, cheveux blanc crème épineux dressés, sourcils anguleux, maillot jaune de Raimon à manches bleues, short bleu, chaussettes blanches. À droite il exécute en plein vol sa technique iconique Fire Tornado, le puissant tir acrobatique retourné dans un tourbillon de flammes rouges et orange en spirale autour du corps, ballon en feu. Cadrage dynamique avec gros plan de ses yeux dans une étroite case oblique en haut à droite et scène d’action en dessous. Fond bleu cobalt, cartouche ivoire découpé en éclair à gauche, titre bleu nuit épais italique, boutons rouge orangé et bleu, direction artistique des super-techniques de la série.

### Sélection et conservation

> let's keep this one

Image désignée par l’utilisateur — `exec-75c52841-5ea6-4351-ba60-e6296ef0f2e7.png`.

La référence conservée représente Mark, Axel et Jude devant le collège Raimon. Le fichier est une maquette statique. Les textes, le menu et les boutons sont intégrés à l’image. À l’intégration, ils devront être construits en HTML sur un décor distinct pour rester lisibles et interactifs sur mobile.

**Contrôle** — Comparer les empreintes SHA-256 de la copie et de l’original. Aucun code applicatif généré à cette étape.

### Convention pour les prochaines étapes

Consigner la demande et le prompt exact, les contraintes, la décision validée, les fichiers touchés, les tests effectués, leurs résultats et les limites. Masquer les données privées avant de publier le journal.

## 14 décembre 2026 · Étape 1 — Architecture et fondations graphiques

### Échange et périmètre validé

> c quoi la next step

Proposition de l’assistant — Préparer l’arborescence HTML, CSS et JavaScript, la palette de Raimon, la typographie, les boutons éclair, les bases responsive et le journal. Réserver l’accueil avec Mark, Axel et Jude à l’étape 2.

> c parti

### Réalisation par Codex

Le prompt de lancement et le cahier des charges initial ont guidé la génération des fichiers. Les décisions suivantes ont été prises pendant l’étape.

- Créer une page d’aperçu temporaire avec deux liens vers les documents existants. Séparer les styles de démonstration des composants réutilisables.
- Employer les polices disponibles sur l’appareil et un écusson SVG local. Garder les textes et liens en HTML.
- Proposer un nuancier interactif dont les valeurs proviennent directement des variables CSS. Afficher la confirmation de copie uniquement après réussite. Prévoir un retour si le navigateur refuse l’action.
- Conserver les contenus personnels et les interactions des étapes futures hors de cet aperçu.

### Prompt exact du décor temporaire · ImageGen intégré

> Use case: illustration-story. Illustration panoramique originale 2D au format très large 2,7:1 pour le fond d'une démonstration de palette du portfolio Inazuma Eleven. Dans le style exact des décors peints et des plans d'action du dessin animé japonais Inazuma Eleven 2008. Ciel bleu azur lumineux avec de magnifiques cumulus blancs peints à la main en bas, teintes bleu ciel, au ras du bas une mince bande de cimes d'arbres et tout au loin le toit du collège Raimon avec sa grande flèche en éclair doré, tout petit. SEUL SUJET : un grand ballon de foot classique noir et blanc en cel-shading avec ombres bleu clair et trait d'encre bleu marine, très dynamique et parfaitement sphérique, centré à 75% de la largeur et 48% de la hauteur, son diamètre occupe 54% de la hauteur. Il file en diagonale depuis le coin supérieur droit vers le bas gauche, spectaculaire trainée de vitesse jaune d'or et orange, plusieurs éclairs anguleux dorés et blancs dessinés à la main l'entourent et illuminent la scène, traits de vitesse blancs dans le ciel. Toute la moitié gauche est un espace très calme de ciel bleu clair uni pour recevoir du texte ultérieurement, aucun élément important à gauche. Style anime sportif nostalgique soigné, couleurs saturées. Image plein cadre sans aucun texte, ni lettre, ni logo, ni personnage, ni cadre, ni interface, ni filigrane.

Fichier conservé — [frappe-raimon.png](../assets/images/frappe-raimon.png). La maquette choisie à l’étape précédente reste inchangée.

### Fichiers et vérifications

Créations — `index.html`, `css/base.css`, `css/components.css`, `css/preview.css`, `js/palette.js`, `assets/icons/ecusson.svg` et `assets/images/frappe-raimon.png`. Mises à jour — `README.md` et ce journal.

- Chrome sur ordinateur et aperçus de 320, 390 et 768 px. À 320 px, « Journal » passait à la ligne. L’espacement a été réduit et la transition du fond ajustée. Un second contrôle a confirmé le résultat.
- Navigation clavier vérifiée du lien d’accès direct au premier échantillon. Ouverture de la maquette vérifiée et présence des cibles HTML contrôlée.
- Tests JavaScript isolés avec presse-papiers simulé, réussis dans les cas de succès, de refus et d’API absente. La copie système réelle et les autres navigateurs restent à vérifier.
- Le décor temporaire pèse environ 1,77 Mo. Les polices peuvent varier selon le système. Les [tests manuels](../README.md) sont reproductibles sans installation.

L’étape 2 attend la validation de l’utilisateur.

## 14 décembre 2026 · Étape 2 — Accueil de Raimon

### Prompts et choix de l’utilisateur

> décris moi l'étape 2

Proposition validée — Conserver le nom et le titre en HTML, intégrer la scène de Raimon, les boutons, un menu responsive, les effets légers et déplacer le nuancier sur une page séparée. Activer les liens selon la disponibilité du contenu.

> 7.B Andy Abbas 7.2.B

Choix B pour les deux questions — Andy Abbas, étudiant en informatique. Immersion fidèle à la maquette avec des animations légères.

Réponse à la demande de précision sur les coordonnées publiques

> Garder le contact en attente

### Prompt exact du décor · ImageGen intégré

Image source — [maquette retenue](maquettes/accueil-raimon.png).

> Image fixe. Éditer la maquette fournie pour livrer UNIQUEMENT son illustration de fond au format paysage panoramique 1,94:1. Enlever entièrement la barre du haut, l’écusson de navigation, le titre, les boutons, tous les textes et éclairs d'interface à gauche, le bandeau Projets du bas. Reconstituer les parties masquées dans la continuité du dessin. Conserver soigneusement le dessin original, visages, expressions, proportions, détails, couleurs et composition de cette illustration Inazuma Eleven. Comme si on avait seulement extrait la zone horizontale entre le menu et le bandeau Projets. Trois personnages EXACTEMENT à droite dans les mêmes poses : Axel Blaze cheveux blancs bras croisés à 52% de largeur, Mark Evans souriant avec bandeau orange à 70% tenant le ballon dans ses gants, Jude Sharp avec ses lunettes et sa cape bleue à 90%. Ne pas couper les têtes, garder du ciel au dessus des cheveux de Mark (10% de hauteur) et le ballon visible jusqu'au bas. Sur la gauche 42% de l'image, juste le décor vide du terrain du collège Raimon sans personnages. Derrière eux le grand collège et son éclair doré, centré, le ciel bleu avec nuages blancs, arbres, banc et but. Remplir toute la toile sans bordures. Aucun autre ajout, aucune interface.

### Intégration par Codex

- Conserver le décor fixe et construire les textes et boutons en HTML. Encoder la scène en JPEG à qualité 92, soit 517 517 octets pour 1 746 × 901 pixels. Encoder le visuel du premier projet à qualité 86, soit 201 114 octets. L’original PNG reste disponible pour la palette.
- Présenter le portfolio en cours comme premier projet, avec accès au nuancier et au journal. Le profil se limite aux informations fournies. Le bouton de contact est désactivé et marqué « À venir ». CV et avis attendent leurs contenus. Le soleil est décoratif.
- Activer le menu repliable uniquement si JavaScript fonctionne. Garder les liens visibles autrement. Limiter les animations aux éléments d’interface quand les préférences système le permettent.

Créations — `palette.html`, `css/hero.css`, `css/animations.css`, `js/navigation.js`, `assets/icons/raimon.svg`, `assets/images/club-raimon.jpg` et `assets/images/frappe-raimon.jpg`.

Modifications — `index.html`, `css/base.css`, `css/components.css`, `README.md` et ce journal.

### Vérifications et corrections

- Contrôle visuel dans Chrome sur ordinateur et dans des cadres de 320, 390, 532, 768 et 907 px. Les trois visages sont visibles. Le badge du contact avait une bordure difficile à distinguer. Son fond clair a été vérifié sur mobile et ordinateur après correction.
- Ouverture du menu, Échap, réouverture au clavier et accès aux projets contrôlés. Le bouton de l’accueil mène à la section Projets et le lien de la palette ouvre la page de l’étape 1.
- Contrôles automatiques réussis sur les fichiers référencés, les ancres, les identifiants ARIA, l’unicité du titre principal et la syntaxe JavaScript des deux pages.
- Les appareils physiques, les autres navigateurs et la réduction des animations au niveau système restent à vérifier. Voir les [critères de test](../README.md).

## 14 décembre 2026 · Audit de l’étape 2

### Prompt utilisateur

> Avant de passer à l'étape 3, je souhaite procéder à une phase d'audit et de validation de l'étape 2.
>
> Agis comme un développeur front-end senior, un UI/UX designer et un expert en accessibilité web.
>
> Analyse l'implémentation actuelle selon les critères suivants :
>
> - Fidélité graphique à la maquette initialement validée.
> - Cohérence avec l'univers d'Inazuma Eleven.
> - Qualité de la structure HTML et de sa sémantique.
> - Organisation, maintenabilité et réutilisabilité du CSS.
> - Qualité et fluidité des animations.
> - Responsive design sur mobile, tablette et ordinateur.
> - Accessibilité et navigation au clavier.
> - Performances et optimisation des ressources.
> - Absence de fonctionnalités simulées ou de liens trompeurs.
>
> Pour chaque critère, indique :
>
> - Une note sur 10.
> - Les points réussis.
> - Les problèmes identifiés.
> - Les améliorations proposées.
>
> Classe ensuite les améliorations par ordre de priorité : critique, importante et facultative.
>
> Distingue clairement les tests réellement effectués des vérifications théoriques.
>
> Ne modifie aucun fichier pour le moment. Présente-moi ton rapport d'audit et attends ma validation avant toute modification.
>
> Conserve l'identité visuelle actuelle et documente cette phase dans le journal des prompts après validation.

### Résumé du rapport initial

Évaluation qualitative de 8,1/10. Dans l’ordre du prompt, les notes étaient de 8,5 · 9,5 · 8,5 · 7 · 8 · 8 · 7,5 · 8 · 8. Aucun blocage local confirmé. Seul le README était suivi par Git. Les contrôles portaient sur le code, 34 références, les contrastes de couleurs sélectionnées et le poids des ressources. La comparaison visuelle utilisait les captures de l’étape 2. Aucun test Lighthouse à ce stade.

## Étape 2.5 · Corrections importantes

Réponse de l’utilisateur au choix proposé

> B

Appliquer les dix améliorations importantes. Garder la direction artistique et réserver les ajouts facultatifs et l’étape 3 pour plus tard.

| Priorités | Décisions et fichiers |
| --- | --- |
| I-01 et I-02 | Mutualiser les couleurs et les règles de base dans `css/base.css`. Séparer la navigation, la scène et les sections dans `css/components.css`, `css/hero.css` et le nouveau `css/sections.css`. Isoler la démonstration dans `palette.html` et `css/preview.css`. |
| I-03 et I-04 | Indiquer « À venir » dans `index.html`. Dans `js/navigation.js`, suivre la disposition définie par le CSS et transférer le focus si le contrôle actif disparaît. Réserver la place du menu dès le premier affichage. |
| I-05 | Fournir des JPEG adaptatifs dans `assets/images/` à partir des illustrations existantes. Créer `club-raimon-800.jpg`, `club-raimon-1056.jpg`, `club-raimon-1280.jpg` et `frappe-raimon-768.jpg`. Le nuancier réutilise le JPEG existant au lieu de charger le PNG de 1,77 Mo. |
| I-06 à I-08 | Adapter la hauteur à la fenêtre et borner les tailles de texte. Déplacer le reflet par transformation dans `css/animations.css`. |
| I-09 et I-10 | Contrôler le clavier, le zoom et Lighthouse. Compléter le README et le journal. |

### Tests réellement effectués

Chrome, serveur local, Lighthouse en mode Navigation et Mobile. Les trois essais concernent des versions successives de l’étape 2.5. Le premier inclut déjà les premières optimisations.

| Essai | Performance | Accessibilité | Bonnes pratiques | SEO | LCP | CLS | Temps de blocage |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Premières corrections | 86 | 100 | 100 | 100 | 2,6 s | 0,137 | 290 ms |
| Initialisation du menu corrigée | 89 | 100 | 100 | 100 | 2,6 s | 0 | 340 ms |
| Variante de 1 056 px et menu final | 95 | 100 | 100 | 100 | 2,2 s | 0 | 220 ms |

Lighthouse signale une incidence des extensions Chrome sur les performances. Ces essais locaux ne permettent pas d’attribuer tout l’écart à une modification précise.

- Vérification visuelle sur ordinateur et dans des cadres de 320, 390 et 768 px. Menu ouvert à 320 px. Zoom Chrome à 200 % et 400 %, Tab, Échap, retour au zoom initial et Entrée vers Projets vérifiés avant le dernier ajustement de grille.
- Contrôle des requêtes d’images sur le serveur, des références HTML, des identifiants, des ancres et de la syntaxe JavaScript des deux pages.
- À vérifier séparément sur appareil physique, avec lecteur d’écran, sans JavaScript, avec réduction des mouvements et dans les autres navigateurs. Le score automatique ne certifie pas la conformité WCAG. Aucun déploiement effectué.

## 14 décembre 2026 · Étape 3 — Conception de la fiche de joueur

Étape 2.5 validée. Les trois propositions suivantes sont des images fixes. Le choix graphique et les données de compétences restent à confirmer.

### Comparaison des maquettes

| Maquette | Atout pour le portfolio | Point de vigilance |
| --- | --- | --- |
| [A · Carte de joueur et menu d’équipe](maquettes/profil-a-joueur.png) | Le maillot identifie le profil. Le menu laisse comparer les techniques d’un coup d’œil. | Sur mobile, empiler les panneaux et laisser les libellés passer sur deux lignes. |
| [B · Dossier du capitaine](maquettes/profil-b-capitaine.png) | La formation et l’objectif se lisent en premier. La grille accepte facilement de nouvelles cartes. | Les illustrations occupent beaucoup de place et l’effet « fiche de joueur » est moins marqué. |
| [C · Tableau tactique](maquettes/profil-c-tactique.png) | Le terrain permet d’explorer les techniques une par une. | La comparaison demande plusieurs actions. Prévoir une liste au clavier et sur petit écran. |

**Recommandation proposée** — A conserve le décor de l’accueil et rend la formation, l’objectif et les compétences visibles ensemble sur ordinateur. Garder la sélection jaune pour une technique réellement ouverte.

### Interaction envisagée pour A

- Conserver l’ancre `#a-propos` et le retour en haut dans `index.html`. Placer la formation en cours, l’objectif et les intérêts dans la fiche. Seuls les savoir-faire confirmés iront dans « Compétences ».
- Associer un symbole et un nom à chaque catégorie proposée, par exemple foudre pour les interfaces, feu pour le serveur et vent pour les outils. Ajuster les catégories aux technologies communiquées par Andy.
- Afficher le nom de la technologie et un badge textuel d’autoévaluation. Trois repères possibles sont « Découverte », « Pratique guidée » et « Autonomie ». Laisser le niveau absent sans confirmation. Réserver les badges de progression à des étapes concrètes décrites par Andy.
- Ouvrir un exemple d’utilisation avec `details` et `summary` uniquement si un exemple existe. Garder la technologie et son niveau visibles lorsque le détail est fermé. Permettre l’ouverture de plusieurs exemples à la fois.
- Réutiliser les couleurs, le focus et `.container` de `css/base.css`, les bandeaux de `css/sections.css` et la grille responsive. Limiter le reflet à l’ouverture dans `css/animations.css` sous `prefers-reduced-motion: no-preference`. Le menu mobile existant reste indépendant de la fiche.

### Demandes de l’utilisateur

> Je valide l'étape 2.5. Passons à l'étape 3 : À propos et compétences — La fiche de joueur d'Andy Abbas.
>
> **Rôle**
>
> Agis comme un UI/UX designer spécialisé dans les interfaces gamifiées et un développeur front-end senior.
>
> **Objectif**
>
> Concevoir une section de présentation personnelle et une section de compétences inspirées des fiches de joueurs et des menus d'Inazuma Eleven, tout en conservant la crédibilité professionnelle du portfolio.
>
> **Informations personnelles**
>
> - Nom : Andy Abbas.
> - Formation : Bachelor 1 Informatique à Ynov Bordeaux.
> - Objectif professionnel : devenir développeur full-stack.
> - Centres d'intérêt : développement web, algorithmique et architecture logicielle.
>
> **Direction artistique**
>
> - Conserver le nuancier et l'identité visuelle de Raimon.
> - Présenter mon profil sous la forme d'une fiche de joueur.
> - Représenter les compétences informatiques comme des techniques spéciales.
> - S'inspirer des menus et des cartes de statistiques d'Inazuma Eleven.
> - Maintenir un équilibre entre immersion et professionnalisme.
>
> **Gamification**
>
> Propose un système visuel comprenant :
>
> - Des catégories de compétences.
> - Des niveaux de maîtrise.
> - Des badges de progression.
> - Des cartes de techniques spéciales associées aux technologies.
> - Des animations légères lors de la découverte des compétences.
>
> N'invente aucun niveau de maîtrise, diplôme, projet ou accomplissement. Demande-moi les informations manquantes.
>
> **Contraintes techniques**
>
> - Utiliser uniquement HTML, CSS et JavaScript vanilla.
> - Respecter l'architecture existante.
> - Réutiliser les composants et variables CSS déjà disponibles.
> - Préserver les performances et l'accessibilité.
> - Garantir un affichage responsive.
> - Ne pas introduire de dépendances externes.
> - Ne pas dégrader les fonctionnalités existantes.
>
> **Méthodologie**
>
> 1. Analyser l'architecture et les composants existants.
> 2. Me proposer trois concepts visuels distincts, accompagnés de maquettes.
> 3. Comparer leurs avantages et leurs inconvénients.
> 4. Recommander un concept en justifiant ce choix.
> 5. Identifier les informations personnelles et techniques manquantes.
> 6. Attendre ma validation avant toute modification du code.
>
> Après validation et implémentation, effectuer les tests nécessaires et documenter le processus dans le journal des prompts.
>
> Pour le moment, reste exclusivement dans la phase de conception.

Consigne de reprise du projet

> continuoons fait des commits à chaque fonctionnalité

Prévoir un commit par fonctionnalité après validation, en séparant la fiche personnelle du menu des compétences.

### Prompts des maquettes · ImageGen

Chaque image associe le texte commun et sa variante, séparés par un retour à la ligne.

**Texte commun**

> Maquette UI fixe haute fidélité 16:10 de deux sections contiguës du portfolio web d’Andy Abbas. Capture plein cadre sans navigateur, sans navigation globale. Univers exact du collège Raimon de l’anime Inazuma Eleven original, écusson 雷, éclairs jaunes, bandeau bleu ciel biseauté et titre « À propos » en italique jaune à contour marine épais. Bleu #1254B5, marine #09265C, jaune #FFCE00. Lisibilité professionnelle, textes français courts en sans-serif. Afficher exactement « Andy Abbas », « Bachelor 1 Informatique », « Ynov Bordeaux », « Objectif », « Devenir développeur full-stack », « Centres d’intérêt », « Développement web », « Algorithmique », « Architecture logicielle ». Partie distincte « Compétences » avec sous-titre « Techniques spéciales ». Les compétences personnelles sont inconnues. Utiliser UNIQUEMENT des libellés de gabarit « Technologie », « À renseigner », « Maîtrise à préciser », badges vides. Aucun nom de technologie réelle, statistique, pourcentage, résultat, niveau attribué, portrait humain ou numéro de maillot. Aucun autre texte.

> A. Carte de joueur et menu d’équipe. Ciel bleu, cumulus peints, collège Raimon et terrain en arrière-plan comme dans l’anime. Deux grands panneaux côte à côte. À gauche une seule carte verticale blanche de collection aux bordures bleues, avec comme illustration le dos d'un maillot jaune de Raimon à manches bleues, éclair au dos, puis identité et profil. À droite, immense menu marine de sélection des techniques spéciales, trois larges barres horizontales biseautées bleu roi, médaillons d’éléments illustrés façon anime (foudre, feu, vent), première ligne sélectionnée jaune. Badges de progression évidés.

> B. Dossier du capitaine. Design éditorial clair, minimaliste et spacieux sur fond blanc nuancé bleu glacier. En haut, un grand bloc profil horizontal avec à gauche le nom en grande typographie marine et la formation, au centre l’objectif et les intérêts, à droite un magnifique dessin animé en cel-shading du bâtiment du collège Raimon et son éclair géant dans un cadre diagonal. En dessous trois cartes de techniques blanches alignées sur une rangée, chacune illustrée en haut par une bannière panoramique différente représentant un ballon de foot entouré d'une super-technique de l'anime (éclair d’or, tornade de feu, tourbillon de glace), dessous libellés contrastés et badge vide.

> C. Tableau tactique du coach de Raimon. Interface bleu marine nocturne et lignes lumineuses cyan. Profil en colonne de gauche, blason sur un fanion jaune et bleu au-dessus du nom. À droite sous Compétences, très beau terrain de football à plat vu de dessus avec fines lignes bleues, trois pions circulaires d’éléments reliés par une trajectoire en pointillé jaune, chaque pion légendé Technologie. Un pion sélectionné est relié à un grand panneau de détail rectangulaire en bas à droite avec un ballon électrique en illustration, le libellé et un badge vide. Vraie interface web nette et élégante, pas de fausse 3D.

### Vérifications de conception

Les trois PNG ont été examinés et leurs empreintes SHA-256 comparées aux originaux. Seuls le journal et les maquettes sont ajoutés à cette étape. Les images ne sont pas chargées par le site.

Après intégration, vérifier les ancres, la lecture à 320 px et au zoom, la navigation clavier, le fonctionnement sans JavaScript, la réduction des animations et le poids des ressources. Aucun test de l’interface de l’étape 3 n’a encore été réalisé.
