---
title: BeePose
layout: research
order: 3
---

Bee pose-estimation model with 13 key points for behaviour and movement analysis.

Repository: https://github.com/Gratheon/models-beepose2

<iframe width="100%" height="400" src="https://www.youtube.com/embed/BSwhqxDsRck" title="Bee pose model with 13 key points" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Results

The current version works with the bee detector of the [Entrance Observer](/products/entrance_observer/): a small network looks for the key points of every detected bee. It replaces the first version, a DeepLabCut ResNet50 model that processed the whole frame.

|  | First version (DeepLabCut) | Current version |
|---|---|---|
| mAP | 70.2 | 75.8 |
| mAR | 78.7 | 82.7 |
| Speed | 3.6 FPS | 15.5 FPS |

mAP and mAR (OKS 0.50–0.95) were measured on the same 5 test frames with 18 bees, which is a small sample. In 5-fold cross-validation on all 87 labelled frames the current version reaches mAP 68.4.

Speed includes bee detection. Both versions processed the same 1280×720 video, the first on a Mac with an M3 and the current one on an M3 Pro. Speed on NVIDIA Jetson has not been measured yet.

All training data comes from one camera, so expect lower precision at other hives.

[Precision details and how to run the model](https://github.com/Gratheon/models-beepose2/tree/main/edge)
