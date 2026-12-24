# Michael Chen’s portfolio

[Visit the site](https://toasterdoodle.github.io/personal-website/) · [View my résumé](michael-chen-resume.pdf)

My software engineering portfolio features my experience, education, and projects against a pixel-art festival backdrop. The site uses plain HTML, CSS, and JavaScript.

## Preview locally

From the repository root, start a local server with Python 3.

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://127.0.0.1:8000/) and refresh after making changes. No build step is required.

## Update the site

- Edit [index.html](index.html) for page content and [style.css](style.css) for layout and styling.
- Adjust the lantern animations in [shop-lanterns.js](shop-lanterns.js) and the stars between sections in [star-dividers.js](star-dividers.js).
- Place new images directly in [artwork/](artwork/). The deployment skips subdirectories, including `artwork/unused/`.
- Replace [michael-chen-resume.pdf](michael-chen-resume.pdf) under the same filename to preserve existing links.

## Publish

Each push to `master` runs the [Publish portfolio workflow](.github/workflows/pages.yml), which copies the site files to `gh-pages`. If you add a new top-level file the site needs, include it in the workflow’s copy command.
