---
title: 🔔 Aegridade anomaaliate tuvastamine
description: Gratheon õpib tundma iga taru tavapärast kaalumustrit ja annab teada, kui taru kaotab kaalu teadmata põhjusel.
layout: products
---

Sülemlemine, vargus või röövimine paistab tarukaalul kaalulangusena. Veebirakendus õpib, mis on iga taru puhul tavaline, ja näitab muutusi, mis seda ei ole. Lävendeid pole vaja seadistada.

Praegu analüüsitakse ainult kaalu. Tarul peab olema [kaal või muu kaaluandur](hive-telemetry-storage.md), mis saadab näite regulaarselt.

## Mida tuvastatakse

| Muutus | Võimalikud põhjused | Kus näha |
| --- | --- | --- |
| Järsk kaalulangus, umbes 2 tunni jooksul | Sülem, vargus, meevõtt | Graafik ja teavitus |
| Järkjärguline kaalulangus, mitme tunni jooksul | Röövimine, sööda tarbimine | Graafik ja teavitus |
| Ebatavaline kaalutõus | Korje, söötmine, uus korpus | Graafik |
| Ajutine muutus, kaal taastus | Ülevaatus, torm | Graafik |

Põhjused on ainult vihjed. Kaal näitab, et midagi juhtus, aga mitte seda, mis täpselt.

## Kuidas kasutada

1. Ava analüütika leht (`/time`) ja vali mesila. Ebatavalised muutused on kaalugraafikul märgitud nooltega ja loetletud selle all.
2. Vaata kõigepealt punaseid: need on langused, millele pole veel selgitust. Hallid on kaalutõusud, ajutised muutused või langused, mis klapivad taru logiga.
3. Märgi muutuse juurde, mis juhtus: sülem, röövimine, sinu enda töö, anduri rike jne. Vastused aitavad meil tuvastamist parandada.
4. Lülita sisse teavitus selgitamata kaalulangusest, et saada sõnumeid oma [hoiatuskanalite](../flexible-tier/alerts.md) kaudu.

Enamik suuri kaalumuutusi tuleb mesiniku enda tööst. Kui taru logis on langusest kuni 12 tunni kaugusel ülevaatus, taru ehituse muutus või kolimine, siis teavitust ei saadeta.

## Kuidas see töötab

- Iga tund võrreldakse taru viimast kaalumuutust samade tundidega eelneva 14 päeva jooksul. Nii loetakse korjemesilaste hommikune väljalend ja nektari öine kuivamine tavaliseks.
- Muutus peab püsima kahes järjestikuses tunninäidus. See välistab tuule ja taru tõstmise mõju.
- Kasutame robustset statistikat, mitte närvivõrku. Meie testis oli see sama hea või parem kui Prophet, Isolation Forest ja tehisintellekti mudel Chronos ning selle tulemust on lihtne selgitada.
- Näidud ja tuvastatud muutused salvestatakse PostgreSQL-i.

## Kui täpne see on

Kontrollisime meetodit [9 taru avalike andmetega](https://doi.org/10.5281/zenodo.17966409) (Ukraina, mai-august 2024, CC BY 4.0). 34 tuvastatud muutusest 29 klappis mesiniku logiga. Ülejäänud viis olid neli kaalutõusu ja üks hüpe, mis taandus mõne tunniga.

![Kahe taru kaal koos tuvastatud muutustega. Rohelised jooned klapivad mesiniku logiga, punased mitte](/products/web_app/pro-tier/img/anomaly-detection-real-data.png)

Tundlikkus on häälestatud samade andmete põhjal. Sülemlemist ega röövimist neis ei ole, seega saime neid ainult simuleerida. Tulemus vajab veel kinnitust päris juhtumitega.

## Piirangud

- Uue taru kohta on enne vaja ühe kuni kahe nädala näite
- Muutusest teatatakse 1-2 tundi pärast sündmust
- Temperatuuri, niiskust ja lennuava liiklust veel ei analüüsita
- Vajalik on Professional pakett

## Mis edasi

- Tuvastada vaikivad või rikkis andurid ja haudmepesa jahtumine
- Arvestada lennuava liikluse ja ilmaga
- Proovida tehisintellekti mudeleid uuesti, kui mesinikelt on piisavalt tagasisidet

## Seotud funktsioonid

- [📊 Aegridade andmeanalüütika](timeseries-data-analytics.md)
- [📈 Taru telemeetria salvestus](hive-telemetry-storage.md)
- [🔔 Hoiatused](../flexible-tier/alerts.md)
