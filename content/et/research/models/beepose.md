---
title: BeePose
layout: research
order: 3
---

BeePose on mesilase poosi hindamise mudel 13 võtmepunktiga käitumise ja liikumise analüüsiks.

Repositorium: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Bee pose model with 13 key points" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Tulemused

Praegune versioon töötab koos [Entrance Observeri](/et/products/entrance_observer/) mesilaste detektoriga: väike võrk otsib iga tuvastatud mesilase võtmepunkte. See asendab esimest versiooni, DeepLabCut ResNet50 mudelit, mis töötles tervet kaadrit.

|  | Esimene versioon (DeepLabCut) | Praegune versioon |
|---|---|---|
| mAP | 70,2 | 75,8 |
| mAR | 78,7 | 82,7 |
| Kiirus | 3,6 FPS | 15,5 FPS |

mAP ja mAR (OKS 0,50–0,95) mõõdeti samal 5 testkaadril 18 mesilasega, see on väike valim. Viiekordses ristvalideerimises kõigil 87 märgendatud kaadril saavutab praegune versioon mAP 68,4.

Kiirus sisaldab mesilaste tuvastamist. Mõlemad versioonid töötlesid sama 1280×720 videot: esimene M3-ga Macis, praegune M3 Pro peal. Kiirust NVIDIA Jetsonil pole veel mõõdetud.

Kõik treeningandmed pärinevad ühest kaamerast, seega võib täpsus teiste tarude juures olla madalam.

[Täpsuse üksikasjad ja mudeli käivitamine](https://github.com/Gratheon/models-beepose2/tree/main/edge)
