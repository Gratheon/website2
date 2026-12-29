---
title: BeePose
layout: research
order: 3
---

BeePose es un modelo de estimación de postura de abejas con 13 puntos clave para analizar comportamiento y movimiento.

Repositorio: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Bee pose model with 13 key points" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Resultados

La versión actual funciona con el detector de abejas de [Entrance Observer](/es/products/entrance_observer/): una red pequeña busca los puntos clave de cada abeja detectada. Sustituye a la primera versión, un modelo DeepLabCut ResNet50 que procesaba el fotograma completo.

|  | Primera versión (DeepLabCut) | Versión actual |
|---|---|---|
| mAP | 70,2 | 75,8 |
| mAR | 78,7 | 82,7 |
| Velocidad | 3,6 FPS | 15,5 FPS |

mAP y mAR (OKS 0,50–0,95) se midieron en los mismos 5 fotogramas de prueba con 18 abejas, una muestra pequeña. En la validación cruzada de 5 particiones con los 87 fotogramas etiquetados, la versión actual alcanza un mAP de 68,4.

La velocidad incluye la detección de abejas. Ambas versiones procesaron el mismo vídeo de 1280×720: la primera en un Mac con M3 y la actual en un M3 Pro. La velocidad en NVIDIA Jetson aún no se ha medido.

Todos los datos de entrenamiento proceden de una sola cámara, por lo que la precisión puede ser menor en otras colmenas.

[Detalles de la precisión y cómo ejecutar el modelo](https://github.com/Gratheon/models-beepose2/tree/main/edge)
