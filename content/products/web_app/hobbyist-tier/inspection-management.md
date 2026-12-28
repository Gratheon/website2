---
title: "🔎 Inspection management"
layout: products
status: complete
---

Save the state of a hive after every visit, and look back at earlier inspections with their frame photos.

<iframe width="100%" style="aspect-ratio: 16 / 9; height: auto;" src="https://www.youtube.com/embed/7DJt5DVISc4" title="Beehive Inspections: Save Every Visit" frameborder="0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


Related future idea: [Inspection mode](../future-ideas/hobbyist-tier-ideas/inspection-mode.md) for a field-first wizard with voice notes and guided frame photo capture.

## Creating inspection

- User as beekeeper did manual beehive inspection and took the photos
- User has created a hive with boxes and uploaded frame photos
- For a while (2 weeks) he did nothing. Now he did another inspection and now he needs to store old state
- User clicks `Complete Inspection`
    - All of the hive data is stored as a snapshot in time
    - The date is prefilled from the oldest frame **photo creation time**, and the user can change it before saving
    - Thus an inspection that is 2 week old is created
- Frame photos are **unlinked/cleared** along with detected objects
- Frame cell statistics is cleared ([Honeycomb cell detection & management](../starter-tier/honeycomb-cell-detection-and-management.md))
- Frames become empty and user can upload new photos
- A message `Inspection created` is shown
- Inspection timeline link is shown near the menu with amount of inspections


## Inspecting several hives in one day

- The **Inspections** page in the menu shows a chart of your past inspections
- Click **New inspection** and select the hives you visited
- Click **Choose photos** to add photos from the whole visit, then select some or use **Select all**
- Pick a hive, box and frame, and click **Place selected photos**
- Click **Upload photos**, check the date and finish with **Complete Inspection**

## Listing inspections

- user navigates to hive inspection list ex. [https://app.gratheon.com/apiaries/7/hives/118/inspections](https://app.gratheon.com/apiaries/7/hives/118/inspections)
- user sees list of inspections with its date
- user can click on inspection to see details

## Inspection view

- user can see frames, frame cell statistics
- user can see frame photos
