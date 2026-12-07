---
# Titre du projet
title: "Square packing problem"
# Date du projet : son mois et son année sont affichés, et elle sert à classer les projets (le plus récent en premier)
date: "2026-11-02"
# Statut du projet : "en_cours" ou "termine" (exactement l'une des deux valeurs)
statut: "en_cours"
# Chemin de la photo, ex : /assets/images/projets/mon-projet.jpg (vide = carré gris)
photo: "/assets/images/projets/square_packing.png"
# Résumé du projet
resume: "Évaluation et comparaison de solveurs généralistes open source pour concurrencer le solveur dédié du Square Packing Problem."
# Lien vers le dépôt GitHub du projet (vide = pas de bouton)
github: ""
# Mise en avant dans le bloc « À la une » de l'accueil : 0 = non ; 1, 2, 3 = oui, 1 en premier (à égalité, le plus récent d'abord)
pin: 0
---

## Description

Ce projet est actuellement en cours. Il s'intéresse au *consecutive square packing problem* : étant donné un entier N, l'objectif est de ranger tous les carrés de tailles 1 à N dans un rectangle d'aire minimale, sans chevauchement.

Voici ce que nous prévoyons de faire pour mener ce projet à bien :

* **Validation des modèles :** Valider nos approches en retrouvant d'abord les optima connus pour les valeurs de N ≤ 32.
* **Comparaison des performances :** Comparer les solveurs open source généralistes face au solveur de référence de Huang et Korf pour N = 15 à 33, en analysant le temps de calcul, le nombre de retours arrière et la capacité à passer à l'échelle.
* **Parallélisation et objectif ambitieux :** Exploiter la parallélisation naturelle des instances de faisabilité indépendantes avec pour ambition de fermer le cas N = 33 ou d'établir l'infaisabilité de certains rectangles candidats.