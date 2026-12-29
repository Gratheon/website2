---
title: BeePose
layout: research
order: 3
---

BeePose é um modelo de estimativa de postura de abelhas com 13 pontos-chave para análise de comportamento e movimento.

Repositório: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Bee pose model with 13 key points" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Resultados

A versão atual funciona com o detector de abelhas do [Entrance Observer](/products/entrance_observer/): uma rede pequena procura os pontos-chave de cada abelha detectada. Ela substitui a primeira versão, um modelo DeepLabCut ResNet50 que processava o quadro inteiro.

|  | Primeira versão (DeepLabCut) | Versão atual |
|---|---|---|
| mAP | 70,2 | 75,8 |
| mAR | 78,7 | 82,7 |
| Velocidade | 3,6 FPS | 15,5 FPS |

mAP e mAR (OKS 0,50–0,95) foram medidos nos mesmos 5 quadros de teste com 18 abelhas, uma amostra pequena. Na validação cruzada de 5 partes com todos os 87 quadros anotados, a versão atual atinge mAP 68,4.

A velocidade inclui a detecção das abelhas. As duas versões processaram o mesmo vídeo de 1280×720: a primeira em um Mac com M3 e a atual em um M3 Pro. A velocidade no NVIDIA Jetson ainda não foi medida.

Todos os dados de treinamento vêm de uma única câmera, portanto a precisão pode ser menor em outras colmeias.

[Detalhes da precisão e como executar o modelo](https://github.com/Gratheon/models-beepose2/tree/main/edge)
