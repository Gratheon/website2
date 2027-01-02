---
sidebar_position: 6
title: 🪬 Robotic Apiary
layout: products
---

As a more cost-effective solution for large apiaries, we want to reuse [Robotic Beehive](../robotic_beehive/robotic_beehive.md)  functionality and equip it with ability to move around the apiary to inspect hives on-demand or on-schedule.

<div style={{width:300}}>
![Minimalist diagram of three hives mounted on a wheeled robotic apiary platform](img/Screenshot%202025-02-14%20at%2018.27.24.png)
</div>

`status`: [TRL 1](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/technology-readiness-levels/)

### Problem focus
Out of all beekeeping issues, this product is helping with these:
- [❄️ Overwintering collapse](../../about/problems/biological/❄️%20Overwintering%20collapse.md)
- [🌲 Distant locations](../../about/problems/systemic/🌲%20Distant%20locations.md)
- [🌻 Precise pollination](../../about/problems/🌻%20Precise%20pollination.md)
- [🏘️ Multiple apiaries](../../about/problems/systemic/🏘️%20Multiple%20apiaries.md)
- [👁️ Observability of bee colony](../../about/problems/core/👁️%20Observability%20of%20bee%20colony.md)
- [💪🏻 Unscalable work](../../about/problems/core/💪🏻%20Unscalable%20work.md)

### Target audience

- [👨🏻‍🚒 Industrial beekeepers](../../about/company/clients/👨🏻‍🚒%20Industrial%20beekeepers.md)
- [🧑🏻‍🌾 Farmers](../../about/company/clients/🧑🏻‍🌾%20Farmers.md)

## Challenges / Requirements

- inspect multiple (~10) hives, same functionality as [robotic_beehive](../robotic_beehive/robotic_beehive.md)
- cost-effective - use one moveable module
- mobile trailer form - should be possible to move entire apiary with a car. The goal is to transport hives back to the base for winter time, but not rely on a huge container.


## Vision

We’ll use an improvement over [Robotic Beehive](../robotic_beehive/robotic_beehive.md) but have it **movable between hives**. Design is not set yet and its up for the team to decide on the architecture

![Five colorful wooden beehives in a row on a stand in front of green trees](../../about/img/18e526470a518ddea9ae6e8c8154434f.What-is-an-apiary-1024x675.webp)

Apiary - beehives traditionally are positioned in a line Source - [https://beeswiki.com/what-is-an-apiary/](https://beeswiki.com/what-is-an-apiary/)

## Ideation

### Movement

|      | Move on rails                                                                          | Move on wheels                                                   |
| ---- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Pros | - simple and predictable movement                                                      | - hive positions can be random                                   |
| Cons | - limited reach  <br />- hives need to be in line  <br />- costs more with larger apiaries | - need to stabilize the X-Y angles to have horizontal plane even |

## Construction

|      | Monolithic                                                                                | Distributed                                                                                 |
| ---- | ----------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Pros | - simple installation, maintenance, setup  <br />- good weather protection                | - can scale in amount of hives and in their height  <br />- cost effective  <br />- healthy |
| Cons | - colonies can infect each other  <br />- higher cost  <br />- loss of existing inventory | - more complex integration, maintenance                                                     |

## Moveable with a car

Example of what beekeepers currently build themselves:
![Yellow-and-blue wooden beehives lined up on a yellow dual-axle trailer in a wooded clearing](img/468428721_1783934302344168_5103667842374827413_n.jpg)

![Yellow steel beekeeping trailer parked on grass carrying rows of wooden beehives](img/468456177_1783934262344172_6683024661505151342_n.jpg)source - https://www.facebook.com/groups/1565659347190712/posts/2000328063723836