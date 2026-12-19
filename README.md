# Mountreach Solutions 2.0

Static company website for **Mountreach Solution Pvt. Ltd.** (Amravati, Maharashtra). Zero build step or npm install is required.

## Project Structure

```text
Mountreach-Solutions-2.0/
├── index.html                        # Homepage (Hero, Clients, Client Products, Services, AI, Team Wave, Reviews, About)
├── products.html                     # Dedicated Products & Cohorts timeline page
├── workshops.html                    # Dedicated Events & Workshops page
├── README.md                         # Project documentation
├── css/
│   ├── style.css                     # Global design, layout, components, reviews, team wave, about & footer
│   ├── motion.css                    # Hero film, ribbon canvas, 3D reel & blueprint grid styles
│   └── client-products.css           # Scoped styles for the Our Client Products section & modal
├── js/
│   ├── app.js                        # Navigation, modals, search, products, workshops, team wave & reviews
│   ├── motion.js                     # Hero canvas animation & story controller
│   └── client-products.js            # Data-driven Our Client Products cards & details modal
└── assets/
    ├── fonts/                        # Manrope TTF weights (400–800) & OFL.txt
    └── images/
        ├── brand/                    # mark.svg, mountreach.webp
        ├── hero/                     # peak.webp
        ├── services/                 # ai, code, data, mobile, student, team (.webp)
        ├── client-products/          # 3D product renders: web, mobile, ai, data, print, erp (.webp)
        └── team/                     # person0.webp – person19.webp
```

## Local Preview

```bash
cd Mountreach-Solutions-2.0
python3 -m http.server 8000 --bind 127.0.0.1
```

Open **http://127.0.0.1:8000/** in Chrome or Safari. Press `Ctrl+C` to stop.
