---
name: "ARCL-01"
season: "2026-2027"
competition: "Coupe de France de Robotique 2027"
status: "En conception"
summary: "Notre premier robot autonome, conçu pour resservir d’une saison à l’autre."
cover: ../../../assets/images/robot/arcl-01.jpg
coverAlt: "Le robot ARCL-01"
current: true
photos:
  - { src: ../../../assets/images/robot/arcl-01-detail.jpg, alt: "Détail de la mécanique d’ARCL-01" }
  - { src: ../../../assets/images/home/atelier.jpg, alt: "L’équipe au travail dans l’atelier" }
specs:
  - { id: size, label: "Dimensions", value: "Périmètre ≤ 120 cm" }
  - { id: height, label: "Hauteur", value: "≤ 35 cm" }
  - { id: drive, label: "Propulsion", value: "Base holonome, 3 roues omnidirectionnelles" }
  - { id: brain, label: "Cerveau", value: "Raspberry Pi sous ROS 2" }
  - { id: actuators, label: "Actionneurs", value: "Ventouses" }
  - { id: sensors, label: "Capteurs", value: "LiDAR, codeurs, capteurs de contact" }
  - { id: autonomy, label: "Autonomie", value: "100 s de match, 100 % autonome" }
results: []
---

*Contenu d’exemple : à remplacer par la vraie présentation du robot.*

**ARCL-01** est le premier robot de l’association. Il repose sur une base roulante réutilisable, sur laquelle on fixe des modules d’actionneurs propres à chaque règlement.

## Architecture

Le châssis est en aluminium découpé, avec des pièces fonctionnelles imprimées en 3D. Côté électronique, une carte de puissance maison et un bus de communication relient les modules. Le logiciel tourne sous ROS 2 sur un Raspberry Pi : il gère la stratégie de match comme le pilotage de la base holonome.

## Cette saison

Le règlement change chaque année, il faut donc concevoir vite et tester tôt. Notre priorité est un robot fiable, qui marque des points à chaque match.
