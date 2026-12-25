# 🛣️ Landing board heatmap generation

See where bees land, walk and gather in front of the hive. [Entrance Observer](../entrance_observer.md) tracks every detected bee, and the web app shows one heatmap per hive entrance per day.

![Heatmap with one wide bright lane leading to the entrance](img/heatmap-09-10.png)
*Most activity runs in one wide lane and peaks right at the entrance.*

![Heatmap with activity concentrated along the edges of the landing board](img/heatmap-09-06%201.png)
*Activity is spread across the board and concentrates along its edges.*

### 🎯 What it helps with
- **Find bottlenecks**: see whether bees use the full width of the entrance or crowd into one part of it
- **Check a change**: compare the days before and after you resize the entrance, replace the landing board or move the hive
- **Notice unusual gathering**: spot places where bees stay instead of passing through, then check the recording from that day

### 👀 Open a heatmap
1. In the [web app](https://app.gratheon.com), open a hive and select its entrance section
2. Under **Entrance Observer**, open the **Heatmaps** tab, next to **Live view** and **Recordings**
3. The latest available day opens first. Use **Previous day**, **Next day** and **Latest** to move between days

The caption under the image shows how many trajectory points and tracks the heatmap is built from.

### 🎨 Read the colors

| Color | Meaning |
| --- | --- |
| Black | No bees were tracked here |
| Dark red | A few bee positions |
| Orange | Frequent activity |
| Pale yellow | The busiest spots of that day |

- **Bright does not always mean traffic.** A bee adds a point for each analyzed frame, so a few bees sitting still can look as bright as many bees walking by.
- **Compare shapes, not brightness.** Colors are scaled to the busiest spot of each day, so the same color can mean different activity on different days. Use the point and track counts, or [bee counts](📈%20Count%20bees%20coming%20in%20and%20out%20-%20on%20the%20edge.md), to compare volume.
- **Keep the camera still.** If the camera moves during the day, positions from before and after the move are mixed in one image.

### ⚙️ Set it up
1. In the web app, add an **entrance** section to the hive if it does not have one
2. Select the entrance, choose your camera under **Connected device** and press **Save connection**
3. On the device, open **Telemetry** in Entrance Observer and fill in **API token** and **Section / box ID**. The ID is the number after `/box/` in the web app address when the entrance is open
4. Let the device record and analyze video. The heatmap appears after the first upload with tracked bees and keeps filling in during the day

### 🩺 If there is no heatmap
- **The tab is empty**: no camera is connected to this entrance. Choose one under **Connected device**
- **"No heatmaps are available yet"**: check the API token and the section ID on the device. Without them, tracks are not uploaded
- **One day is missing**: no tracks were uploaded that day. The device may have been offline, or no bees were detected

### ⚠️ Limitations
- Days follow UTC, not your local time zone
- There is one image per day, without an hourly breakdown
- The heatmap has a black background and is not drawn over the camera picture
- It does not show direction. For arrivals and departures, use [bee counting](📈%20Count%20bees%20coming%20in%20and%20out%20-%20on%20the%20edge.md)

### 💳 Availability
Landing board heatmaps are part of the [Professional plan](/pricing/) and need an Entrance Observer device.

### 🔧 How it works
1. `entrance-observer` detects and tracks bees on the device. After each analyzed video chunk it sends the track coordinates to `POST /api/entrance-heatmaps/trajectories`
2. `gate-video-stream` adds them to that day's per-pixel counts, using the frame size of the day's first upload
3. It renders the counts as a PNG on a logarithmic scale, so quiet areas stay visible next to busy ones
4. The image goes to object storage, and the counts and daily totals to PostgreSQL
5. The web app reads the result through the `entranceHeatmaps(boxIds, date, limit)` GraphQL query

The device also keeps tracks in local `track_history_YYYY-MM-DD.jsonl` files. To render one offline, run this in the `entrance-observer` repository (the script assumes 1280×720 video):

```bash
python heatmap_generator.py telemetry/track_history_2025-09-10.jsonl -o heatmap.png
```

### 🔗 Related
- [📈 Count bees coming in and out - on the edge](📈%20Count%20bees%20coming%20in%20and%20out%20-%20on%20the%20edge.md)
- [📊 Bee movement metric reporting](📊%20Bee%20movement%20metric%20reporting.md)
- [🎥 Video streaming via API](🎥%20Video%20streaming%20via%20API.md)
- [Gate Video Stream API](../../../docs/API/rest/gate-video-stream.md)
- [Entrance Observer source code](https://github.com/Gratheon/entrance-observer/)
