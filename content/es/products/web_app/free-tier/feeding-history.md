---
title: "🍭 Historial de alimentación"
navTitle: Alimentación
layout: products
status: complete
---

El historial de alimentación permite registrar cuándo una colonia recibió alimento suplementario, qué tipo de alimento se usó y en qué cantidad. Es útil para preparar la invernada, recuperar colonias débiles y revisar decisiones pasadas junto con inspecciones y tratamientos.

Esta función está relacionada con el [diario de tratamientos contra varroa](/products/web_app/free-tier/varroa-treatment-diary/) y, a más largo plazo, con la idea de un [alimentador automático de jarabe de azúcar](/products/robotic_beehive/ideas/automatic-sugar-syrup-feeder/).

## Historia de usuario: invernada

- En septiembre, como apicultor, necesito alimentar una colonia para evitar que pase hambre durante el invierno.
- Añado una sección nueva, por ejemplo un alimentador horizontal.
  - Como alternativa, puedo usar un alimentador vertical dentro de una sección existente.
- Vierto jarabe de azúcar; por ejemplo 5 L, según las necesidades de la colonia.
- Registro que esta colonia recibió `jarabe de azúcar` y marco la cantidad como `5 L`.
- Más tarde añado dos tandas adicionales de `5 L`.
- La aplicación muestra la `última alimentación` en la vista de lista del apiario para que pueda detectar colonias que necesitan seguimiento.

![Tabla de colmenas del apiario con nombre, conteo de abejas, estado, último tratamiento y última inspección](/about/img/Screenshot%202024-07-19%20at%2001.06.39.png)

- Puedo recibir una [alerta](../flexible-tier/alerts.md) si añadí menos de 10 L de jarabe en septiembre y han pasado 5 días desde la última alimentación.

## Historia de usuario: colonia con falta de recursos

- En junio recibo una colonia nueva.
- La colonia no tiene suficientes reservas y necesita alimentación adicional.
- Añado `candi con timol` u otro alimento sólido, por ejemplo `1 kg`.
- Lo coloco en una sección de la colmena, normalmente bajo la tapa o en la parte superior.
- Registro la acción en la aplicación para que quede vinculada al historial de la colonia.

## Valor para el apicultor

- Mantiene un registro claro de tipo, cantidad y fecha de alimentación.
- Ayuda a comparar consumo y necesidades entre colonias.
- Reduce el riesgo de olvidar refuerzos antes del invierno.
- Conecta la alimentación con inspecciones, alertas, tratamientos y evolución de la colonia.
