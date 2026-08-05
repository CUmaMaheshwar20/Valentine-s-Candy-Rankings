# Valentine's Candy Rankings — Interactive D3.js Visualization

An interactive data visualization exploring 2024 Valentine's Day candy rankings across the United States, built with [D3.js v7](https://d3js.org/). Solo project, Spring 2025.

## Overview

The project visualizes state-by-state candy ranking data through two linked views:

1. **Choropleth Map** — a US map (`candy_map.js`) shaded by each state's 1st-place Valentine's candy for 2024, with hover-based tooltips surfacing state-level detail on demand.
2. **Ranked Bar Chart** — a bar chart view (`candy_rank_chart.js`) with a dropdown selector to filter and explore 1st, 2nd, or 3rd place rankings interactively.

## Features

- Interactive US choropleth built with D3.js geographic projections
- Hover tooltips showing per-state candy ranking detail
- Dropdown filter to switch between 1st / 2nd / 3rd place rankings
- Hover-state styling on bar chart elements for visual feedback

## Tech Stack

- **D3.js v7** — data-driven DOM manipulation and SVG rendering
- **JavaScript** — interactivity, event handling, dropdown filtering
- **HTML/CSS** — page structure and tooltip styling

## Project Structure

```
.
├── index.html              # Main page — choropleth map view
├── candy_map.js             # D3 logic for the choropleth map + tooltips
├── candy_rank_chart.js       # D3 logic for the bar chart + rank dropdown
└── README.md
```

> Note: fill in your actual data source (e.g. the specific candy rankings dataset/CSV or API used) and any additional files (e.g. a US states TopoJSON/GeoJSON file) once confirmed.

## Running Locally

Because D3 fetches data via `fetch`/`d3.json`/`d3.csv`, the project needs to be served over HTTP rather than opened directly as a local file.

```bash
# from the project directory
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

## What This Demonstrates

- Translating a ranked, categorical dataset into an intuitive geographic visualization
- Building interactive, filterable data views without a charting library abstraction (raw D3)
- Applying hover/tooltip UX patterns common in production BI dashboards

## Future Improvements

- [ ] Add a legend explaining the choropleth color scale
- [ ] Support multi-year comparison (2023 vs 2024 rankings)
- [ ] Add transitions/animations when switching rank filters
- [ ] Mobile-responsive layout

---

*Built as part of coursework, Spring 2025.*
