---
# Titre du projet
title: "Développement d'un ordonnanceur minimal en C"
# Date du projet : son mois et son année sont affichés, et elle sert à classer les projets (le plus récent en premier)
date: "2025-10-30"
# Statut du projet : "en_cours" ou "termine" (exactement l'une des deux valeurs)
statut: "termine"
# Chemin de la photo, ex : /assets/images/projets/mon-projet.jpg (vide = carré gris)
photo: "/assets/images/projets/ordonnanceur.png"
# Résumé du projet
resume: "Ordonnanceur Round-Robin gérant une dizaine de tâches avec seulement 2 Ko de RAM."
# Lien vers le dépôt GitHub du projet (vide = pas de bouton)
github: "https://github.com/antonin-biernacki/ordonnanceur-minimal"
# Mise en avant dans le bloc « À la une » de l'accueil : 0 = non ; 1, 2, 3 = oui, 1 en premier (à égalité, le plus récent d'abord)
pin: 0
---

## Description

En binôme, nous avons réalisé un shield pour Arduino Uno via KiCad autour d'un microcontrôleur **ATmega328P** (5 LED, lecteur de carte micro SD, buffer 74LVC125 et connecteurs pour modules SPI), mais l'intérêt principal de ce projet réside dans la programmation d'un ordonnanceur minimal en C. Cet ordonnanceur fonctionne selon un algorithme **Round-Robin**, c'est-à-dire qu'il passe en boucle d'une tâche à une autre.

Pour y parvenir, nous avons découpé la pile entre les différents processus (100 octets chacun) et géré directement en **assembleur** la sauvegarde et la restauration du contexte. Les processus disposaient de différents états et pouvaient ainsi être mis en pause, supprimés ou ajoutés dynamiquement. De plus, nous avons développé des pilotes bas niveau afin de gérer la communication USART et le bus SPI, ce qui nous permettait de lancer et d'arrêter les tâches depuis un terminal série. Au final, nous étions capables de faire tourner une dizaine de tâches simultanément sur cet ordonnanceur, avec seulement 2 Ko de RAM à disposition.

Ce projet nous a permis d'approfondir considérablement nos connaissances en systèmes bas niveau. Même si le résultat visuel reste simple (les tâches se contentent de faire clignoter des LED ou d'afficher un compteur sur un afficheur 7 segments), la complexité technique et les compétences acquises sont, elles, bien réelles et très formatrices.

Si ce projet vous intéresse, vous pouvez consulter le code, les fichiers KiCad et la vidéo de démonstration sur [GitHub](https://github.com/antonin-biernacki/ordonnanceur-minimal).