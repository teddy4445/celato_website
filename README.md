# Celato Website

Static, framework-free front-end website for Celato.

## Build

```bash
npm install
npm run build
```

The build generates the required HTML pages, compiles and minifies Tailwind CSS to `styles.css`, and creates a deployment wrapper in `dist/`.

## Preview

```bash
python -m http.server 5173 --bind 127.0.0.1
```

Then open `http://127.0.0.1:5173/index.html`.
