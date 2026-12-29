---
title: BeePose
layout: research
order: 3
---

Model estymacji pozy pszczoły z 13 punktami kluczowymi do analizy zachowania i ruchu.

Repozytorium: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Model pozy pszczoły z 13 punktami kluczowymi" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Wyniki

Obecna wersja współpracuje z detektorem pszczół z [Entrance Observer](/pl/products/entrance_observer/): mała sieć szuka punktów kluczowych na każdej wykrytej pszczole. Zastępuje pierwszą wersję, model DeepLabCut ResNet50, który przetwarzał całą klatkę.

|  | Pierwsza wersja (DeepLabCut) | Obecna wersja |
|---|---|---|
| mAP | 70,2 | 75,8 |
| mAR | 78,7 | 82,7 |
| Szybkość | 3,6 FPS | 15,5 FPS |

mAP i mAR (OKS 0,50–0,95) zmierzono na tych samych 5 klatkach testowych z 18 pszczołami, to mała próba. W 5-krotnej walidacji krzyżowej na wszystkich 87 oznaczonych klatkach obecna wersja osiąga mAP 68,4.

Szybkość obejmuje wykrywanie pszczół. Obie wersje przetwarzały to samo wideo 1280×720: pierwsza na Macu z M3, obecna na M3 Pro. Szybkości na NVIDIA Jetson jeszcze nie zmierzono.

Wszystkie dane treningowe pochodzą z jednej kamery, więc przy innych ulach dokładność może być niższa.

[Szczegóły dokładności i uruchamianie modelu](https://github.com/Gratheon/models-beepose2/tree/main/edge)
