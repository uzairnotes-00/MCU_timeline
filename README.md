# MCU Release Timeline

An interactive, canonical chronological watch order of the Marvel Cinematic Universe (MCU) and connected universes (Fox X-Men, Sony Spider-Man, Blade, Ghost Rider, Fantastic Four, and Netflix/Defenders sagas) built with HTML5 Canvas and vanilla JavaScript.

## ✨ Features

- **Continuous Canonical Timeline**: Explore all MCU films, television series, Disney+ specials, One-Shots, and legacy universes laid out across chronological phases and branches.
- **Interactive Canvas Navigation**: Smooth panning, zooming with limits, hover preview cards, and keyboard navigation (arrow keys to travel, spacebar to toggle watch status).
- **Watch Progress Tracker**: Real-time progress bar tracking completed titles, percentage complete, and total remaining watch runtime.
- **Filter & Search**: Quickly filter titles by phase, media type, universe/franchise, or search by title name.
- **Watch Checklist**: Integrated sidebar checklist for managing your watch list.
- **Immersive Visuals**: Custom starfield canvas background, high-resolution movie/series posters, logos, and custom UI design.

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/uzairnotes-00/MCU_timeline.git
   cd MCU_timeline
   ```

2. Open `index.html` in your browser or serve via a local static server (e.g., Live Server or Python http.server):
   ```bash
   python -m http.server 8000
   ```

## 🌐 Deployment

Hosted live on Vercel: [https://mcu-timeline-tau.vercel.app](https://mcu-timeline-tau.vercel.app)

## 🛠️ Tech Stack

- **Frontend**: Vanilla JavaScript (ES Modules), HTML5 Canvas, CSS3
- **Data**: Canonical timeline and metadata structured in JSON/JS modules (`js/data.js`)
- **Hosting**: Vercel
