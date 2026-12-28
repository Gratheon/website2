---
title: 🔔 Timeseries anomaly detection
description: Gratheon learns the usual weight pattern of every hive and tells you when it loses weight for no known reason.
layout: products
---

A scale under the hive sees a swarm, theft or robbing as a loss of weight. The web app learns what is usual for each hive and points out changes that are not, so you do not need to set any thresholds.

It currently works with hive weight only. Your hives need [scales or another weight sensor](hive-telemetry-storage.md) that sends readings regularly.

## What it recognizes

| Change | Possible reasons | Where you see it |
| --- | --- | --- |
| Sudden weight loss, within about 2 hours | Swarm, theft, honey extraction | Chart and notification |
| Gradual weight loss, over several hours | Robbing, feed consumption | Chart and notification |
| Unusual weight gain | Nectar flow, feeding, added section | Chart |
| Temporary change, the weight came back | Inspection, storm | Chart |

The reasons are only hints. The scale shows that something happened, not what it was.

## How to use it

1. Open the analytics page (`/time`) and select an apiary. Unusual changes are marked with arrows on the weight chart and listed under it.
2. Look at the red ones first: these are losses that nothing explains yet. Grey ones are gains, temporary changes, or losses that match your hive log.
3. Choose **What happened?** next to a change: swarm, robbing, your own work, sensor problem and so on. Your answers will help us improve the detection.
4. Turn on **Notify me about unexplained weight loss** to get a message through your [alert channels](../flexible-tier/alerts.md).

Most large weight changes are your own work. If the hive log has an inspection, a structure change or a move within 12 hours of the loss, no notification is sent.

## How it works

- Every hour the latest weight change of a hive is compared with the same hours of its previous 14 days. This way foragers leaving in the morning and nectar drying at night count as normal.
- The change has to hold for two hourly readings in a row, which filters out wind and lifting of the hive.
- We use robust statistics, not a neural network. In our test it was as good as or better than Prophet, Isolation Forest and the Chronos AI model, and its result is easy to explain.
- Readings and detected changes are stored in PostgreSQL.

## How well it works

We checked it on [public data of 9 hives](https://doi.org/10.5281/zenodo.17966409) (Ukraine, May-August 2024, CC BY 4.0). Of 34 detected changes, 29 matched the log of the beekeeper. The other five were four weight gains and one jump that came back within hours.

![Weight of two hives with detected changes. Green lines match the beekeeper log, red ones do not](img/anomaly-detection-real-data.png)

The sensitivity was tuned on the same data, and it has no swarms or robbing, so we could only simulate them. We still need to confirm the results on real events.

## Limitations

- A new hive needs one to two weeks of readings first
- A change is reported 1-2 hours after it happens
- Temperature, humidity and entrance traffic are not analyzed yet
- Requires the Professional plan

## What is next

- Detect silent or broken sensors and cooling of the brood nest
- Take entrance traffic and weather into account
- Try AI models again, once there is enough feedback from beekeepers

## Related features

- [📊 Timeseries data analytics](timeseries-data-analytics.md)
- [📈 Hive telemetry storage](hive-telemetry-storage.md)
- [🔔 Alerts](../flexible-tier/alerts.md)
