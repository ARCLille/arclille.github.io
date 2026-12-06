---
name: "ARCL-01"
season: "2026-2027"
competition: "Coupe de France de Robotique 2027"
status: "En conception"
summary: "Notre premier robot autonome, pensé pour être fiable, modulaire et évolutif d'une saison à l'autre."
cover: ../../assets/images/robot/arcl-01.jpg
coverAlt: "Le robot ARCL-01"
current: true
photos:
  - { src: ../../assets/images/robot/arcl-01-detail.jpg, alt: "Détail de la mécanique d'ARCL-01" }
  - { src: ../../assets/images/home/atelier.jpg, alt: "L'équipe au travail dans l'atelier" }
specs:
  - { label: "Dimensions", value: "Périmètre ≤ 120 cm" }
  - { label: "Hauteur", value: "≤ 35 cm" }
  - { label: "Propulsion", value: "Base holonome, 3 roues omnidirectionnelles" }
  - { label: "Cerveau", value: "Raspberry Pi sous ROS 2" }
  - { label: "Actionneurs", value: "Ventouses" }
  - { label: "Capteurs", value: "LiDAR, codeurs, capteurs de contact" }
  - { label: "Autonomie", value: "100 s de match, 100 % autonome" }
results: []
---

*Contenu d'exemple : à remplacer par la vraie présentation du robot.*

**ARCL-01** est le premier robot de l'association. Il a été conçu dès le départ avec une idée forte : construire une **base roulante réutilisable** sur laquelle viennent se greffer des modules d'actionneurs propres à chaque règlement.

## Architecture

- **Mécanique** : châssis en aluminium découpé, pièces fonctionnelles imprimées en 3D.
- **Électronique** : carte de puissance maison et bus de communication entre les modules.
- **Logiciel** : ROS 2 sur Raspberry Pi, de la stratégie de match au pilotage de la base holonome.

## Les défis de la saison

Le règlement change chaque année. Il faut donc concevoir vite, tester tôt et itérer souvent. Notre priorité : un robot **fiable** qui marque des points à chaque match.
