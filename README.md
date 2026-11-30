# ComicVerse

ComicVerse is a playful, comic-inspired manga website for browsing genres, meeting an eccentric cast of characters, checking episode listings, and reading a five-page comic. The interface uses bold halftone styling, warm paper tones, hand-drawn shapes, stickers, and energetic pop-art typography.

> Manga, mischief and mildly cursed noodles.

## Highlights

- Responsive, mobile-friendly comic-art layout
- Six browsable categories: Action, Adventure, Superhero, Fantasy, Mystery, and Sci-Fi
- Character profiles with bios, quotes, roles, and related comics
- Episode table with genres and ratings
- Six-page in-site visual previews for Naruto and Jujutsu Kaisen, including cover pages
- Interactive five-page comic reader
- Previous/next buttons, page dots, keyboard arrows, and touch swipe support
- Mobile navigation and reduced-motion accessibility support
- Email newsletter form with client-side validation
- Centralized XML content with an embedded fallback for direct file usage

## Featured Story

**Kira Storm: Ramen & Ruin**

One sword, one bowl, and one deeply cursed broth. Kira wanted a quiet dinner, but the universe had other plans.

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- XML
- Inline SVG and dynamically generated comic artwork

There is no framework, package manager, build process, or runtime dependency.

## Project Structure

```text
ComicVerse/
├── index.html   # Page structure and all website sections
├── style.css    # Visual system, layouts, animations, and responsive styles
├── script.js    # XML loading, rendering, reader controls, and interactions
├── comics.xml   # Editable categories, characters, episodes, and comic data
└── README.md
```

## Run the Website

### Recommended: local web server

Use a local server so `comics.xml` can be fetched normally:

```powershell
cd "C:\Users\Shresth Tiwari\ComicVerse"
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

You can stop the server with `Ctrl+C`.

### Directly from the file system

Open `index.html` directly in a browser. `script.js` detects the `file://` protocol and uses the embedded copy of the XML data as a fallback.

## Updating the Content

Edit [comics.xml](./comics.xml) to change the website data.

The XML file contains:

- `<meta>` — site title, issue number, and strapline
- `<categories>` — category cards
- `<characters>` — character profiles
- `<episodes>` — episode table entries
- `<comics>` — comic title, synopsis, tags, and reader pages

Example episode:

```xml
<episode
  number="01"
  title="Ramen of Destiny"
  subtitle="Kira Storm #7"
  rating="9.4"
  genre="Food fight"
  accent="red">
  <description>Kira orders the cursed special. The broth orders her back.</description>
</episode>
```

Supported accent names are `red`, `yellow`, `blue`, `pink`, `sky`, and `green`.

For a data change to appear when the site is served over HTTP, update `comics.xml` and refresh the browser. The project requests the XML with a no-cache setting.

## Reader Controls

When the reader section is visible:

- Use the **Prev** and **Next** buttons
- Click a page number
- Press the **Left** or **Right** arrow key
- Swipe left or right on a touch device

## Accessibility

- Semantic page structure and labeled navigation
- Skip-to-content link
- Keyboard-visible focus styles
- Live regions for page status and form feedback
- Descriptive SVG titles and reader image alternatives
- Responsive mobile navigation
- Reduced-motion support

## Browser Support

ComicVerse works in modern browsers such as Chrome, Edge, Firefox, and Safari.