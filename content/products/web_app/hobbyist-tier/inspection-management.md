---
title: "🔎 Inspection management"
layout: products
status: complete
---

Save the state of a hive after every visit, and look back at earlier inspections with their frame photos.

<iframe width="100%" style="aspect-ratio: 16 / 9; height: auto;" src="https://www.youtube.com/embed/7DJt5DVISc4" title="Beehive Inspections: Save Every Visit" frameborder="0" loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>


Related future idea: [Inspection mode](../future-ideas/hobbyist-tier-ideas/inspection-mode.md) with voice commands for the camera.

The **Inspections** page in the menu shows a chart of your past inspections and two ways to start a new one: a field inspection and an inspection from photos.

## Field inspection

Use it on your phone while you stand at the hive.

- Click **Field inspection** and choose the hive
- The app leads you through the frames, one side at a time. Take a photo or go on without it
- Tags, text and voice notes are about the whole hive. Start a voice note once and keep talking while you go from frame to frame
- Without a connection everything is stored on the phone. Open the app when you are back online to finish the upload
- Check the summary and click **Save inspection**

## Completing an inspection on the hive page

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


## Inspection from photos

Use it at home, when you have already taken photos of one or several hives.

- Click **Inspection from photos** and select the hives you visited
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
