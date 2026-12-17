---
name: "ARCL-01"
season: "2026-2027"
competition: "French Robotics Cup 2027"
status: "En conception"
summary: "The robot we are designing for the 2027 French Robotics Cup. For now, it exists in CAD."
cover: ../../../assets/images/robot/arcl-01-cao.png
coverAlt: "CAD model of the ARCL-01 robot"
current: true
plan: arcl-01
photos: []
specs:
  - { id: size, label: "Dimensions", value: "Perimeter ≤ 120 cm" }
  - { id: height, label: "Height", value: "≤ 35 cm" }
  - { id: drive, label: "Drive", value: "Holonomic base, 3 omni wheels" }
  - { id: brain, label: "Brain", value: "Raspberry Pi running ROS 2" }
  - { id: actuators, label: "Actuators", value: "Suction cups" }
  - { id: sensors, label: "Sensors", value: "LiDAR, encoders, contact sensors" }
  - { id: autonomy, label: "Autonomy", value: "100 s matches, fully autonomous" }
results: []
---

*Sample content: to be replaced with the real presentation of the robot.*

**ARCL-01** is the robot we are designing for the 2027 Cup: the image above is its CAD model, and it hasn't been built yet. It follows our [2026 Cup robot](/en/robot/robot-2026/). It is built on a reusable mobile base, onto which we attach actuator modules specific to each year's rules.

## Architecture

The chassis is cut aluminium, with functional 3D-printed parts. On the electronics side, an in-house power board and a communication bus connect the modules. The software runs on ROS 2 on a Raspberry Pi and handles both match strategy and driving the holonomic base.

## This season

The rules change every year, so we have to design fast and test early. Our priority is a reliable robot that scores points in every match.
