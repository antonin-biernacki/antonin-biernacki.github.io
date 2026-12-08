---
# Titre du projet
title: "Conception et programmation d'une carte réseau"
# Date du projet : son mois et son année sont affichés, et elle sert à classer les projets (le plus récent en premier)
date: "2025-10-24"
# Statut du projet : "en_cours" ou "termine" (exactement l'une des deux valeurs)
statut: "termine"
# Chemin de la photo, ex : /assets/images/projets/mon-projet.jpg (vide = carré gris)
photo: "/assets/images/projets/carte_reseau.png"
# Résumé du projet
resume: "Conception sur KiCad d'une carte réseau puis code basé sur la bibliothèque LUFA."
# Lien vers le dépôt GitHub du projet (vide = pas de bouton)
github: "https://github.com/antonin-biernacki/carte_reseau"
# Mise en avant dans le bloc « À la une » de l'accueil : 0 = non ; 1, 2, 3 = oui, 1 en premier (à égalité, le plus récent d'abord)
pin: 0
---

## Description

Dans le cadre d'un projet, l'ensemble de la classe devait collaborer pour concevoir un pico-ordinateur. Mon binôme et moi avons choisi de travailler sur la carte réseau. Notre mission était de concevoir la carte sur **KiCad** et ensuite de la programmer afin qu'elle permette à la carte mère de lire, écrire et lister des fichiers sur un PC.

La carte a été conçue autour d'un **ATmega**, d'un programmateur et d'un port USB. Viennent se greffer autour des LED d'état et divers connecteurs comme un MAX232 avec DB9 et DB25, broches libres pour la réutiliser dans d'autres projets. Nous avons conçu la schématique, sélectionné les empreintes des composants et routé la carte. Une fois le circuit imprimé reçu, nous avons nous-mêmes soudé les composants dessus.

![Vue 3D de la carte réseau sur KiCad, avec l'ATmega, le port USB et les connecteurs DB9 et DB25](/assets/images/projets/carte-reseau-3d.png)

Après une batterie de tests sur la carte afin de s'assurer qu'elle soit fonctionnelle, nous avons pu développer le code embarqué dans cette dernière. Pour cela, nous avons utilisé la bibliothèque **LUFA**, et plus particulièrement la pile **RNDIS**. Cela nous a permis de prendre en charge les protocoles réseau classiques tels que IP, ICMP, TCP, UDP, ARP et DHCP. Dans cet état, notre carte était reconnue comme une interface Ethernet et répondait au ping, recevait et envoyait des paquets UDP.

Le cahier des charges global du pico-ordinateur nécessitait la création d'un protocole maison permettant de lister, lire et écrire des fichiers. Nous avons nommé ce protocole, basé sur UDP, **ProtocolAntique**. Nous avons pu simuler les besoins de la carte grâce à un serveur écrit en C. **Wireshark** nous a permis d'analyser les trames et de comprendre certains bugs de notre code. Faute de temps, la carte n'a pas pu être reliée à la carte mère.

Ce projet m'a permis de concevoir un composant essentiel à un ordinateur moderne de A à Z. J'ai pu renforcer mes compétences en électronique, en développement et en réseau. Enfin, j'ai également appris à utiliser une partie de la bibliothèque LUFA.

Si ce projet vous intéresse, vous pouvez consulter le code, les fichiers KiCad et la description du protocole sur [GitHub](https://github.com/antonin-biernacki/carte_reseau).