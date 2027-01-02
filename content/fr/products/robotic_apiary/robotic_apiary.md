---
sidebar_position: 6
title: 🪬 Rucher robotisé
layout: products
---

Comme solution plus rentable pour les grands ruchers, nous voulons réutiliser les fonctionnalités de la [ruche robotisée](/fr/products/robotic_beehive/) et lui ajouter la capacité de se déplacer dans le rucher afin d’inspecter les ruches à la demande ou selon un planning.

<div style={{width:300}}>
![Schéma minimaliste de trois ruches posées sur une plateforme mobile sur roues](/products/robotic_apiary/img/Screenshot%202025-02-14%20at%2018.27.24.png)
</div>

`status`: [TRL 1](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/technology-readiness-levels/)

### Problèmes ciblés
Parmi les problèmes apicoles, ce produit aide particulièrement à traiter :
- l’effondrement hivernal ;
- les emplacements éloignés ;
- la pollinisation précise ;
- les ruchers multiples ;
- l’observabilité de la colonie ;
- le travail difficile à mettre à l’échelle.

### Public cible
- Apiculteurs industriels
- Agriculteurs

## Défis / exigences
- Inspecter plusieurs ruches (environ 10) avec les mêmes fonctions que la [ruche robotisée](/fr/products/robotic_beehive/)
- Rester rentable grâce à un seul module mobile
- Prendre une forme mobile ou remorquable : l’objectif est de pouvoir déplacer l’ensemble du rucher en voiture et de ramener les ruches à la base pour l’hiver, sans dépendre d’un grand conteneur

## Vision

Nous utiliserons une amélioration de la [ruche robotisée](/fr/products/robotic_beehive/) avec une capacité de déplacement **entre les ruches**. La conception n’est pas encore arrêtée et l’architecture reste à décider par l’équipe.

![Cinq ruches en bois colorées alignées sur un support devant des arbres verts](/about/img/18e526470a518ddea9ae6e8c8154434f.What-is-an-apiary-1024x675.webp)

Un rucher : traditionnellement, les ruches sont placées en ligne. Source : [https://beeswiki.com/what-is-an-apiary/](https://beeswiki.com/what-is-an-apiary/)

## Idéation

### Déplacement

|      | Déplacement sur rails | Déplacement sur roues |
| ---- | --------------------- | --------------------- |
| Avantages | Mouvement simple et prévisible | Les positions des ruches peuvent être irrégulières |
| Inconvénients | Portée limitée ; les ruches doivent être alignées ; coût supérieur pour les grands ruchers | Besoin de stabiliser les angles X-Y pour garder un plan horizontal |

## Construction

|      | Monolithique | Distribuée |
| ---- | ------------ | ---------- |
| Avantages | Installation, maintenance et configuration plus simples ; bonne protection météo | Peut évoluer en nombre de ruches et en hauteur ; plus rentable ; séparation plus saine des colonies |
| Inconvénients | Les colonies peuvent se contaminer mutuellement ; coût plus élevé ; perte d’inventaire existant | Intégration et maintenance plus complexes |

## Déplaçable avec une voiture

Exemples de solutions que les apiculteurs construisent déjà eux-mêmes :

![Ruches en bois jaunes et bleues alignées sur une remorque jaune à double essieu dans une clairière boisée](/products/robotic_apiary/img/468428721_1783934302344168_5103667842374827413_n.jpg)

![Remorque apicole en acier jaune garée sur l'herbe portant deux rangées de ruches en bois](/products/robotic_apiary/img/468456177_1783934262344172_6683024661505151342_n.jpg)

Source : https://www.facebook.com/groups/1565659347190712/posts/2000328063723836
