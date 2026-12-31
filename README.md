<div align="center">

<a href="https://juwitajessica.com/"><picture><source media="(max-width: 600px)" srcset="docs/header-phone.svg"><img src="docs/header.svg" width="100%" alt="Juwita Jessica Pangestu, her name handwritten over a photo of her by a lagoon in San Francisco"></picture></a>

<br><br>

<img src="site/icons/icon-192.png" width="72" alt="Handwritten J logo">

# juwitajessica.com

**Finance, strategy and AI, shaped with creativity.**

My personal website: one page with my story, experience and projects.

[See it live](https://juwitajessica.com/)

</div>

## A quick tour

<img src="docs/tour.webp" width="100%" alt="Scrolling through the website, from the first photo to the sign-off">

## What's on it

<img src="docs/screens.webp" width="100%" alt="Three framed screens of the website: the first screen, the experience section and the phone version">

- **My name behind me.** On the first screen, the handwriting passes behind my head instead of over my face.
- **Photos in oak frames.** They hang at slightly different depths and drift as you scroll.
- **Leaf light.** The shadow of a tree moves slowly across the wall.
- **Rows that open.** Each job starts as one line. Tap it for the story.
- **For everyone.** It works from small phones to wide screens, with a keyboard, and with less motion if you prefer that.

## How it's made

Plain HTML, CSS and a little JavaScript, with no framework. The lettering is [Waterfall](https://fonts.google.com/specimen/Waterfall) and the text is [Urbanist](https://fonts.google.com/specimen/Urbanist).

| Where | What |
|---|---|
| `site/` | The finished website |
| `site/style.css` | Colors, type, layout and frames |
| `site/main.js` | Motion and the rows that open |
| `tools/build.py` | All the wording. It writes the page, the sitemap and `llms.txt` |
| `tools/share.cjs` | Draws the link preview picture |
| `tools/readme.cjs` | Draws the pictures in this README |

## Run it

```bash
python3 tools/build.py   # after changing the words
python3 tools/serve.py   # preview at http://127.0.0.1:4450
```

<br>

<a href="https://juwitajessica.com/"><img src="docs/love.svg" width="100%" alt="With love, Jessica"></a>
