# Doctor Personal Portfolio Website (Demo Template)

A clean, modern, responsive 5-page static website template built with pure **HTML5, CSS3, and Vanilla JavaScript** — zero build tools required. Ready to upload directly to **Vercel, Netlify, GitHub Pages, or cPanel**.

## Folder Structure
```
doctor-portfolio-demo/
├── index.html          # Home page (Hero, Stats, Services preview, About, Testimonials)
├── about.html          # Biography, Education timeline, Credentials & Publications
├── services.html       # Filterable Medical Services, Fee/Schedule table & FAQ accordion
├── blog.html           # Searchable & filterable Health Blog with built-in Article Reader modal
├── appointment.html    # Interactive Booking Form with Time Slot picker & Confirmation receipt
├── assets/
│   ├── css/style.css   # All styles + easy CSS color variables at the top
│   ├── js/main.js      # Mobile menu, counters, filters, FAQ, blog modal & booking form logic
│   └── images/         # Local SVG favicon & offline fallback images
└── README.md
```

## How to Customize Quickly
1. **Change Brand Colors:** Open `assets/css/style.css` and edit `--primary`, `--primary-dark`, and `--accent` inside `:root`.
2. **Replace Demo Doctor Name & Details:** Search and replace `Dr. Ariful Rahman` and contact details across the 5 HTML files.
3. **Replace Demo Photos:** Replace the Unsplash `<img>` URLs in `index.html`, `about.html`, and `blog.html` with your own local images placed in `assets/images/`.
4. **Connect Live Booking Form:** In `appointment.html` / `assets/js/main.js`, connect `#appointmentForm` to Formspree, EmailJS, WhatsApp redirect, or your own backend API.

## Quick Hosting
- **Vercel / Netlify:** Drag and drop the unzipped folder into Netlify Drop or import into Vercel.
- **GitHub Pages:** Push the folder contents to a repository and enable Pages in Settings.
- **cPanel:** Upload all files inside `public_html/`.
