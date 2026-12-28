---
title: "🔎 Durchsichtsverwaltung"
navTitle: Durchsichtsverwaltung
layout: products
status: complete
---

Speichern Sie den Zustand eines Bienenvolks nach jedem Besuch und sehen Sie sich frühere Durchsichten mit ihren Rähmchenfotos an.

<iframe width="100%" style="aspect-ratio: 16 / 9; height: auto;" src="https://www.youtube.com/embed/7DJt5DVISc4" title="Beehive Inspections: Save Every Visit" frameborder="0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>

## Durchsicht erstellen

- Der Nutzer hat als Imker eine manuelle Durchsicht durchgeführt und Fotos aufgenommen.
- Er hat eine Beute mit Zargen angelegt und Rähmchenfotos hochgeladen.
- Nach einiger Zeit, z. B. zwei Wochen, führt er eine weitere Durchsicht durch und möchte den alten Zustand speichern.
- Der Nutzer klickt auf `Complete Inspection`.
  - Alle Beutendaten werden als zeitliche Momentaufnahme gespeichert.
  - Als Zeitpunkt wird das älteste **Erstellungsdatum der Rähmchenfotos** vorgeschlagen; er lässt sich vor dem Speichern ändern.
  - Dadurch kann auch eine zwei Wochen alte Durchsicht korrekt nachträglich angelegt werden.
- Rähmchenfotos werden zusammen mit erkannten Objekten **entkoppelt bzw. geleert**.
- Zellstatistiken der Rähmchen werden zurückgesetzt, damit neue Analysen sauber starten können. Siehe [Wabenzellen-Erkennung und -Verwaltung](../starter-tier/honeycomb-cell-detection-and-management/).
- Die Rähmchen sind wieder leer und der Nutzer kann neue Fotos hochladen.
- Die Meldung `Inspection created` wird angezeigt.
- Ein Link zur Durchsichts-Zeitleiste wird neben dem Menü mit der Anzahl der Durchsichten angezeigt.

## Mehrere Beuten an einem Tag

- Die Seite **Inspections** im Menü zeigt ein Diagramm der bisherigen Durchsichten.
- Auf **New inspection** klicken und die besuchten Beuten auswählen.
- Mit **Choose photos** alle Fotos des Besuchs hinzufügen und einzelne oder mit **Select all** alle markieren.
- Beute, Zarge und Rähmchen wählen und auf **Place selected photos** klicken.
- **Upload photos** klicken, Datum prüfen und mit **Complete Inspection** abschließen.

## Durchsichten auflisten

- Der Nutzer öffnet die Durchsichtsliste einer Beute, z. B. `https://app.gratheon.com/apiaries/7/hives/118/inspections`.
- Er sieht eine Liste der Durchsichten mit Datum.
- Er kann eine Durchsicht anklicken, um Details zu sehen.

## Durchsichtsansicht

- Der Nutzer sieht Rähmchen, Zellstatistiken und Rähmchenfotos.
- Die Ansicht dient als historischer Nachweis dafür, wie die Beute zu einem bestimmten Zeitpunkt aussah.
- Frühere Durchsichten können mit späteren Zuständen verglichen werden, um Entwicklung, Futterlage, Brutbild und Eingriffe besser zu bewerten.
