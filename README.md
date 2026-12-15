# Hao Wang

Hao Wang's academic homepage at Zhengzhou University, in English with a bilingual name. Plain HTML, CSS, and JavaScript with no build step.

## Edit the content

Update `site-data.js`:

- `profile`: name, affiliation, role, portrait, English biography paragraphs, and optional links.
- `researchInterests`: three strings, one per research row, with related topics separated by commas. Narrow screens wrap each row naturally.
- `projects` lists entries on the [Projects page](https://wangh688.github.io/?page=projects). Each entry needs a `title` and may include a `description` and a `url`. An empty list shows “To be updated.”
- The [Contact page](https://wangh688.github.io/?page=contact) uses the same name, affiliation, and public links as the homepage.
- `publications`: publications in the order you want them displayed.
- `news`, `experience`, and `awards`: empty arrays keep the sections visible with a "To be updated." message; adding entries replaces that message. Experience appears immediately below News.

An empty portrait path hides the photo, leaving the banner across the full page. Set `profile.email` and `profile.scholar` to activate the contact icons beside GitHub. An empty `profile.cv` hides the optional CV download link. The CV navigation tab opens the published PDF in a new tab.

The initial HTML also contains the confirmed basic information for visitors without JavaScript. When changing the name, affiliation, or research interests, update those fallback texts and the metadata in `index.html` as well.

## CV page

The CV navigation tab opens [main.pdf](https://wangh688.github.io/cv/main.pdf) directly in a new tab. The previous `/cv/` address redirects to the same PDF.

Maintain the CV in `../CV/Hao_Wang_CV/main.tex` and compile it to `main.pdf` in the same directory. To publish a revision, copy that compiled `main.pdf` to `cv/main.pdf` in this repository, then commit and push the published copy. Do not create separately named CV PDFs. The website copy is for publication, and the LaTeX source stays in the local CV directory.

## Add a publication

Add an object to `publications`. Replace empty strings with accurate information. The title is required; other fields are optional.

```javascript
{
  title: "",
  authors: [
    { name: "Hao Wang", isSelf: true, marker: "" }
  ],
  year: "",
  venue: "",
  status: "",     // e.g. Under Review; leave venue and year empty if unavailable.
  shortVenue: "",
  badges: [],
  image: "",      // e.g. ./assets/papers/paper-name.png
  imageAlt: "",
  url: "",
  links: { pdf: "", code: "", project: "", dataset: "", video: "" },
  highlight: "",
  description: "",
  bibtex: ""      // use a template string for a multiline citation
}
```

The publication layout uses a figure on the left and a black title, authors, venue, year, and resource links on the right, in Times New Roman. Figures retain their full proportions and move above the text on narrow screens. Figures are display-only. Set `imageWidth` and `imageHeight` to the preview dimensions. The author's own name and conference acronym are bold. Author `marker` values show contribution and correspondence symbols, explained by `publicationNote`. Review status appears in bold italic when supplied. Badges appear beside the resource links. Missing links are omitted. Year filtering and search appear when publications span multiple years. BibTeX is available when supplied.

Use relative asset paths starting with `./assets/` to support both a GitHub Pages project path and a future root-domain site.

## Optional sections

```javascript
news: [{ date: "", text: "", url: "" }],
experience: [{ period: "", title: "", organization: "", description: "" }],
awards: [{ title: "", year: "", organization: "" }]
```

## Preview

Open `index.html` directly, or run:

```shell
python -m http.server 4173 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:4173/`. All assets are local. There are no external font, script, or stylesheet dependencies.

## GitHub Pages

In **Settings → Pages → Build and deployment**, choose **Deploy from a branch**, select **main** and **/ (root)**, then save. The included `.nojekyll` file enables plain static publishing.

The homepage is published at [https://wangh688.github.io/](https://wangh688.github.io/). The repository is named `wangh688.github.io` to serve the account-level GitHub Pages site. Check Settings → Pages for deployment status.

## Design references

The white page on a gray background and left portrait are inspired by [Sen Fang's homepage](https://fangsen9000.github.io/). The publication layout draws on [Yi Xiao's homepage](https://xy-boy.github.io/).

The two rotating word rings are inspired by [Devault's Text Ring](https://devault.design/threejs-examples/text-ring). The homepage projects the lettering locally with Canvas. Edit the labels, compact screen variants, and colours in `assets/word-orbit.js`. Both rings play automatically. Hover over a letter to pause both rings and move away to resume. Animation stops while the banner is off screen.

The favicon uses the approved interlocking HW monogram, with pure black letters on a pure white background. The SVG preserves the approved artwork as vector outlines, with tighter margins for visibility in browser tabs. A multi-size `favicon.ico` provides 16, 32, and 48 px versions. Both Home and CV reference the same icon.

Contact icons use [Font Awesome Free](https://fontawesome.com/) for GitHub and the solid envelope, and [Academicons](https://jpswalsh.github.io/academicons/) for the Google Scholar letter-g mark with a mortarboard. They are embedded locally as SVGs. The Google Scholar SVG's vertical font margins are trimmed to align its visible size with the other icons; the glyph outlines are unchanged. Attribution and licenses are in [assets/LICENSE-icons.txt](assets/LICENSE-icons.txt).
