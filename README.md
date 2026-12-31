<div align="center">

<img src="site/icons/icon-192.png" width="96" alt="Handwritten J logo">

# Juwita Jessica Pangestu

**Finance, strategy and AI, shaped with creativity.**

My personal website: [juwitajessica.com](https://juwitajessica.com/)

<img src="site/share-v2.jpg" width="720" alt="Jessica's name, studies and photo on a brick background">

</div>

## What's inside

One page with my story, experience, projects and contact details. It's plain HTML, CSS and a little JavaScript, with no framework.

| Path | What it is |
|---|---|
| `site/` | The finished website |
| `site/style.css` | Colors, type and layout |
| `site/main.js` | Motion and the rows that open |
| `tools/build.py` | All the wording. It writes the page, sitemap and `llms.txt` |
| `tools/share.cjs` | Draws the link preview picture (needs Playwright) |

## Run it

```bash
python3 tools/build.py   # after changing the words
python3 tools/serve.py   # preview at http://127.0.0.1:4450
```
