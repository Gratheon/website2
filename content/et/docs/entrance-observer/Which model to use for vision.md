---
title: "Millist mudelit nägemiseks kasutada"
---

- YoloV5 ← vool
- YoloV8
    - [https://docs.ultralytics.com/guides/object-counting/#what-is-object-counting](__ETDOCS_URL_00002__)
    - [https://docs.ultralytics.com/guides/nvidia-jetson/#nvidia-jetson-orin-yolov8-benchmarks](__ETDOCS_URL_00003__)
- YoloV6-v3 1280 piksliga, GPL-3.0, lähtekoodist
- [https://github.com/lyuwenyu/RT-DETR](__ETDOCS_URL_00004__) 54,8 mAP-ga
- [https://github.com/jozhang97/DETA](__ETDOCS_URL_00005__) 63,5 mAP
- MCUNet? [https://github.com/mit-han-lab/mcunet](__ETDOCS_URL_00006__)

Nullkaadri mudelid tunduvad üsna halvad:

- YoloWorld
- ÖÖKULL + KLIP
- ÖÖKULL + ViT
- LLaVA 1.5 = tuvasta kõik
- NanoOWL [github.com/NVIDIA-AI-IOT/nanoowl](http://github.com/NVIDIA-AI-IOT/nanoowl)

Riistvara

- RTX
- A100

Kestus

- Pytorch
- TensorRT
- ONNX

![Tulpdiagramm, mis võrdleb PyTorch ja TensorRT Vision Transformers kiirust seadmel Jetson AGX Orin](docs/img/Screenshot%202023-11-07%20at%2020.25.33.png)

<iframe width="100%" height="400" src="https://www.youtube.com/embed/dL9B9VUHkgQ" title="Top Object Detection Models in 2023 | Model Selection Guide sponsored by Intel" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>