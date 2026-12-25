---
title: "🛣️ Landebrett-Wärmebild-Generierung"
---

Sehen Sie, wo Bienen vor dem Stock landen, laufen und sich sammeln. [Entrance Observer](../entrance_observer.md) verfolgt jede erkannte Biene, und die Web-App zeigt pro Flugloch und Tag ein Wärmebild.

![Wärmebild mit einer breiten hellen Bahn zum Flugloch](/products/entrance_observer/features/img/heatmap-09-10.png)
*Die meiste Aktivität verläuft in einer breiten Bahn und ist direkt am Flugloch am stärksten.*

![Wärmebild mit Aktivität entlang der Kanten des Landebretts](/products/entrance_observer/features/img/heatmap-09-06%201.png)
*Die Aktivität verteilt sich über das Brett und konzentriert sich entlang der Kanten.*

### 🎯 Wobei es hilft
- **Engpässe finden**: erkennen, ob die Bienen die ganze Breite des Fluglochs nutzen oder sich an einer Stelle drängen
- **Änderungen prüfen**: Tage vor und nach einer Änderung an Flugloch, Landebrett oder Standort vergleichen
- **Ungewöhnliche Ansammlungen bemerken**: Stellen finden, an denen Bienen verweilen, und dann die Aufzeichnung des Tages ansehen

### 👀 Wärmebild öffnen
1. Öffnen Sie in der [Web-App](https://app.gratheon.com) einen Stock und wählen Sie sein Flugloch
2. Öffnen Sie unter **Entrance Observer** den Tab **Heatmaps** neben **Live view** und **Recordings**
3. Zuerst erscheint der neueste verfügbare Tag. Mit **Previous day**, **Next day** und **Latest** wechseln Sie den Tag

Die Bildunterschrift zeigt, aus wie vielen Punkten und Spuren das Wärmebild besteht.

### 🎨 Farben lesen

| Farbe | Bedeutung |
| --- | --- |
| Schwarz | Hier wurden keine Bienen verfolgt |
| Dunkelrot | Wenige Bienenpositionen |
| Orange | Häufige Aktivität |
| Blassgelb | Die aktivsten Stellen des Tages |

- **Hell bedeutet nicht immer viel Verkehr.** Eine Biene fügt pro analysiertem Bild einen Punkt hinzu. Wenige sitzende Bienen können daher so hell wirken wie viele vorbeilaufende.
- **Vergleichen Sie Formen, nicht Helligkeit.** Die Farben richten sich nach der aktivsten Stelle des jeweiligen Tages. Nutzen Sie für Mengenvergleiche die Anzahl der Punkte und Spuren.
- **Bewegen Sie die Kamera nicht.** Verschiebt sie sich tagsüber, vermischen sich die Positionen davor und danach in einem Bild.

### ⚙️ Einrichten
1. Fügen Sie dem Stock in der Web-App ein **Flugloch** hinzu, falls noch keines vorhanden ist
2. Wählen Sie das Flugloch, dann die Kamera unter **Connected device**, und klicken Sie auf **Save connection**
3. Tragen Sie auf dem Gerät in Entrance Observer unter **Telemetry** **API token** und **Section / box ID** ein. Die ID ist die Zahl nach `/box/` in der Adresse der Web-App, wenn das Flugloch geöffnet ist
4. Lassen Sie das Gerät Video aufnehmen und analysieren. Das Wärmebild erscheint nach dem ersten Upload mit verfolgten Bienen und füllt sich im Laufe des Tages

### 🩺 Wenn kein Wärmebild erscheint
- **Der Tab ist leer**: Mit diesem Flugloch ist keine Kamera verbunden. Wählen Sie eine unter **Connected device**
- **"No heatmaps are available yet"**: Prüfen Sie API token und Section ID auf dem Gerät. Ohne sie werden keine Spuren hochgeladen
- **Ein Tag fehlt**: An diesem Tag wurden keine Spuren hochgeladen. Das Gerät war vielleicht offline, oder es wurden keine Bienen erkannt

### ⚠️ Einschränkungen
- Tage richten sich nach UTC, nicht nach Ihrer Ortszeit
- Es gibt ein Bild pro Tag, ohne Aufteilung nach Stunden
- Das Wärmebild hat einen schwarzen Hintergrund und liegt nicht über dem Kamerabild
- Es zeigt keine Bewegungsrichtung

### 💳 Verfügbarkeit
Wärmebilder des Landebretts gehören zum [Professional-Tarif](/de/pricing/) und benötigen ein Entrance-Observer-Gerät.

### 🔧 So funktioniert es
1. `entrance-observer` erkennt und verfolgt Bienen auf dem Gerät. Nach jedem analysierten Videoabschnitt sendet es die Koordinaten an `POST /api/entrance-heatmaps/trajectories`
2. `gate-video-stream` addiert sie zu den Pixelzählern des Tages und nutzt dabei die Bildgröße des ersten Uploads
3. Der Dienst erzeugt ein PNG mit logarithmischer Skala, damit ruhige Bereiche neben stark genutzten sichtbar bleiben
4. Das Bild wird im Object Storage gespeichert, Zähler und Tagessummen in PostgreSQL
5. Die Web-App liest das Ergebnis über die GraphQL-Abfrage `entranceHeatmaps(boxIds, date, limit)`

Der Quellcode liegt im [Entrance-Observer-Repository](https://github.com/Gratheon/entrance-observer/).
