# Mission Burrito Review Walkthrough

I have built a **professional, New York Times-style editorial** website for the Mission Burrito Review, written from the perspective of **Ava**, the event organizer.

## Features
-   **Editorial Design**: Minimalist black & white aesthetic, serif typography, drop caps, and clean lines.
-   **Narrative Context**: Tells the story of **Theo's Surprise Birthday** and the secret mission to find the best burrito.
-   **The Process**: A detailed breakdown of how the blind tasting was conducted.
-   **The Route**: An interactive map (Leaflet.js) showing the 8 legendary taquerias we visited.
-   **Complete Data**: Includes all **14 judges** and correctly handles the 1-8 ranking system (1 is Best).
-   **Quotes Section**: Features real quotes ("Smoked meat <3", "sloppy onions") from the score cards.
-   **Interactive Charts**: A clean "Category Performance" chart with hover effects.
-   **Party Photos**: A gallery of the night's festivities.
-   **Score Sheets**: A gallery of the raw data.

## How to View
1.  Open the `index.html` file in your browser:
    ```bash
    open index.html
    ```
2.  Or serve it locally:
    ```bash
    python3 -m http.server
    ```
    Then visit `http://localhost:8000`.

## Verification Steps
-   [ ] **Check the Map**: Ensure the map loads with 8 markers in the Mission District.
-   [ ] **Check Quotes**: Verify that real quotes are displayed and shuffled.
-   [ ] **Check Charts**: Hover over the bars to see the color change.
-   [ ] **Check Text**: Confirm "8 highest-rated" is correct.

## Notes
-   **Map**: Uses OpenStreetMap tiles via Leaflet.js (no API key required).
-   **Rankings**: 1 is Best, 8 is Worst.
