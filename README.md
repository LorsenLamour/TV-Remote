Noms de l'équipe : Lorsen Lamour et Rachel Silencieux

# Installation des librairies
npm i
# Exécution local
npm run dev


                                              Rapport Laboratoire 1

Tous les deux avons travaillé dans la branche main, tout en faisant des tâches différentes.

Dans le dossier Maquettes : Les différentes versions de notre manette (sans couleur, avec couleur, rendu final)

Dans le dossier public : Il contient le dossier 'locales' avec les traductions (fr, en et lat)


Dans le dossier src : Il contient le dossier 'components' avec toutes les composantes de notre manette. 

De plus, il contient aussi le fichier de configuration 'i18n.js'. 

Enfin, il contient le dossier 'css' avec les fichiers 'css' de nos composantes.


Nos tâches :

Lorsen : 

PARTIE MAQUETTE :
-----------------

Dans Figma, nous avons conçu la première version de notre manette et placé plusieurs affordances (boutons) en fonction de leur importance.

Nous avons positionné le bouton "Power" en haut de la manette, car il est le signifiant le plus important. Il a une taille moyenne afin que l’utilisateur comprenne facilement son fonctionnement. Ce dernier, retourne un feedback : allumer ou éteindre l'appareil. De même, le bouton "Subtitles", deuxième signifiant le plus important, permet à l’utilisateur de changer la langue selon sa préférence.

À droite, nous avons placé le bouton "Exit", qui permet de revenir à la page d’accueil. Juste en dessous, les boutons de réglage du volume ont été disposés côte à côte, car ils remplissent des fonctions similaires.

Au centre de la manette, nous avons un mapping qui permet à l’utilisateur de naviguer à travers l'écran, avec, en son milieu, le bouton "Play/Pause" servant à démarrer ou arrêter la vidéo.

Enfin, le bouton "Return", qui permet de rejouer la vidéo, est accompagné des boutons "Avancer" et "Reculer", facilitant ainsi la manipulation du contenu vidéo.


PARTIE VISUEL STUDIO CODE :
---------------------------

À partir de Figma, j'ai exporté tous les SVG pour les intégrer dans l'éditeur de code. Après avoir terminé l'importation, je les ai placés correctement dans le projet et appliqué les couleurs correspondant à la maquette.

Autrement dit, j'ai transformé notre manette réalisée avec Figma en code tout en exportant dans React leurs SVG. De plus, j'ai mis chaque bouton et chaque section dans des balises 'div' qui contiennent des 'className' pour le CSS. Les 'className' portent le nom de chaque fonctionnement des boutons. Aussi, j'ai ajouté des 'id', des CSS pour que ceux-là soit identiques à la manette. Enfin, j'ai ajouté les fonctions dans chaque composant de la manette afin de pouvoir contrôler les vidéos.

                        --------------------------------------------------------------------

Rachel :

PARTIE MAQUETTE :
-----------------

À partir du brouillon de notre maquette, j’ai ajouté des couleurs pour améliorer l’expérience utilisateur et faciliter l’identification des boutons.

Le bouton "Power" est en rouge, une couleur couramment utilisée sur les télécommandes. Le rouge attire naturellement l’attention, ce qui permet aux utilisateurs de le repérer facilement pour allumer ou éteindre l’appareil. Le bouton "Subtitles" est également en rouge, car il est essentiel pour modifier la langue des sous-titres et doit être bien visible.

Le bouton "Exit" est en gris, une couleur neutre qui reflète sa fonction discrète : quitter la vidéo pour revenir à l’écran d’accueil sans interrompre complètement l’utilisation de la télécommande.

Les boutons "Augmenter" et "Diminuer" sont en violet, car ils appartiennent à la même catégorie (contrôle du son). Toutefois, leurs fonctions sont opposées. Le bouton "Mute", qui coupe totalement le son, est en mauve, une couleur différente pour indiquer qu’il ne s’agit pas d’un simple réglage du volume, mais d’une action distincte.

Pour les boutons centraux, dont les flèches directionnelles et le bouton Play/Pause, j’ai choisi de ne pas utiliser de couleur particulière afin de ne pas surcharger visuellement la télécommande. Toutefois, le bouton Play/Pause est assorti aux flèches pour assurer une cohérence esthétique.

Enfin, les boutons de navigation dans la vidéo ont des couleurs adaptées à leurs fonctions :

Le bouton "Return" est en violet, car il permet de revenir en arrière sans interrompre la session.
Les boutons "Avancer" et "Reculer" sont en gris foncé, car ils remplissent une fonction similaire (naviguer dans la vidéo), mais avec des actions opposées.

PARTIE VISUEL STUDIO CODE :
---------------------------

J'ai implémenté i18n pour ajouter la prise en charge de trois langues : Français, Anglais et Latin. En plus du Header, j'ai ajouté un bouton permettant à l'utilisateur de changer la langue selon ses préférences.

-------------------------------------------------------------------------------------------------------------------------

AVANT


![Premier_Maquette](https://github.com/user-attachments/assets/8590875b-83c5-4086-8f0c-0ed3057f9ba6)


APRÈS

![RemoteAvecCouleur](https://github.com/user-attachments/assets/c21514ce-6fef-4ccc-80fc-fa6f7ad90af3)



TÉLÉCOMMANDE ( avec un peu de modification ) AVEC LES 3 LANGUES :
-----------------------------------------------------------------

![Capture d’écran 2025-02-19 185624](https://github.com/user-attachments/assets/0303b389-649d-480a-9180-02e420ed6732)

![Capture d’écran 2025-02-19 185614](https://github.com/user-attachments/assets/7ff78d9c-d73a-4d40-8d6d-f9b940488cd7)

![Capture d’écran 2025-02-19 185549](https://github.com/user-attachments/assets/8c9a1ee7-1e2a-4699-a97a-e64d560ae63f)



                          ---------------------------------------------------------------

ÉTAPES D'INSTALLATION
---------------------

1) Créer un dossier où on va mettre notre projet
2) Dans le terminal VSCode, on effectue la commande suivante : git clone [url de notre repo].git
3) On effectue la commande suivante : 'cd [vers le repo de notre projet]'
4) On effectue la commande pour installer le framework REACT/VITE suivate : npm create vite@latest --template react
5) On effectue la commande suivante : npm install (pour télécharger toutes les dépensenses qui vont avec REACT)
6) Pour télécharger le i18n, on effectue la commande suivante : npm install react-i18next i18next --save
7) Pour installer la librairie pour détecter la langue, on effectue la commande suivante : npm install i18next-http-backend i18next-browser-languagedetector --save
8) Finalement, dans un fichier nommé i18n.js, on a mis la configuration i18n pour détecter les trois langues qu'on a choisi : Français, Anglais et Latin.


                      










                                                        

