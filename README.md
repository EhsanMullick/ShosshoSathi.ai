# ShosshoSathi AI (Krishi AI)

**Tagline:** Smarter Farming, Better Decisions.  
**Bangla Tagline:** স্মার্ট কৃষি, উন্নত ভবিষ্যৎ।

ShosshoSathi AI (Krishi AI) is a Bangla-first digital farming assistant prototype designed for small-scale rice farmers, agricultural extension workers, NGOs, and cooperatives in Bangladesh.

## Key Features

1. **Farmer Dashboard & Farm Decision Intelligence**
   - Current crop overview (variety, planting date, farm size, calculated crop age)
   - Weather demonstration card and crop health status
   - **Today's Farm Decisions**: 3 actionable cards covering weather, crop health, and upcoming tasks
   - **Farm Decision Intelligence**: Transparent rule-based engine combining crop profile, leaf screening results, calendar tasks, weather demo data, and sample market prices into a prioritized daily action plan
2. **AI Rice Doctor (Simulated Screening)**
   - Drag-and-drop or file-picker rice leaf upload + 3 built-in sample leaf presets
   - Scanning animation and simulated screening results (possible issue, simulated match %, observed symptoms, next steps, and agricultural officer consultation guidance)
3. **Smart Rice Calendar**
   - Variety and planting date controls
   - Weekly and monthly task views with progress bar
   - Task completion checkboxes and custom activity modal saved to `LocalStorage`
4. **Market Intelligence**
   - Filters by rice variety, district, market, and date range (7d / 30d / 90d)
   - Sample price cards, comparison table, and interactive Chart.js price trend chart
5. **Bangla Krishi Assistant**
   - Bilingual (Bangla & English) conversational interface with suggested questions, typing animation, and predefined educational responses
6. **Farmer Profile & Bilingual Toggle**
   - Editable farmer details (name, district, upazila, farm size, rice variety, planting date, preferred language) persisted in `LocalStorage`
   - Instant Bangla (`বাংলা`) / English toggle across all screens

## Technology Stack

- **HTML5**
- **CSS3** (Custom responsive design system with Inter & Noto Sans Bengali)
- **Vanilla JavaScript** (Modular ES5/ES6 scripts, zero frameworks or build tools)
- **Chart.js** (CDN for Market Intelligence trend charts)
- **LocalStorage** (Client-side persistence for profile, tasks, and latest leaf screening)

## Project Structure

```text
shoshosathi/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── translations.js
│   ├── data.js
│   ├── dashboard.js
│   ├── crop-doctor.js
│   ├── calendar.js
│   ├── market.js
│   ├── assistant.js
│   └── app.js
└── assets/
    └── images/
        ├── rice-field-hero.svg
        ├── sample-leaf-spot.svg
        ├── sample-leaf-yellow.svg
        └── sample-leaf-healthy.svg
```

## How to Run Locally

1. Download or clone this repository.
2. Open `index.html` directly in any modern web browser (Chrome, Edge, Firefox, Safari).
3. No Node.js, database, API key, or build step is required.

## How to Deploy on GitHub Pages

1. Push the project files to a GitHub repository.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, set **Source** to `Deploy from a branch`.
4. Select the `main` branch and `/ (root)` folder, then click **Save**.
5. Your live site will be published at `https://<your-username>.github.io/<repo-name>/`.

## Demo Data Disclaimer

All weather figures, market prices, crop-health screening outputs, and assistant responses in this prototype are **simulated demonstration data** created for educational and product-showcase purposes. They are **not** connected to live weather APIs, live market feeds, or a real diagnostic AI model. Farmers should always verify agricultural and disease-management decisions with a local Sub-Assistant Agriculture Officer (SAAO) or agricultural expert.
