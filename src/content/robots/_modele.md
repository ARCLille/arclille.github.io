---
# MODÈLE DE ROBOT : copier ce fichier dans robots/fr/ et le renommer (ex. arcl-02.md)
# Version anglaise : même nom de fichier dans robots/en/ (garder `status` en français)
name: "Nom du robot"
season: "2027-2028"
competition: "Coupe de France de Robotique 2028"
status: "En conception"      # En conception | En fabrication | En compétition | Archivé
summary: "Une phrase de présentation."
cover: ../../../assets/images/robot/arcl-01.jpg
coverAlt: "Description de la photo"
current: false               # true = robot mis en avant sur l'accueil (un seul à la fois)
# plan: arcl-01              # plan coté (src/components/RobotBlueprint.astro) ; sans plan, seule la fiche technique s'affiche
photos: []
specs:
  - { id: size, label: "Dimensions", value: "…" }   # id : height, size, drive, brain, sensors, actuators (annotations du plan)
results: []
---

Description détaillée en Markdown.
