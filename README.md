# Area-Proportional Wealth Pyramid Visualizer

An interactive, zero-dependency web application that visualizes household and individual net worth distribution across both the **United States** and the **Global Adult Population** using true area-proportional SVG pyramids.

Unlike standard bar charts or linear triangles that visually understate wealth concentration, every horizontal slice in these pyramids has an exact geometric area equal to its percentage share of population or total net worth (`h = √p` from the top apex).

---

## Live Demo & Preview

* **Live Demo:** [https://codelackey.github.io/wealth-viz/](https://codelackey.github.io/wealth-viz/) 

![Area-Proportional Wealth Pyramid Visualizer Screenshot](docs/wealth-viz-screenshot.png)

---

## Features

* **U.S. vs. Global Scope Toggle:** Switch seamlessly between **U.S. Households** and **Global Adults (Age 20+)** while preserving your entered net worth.
* **Dual Area-Proportional SVG Pyramids:**
  * **Pyramid 1 (Population Share):** Shows where your net worth ranks relative to the total population (`You: Top XX.X%`).
  * **Pyramid 2 (Total Wealth Share):** Shows the percentage of total national or global wealth held above your position (`XX.X% of wealth held above you`).
* **Log-Linear Interpolation:** Smoothly estimates your exact percentile and wealth share between published tier cutoffs as you type.
* **Comma-Formatted Numeric Input:** Mobile-friendly numeric input (`inputmode="numeric"`) that formats thousands separators automatically while preserving cursor position.
* **Dynamic Legend & Source Footer:** Automatically renders tier ranges, hover tooltips, and clickable source citations from a single data configuration (`data.js`).
* **Zero Build Tools Required:** Built with vanilla HTML, CSS, and classic JavaScript `<script>` tags—runs directly by opening `index.html` locally (`file://`) or hosting on GitHub Pages.
* **True Scale at Every Tier:** In Global Adults mode, the Bottom 42.1% hold 0.6% of global wealth—rendering accurately as a razor-thin (~0.8 px) sliver along the wide base of the right-hand pyramid.

---

## Project Structure

```text
wealth-pyramid/
├── docs/
│   └── wealth-viz-screenshot.png   # Preview screenshot for README
├── index.html                      # Semantic layout, controls, and responsive SVG containers
├── styles.css                      # Card styling, mobile grid layout, and footer formatting
├── favicon.svg                     # SVG favicon
├── data.js                         # U.S. & Global tier thresholds, cumulative shares, and source links
├── app.js                          # Triangle geometry math, SVG rendering, and input handling
└── README.md                       # Project documentation and data references
```

---

## Getting Started

### Option 1: Open Locally
1. Clone or download this repository.
2. Double-click `index.html` to open it directly in any modern web browser (no local server or build step needed).

### Option 2: Host on GitHub Pages
1. Push the files to a GitHub repository.
2. Go to **Settings > Pages**, select your `main` branch and root folder (`/`), and click **Save**.
3. Update the **Live Demo** URL at the top of this `README.md` with your published GitHub Pages address.

---

## How the Area Math Works

For any triangle of total height $H$ and base width $W$, a top sub-triangle of height $h$ is geometrically similar to the full triangle, meaning its area proportion $p$ satisfies:

$$\left(\frac{h}{H}\right)^2 = p \implies h = H\sqrt{p}$$

* **Top 1% (`p = 0.01`):** Occupies the top $\sqrt{0.01} = 10\%$ of the pyramid's height and **1%** of its area.
* **Top 50% (`p = 0.50`):** Sits $\sqrt{0.50} \approx 70.7\%$ of the way down from the apex, dividing the triangle into two equal-area halves.

---

## Data Sources & References

### 1. U.S. Households
* **Percentile Cutoffs — Federal Reserve 2025 Survey of Consumer Finances (SCF), released October 2026:**
  * Federal Reserve SCF Main Portal: [https://www.federalreserve.gov/econres/scfindex.htm](https://www.federalreserve.gov/econres/scfindex.htm)
  * DQYDJ U.S. Net Worth Percentiles Analysis: [https://dqydj.com/net-worth-percentiles/](https://dqydj.com/net-worth-percentiles/)
* **Cumulative Wealth Shares — Federal Reserve Distributional Financial Accounts (DFA):**
  * Federal Reserve DFA Overview & Release: [https://www.federalreserve.gov/releases/efa/efa-distributional-financial-accounts.htm](https://www.federalreserve.gov/releases/efa/efa-distributional-financial-accounts.htm)

### 2. Global Adults (Age 20+)
* **Global Wealth Distribution — UBS Global Wealth Report 2026 (end-2025 net worth in USD):**
  * UBS Global Wealth Report 2026 Media Release: [https://ubs.com/global/en/media/display-page-ndp/en-20260630-gwr-2026.html](https://ubs.com/global/en/media/display-page-ndp/en-20260630-gwr-2026.html)

---

## Attribution

AI-assisted (Gemini)

---

## License

The code in this repo is licensed under the Abbie Hoffman Steal This Software license.
