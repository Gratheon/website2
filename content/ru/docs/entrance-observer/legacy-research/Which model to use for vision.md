- YoloV5 ← ток
- YoloV8
    - [https://docs.ultralytics.com/guides/object-counting/#what-is-object-counting](https://docs.ultralytics.com/guides/object-counting/#what-is-object-counting)
    - [https://docs.ultralytics.com/guides/nvidia-jetson/#nvidia-jetson-orin-yolov8-benchmarks](https://docs.ultralytics.com/guides/nvidia-jetson/#nvidia-jetson-orin-yolov8-benchmarks)
— YoloV6-v3, разрешение 1280 пикселей, GPL-3.0, из исходного кода.
- [https://github.com/lyuwenyu/RT-DETR](https://github.com/lyuwenyu/RT-DETR) с 54,8 мАР
- [https://github.com/jozhang97/DETA](https://github.com/jozhang97/DETA) 63,5 мАР
- MCUNet ? [https://github.com/mit-han-lab/mcunet](https://github.com/mit-han-lab/mcunet)

Модели с нулевым выстрелом кажутся довольно плохими:

- YoloWorld
- СОВА + CLIP
- СОВА + ViT
- LLaVA 1.5 = обнаружить всё
- NanoOWL [github.com/NVIDIA-AI-IOT/nanoowl](http://github.com/NVIDIA-AI-IOT/nanoowl)

Аппаратное обеспечение

- RTX
- A100

Время выполнения

- Pytorch
- TensorRT
- ONNX

![Столбчатая диаграмма сравнения скорости моделей Vision Transformers на PyTorch и TensorRT на Jetson AGX Orin](docs/img/Screenshot%202023-11-07%20at%2020.25.33.png)

<iframe width="100%" height="400" src="https://www.youtube.com/embed/dL9B9VUHkgQ" title="Top Object Detection Models in 2023 | Model Selection Guide sponsored by Intel" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>