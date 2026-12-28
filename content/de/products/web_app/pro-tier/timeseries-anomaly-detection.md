---
title: 🔔 Zeitreihen-Anomalieerkennung
navTitle: Anomalieerkennung
description: Gratheon lernt den üblichen Gewichtsverlauf jeder Beute und meldet, wenn sie ohne bekannten Grund Gewicht verliert.
layout: products
---

Schwarm, Diebstahl oder Räuberei zeigen sich auf der Stockwaage als Gewichtsverlust. Die Web-App lernt, was für jede Beute üblich ist, und weist auf ungewöhnliche Änderungen hin. Grenzwerte müssen Sie nicht einstellen.

Derzeit wird nur das Gewicht ausgewertet. Die Beute braucht eine [Waage oder einen anderen Gewichtssensor](/de/products/web_app/pro-tier/hive-telemetry-storage/), der regelmäßig Messwerte sendet.

## Was erkannt wird

| Änderung | Mögliche Ursachen | Wo sichtbar |
| --- | --- | --- |
| Plötzlicher Gewichtsverlust, in etwa 2 Stunden | Schwarm, Diebstahl, Honigernte | Diagramm und Benachrichtigung |
| Allmählicher Gewichtsverlust, über mehrere Stunden | Räuberei, Futterverbrauch | Diagramm und Benachrichtigung |
| Ungewöhnliche Gewichtszunahme | Tracht, Fütterung, neue Zarge | Diagramm |
| Vorübergehende Änderung, das Gewicht kam zurück | Durchsicht, Sturm | Diagramm |

Die Ursachen sind nur Hinweise. Die Waage zeigt, dass etwas passiert ist, aber nicht was.

## So nutzen Sie die Funktion

1. Öffnen Sie die Analyseseite (`/time`) und wählen Sie einen Bienenstand. Ungewöhnliche Änderungen sind im Gewichtsdiagramm mit Pfeilen markiert und darunter aufgelistet.
2. Beginnen Sie mit den roten: Das sind Verluste, für die es noch keine Erklärung gibt. Graue sind Zunahmen, vorübergehende Änderungen oder Verluste, die zum Protokoll der Beute passen.
3. Geben Sie neben der Änderung an, was passiert ist: Schwarm, Räuberei, eigene Arbeit, Sensorproblem usw. Ihre Antworten helfen uns, die Erkennung zu verbessern.
4. Schalten Sie die Benachrichtigung über unerklärten Gewichtsverlust ein, um Meldungen über Ihre [Warnkanäle](/de/products/web_app/flexible-tier/alerts/) zu erhalten.

Die meisten großen Gewichtsänderungen stammen von Ihrer eigenen Arbeit. Steht im Protokoll der Beute innerhalb von 12 Stunden um den Verlust eine Durchsicht, ein Umbau oder ein Umzug, wird keine Benachrichtigung gesendet.

## Funktionsweise

- Jede Stunde wird die letzte Gewichtsänderung mit denselben Stunden der vorherigen 14 Tage verglichen. So gelten der Ausflug am Morgen und das Trocknen des Nektars in der Nacht als normal.
- Die Änderung muss sich in zwei stündlichen Messwerten hintereinander zeigen. Das filtert Wind und das Anheben der Beute heraus.
- Wir verwenden robuste Statistik, kein neuronales Netz. In unserem Test war sie gleich gut oder besser als Prophet, Isolation Forest und das KI-Modell Chronos, und ihr Ergebnis ist leicht zu erklären.
- Messwerte und erkannte Änderungen werden in PostgreSQL gespeichert.

## Wie zuverlässig ist das?

Geprüft haben wir das Verfahren mit [öffentlichen Daten von 9 Beuten](https://doi.org/10.5281/zenodo.17966409) (Ukraine, Mai-August 2024, CC BY 4.0). Von 34 erkannten Änderungen passten 29 zum Protokoll des Imkers. Die übrigen fünf waren vier Gewichtszunahmen und ein Sprung, der sich nach Stunden zurückbildete.

![Gewicht von zwei Beuten mit erkannten Änderungen. Grüne Linien passen zum Protokoll des Imkers, rote nicht](/products/web_app/pro-tier/img/anomaly-detection-real-data.png)

Die Empfindlichkeit wurde an denselben Daten eingestellt. Schwärme und Räuberei kommen darin nicht vor, wir konnten sie nur simulieren. Die Bestätigung an echten Ereignissen steht noch aus.

## Einschränkungen

- Eine neue Beute braucht zuerst ein bis zwei Wochen Messwerte
- Eine Änderung wird 1-2 Stunden nach dem Ereignis gemeldet
- Temperatur, Luftfeuchtigkeit und Fluglochaktivität werden noch nicht ausgewertet
- Erfordert den Professional-Tarif

## Nächste Schritte

- Stumme oder defekte Sensoren und ein auskühlendes Brutnest erkennen
- Fluglochaktivität und Wetter berücksichtigen
- KI-Modelle erneut prüfen, sobald genug Rückmeldungen von Imkern vorliegen

## Verwandte Funktionen

- [📊 Zeitreihenanalyse](/de/products/web_app/pro-tier/timeseries-data-analytics/)
- [📈 Telemetriespeicherung](/de/products/web_app/pro-tier/hive-telemetry-storage/)
- [🔔 Warnungen](/de/products/web_app/flexible-tier/alerts/)
