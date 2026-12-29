---
title: BeePose
layout: research
order: 3
---

Модель оценки позы пчелы с 13 ключевыми точками для анализа поведения и движения.

Репозиторий: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Модель позы пчелы с 13 ключевыми точками" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Результаты

Текущая версия работает вместе с детектором пчёл из [Entrance Observer](/ru/products/entrance_observer/): небольшая сеть ищет ключевые точки на каждой найденной пчеле. Она заменяет первую версию — модель DeepLabCut ResNet50, которая обрабатывала весь кадр целиком.

|  | Первая версия (DeepLabCut) | Текущая версия |
|---|---|---|
| mAP | 70,2 | 75,8 |
| mAR | 78,7 | 82,7 |
| Скорость | 3,6 FPS | 15,5 FPS |

mAP и mAR (OKS 0,50–0,95) измерены на одних и тех же 5 тестовых кадрах с 18 пчёлами, это небольшая выборка. При 5-кратной кросс-валидации на всех 87 размеченных кадрах текущая версия даёт mAP 68,4.

Скорость указана вместе с детекцией пчёл. Обе версии обрабатывали одно и то же видео 1280×720: первая на Mac с M3, текущая на M3 Pro. На NVIDIA Jetson скорость ещё не измерена.

Все обучающие данные сняты одной камерой, поэтому на других ульях точность может быть ниже.

[Подробнее о точности и запуске модели](https://github.com/Gratheon/models-beepose2/tree/main/edge)
