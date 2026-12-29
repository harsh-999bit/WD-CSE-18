# WD-CSE-18 — Frontend Development Learning & Projects Repository

A comprehensive, zero-build **Frontend Development** curriculum and project collection built exclusively with **HTML5**, **CSS3**, **Vanilla JavaScript (ES6+)**, **Bootstrap 5**, and **Tailwind CSS**.

> All original class files, assignments, and practical experiments (`Bootstrap.html`, `card.html`, `layout-*.html`, `js/`, `js/External Practical sem-2/`, `js/practical/`) are preserved intact.

## Technologies Used

- **HTML5** — semantic markup, accessible tables/forms, media, ARIA basics
- **CSS3** — custom properties, box model, Flexbox, CSS Grid, transitions, animations, media queries
- **JavaScript (ES6+)** — DOM manipulation, event delegation, `localStorage`/`sessionStorage`, ES6 modules, Promises, `async/await`, Fetch API
- **Bootstrap 5.3.3 (CDN)** — separate component showcase and 5 responsive layouts
- **Tailwind CSS (Play CDN)** — separate 6 utility-first UI projects *(note: Play CDN is for learning/prototyping; compile Tailwind ahead of time in production)*

No backend frameworks, React/Vue/Angular, TypeScript, or build tools are used.

## Learning Roadmap & Directory Structure

```text
WD-CSE-18/
├── js/                                # Preserved original JS demos, practicals & images
├── Bootstrap.html, card.html, layout-*.html # Preserved original root files
├── 01-html-fundamentals/              # Semantic HTML, tables, forms, media & accessibility
├── 02-css-fundamentals/               # Selectors, box model, Flexbox, Grid, animations, responsive
├── 03-javascript-fundamentals/        # Basics, closures, arrays/objects, DOM delegation, storage, ES6 modules, async/fetch
├── 04-dom-projects/                   # 10 mini-projects: Clock, Calculator, To-Do, Notes, Form Validation, Password Gen, Quiz, Stopwatch, Countdown, Gallery
├── 05-bootstrap-5/                    # Component showcase + Portfolio, Landing, Dashboard, Product Cards, Login/Register
├── 06-tailwind-css/                   # Portfolio, Landing, Admin Dashboard, Pricing, Responsive Navbar, Product Listing
├── 07-javascript-advanced/            # Event loop, compose/memoize, classes & call/apply/bind, debounce/throttle/copies
├── 08-complete-projects/              # 5 full apps: Portfolio, Weather (Open-Meteo API), E-commerce UI, Task Dashboard, Interactive Quiz
└── .gitignore                         # Ignores OS/editor junk going forward
```

## How to Run Any Project

Every project works independently with zero installation:

1. Open any `index.html` directly in your browser (or use the VS Code **Live Server** extension for ES6 module files in `03-javascript-fundamentals/`).
2. Projects using Bootstrap 5, Tailwind CSS, or the Open-Meteo Weather API require an active internet connection for CDN/API calls.

## Learning Outcomes

- Write semantic, accessible HTML5 pages and forms.
- Build mobile-first responsive layouts with pure CSS3 (Flexbox & Grid), Bootstrap 5, and Tailwind CSS.
- Manipulate the DOM efficiently using event delegation and persist state with `localStorage`.
- Fetch external APIs cleanly with loading indicators and error handling.
- Understand core JavaScript mechanics: closures, prototypes, `this`, event loop, debouncing, and throttling.
