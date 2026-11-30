"use strict";

/* =========================================================
   COMICVERSE
   Data comes from comics.xml. A local copy is embedded so the
   site still works when opened straight from disk (file://).
   ========================================================= */

const FALLBACK_XML = `<?xml version="1.0" encoding="UTF-8"?>
<comicverse>
  <meta>
    <title>ComicVerse</title>
    <issue>42</issue>
    <strapline>Manga, mischief and mildly cursed noodles.</strapline>
  </meta>

  <categories>
    <category id="action" name="Action" art="fist" accent="red" sticker="BAM!">
      <description>Punches, explosions and dramatic hair. Mostly hair.</description>
    </category>
    <category id="adventure" name="Adventure" art="compass" accent="yellow" sticker="YAY!">
      <description>Maps that lie, temples that bite and snacks that save the day.</description>
    </category>
    <category id="superhero" name="Superhero" art="mask" accent="blue" sticker="ZAP!">
      <description>Capes, secret identities and 3am existential crises.</description>
    </category>
    <category id="fantasy" name="Fantasy" art="dragon" accent="pink" sticker="OOH!">
      <description>Dragons with credit scores and swords with strong opinions.</description>
    </category>
    <category id="mystery" name="Mystery" art="magnifier" accent="sky" sticker="HUH?">
      <description>Whodunit? The cat knows. The cat will absolutely not say.</description>
    </category>
    <category id="sci-fi" name="Sci-Fi" art="rocket" accent="green" sticker="BZZ!">
      <description>Space: the final frontier. The Wi-Fi still sucks.</description>
    </category>
  </categories>

  <characters>
    <character id="kira" name="Kira Storm" role="Ramen swordswoman" art="kira" accent="red" file="File 001" tag="Chaotic good">
      <bio>A legendary blade, a bottomless appetite and absolutely no indoor voice. Kira fights evil for the free lunch.</bio>
      <quote>I came for the plot. I stayed for the snacks.</quote>
      <comic>Kira Storm: Ramen &amp; Ruin</comic>
    </character>
    <character id="bolt" name="Bolt Nakamura" role="Speedster / napper" art="bolt" accent="yellow" file="File 002" tag="Fast-ish">
      <bio>The fastest hero in the city, until nap o&apos;clock. Has never once arrived early and blames the concept of time.</bio>
      <quote>I&apos;ll be there in a flash… after this nap.</quote>
      <comic>Bolt: Late Again</comic>
    </character>
    <character id="mochi" name="Mochi" role="Cat detective" art="mochi" accent="blue" file="File 003" tag="Suspicious">
      <bio>Private eye. Public nuisance. Solves every case by sitting on the evidence until somebody confesses.</bio>
      <quote>I have nine lives and zero patience.</quote>
      <comic>Mochi &amp; the Missing Tuna</comic>
    </character>
    <character id="cosmo" name="Captain Cosmo" role="Space himbo" art="cosmo" accent="pink" file="File 004" tag="Certified dad">
      <bio>Galaxy-famous explorer, part-time dad friend. Once saved a planet, then locked his keys inside the spaceship.</bio>
      <quote>To infinity! Wait. I forgot my keys.</quote>
      <comic>Cosmo: Lost in Space</comic>
    </character>
  </characters>

  <episodes>
    <episode number="01" title="Ramen of Destiny" subtitle="Kira Storm #7" rating="9.4" genre="Food fight" accent="red">
      <description>Kira orders the cursed special. The broth orders her back. It gets personal.</description>
    </episode>
    <episode number="02" title="The Fast and the Furriest" subtitle="Bolt #3" rating="9.1" genre="Speedrun" accent="yellow">
      <description>Bolt challenges a pigeon to a footrace and loses his dignity around lap two.</description>
    </episode>
    <episode number="03" title="A Cape Too Far" subtitle="Cosmo #12" rating="8.8" genre="Space opera" accent="blue">
      <description>Captain Cosmo&apos;s cape gets stuck in an airlock. The airlock files a complaint.</description>
    </episode>
    <episode number="04" title="Whiskers &amp; Witnesses" subtitle="Mochi #1" rating="9.7" genre="Cozy noir" accent="sky">
      <description>Mochi interrogates a goldfish. The goldfish lawyers up. Case closed?</description>
    </episode>
    <episode number="05" title="The Moon Ate My Homework" subtitle="Cosmo #13" rating="8.6" genre="Absurd" accent="pink">
      <description>A tiny moon develops a taste for algebra. Honestly, same.</description>
    </episode>
    <episode number="06" title="Final Boss: Monday" subtitle="ComicVerse special" rating="10" genre="Boss rush" accent="red">
      <description>Every hero versus the most terrifying villain of all. It has a 9am meeting.</description>
    </episode>
    <episode number="07" title="Naruto" subtitle="Masashi Kishimoto" rating="9.2" genre="Ninja adventure" accent="yellow" comic="naruto">
      <description>A hopeful ninja grows from outsider to hero while chasing his dream of becoming Hokage.</description>
    </episode>
    <episode number="08" title="Jujutsu Kaisen" subtitle="Gege Akutami" rating="9.3" genre="Dark fantasy" accent="pink" comic="jujutsu-kaisen">
      <description>A student joins a secret world of sorcerers to face cursed spirits and impossible choices.</description>
    </episode>
  </episodes>

  <comics>
    <comic id="kira-storm" issue="7" pages="5" byline="Story &amp; art by your friendly neighbourhood gremlin" accent="red">
      <title>Kira Storm: Ramen &amp; Ruin</title>
      <synopsis>One sword. One bowl. One deeply cursed broth. Kira Storm wanted a quiet dinner. The universe wanted a food fight.</synopsis>
      <tags>
        <tag>Sword girl</tag>
        <tag>Cursed ramen</tag>
        <tag>Questionable choices</tag>
      </tags>
      <pages>
        <page number="1" type="cover" title="Ramen &amp; Ruin" caption="A five-page feast of bad decisions."/>
        <page number="2" type="ramen" title="The Cursed Special" caption="Mochi&apos;s Noodle Shack. Tuesday. 7:42 PM."/>
        <page number="3" type="clash" title="Noodle Chaos" caption="Somewhere between destiny and dinner."/>
        <page number="4" type="stare" title="The Stare-Off" caption="Two warriors. One spoon. Zero emotional maturity."/>
        <page number="5" type="finale" title="Same Time Next Tuesday" caption="The end... for now."/>
    </comic>
    <comic id="naruto" issue="1" pages="6" byline="Story by Masashi Kishimoto · In-site visual preview" accent="yellow" cover="https://covers.openlibrary.org/b/isbn/9781569319000-L.jpg">
        <title>Naruto</title>
        <synopsis>A young ninja-in-training refuses to give up on his dream and the village that once rejected him.</synopsis>
        <tags>
          <tag>Ninja</tag>
          <tag>Adventure</tag>
          <tag>Never give up</tag>
        </tags>
        <pages>
          <page number="1" type="cover-real" title="Naruto Volume 1 Cover" caption="Volume cover artwork."/>
          <page number="2" type="preview" title="The Outsider" caption="A young ninja dreams of earning his village's respect."/>
          <page number="3" type="preview" title="The Promise" caption="Friendship becomes the strength behind the next challenge."/>
          <page number="4" type="preview" title="The Hokage Road" caption="Every brave step moves the dream closer to reality."/>
          <page number="5" type="preview" title="Teamwork" caption="No dream grows alone; allies turn small courage into real strength."/>
          <page number="6" type="preview" title="Next Mission" caption="The journey begins again with a new goal beyond the horizon."/>
        </pages>
    </comic>
    <comic id="jujutsu-kaisen" issue="1" pages="6" byline="Story by Gege Akutami · In-site visual preview" accent="pink" cover="https://covers.openlibrary.org/b/isbn/9781974710027-L.jpg">
        <title>Jujutsu Kaisen</title>
        <synopsis>A student enters a hidden battle against curses after gaining a dangerous power.</synopsis>
        <tags>
          <tag>Curses</tag>
          <tag>Sorcerers</tag>
          <tag>Dark fantasy</tag>
        </tags>
        <pages>
          <page number="1" type="cover-real" title="Jujutsu Kaisen Volume 1 Cover" caption="Volume cover artwork."/>
          <page number="2" type="preview" title="A Dangerous Meeting" caption="An ordinary student enters the hidden world of curses."/>
          <page number="3" type="preview" title="The Training" caption="Strength begins with focus, courage and a new responsibility."/>
          <page number="4" type="preview" title="The Next Mission" caption="A promise becomes the reason to keep fighting."/>
          <page number="5" type="preview" title="Cursed Energy" caption="Focus turns fear into a weapon against the darkness."/>
          <page number="6" type="preview" title="No Retreat" caption="Every choice leaves its mark on the road ahead."/>
        </pages>
      </pages>
    </comic>
  </comics>
</comicverse>`;

const ACCENTS = {
  red: "#ff3b30",
  yellow: "#ffd43b",
  blue: "#2d6cff",
  pink: "#ff7eb6",
  sky: "#37c9dc",
  green: "#45d18c"
};

const INK = "#141414";
const CREAM = "#f8f1de";
const WHITE = "#fffaf0";
const RED = ACCENTS.red;
const YELLOW = ACCENTS.yellow;
const BLUE = ACCENTS.blue;

const DISPLAY_FONT = "Impact, Arial Black, sans-serif";
const BODY_FONT = "Trebuchet MS, sans-serif";
const MONO_FONT = "Courier New, monospace";

const hasDom = typeof window !== "undefined" && typeof document !== "undefined";
let toastTimer = 0;

/* =========================================================
   SMALL UTILITIES
   ========================================================= */

function accentFor(name) {
  return ACCENTS[name] || RED;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeXml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapText(text, maxChars) {
  const words = String(text).trim().split(/\s+/);
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const next = line ? `${line} ${word}` : word;
    if (next.length > maxChars && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  });

  if (line) lines.push(line);
  return lines;
}

function padNumber(number) {
  return String(number).padStart(2, "0");
}

function showToast(message) {
  if (!hasDom) return;
  const toast = document.querySelector("#toast");
  if (!toast) return;

  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3800);
}

/* =========================================================
   XML LOADING
   ========================================================= */

function parseComicverse(xmlText) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(xmlText, "application/xml");

  if (doc.querySelector("parsererror")) {
    throw new Error("ComicVerse XML could not be parsed.");
  }

  const textOf = (node, selector) => node.querySelector(selector)?.textContent.trim() || "";

  const categories = Array.from(doc.querySelectorAll("categories > category")).map((node) => ({
    id: node.getAttribute("id") || "",
    name: node.getAttribute("name") || "Mystery genre",
    art: node.getAttribute("art") || "fist",
    accent: node.getAttribute("accent") || "red",
    sticker: node.getAttribute("sticker") || "POW!",
    description: textOf(node, "description")
  }));

  const characters = Array.from(doc.querySelectorAll("characters > character")).map((node) => ({
    id: node.getAttribute("id") || "",
    name: node.getAttribute("name") || "Unnamed legend",
    role: node.getAttribute("role") || "",
    art: node.getAttribute("art") || "kira",
    accent: node.getAttribute("accent") || "red",
    file: node.getAttribute("file") || "File ???",
    tag: node.getAttribute("tag") || "Chaotic",
    bio: textOf(node, "bio"),
    quote: textOf(node, "quote"),
    comic: textOf(node, "comic")
  }));

  const episodes = Array.from(doc.querySelectorAll("episodes > episode")).map((node) => ({
    number: node.getAttribute("number") || "00",
    title: node.getAttribute("title") || "Untitled chaos",
    subtitle: node.getAttribute("subtitle") || "",
    rating: node.getAttribute("rating") || "?",
    genre: node.getAttribute("genre") || "Comic",
    accent: node.getAttribute("accent") || "red",
    comic: node.getAttribute("comic") || "",
    description: textOf(node, "description")
  }));

  const comicNodes = Array.from(doc.querySelectorAll("comics > comic"));
  const comics = comicNodes.map((comicNode) => ({
    id: comicNode.getAttribute("id") || "comic",
    issue: comicNode.getAttribute("issue") || "1",
    pages: comicNode.getAttribute("pages") || "1",
    byline: comicNode.getAttribute("byline") || "",
    accent: comicNode.getAttribute("accent") || "red",
    cover: comicNode.getAttribute("cover") || "",
    title: textOf(comicNode, "title"),
    synopsis: textOf(comicNode, "synopsis"),
    tags: Array.from(comicNode.querySelectorAll("tags > tag")).map((tag) => tag.textContent.trim()),
    pageList: Array.from(comicNode.querySelectorAll("pages > page")).map((page) => ({
      number: page.getAttribute("number") || "1",
      type: page.getAttribute("type") || "cover",
      title: page.getAttribute("title") || "Untitled",
      caption: page.getAttribute("caption") || ""
    }))
  }));
  const comicNode = comicNodes[0];
  let comic = null;

  if (comicNode) {
    comic = comics[0];
  }

  return {
    meta: {
      title: textOf(doc.documentElement, "meta > title") || "ComicVerse",
      issue: textOf(doc.documentElement, "meta > issue") || "42",
      strapline: textOf(doc.documentElement, "meta > strapline") || ""
    },
    categories,
    characters,
    episodes,
    comic,
    comics
  };
}

async function loadComicverse() {
  if (window.location.protocol === "file:") {
    return parseComicverse(FALLBACK_XML);
  }
  try {
    const response = await fetch("comics.xml", { cache: "no-store" });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const xml = await response.text();
    if (!xml.includes("<comicverse")) throw new Error("That is not ComicVerse XML.");
    return parseComicverse(xml);
  } catch (error) {
    console.info("ComicVerse is using the embedded XML copy.", error);
    return parseComicverse(FALLBACK_XML);
  }
}

/* =========================================================
   RENDERERS
   ========================================================= */

function renderCategories(data) {
  const grid = document.querySelector("#categoryGrid");
  if (!grid) return;

  if (!data.categories.length) {
    grid.innerHTML = '<p class="loading-note">The genres ran away. Please refresh.</p>';
    return;
  }

  grid.innerHTML = data.categories.map((category, index) => {
    const accent = accentFor(category.accent);
    return `
      <article class="category-card" style="--accent:${accent}">
        <span class="card-sticker" aria-hidden="true">${escapeHtml(category.sticker)}</span>
        <div class="category-art" aria-hidden="true">
          ${categoryArt(category.art, accent, category.id)}
          <span class="category-index">${padNumber(index + 1)}</span>
        </div>
        <div class="category-body">
          <h3>${escapeHtml(category.name)}</h3>
          <p>${escapeHtml(category.description)}</p>
          <a class="category-link" href="#reader" data-category="${escapeHtml(category.name)}">
            Enter the chaos <span aria-hidden="true">→</span>
          </a>
        </div>
      </article>`;
  }).join("");

  grid.addEventListener("click", (event) => {
    const link = event.target.closest(".category-link");
    if (!link) return;
    showToast(`${link.dataset.category} unlocked! The reader is waiting below.`);
  }, { once: false });
}

function renderCharacters(data) {
  const grid = document.querySelector("#characterGrid");
  if (!grid) return;

  if (!data.characters.length) {
    grid.innerHTML = '<p class="loading-note loading-note--light">The heroes called in sick.</p>';
    return;
  }

  grid.innerHTML = data.characters.map((character) => {
    const accent = accentFor(character.accent);
    return `
      <article class="character-card" style="--accent:${accent}">
        <div class="character-art" aria-hidden="true">
          ${characterArt(character.art, accent, character.id)}
          <span class="file-tab">${escapeHtml(character.file)}</span>
          <span class="char-tag">${escapeHtml(character.tag)}</span>
        </div>
        <div class="character-info">
          <h3>${escapeHtml(character.name)}</h3>
          <p class="character-role">${escapeHtml(character.role)}</p>
          <p class="character-bio">${escapeHtml(character.bio)}</p>
          <blockquote class="character-quote">“${escapeHtml(character.quote)}”</blockquote>
          <p class="character-comic"><span>Related comic</span>${escapeHtml(character.comic)}</p>
        </div>
      </article>`;
  }).join("");
}

function renderEpisodes(data) {
  const body = document.querySelector("#episodeRows");
  if (!body) return;

  if (!data.episodes.length) {
    body.innerHTML = '<tr><td colspan="5" class="loading-note">Monday ate the episodes. Again.</td></tr>';
    return;
  }

  body.innerHTML = data.episodes.map((episode) => {
    const accent = accentFor(episode.accent);
    const title = episode.comic
      ? `<button class="episode-title episode-title--link" type="button" data-comic="${escapeHtml(episode.comic)}">${escapeHtml(episode.title)} <span aria-hidden="true">↗</span></button>`
      : `<h3 class="episode-title">${escapeHtml(episode.title)}</h3>`;
    return `
      <tr style="--accent:${accent}">
        <td><span class="ep-badge">${escapeHtml(episode.number)}</span></td>
        <td>
          ${title}
          <span class="episode-subtitle">${escapeHtml(episode.subtitle)}</span>
        </td>
        <td><p class="episode-desc">${escapeHtml(episode.description)}</p></td>
        <td><span class="genre-chip">${escapeHtml(episode.genre)}</span></td>
        <td><span class="score-chip"><span aria-hidden="true">★</span>${escapeHtml(episode.rating)}</span></td>
      </tr>`;
  }).join("");

  body.addEventListener("click", (event) => {
    const button = event.target.closest("[data-comic]");
    if (!button) return;
    if (typeof readerState.loadComic !== "function") return;

    const selected = data.comics.find((comic) => comic.id === button.dataset.comic);
    if (!selected) return;

    readerState.loadComic(selected);
    document.querySelector("#reader")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

/* =========================================================
   SVG ART HELPERS
   ========================================================= */

function burstPoints(cx, cy, spikes, outer, inner, rotation = -Math.PI / 2) {
  const points = [];
  for (let i = 0; i < spikes * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = rotation + (i * Math.PI) / spikes;
    points.push(`${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`);
  }
  return points.join(" ");
}

function starBurst(cx, cy, spikes, outer, inner, fill, stroke = INK, rotation = -Math.PI / 2, strokeWidth = 4) {
  return `<polygon points="${burstPoints(cx, cy, spikes, outer, inner, rotation)}" fill="${fill}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`;
}

function radialSpeed(cx, cy, count, inner, outer, color = INK, opacity = 0.25) {
  let lines = "";
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2;
    const x1 = cx + Math.cos(angle) * inner;
    const y1 = cy + Math.sin(angle) * inner;
    const x2 = cx + Math.cos(angle) * outer;
    const y2 = cy + Math.sin(angle) * outer;
    lines += `<path d="M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}"/>`;
  }
  return `<g stroke="${color}" stroke-width="2.4" opacity="${opacity}" stroke-linecap="round">${lines}</g>`;
}

function artDefs(id) {
  return `<defs>
    <pattern id="dots-${id}" width="11" height="11" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.45" fill="${INK}" opacity=".28"/>
    </pattern>
  </defs>`;
}

function wrapSvg(viewBox, content, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" aria-hidden="true" focusable="false" role="img">
    <title>${escapeXml(label)}</title>
    ${content}
  </svg>`;
}

/* =========================================================
   CATEGORY ART
   ========================================================= */

function categoryArt(art, accent, key) {
  const id = `cat-${String(key || art).replace(/[^a-z0-9-]/gi, "")}`;
  const base = `<rect width="340" height="205" fill="${CREAM}"/>
    <rect width="340" height="205" fill="url(#dots-${id})"/>
    <circle cx="294" cy="30" r="57" fill="${accent}" opacity=".32"/>
    <circle cx="46" cy="190" r="44" fill="${accent}" opacity=".2"/>`;

  let content = "";

  if (art === "compass") {
    content = `
      ${base}
      <path d="M22 164c50-42 87-25 119-53 28-25 27-55 61-61 31-6 57 10 75 5" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="7 8" stroke-linecap="round"/>
      <circle cx="169" cy="101" r="78" fill="${accent}" opacity=".18"/>
      <circle cx="169" cy="101" r="69" fill="${WHITE}" stroke="${INK}" stroke-width="7"/>
      <circle cx="169" cy="101" r="56" fill="url(#dots-${id})" stroke="${INK}" stroke-width="3"/>
      <path d="M169 42l16 43 43 16-43 16-16 43-16-43-43-16 43-16z" fill="${accent}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M169 73l8 28 28 8-28 8-8 28-8-28-28-8 28-8z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      <circle cx="169" cy="101" r="8" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
      <text x="169" y="32" text-anchor="middle" font-family="${MONO_FONT}" font-size="13" font-weight="bold" fill="${INK}">N</text>
      <text x="252" y="106" text-anchor="middle" font-family="${MONO_FONT}" font-size="13" font-weight="bold" fill="${INK}">E</text>
      <text x="169" y="196" text-anchor="middle" font-family="${MONO_FONT}" font-size="13" font-weight="bold" fill="${INK}">S</text>
      <text x="86" y="106" text-anchor="middle" font-family="${MONO_FONT}" font-size="13" font-weight="bold" fill="${INK}">W</text>
      <path d="M281 154l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="${INK}"/>
      <text x="32" y="36" font-family="${DISPLAY_FONT}" font-size="20" fill="${INK}" transform="rotate(-7 32 36)">ADVENTURE!</text>`;
  } else if (art === "mask") {
    content = `
      ${base}
      ${radialSpeed(170, 104, 14, 80, 155, INK, 0.16)}
      <path d="M94 76c22-28 53-35 76-13 23-22 54-15 76 13l-9 89-62 46-5-2-5 2-62-46z" fill="${accent}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M112 67c-18 4-28 24-22 39l36 32 33-26-4-35c-15-15-29-15-43-10z" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
      <path d="M228 67c18 4 28 24 22 39l-36 32-33-26 4-35c15-15 29-15 43-10z" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
      <path d="M105 86c13-11 31-10 41 3-13 12-31 11-41-3z" fill="${INK}"/>
      <path d="M235 86c-13-11-31-10-41 3 13 12 31 11 41-3z" fill="${INK}"/>
      <circle cx="125" cy="89" r="3.5" fill="${WHITE}"/>
      <circle cx="215" cy="89" r="3.5" fill="${WHITE}"/>
      <path d="M170 26l9 19 21-8-8 21 19 8-20 7 8 19-21-8-8 21-8-21-21 8 8-19-20-7 19-8-8-21 21 8z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
      <path d="M278 142l-12 31 14-8 5 20 18-43-16 8z" fill="${YELLOW}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <text x="48" y="38" font-family="${DISPLAY_FONT}" font-size="22" fill="${INK}" transform="rotate(-6 48 38)">ZAP!</text>`;
  } else if (art === "dragon") {
    content = `
      ${base}
      <path d="M42 166c45-31 74-21 106-50 29-27 30-67 71-78 29-8 56 2 72 21l24 10-19 19c0 26-12 47-36 58l-17 31-27-24-34 7-15 25z" fill="${accent}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
      <path d="M127 72l-8-43 34 25 24-34 8 42 37-13-14 39z" fill="${WHITE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M182 78c12-8 25-4 28 8 2 12-8 21-21 18" fill="${WHITE}" stroke="${INK}" stroke-width="4"/>
      <circle cx="198" cy="86" r="6" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
      <path d="M245 93l-18 13 20 3M239 113l-18 8 15 7M225 135l-13 11 14 3M183 142l-5 20 17-9" fill="${WHITE}" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>
      <path d="M70 148c17-4 31 2 42 14M52 143c10-14 24-17 39-12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M90 58c-16-14-7-33 10-28 12 4 22-3 30 12M111 42c-4-17 9-27 23-19" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
      <path d="M43 170h54v18H43zM224 169h65v19h-65z" fill="${INK}"/>
      <text x="248" y="184" font-family="${DISPLAY_FONT}" font-size="18" fill="${YELLOW}" transform="rotate(-2 248 184)">DRAGON!</text>`;
  } else if (art === "magnifier") {
    content = `
      ${base}
      ${radialSpeed(160, 94, 14, 65, 145, INK, 0.12)}
      <g transform="rotate(38 176 108)">
        <rect x="166" y="101" width="25" height="91" rx="8" fill="${INK}"/>
        <rect x="169" y="101" width="19" height="84" rx="6" fill="${accent}" opacity=".55"/>
      </g>
      <circle cx="158" cy="97" r="73" fill="${INK}"/>
      <circle cx="158" cy="97" r="64" fill="${WHITE}" stroke="${INK}" stroke-width="4"/>
      <circle cx="158" cy="97" r="56" fill="url(#dots-${id})"/>
      <path d="M108 88l14-22 16 15 12-22 18 24 17-15 5 38c-41 31-91 28-118 4z" fill="${INK}"/>
      <path d="M125 89c6-10 17-10 23 0-6 10-17 10-23 0zM171 89c6-10 17-10 23 0-6 10-17 10-23 0z" fill="${YELLOW}" stroke="${INK}" stroke-width="2"/>
      <path d="M156 107l-5 5 7 7 8-6z" fill="${RED}"/>
      <path d="M91 153l-18 13M85 165l-20 9M224 62l17-13M232 76l20-8" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>
      <text x="250" y="38" font-family="${DISPLAY_FONT}" font-size="27" fill="${INK}" transform="rotate(9 250 38)">HUH?</text>
      <text x="26" y="186" font-family="${MONO_FONT}" font-size="11" font-weight="bold" fill="${INK}">PAW PRINT FOUND</text>`;
  } else if (art === "rocket") {
    content = `
      ${base}
      <circle cx="63" cy="51" r="25" fill="${accent}" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="63" cy="51" rx="44" ry="10" fill="none" stroke="${INK}" stroke-width="3" transform="rotate(-18 63 51)"/>
      <g fill="${INK}">
        <path d="M283 52l4 9 10 1-8 7 2 10-9-5-9 5 2-10-8-7 10-1z"/>
        <path d="M260 89l2 5 6 1-5 4 2 6-5-3-5 3 1-6-4-4 6-1z"/>
        <circle cx="47" cy="154" r="2.5"/><circle cx="311" cy="166" r="2.5"/>
      </g>
      <path d="M260 36c-11 10-12 26-3 37" fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="5 6"/>
      <g transform="translate(170 103) rotate(9)">
        <path d="M0-72c25 20 37 54 33 97l-33 24-33-24c-4-43 8-77 33-97z" fill="${WHITE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M0-72c15 12 26 31 30 54H-30c4-23 15-42 30-54z" fill="${accent}" stroke="${INK}" stroke-width="4"/>
        <circle cx="0" cy="4" r="19" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>
        <circle cx="-6" cy="-3" r="6" fill="${WHITE}" opacity=".85"/>
        <path d="M-31 18l-34 45 34-8zM31 18l34 45-34-8z" fill="${accent}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
        <path d="M-18 44l8 38 10-11 10 11 8-38z" fill="${YELLOW}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
        <path d="M-20 55l20 40 20-40z" fill="${RED}" stroke="${INK}" stroke-width="3"/>
      </g>
      <text x="24" y="181" font-family="${DISPLAY_FONT}" font-size="22" fill="${INK}" transform="rotate(-3 24 181)">TO SPACE!</text>`;
  } else {
    content = `
      ${base}
      ${radialSpeed(170, 103, 18, 48, 180, INK, 0.2)}
      ${starBurst(170, 99, 13, 103, 72, accent, INK, -Math.PI / 2, 5)}
      <g transform="translate(170 99) rotate(-8)">
        <path d="M-53 42l-17 92h140l-17-92z" fill="${INK}"/>
        <rect x="-56" y="27" width="112" height="28" rx="3" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
        <path d="M-50 24c-2-43 12-64 28-64l4 50 8-55c16-2 28 18 29 61l8-55c15-1 24 20 25 61l9-51c14 5 19 27 17 55z" fill="${WHITE}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
        <path d="M-47 5h94" stroke="${INK}" stroke-width="3" opacity=".25"/>
        <path d="M-51 25c-18-2-29 9-27 23 2 13 14 23 28 21" fill="${WHITE}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
        <path d="M-34-19v40M-9-36v57M16-36v57M41-19v40" stroke="${INK}" stroke-width="3" opacity=".45"/>
        <path d="M-20 44v19M0 44v19M20 44v19" stroke="${WHITE}" stroke-width="3" opacity=".5"/>
      </g>
      <path d="M46 36l17-10-6 19 16 7-19 4-6 18-6-18-19-4 16-7-6-19z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
      <text x="34" y="181" font-family="${DISPLAY_FONT}" font-size="25" fill="${INK}" transform="rotate(-6 34 181)">BAM!</text>`;
  }

  return wrapSvg("0 0 340 205", `${artDefs(id)}${content}`, `${art} comic category illustration`);
}

/* =========================================================
   CHARACTER FIGURES
   ========================================================= */

function kiraFigure(accent = RED, mood = "smirk") {
  const mouth = mood === "shout"
    ? `<path d="M-25 29c14-10 38-8 50 2-9 26-41 29-50-2z" fill="${INK}" stroke="${INK}" stroke-width="4"/>
       <path d="M-10 40h25l-5 10z" fill="${accent}"/>`
    : mood === "slurp"
      ? `<path d="M-23 30c10 19 37 19 47-1-15 5-31 5-47 1z" fill="${accent}" stroke="${INK}" stroke-width="4"/>
         <path d="M-15 34c11 8 24 8 34 0" fill="none" stroke="${WHITE}" stroke-width="2.5"/>`
      : `<path d="M-23 30c12 12 36 11 47-1" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`;

  return `<g>
    <path d="M-167 63l-33-65 76 31 16-77 53 56 49-67 24 79 74-34-35 77z" fill="${INK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
    <path d="M-124-26c-47-87 18-187 108-164 18-68 125-54 140 30 55 8 65 86 22 125 40 51 2 123-54 130 8 49-50 66-78 36l-41 11c-55 18-108-23-87-69-46-22-39-81-10-99z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>
    <path d="M-151 272l21-121c17-29 56-45 130-45s113 16 130 45l21 121z" fill="${WHITE}" stroke="${INK}" stroke-width="7"/>
    <path d="M-151 272l21-121c6-11 15-20 26-27l37 43-18 105z" fill="${INK}"/>
    <path d="M151 272l-21-121c-6-11-15-20-26-27L67 167l18 105z" fill="${INK}"/>
    <path d="M-33 55h66v62h-66z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
    <path d="M-70-104c-2-70 142-70 140 0l-8 120c-9 71-115 71-124 0z" fill="${WHITE}" stroke="${INK}" stroke-width="7"/>
    <path d="M-70-101c6-62 61-79 94-61 27-20 61 3 52 59-8-24-24-34-40-16-12-27-43-28-57-1-18-21-40-5-49 19z" fill="${INK}" stroke="${INK}" stroke-width="6"/>
    <path d="M-71-109l-16 91-29-69zM71-109l16 91 29-69z" fill="${INK}" stroke="${INK}" stroke-width="5"/>
    <path d="M64-99l18-23 8 34z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
    <path d="M-54-18c15-16 38-15 52 2M14-17c15-16 38-15 52 3" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="-28" cy="2" rx="11" ry="16" fill="${INK}"/>
    <ellipse cx="35" cy="2" rx="11" ry="16" fill="${INK}"/>
    <circle cx="-24" cy="-4" r="4" fill="${WHITE}"/>
    <circle cx="39" cy="-4" r="4" fill="${WHITE}"/>
    <path d="M4 17c4 4 11 4 15 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    ${mouth}
    <path d="M-53 12l-14 4M50 12l14 4" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-91 76c48-31 135-31 182 0l13 38c-58 27-150 27-208 0z" fill="${accent}" stroke="${INK}" stroke-width="7"/>
    <path d="M-66 89l-14 96M66 89l14 96" stroke="${INK}" stroke-width="3.5"/>
    <path d="M-43 119l43 41 43-41 39 17-31 50 27 85-78 16-14-63-14 63-78-16 27-85-31-50z" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
    <path d="M-53 233l18 38h70l18-38" fill="none" stroke="${INK}" stroke-width="4"/>
  </g>`;
}

function mochiFigure(accent = BLUE, hat = true) {
  return `<g>
    <path d="M56 73c55-30 58 42 17 48-20 3-37-4-48-11" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>
    <path d="M-90 139c0-42 37-67 90-67s90 25 90 67v65c0 38-35 61-90 61s-90-23-90-61z" fill="${INK}" stroke="${INK}" stroke-width="5"/>
    <path d="M-94 18l-15-55 49 22 26-55 25 55 49-22-14 55c25 17 35 42 24 62-19 35-75 48-124 31-46-16-63-51-41-84z" fill="${INK}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M-68-5c8-20 28-27 44-12M27-5c8-20 28-27 44-12" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round" opacity=".8"/>
    <path d="M-57 47c8-15 25-15 33 0-8 16-25 16-33 0zM24 47c8-15 25-15 33 0-8 16-25 16-33 0z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
    <path d="M-45 49c4-7 12-7 16 0-4 7-12 7-16 0zM36 49c4-7 12-7 16 0-4 7-12 7-16 0z" fill="${INK}"/>
    <path d="M-5 61l-5 5 8 8 9-7z" fill="${accent}"/>
    <path d="M-32 76c-15-2-25 4-35 12M-32 84c-16 1-24 8-32 17M37 76c15-2 25 4 35 12M37 84c16 1 24 8 32 17" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
    ${hat ? `
      <path d="M-103-22c31-27 165-27 198 0l-8 19c-48 15-137 15-183 0z" fill="${INK}" stroke="${INK}" stroke-width="4"/>
      <path d="M-63-91c21-26 77-26 100 0l18 72c-41 13-95 13-136 0z" fill="${INK}" stroke="${INK}" stroke-width="5"/>
      <path d="M-66-39c39 12 96 12 134 0" stroke="${accent}" stroke-width="6"/>` : ""}
    <path d="M-59 146l5 29M59 146l-5 29" stroke="${WHITE}" stroke-width="3" stroke-linecap="round"/>
  </g>`;
}

/* =========================================================
   CHARACTER PORTRAITS
   ========================================================= */

function portraitShell(id, accent, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 300" aria-hidden="true" focusable="false">
    <defs>
      <pattern id="portrait-dots-${id}" width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="2" r="1.35" fill="${INK}" opacity=".27"/>
      </pattern>
    </defs>
    <rect width="340" height="300" fill="${WHITE}"/>
    <circle cx="257" cy="57" r="78" fill="${accent}" opacity=".34"/>
    <circle cx="42" cy="272" r="72" fill="${accent}" opacity=".17"/>
    <rect width="340" height="300" fill="url(#portrait-dots-${id})"/>
    ${radialSpeed(170, 148, 18, 76, 190, INK, 0.12)}
    ${content}
  </svg>`;
}

function characterArt(art, accent, id) {
  if (art === "bolt") {
    const content = `
      <g transform="translate(170 150)">
        <path d="M-107 174l20-99c19-23 48-34 87-34s68 11 87 34l20 99z" fill="${accent}" stroke="${INK}" stroke-width="6"/>
        <path d="M-77 52l18 43 59 45 59-45 18-43 18 15-17 95h-156l-17-95z" fill="${INK}"/>
        <path d="M-23 24h47v45h-47z" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
        <path d="M-59-28c-1-66 118-66 117 0l-8 58c-9 48-92 48-101 0z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
        <path d="M-61-39c-18-23 1-55 29-54-10-35 33-50 54-27 4-25 44-27 50 3 29-9 50 18 34 43 23 13 16 42-8 48l-4-25c-19-8-33 2-38 20-18-18-39-10-48 8-17-16-36-10-43 8-12-11-22-15-26-24z" fill="${INK}" stroke="${INK}" stroke-width="5"/>
        <path d="M-38-50l-22 31 34-4zM-1-69l-15 46 31-9zM44-64l-13 45 28-16z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
        <path d="M-57-32h114l-10 39h-94z" fill="${INK}"/>
        <circle cx="-24" cy="-13" r="19" fill="${accent}" stroke="${INK}" stroke-width="4"/>
        <circle cx="24" cy="-13" r="19" fill="${accent}" stroke="${INK}" stroke-width="4"/>
        <path d="M-5-17h10" stroke="${INK}" stroke-width="5"/>
        <circle cx="-28" cy="-18" r="5" fill="${WHITE}"/>
        <circle cx="20" cy="-18" r="5" fill="${WHITE}"/>
        <path d="M-22 24c13 13 36 13 49-1" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-8 33h23l-4 8z" fill="${accent}" opacity=".7"/>
        <path d="M-54-8l-12-3M54-8l12-3" stroke="${accent}" stroke-width="4" stroke-linecap="round"/>
        <path d="M66 79l-22 50 27-10 10 39 32-76-26 12z" fill="${YELLOW}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <path d="M20 214c36-22 61-15 79-3M18 230c38-22 72-14 96 1M241 232c21-18 53-20 73-10" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".45"/>
      <text x="22" y="40" font-family="${DISPLAY_FONT}" font-size="25" fill="${INK}" transform="rotate(-7 22 40)">ZOOM!</text>`;
    return portraitShell(id, accent, content);
  }

  if (art === "mochi") {
    const content = `
      <g transform="translate(161 167) scale(.82)">
        ${mochiFigure(accent, true)}
        <g transform="translate(116 82) rotate(24)">
          <circle cx="0" cy="0" r="43" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
          <circle cx="0" cy="0" r="33" fill="url(#portrait-dots-${id})" stroke="${INK}" stroke-width="3"/>
          <circle cx="0" cy="0" r="31" fill="${accent}" opacity=".18"/>
          <rect x="-7" y="37" width="14" height="62" rx="6" fill="${INK}"/>
          <rect x="-4" y="39" width="8" height="53" rx="4" fill="${accent}"/>
        </g>
      </g>
      <path d="M27 56c8-11 21-11 29 0-8 11-21 11-29 0zM47 34c8-11 21-11 29 0-8 11-21 11-29 0z" fill="${INK}"/>
      <path d="M278 247c8-11 21-11 29 0-8 11-21 11-29 0z" fill="${INK}"/>
      <text x="265" y="39" font-family="${DISPLAY_FONT}" font-size="31" fill="${INK}" transform="rotate(10 265 39)">MRRP?</text>`;
    return portraitShell(id, accent, content);
  }

  if (art === "cosmo") {
    const content = `
      <g transform="translate(170 150)">
        <path d="M-78 116c-45 16-76 49-91 88l500-30c-24-39-61-62-108-67z" fill="${accent}" stroke="${INK}" stroke-width="6" opacity=".9" transform="translate(-170 -80)"/>
        <path d="M-112 164l27-80c26-29 66-42 85-42s59 13 85 42l27 80z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
        <path d="M-55 57h110v31H-55z" fill="${accent}" stroke="${INK}" stroke-width="4"/>
        <circle cx="0" cy="-3" r="104" fill="${WHITE}" stroke="${INK}" stroke-width="8"/>
        <circle cx="0" cy="-3" r="91" fill="#eef4ff" stroke="${INK}" stroke-width="3"/>
        <path d="M-77 7c0-51 34-83 77-83s77 32 77 83c0 37-27 59-77 59s-77-22-77-59z" fill="#f4d3b0" stroke="${INK}" stroke-width="3"/>
        <path d="M-61-14c-3-42 33-64 74-57 24-17 64 1 58 31 19 16 12 46-12 53l-5-30c-17-15-34-8-44 8-20-24-50-17-63 5-5 3-7 6-8 10z" fill="${INK}"/>
        <ellipse cx="-28" cy="3" rx="9" ry="12" fill="${INK}"/>
        <ellipse cx="29" cy="3" rx="9" ry="12" fill="${INK}"/>
        <circle cx="-25" cy="-1" r="3" fill="${WHITE}"/>
        <circle cx="32" cy="-1" r="3" fill="${WHITE}"/>
        <path d="M-8 20c4 4 12 4 16 0" fill="none" stroke="${INK}" stroke-width="3"/>
        <path d="M-24 33c14 13 37 12 49-1" fill="${WHITE}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
        <path d="M-7 39h18l-3 7z" fill="${accent}"/>
        <path d="M-84-63c-12 17-17 41-12 61M85-60c12 16 16 39 10 58" fill="none" stroke="${WHITE}" stroke-width="9" stroke-linecap="round" opacity=".8"/>
        <path d="M-30-97l8-24 13 24" fill="${accent}" stroke="${INK}" stroke-width="4"/>
        <circle cx="0" cy="-123" r="7" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>
        <circle cx="-66" cy="-40" r="3" fill="${accent}"/>
        <circle cx="71" cy="12" r="3" fill="${accent}"/>
      </g>
      <path d="M269 62l6 12 13 2-10 9 3 13-12-7-12 7 3-13-10-9 13-2z" fill="${YELLOW}" stroke="${INK}" stroke-width="2.5"/>
      <text x="23" y="38" font-family="${DISPLAY_FONT}" font-size="24" fill="${INK}" transform="rotate(-7 23 38)">HELLO!</text>`;
    return portraitShell(id, accent, content);
  }

  const content = `
    <g transform="translate(170 196) scale(.83)">
      ${kiraFigure(accent, "smirk")}
    </g>
    <g transform="rotate(15 285 155)">
      <rect x="276" y="14" width="17" height="230" rx="3" fill="${WHITE}" stroke="${INK}" stroke-width="4"/>
      <path d="M284 14l4-25 4 25z" fill="${WHITE}" stroke="${INK}" stroke-width="3"/>
      <rect x="263" y="241" width="45" height="11" fill="${INK}"/>
      <rect x="277" y="252" width="15" height="42" fill="${accent}" stroke="${INK}" stroke-width="3"/>
    </g>
    <path d="M28 50l7 16 17 2-13 11 4 17-15-9-15 9 4-17-13-11 17-2z" fill="${YELLOW}" stroke="${INK}" stroke-width="2.5"/>
    <path d="M286 241l5 12 13 2-10 9 3 13-12-7-12 7 3-13-9-9 13-2z" fill="${accent}" stroke="${INK}" stroke-width="2"/>`;
  return portraitShell(id, accent, content);
}

/* =========================================================
   COMIC PAGE TOOLS
   ========================================================= */

function pageDefs() {
  return `<defs>
    <pattern id="page-dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.45" fill="${INK}" opacity=".25"/>
    </pattern>
    <pattern id="page-dots-red" width="11" height="11" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.6" fill="${RED}" opacity=".45"/>
    </pattern>
    <pattern id="page-dots-blue" width="11" height="11" patternUnits="userSpaceOnUse">
      <circle cx="2.5" cy="2.5" r="1.6" fill="${BLUE}" opacity=".35"/>
    </pattern>
    <pattern id="page-lines" width="22" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
      <rect width="22" height="22" fill="none"/>
      <path d="M0 0v22" stroke="${INK}" stroke-width="2" opacity=".2"/>
    </pattern>
  </defs>`;
}

function pageFooter(number, total) {
  return `<g transform="translate(400 1078)">
    <rect x="-104" y="-13" width="208" height="26" rx="13" fill="${INK}"/>
    <text x="0" y="4" text-anchor="middle" font-family="${MONO_FONT}" font-size="11" font-weight="bold" letter-spacing="3" fill="${CREAM}">PAGE ${padNumber(number)} OF ${padNumber(total)}</text>
  </g>`;
}

function pageShell(content, number, total) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 1120" width="800" height="1120">
    ${pageDefs()}
    <rect width="800" height="1120" fill="${CREAM}"/>
    <rect width="800" height="1120" fill="url(#page-dots)" opacity=".46"/>
    ${content}
    <rect x="11" y="11" width="778" height="1098" fill="none" stroke="${INK}" stroke-width="9"/>
    ${pageFooter(number, total)}
  </svg>`;
}

function panel(x, y, width, height, content, clipId, background = WHITE) {
  return `<defs>
      <clipPath id="${clipId}">
        <rect x="${x}" y="${y}" width="${width}" height="${height}"/>
      </clipPath>
    </defs>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="${background}"/>
    <g clip-path="url(#${clipId})">${content}</g>
    <rect x="${x}" y="${y}" width="${width}" height="${height}" fill="none" stroke="${INK}" stroke-width="6"/>`;
}

function captionBox(x, y, width, text, accent = YELLOW, rotate = 0) {
  const chars = Math.max(14, Math.floor((width - 24) / 8.4));
  const lines = wrapText(text, chars);
  const height = 20 + lines.length * 20;
  const body = lines.map((line, index) =>
    `<text x="12" y="${22 + index * 19}" font-family="${MONO_FONT}" font-size="14" font-weight="bold" fill="${INK}">${escapeXml(line)}</text>`
  ).join("");

  return `<g transform="translate(${x} ${y}) rotate(${rotate})">
    <rect x="4" y="4" width="${width}" height="${height}" fill="${INK}"/>
    <rect width="${width}" height="${height}" fill="${accent}" stroke="${INK}" stroke-width="3.5"/>
    ${body}
  </g>`;
}

function dialogue(x, y, width, text, options = {}) {
  const fontSize = options.fontSize || 18;
  const accent = options.accent || WHITE;
  const tail = options.tail || "left";
  const chars = Math.max(10, Math.floor((width - 30) / (fontSize * 0.53)));
  const lines = wrapText(text, chars);
  const height = 24 + lines.length * (fontSize + 4);
  const tailX = tail === "right" ? width - 52 : tail === "center" ? width / 2 - 10 : 27;
  const body = lines.map((line, index) =>
    `<text x="15" y="${27 + index * (fontSize + 4)}" font-family="${BODY_FONT}" font-size="${fontSize}" font-weight="bold" fill="${INK}">${escapeXml(line)}</text>`
  ).join("");

  return `<g transform="translate(${x} ${y})">
    <rect x="4" y="4" width="${width}" height="${height}" rx="9" fill="${INK}"/>
    <rect width="${width}" height="${height}" rx="9" fill="${accent}" stroke="${INK}" stroke-width="4"/>
    <path d="M${tailX} ${height - 2}l5 28 23-28z" fill="${accent}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <rect x="${tailX}" y="${height - 7}" width="29" height="7" fill="${accent}"/>
    ${body}
  </g>`;
}

function sfx(text, x, y, size, fill, rotate = 0, strokeWidth = 7) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate})">
    <text x="0" y="0" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="${size}" fill="${fill}" stroke="${INK}" stroke-width="${strokeWidth}" paint-order="stroke" stroke-linejoin="round">${escapeXml(text)}</text>
  </g>`;
}

function bowlArt(cx, cy, scale = 1, accent = RED, cursed = false) {
  const curse = cursed ? `
    <ellipse cx="-22" cy="-2" rx="10" ry="13" fill="${INK}"/>
    <ellipse cx="24" cy="-2" rx="10" ry="13" fill="${INK}"/>
    <circle cx="-19" cy="-7" r="3" fill="${WHITE}"/>
    <circle cx="27" cy="-7" r="3" fill="${WHITE}"/>
    <path d="M-8 16c6 7 18 7 24-1" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>` : "";

  return `<g transform="translate(${cx} ${cy}) scale(${scale})">
    <path d="M-83 2h166c-5 49-37 82-83 82s-78-33-83-82z" fill="${accent}" stroke="${INK}" stroke-width="6"/>
    <ellipse cx="0" cy="1" rx="83" ry="15" fill="#ffdf7b" stroke="${INK}" stroke-width="5"/>
    <path d="M-62 3c10-11 27-13 40-5 18-15 47-8 49 7 14 1 24 2 33 5" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M-65 14c27-7 48 1 69-3 23-5 43 0 58 5" fill="none" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
    ${curse}
    <path d="M-71 34c15 8 29 5 38 0M56 34c-15 8-28 5-38 0" fill="none" stroke="${WHITE}" stroke-width="4" stroke-linecap="round" opacity=".65"/>
    <path d="M-62-2c-28-33-5-61 20-73M-12-8c-21-44 12-70 43-78M47-8c-3-33 22-47 41-50" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".32"/>
    <path d="M48-24l82-40M57-12l85-42" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
  </g>`;
}

function catMini(x, y, scale = 1, accent = BLUE, hat = true) {
  return `<g transform="translate(${x} ${y}) scale(${scale})">
    <path d="M35 40c45-20 48 26 14 32" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M-38 67c0-24 18-39 38-39s38 15 38 39c0 27-17 41-38 41s-38-14-38-41z" fill="${INK}"/>
    <path d="M-34-8l-8-29 26 14 17-31 15 30 27-13-9 30c16 11 19 29 8 41-15 18-59 20-79 5-14-11-12-32 3-47z" fill="${INK}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-22 18c5-9 14-9 19 0-5 9-14 9-19 0zM8 18c5-9 14-9 19 0-5 9-14 9-19 0z" fill="${YELLOW}"/>
    <path d="M-16 20c2-4 6-4 8 0-2 4-6 4-8 0zM13 20c2-4 6-4 8 0-2 4-6 4-8 0z" fill="${INK}"/>
    <path d="M-3 28l-4 4 6 5 7-5z" fill="${accent}"/>
    <path d="M-19 37h-17M-19 42h-16M21 37h17M21 42h16" stroke="${WHITE}" stroke-width="2.5"/>
    ${hat ? `<path d="M-48-13c12-12 77-12 91 0l-4 11c-25 6-61 6-83 0z" fill="${INK}"/>
      <path d="M-31-43c10-13 38-13 49 0l7 31c-22 7-48 7-64 0z" fill="${INK}"/>
      <path d="M-33-23c18 6 47 6 65 0" stroke="${accent}" stroke-width="4"/>` : ""}
  </g>`;
}

function svgToDataUri(svg) {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* =========================================================
   PAGE 1 — COVER
   ========================================================= */

function pageCover(page, total) {
  const content = `
    <rect x="18" y="18" width="764" height="137" fill="${INK}"/>
    <text x="39" y="50" font-family="${MONO_FONT}" font-size="13" font-weight="bold" letter-spacing="3" fill="${YELLOW}">COMICVERSE PRESENTS</text>
    <text x="400" y="105" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="74" fill="${WHITE}" letter-spacing="1">KIRA STORM</text>
    <text x="400" y="139" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="24" letter-spacing="10" fill="${YELLOW}">RAMEN &amp; RUIN</text>
    <rect x="619" y="32" width="136" height="35" fill="${RED}" stroke="${WHITE}" stroke-width="3" transform="rotate(2 687 49)"/>
    <text x="687" y="56" text-anchor="middle" font-family="${MONO_FONT}" font-size="14" font-weight="bold" letter-spacing="2" fill="${WHITE}">ISSUE #7</text>
    <text x="40" y="187" font-family="${MONO_FONT}" font-size="13" font-weight="bold" letter-spacing="2" fill="${INK}">ONLY 300 YEN</text>
    <text x="760" y="187" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="1" fill="${INK}">5 PAGES OF PURE CHAOS</text>

    <circle cx="400" cy="575" r="282" fill="${RED}"/>
    <circle cx="400" cy="575" r="282" fill="url(#page-dots-red)"/>
    <circle cx="400" cy="575" r="282" fill="none" stroke="${INK}" stroke-width="6"/>
    ${radialSpeed(400, 575, 28, 294, 408, INK, 0.18)}
    <path d="M66 241c37 14 73 30 98 58M730 655c-38-5-75-22-95-48" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" opacity=".5"/>

    <g transform="rotate(15 566 520)">
      <rect x="546" y="256" width="22" height="470" rx="3" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
      <path d="M557 256l9-34 9 34z" fill="${WHITE}" stroke="${INK}" stroke-width="4"/>
      <rect x="520" y="719" width="75" height="14" rx="3" fill="${INK}"/>
      <rect x="544" y="733" width="27" height="73" rx="6" fill="${RED}" stroke="${INK}" stroke-width="5"/>
      <path d="M551 747h13M551 760h13M551 773h13" stroke="${INK}" stroke-width="3"/>
    </g>

    <g transform="translate(400 600) scale(1.05)">
      ${kiraFigure(RED, "smirk")}
    </g>

    <g transform="translate(590 726)" opacity=".95">
      ${catMini(0, 0, 1.05, BLUE, false)}
    </g>

    ${starBurst(660, 291, 11, 86, 57, YELLOW, INK, -Math.PI / 2, 5)}
    ${sfx("SLURP!", 660, 294, 31, RED, 8, 5)}

    ${dialogue(49, 217, 267, "MISO READY FOR THIS?", { fontSize: 22, accent: WHITE, tail: "left" })}
    ${captionBox(48, 735, 235, "One sword. One bowl. One deeply cursed dinner.", YELLOW, -2)}

    <g transform="rotate(-7 102 684)">
      <circle cx="102" cy="684" r="48" fill="${YELLOW}" stroke="${INK}" stroke-width="5"/>
      <text x="102" y="678" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="15" fill="${INK}">100%</text>
      <text x="102" y="696" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="20" fill="${RED}">INK!</text>
    </g>

    <rect x="18" y="911" width="764" height="145" fill="${INK}"/>
    <text x="43" y="955" font-family="${DISPLAY_FONT}" font-size="29" fill="${YELLOW}">THE CURSED SPECIAL</text>
    <text x="43" y="984" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${WHITE}">A FIVE-PAGE FEAST OF BAD DECISIONS</text>
    <text x="43" y="1028" font-family="${MONO_FONT}" font-size="11" font-weight="bold" letter-spacing="2" fill="#a9a08c">COMICVERSE MAGAZINE / NO. 42</text>
    <g transform="translate(596 936)" fill="${WHITE}">
      <rect width="5" height="61"/><rect x="10" width="2.5" height="61"/><rect x="17" width="7" height="61"/><rect x="29" width="2.5" height="61"/><rect x="36" width="3" height="61"/><rect x="44" width="8" height="61"/><rect x="58" width="2" height="61"/><rect x="65" width="5" height="61"/><rect x="75" width="2.5" height="61"/><rect x="82" width="6" height="61"/><rect x="93" width="2.5" height="61"/><rect x="101" width="5" height="61"/>
    </g>
    <g transform="translate(710 952)" fill="none" stroke="${YELLOW}" stroke-width="3">
      <circle r="28"/><path d="M-17 1h34M0-16v34M-11-11l22 22M11-11L-11 11"/>
    </g>`;

  return pageShell(content, Number(page.number) || 1, total);
}

/* =========================================================
   PAGE 2 — THE CURSED SPECIAL
   ========================================================= */

function pageRamen(page, total) {
  const header = `
    <rect x="30" y="26" width="740" height="54" fill="${INK}"/>
    <text x="46" y="61" font-family="${DISPLAY_FONT}" font-size="27" fill="${WHITE}">CHAPTER 1: THE CURSED SPECIAL</text>
    <text x="752" y="61" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${YELLOW}">7:42 PM</text>`;

  const shop = `
    <rect x="30" y="102" width="740" height="278" fill="${WHITE}"/>
    <rect x="30" y="102" width="740" height="278" fill="url(#page-dots)" opacity=".5"/>
    <circle cx="671" cy="178" r="47" fill="${YELLOW}" stroke="${INK}" stroke-width="5"/>
    <circle cx="655" cy="164" r="8" fill="${CREAM}" opacity=".75"/>
    <g fill="${INK}">
      <circle cx="96" cy="147" r="3"/><circle cx="154" cy="128" r="2.5"/><circle cx="214" cy="166" r="2"/><circle cx="742" cy="128" r="3"/>
      <path d="M570 132l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1z"/>
    </g>
    <path d="M91 362V202h521v160z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
    <path d="M62 202l38-55h525l38 55z" fill="${INK}"/>
    <path d="M77 207h539v24H77z" fill="${RED}" stroke="${INK}" stroke-width="5"/>
    <rect x="243" y="142" width="224" height="55" fill="${YELLOW}" stroke="${INK}" stroke-width="6" transform="rotate(-1 355 170)"/>
    <text x="355" y="182" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="39" fill="${INK}">MOCHI&apos;S</text>
    <rect x="112" y="253" width="164" height="109" fill="${RED}" stroke="${INK}" stroke-width="5"/>
    <path d="M124 253v109M153 253v109M182 253v109M211 253v109M240 253v109M269 253v109" stroke="${INK}" stroke-width="3"/>
    <text x="194" y="321" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="24" fill="${WHITE}" transform="rotate(-90 194 321)">RAMEN</text>
    <rect x="326" y="258" width="237" height="95" fill="#f8dc93" stroke="${INK}" stroke-width="5"/>
    <path d="M340 350V266h211v84" fill="none" stroke="${INK}" stroke-width="3"/>
    <path d="M358 345V274M424 345V274M490 345V274" stroke="${INK}" stroke-width="3"/>
    <path d="M405 311c38 0 56 22 57 43l-78 1c0-20 7-36 21-44z" fill="${INK}"/>
    <circle cx="426" cy="315" r="5" fill="${YELLOW}"/><circle cx="447" cy="315" r="5" fill="${YELLOW}"/>
    <path d="M415 330c7 6 19 6 26 0" fill="none" stroke="${YELLOW}" stroke-width="3"/>
    <path d="M99 360c-27-47 8-75 43-57M162 360c-9-38 17-60 43-48M683 361c-18-30 3-49 26-45" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" opacity=".35"/>
    <path d="M30 381h740" stroke="${INK}" stroke-width="6"/>`;

  const kiraPanel = `
    <rect x="30" y="400" width="350" height="300" fill="#fff1c8"/>
    <rect x="30" y="400" width="350" height="300" fill="url(#page-dots)" opacity=".45"/>
    ${radialSpeed(205, 565, 12, 60, 210, INK, 0.13)}
    <g transform="translate(194 555) scale(.53)">
      ${kiraFigure(RED, "slurp")}
    </g>
    ${bowlArt(232, 615, 0.55, RED)}
    <path d="M213 604c-8-19 15-27 28-17" fill="none" stroke="${INK}" stroke-width="3"/>
    ${dialogue(49, 418, 198, "mmm... cursed.", { fontSize: 17, tail: "right" })}
    ${sfx("SLURP!", 302, 680, 22, RED, -7, 4)}`;

  const bowlPanel = `
    <rect x="400" y="400" width="370" height="300" fill="${WHITE}"/>
    <rect x="400" y="400" width="370" height="300" fill="url(#page-dots-red)" opacity=".4"/>
    ${starBurst(585, 540, 14, 145, 108, YELLOW, INK, -Math.PI / 2, 4)}
    ${bowlArt(585, 536, 1.18, RED, true)}
    <path d="M549 445c-22-24-2-48 18-43M593 439c-9-31 17-43 32-30M632 450c8-26 30-28 41-12" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".55"/>
    <text x="585" y="660" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="24" fill="${RED}" stroke="${INK}" stroke-width="4" paint-order="stroke">IT&apos;S ALIVE!</text>`;

  const catPanel = `
    <rect x="30" y="720" width="740" height="304" fill="${INK}"/>
    <rect x="30" y="720" width="740" height="304" fill="url(#page-dots-blue)" opacity=".6"/>
    <circle cx="568" cy="792" r="34" fill="${YELLOW}" opacity=".88"/>
    <g fill="${WHITE}" opacity=".75">
      <circle cx="93" cy="764" r="2.5"/><circle cx="146" cy="798" r="2"/><circle cx="718" cy="759" r="2.5"/><circle cx="651" cy="814" r="2"/>
    </g>
    <path d="M30 943h740" stroke="${WHITE}" stroke-width="4" opacity=".4"/>
    <path d="M30 962h740" stroke="${WHITE}" stroke-width="3" opacity=".22"/>
    <circle cx="604" cy="944" r="158" fill="${CREAM}" opacity=".13"/>
    <circle cx="604" cy="944" r="158" fill="none" stroke="${WHITE}" stroke-width="2" opacity=".28" stroke-dasharray="7 9"/>
    ${catMini(582, 905, 1.35, BLUE, true)}
    ${bowlArt(226, 942, 0.72, RED)}
    <path d="M218 1000c17 4 30 3 46-1M425 997c13 4 31 4 45 0" stroke="${WHITE}" stroke-width="3" stroke-linecap="round" opacity=".4"/>
    ${dialogue(66, 753, 280, "I saw everything. The broth saw me too.", { fontSize: 18, accent: YELLOW, tail: "left" })}
    <text x="743" y="1003" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${YELLOW}">THE CAT KNOWS.</text>`;

  return pageShell(`${header}
    ${panel(30, 102, 740, 278, shop, "p2-shop")}
    ${captionBox(46, 337, 356, "MOCHI'S NOODLE SHACK. TUESDAY. 7:42 PM.", YELLOW, -1)}
    ${panel(30, 400, 350, 300, kiraPanel, "p2-kira", "#fff1c8")}
    ${panel(400, 400, 370, 300, bowlPanel, "p2-bowl")}
    ${panel(30, 720, 740, 304, catPanel, "p2-cat", INK)}`, Number(page.number) || 2, total);
}

/* =========================================================
   PAGE 3 — NOODLE CHAOS
   ========================================================= */

function pageClash(page, total) {
  const header = `
    <rect x="30" y="24" width="740" height="52" fill="${INK}"/>
    <text x="46" y="58" font-family="${DISPLAY_FONT}" font-size="27" fill="${WHITE}">CHAPTER 2: NOODLE CHAOS</text>
    <text x="752" y="58" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${YELLOW}">SHING!</text>`;

  const eyeContent = `
    <rect x="30" y="95" width="740" height="280" fill="#ffe6a6"/>
    <rect x="30" y="95" width="740" height="280" fill="url(#page-dots)" opacity=".55"/>
    ${radialSpeed(390, 235, 26, 55, 330, INK, 0.18)}
    <path d="M74 235c111-102 520-102 635 0-115 104-524 104-635 0z" fill="${WHITE}" stroke="${INK}" stroke-width="7"/>
    <path d="M91 223c124-71 465-71 590 0-87-27-499-25-590 0z" fill="${INK}"/>
    <circle cx="390" cy="233" r="72" fill="${RED}" stroke="${INK}" stroke-width="6"/>
    <circle cx="390" cy="233" r="72" fill="url(#page-dots-red)" opacity=".8"/>
    <circle cx="390" cy="233" r="33" fill="${INK}"/>
    <circle cx="373" cy="210" r="19" fill="${WHITE}"/>
    <circle cx="420" cy="254" r="8" fill="${WHITE}" opacity=".75"/>
    <path d="M331 262c34 23 81 30 122 4" fill="none" stroke="${YELLOW}" stroke-width="6" stroke-linecap="round" opacity=".85"/>
    <path d="M80 243c18 7 31 7 49 0M649 244c18 7 31 7 49 0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    <path d="M130 157c34-25 80-35 127-35M500 122c55-1 110 13 148 42" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
    <g transform="translate(548 193) scale(.38)">
      ${bowlArt(0, 0, 1, RED, true)}
    </g>
    ${dialogue(57, 112, 277, "THAT BROTH JUST WINKED AT ME.", { fontSize: 19, accent: WHITE, tail: "left" })}
    ${sfx("GULP!", 676, 341, 27, RED, -7, 4)}`;

  const kiraContent = `
    <rect x="30" y="390" width="360" height="620" fill="#fff2c9"/>
    <rect x="30" y="390" width="360" height="620" fill="url(#page-dots)" opacity=".42"/>
    ${radialSpeed(230, 690, 18, 65, 300, INK, 0.17)}
    <path d="M43 930C120 785 225 637 352 463" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" opacity=".15"/>
    <path d="M51 913C140 780 232 650 344 492" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round" opacity=".85"/>
    <g>
      <path d="M136 837L326 525 356 502 346 538 156 851z" fill="${WHITE}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>
      <path d="M150 843L334 536" stroke="${INK}" stroke-width="2" opacity=".28"/>
      <rect x="118" y="838" width="56" height="12" fill="${YELLOW}" stroke="${INK}" stroke-width="4" transform="rotate(-59 146 844)"/>
      <rect x="104" y="854" width="24" height="72" fill="${RED}" stroke="${INK}" stroke-width="4" transform="rotate(-59 116 890)"/>
      <path d="M107 868l19 11M112 882l19 11M117 896l19 11" stroke="${INK}" stroke-width="3" transform="rotate(-59 116 890)"/>
    </g>
    <g transform="translate(211 701) rotate(-8) scale(.68)">
      ${kiraFigure(RED, "shout")}
    </g>
    <path d="M55 568c77-31 24-91 102-91 66 0 52 70 121 48M47 836c70 21 41 75 106 72" fill="none" stroke="${RED}" stroke-width="13" stroke-linecap="round"/>
    <path d="M55 568c77-31 24-91 102-91 66 0 52 70 121 48M47 836c70 21 41 75 106 72" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 10"/>
    ${sfx("SHING!", 205, 465, 37, YELLOW, -8, 6)}
    ${dialogue(47, 901, 233, "I JUST WANTED DINNER!", { fontSize: 17, accent: WHITE, tail: "left" })}`;

  const noodleContent = `
    <rect x="410" y="390" width="360" height="620" fill="${WHITE}"/>
    <rect x="410" y="390" width="360" height="620" fill="url(#page-dots-red)" opacity=".38"/>
    ${radialSpeed(590, 650, 20, 45, 260, INK, 0.2)}
    <path d="M436 1010c68-124 44-196 111-266 47-50 10-112 83-197 28-32 72-31 103-58" fill="none" stroke="${INK}" stroke-width="19" stroke-linecap="round"/>
    <path d="M436 1010c68-124 44-196 111-266 47-50 10-112 83-197 28-32 72-31 103-58" fill="none" stroke="${RED}" stroke-width="11" stroke-linecap="round"/>
    <path d="M474 1010c-9-108 76-151 50-232-20-64 45-98 47-156 1-34 27-47 57-66" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/>
    <path d="M474 1010c-9-108 76-151 50-232-20-64 45-98 47-156 1-34 27-47 57-66" fill="none" stroke="${WHITE}" stroke-width="5" stroke-linecap="round"/>
    <g transform="translate(604 512) rotate(17) scale(.7)">
      ${bowlArt(0, 0, 1, RED, true)}
    </g>
    <path d="M548 724c-31 6-54 27-62 56M681 695c34-2 58 12 70 34" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
    ${catMini(681, 870, .78, BLUE, true)}
    <g transform="translate(628 940) rotate(-5)">
      <rect width="106" height="40" fill="${YELLOW}" stroke="${INK}" stroke-width="4"/>
      <text x="53" y="28" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="21" fill="${INK}">RUN.</text>
    </g>
    ${sfx("NOODLE!", 594, 611, 38, RED, -11, 6)}
    ${dialogue(428, 414, 228, "THE BROTH FOUGHT BACK.", { fontSize: 17, accent: YELLOW, tail: "right" })}
    ${captionBox(433, 892, 292, "SOMEWHERE BETWEEN DESTINY AND DINNER.", WHITE, 1)}`;

  return pageShell(`${header}
    ${panel(30, 95, 740, 280, eyeContent, "p3-eye", "#ffe6a6")}
    ${panel(30, 400, 360, 610, kiraContent, "p3-kira", "#fff2c9")}
    ${panel(410, 400, 360, 610, noodleContent, "p3-noodle")}`, Number(page.number) || 3, total);
}

/* =========================================================
   PAGE 4 — THE STARE-OFF
   ========================================================= */

function pageStare(page, total) {
  const header = `
    <rect x="30" y="24" width="740" height="52" fill="${INK}"/>
    <text x="46" y="58" font-family="${DISPLAY_FONT}" font-size="27" fill="${WHITE}">CHAPTER 3: THE STARE-OFF</text>
    <text x="752" y="58" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${YELLOW}">...</text>`;

  const kiraEye = `
    <rect x="30" y="95" width="360" height="320" fill="#ffd9d6"/>
    <rect x="30" y="95" width="360" height="320" fill="url(#page-dots-red)" opacity=".48"/>
    ${radialSpeed(214, 300, 16, 70, 240, INK, 0.17)}
    <g transform="translate(208 303) scale(1.38)">
      ${kiraFigure(RED, "smirk")}
    </g>
    ${dialogue(49, 111, 176, "...", { fontSize: 28, tail: "left" })}
    <g transform="translate(331 347) rotate(-6)">
      <rect width="43" height="22" fill="${INK}"/>
      <text x="21.5" y="17" text-anchor="middle" font-family="${MONO_FONT}" font-size="12" font-weight="bold" fill="${YELLOW}">KIRA</text>
    </g>`;

  const mochiEye = `
    <rect x="410" y="95" width="360" height="320" fill="#dff5ff"/>
    <rect x="410" y="95" width="360" height="320" fill="url(#page-dots-blue)" opacity=".5"/>
    ${radialSpeed(594, 300, 16, 70, 240, INK, 0.17)}
    <g transform="translate(590 306) scale(1.37)">
      ${mochiFigure(BLUE, true)}
    </g>
    ${dialogue(564, 111, 184, "mrph.", { fontSize: 24, tail: "right" })}
    <g transform="translate(706 347) rotate(5)">
      <rect width="44" height="22" fill="${INK}"/>
      <text x="22" y="17" text-anchor="middle" font-family="${MONO_FONT}" font-size="12" font-weight="bold" fill="${YELLOW}">MOCHI</text>
    </g>`;

  const spoon = `
    <rect x="30" y="445" width="740" height="565" fill="${WHITE}"/>
    <rect x="30" y="445" width="740" height="565" fill="url(#page-dots)" opacity=".45"/>
    ${starBurst(400, 725, 22, 275, 210, "#ffeab2", INK, -Math.PI / 2, 4)}
    ${radialSpeed(400, 725, 24, 130, 340, INK, 0.16)}
    <path d="M30 862h740" stroke="${INK}" stroke-width="8"/>
    <path d="M52 992c140 27 572 27 696 0" fill="none" stroke="${INK}" stroke-width="3" opacity=".25"/>

    <g transform="rotate(-9 400 743)">
      <path d="M308 742h185v25H308z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="286" cy="754" rx="62" ry="39" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
      <ellipse cx="286" cy="754" rx="47" ry="27" fill="${YELLOW}" opacity=".35"/>
    </g>

    <g transform="translate(128 758) rotate(-8)">
      <path d="M-72 0h114v73H-72z" fill="${RED}" stroke="${INK}" stroke-width="6"/>
      <path d="M-52 25c-20 4-31 21-24 38 7 16 29 23 47 12l30-30-17-23z" fill="${WHITE}" stroke="${INK}" stroke-width="5"/>
      <path d="M-44 38c17-4 28 9 22 23" fill="none" stroke="${INK}" stroke-width="3"/>
      <path d="M-3 31l50 7" stroke="${INK}" stroke-width="4"/>
    </g>

    <g transform="translate(682 763) rotate(8)">
      <path d="M-54 0h106v58H-54z" fill="${INK}"/>
      <path d="M-47 24c-20 1-29 17-21 31 8 15 28 18 44 7l23-24-18-18z" fill="${INK}" stroke="${INK}" stroke-width="4"/>
      <path d="M-32 36c12 0 18 8 14 17" fill="none" stroke="${WHITE}" stroke-width="3"/>
      <path d="M-7 32l48 7" stroke="${WHITE}" stroke-width="3"/>
    </g>

    ${bowlArt(205, 893, .62, RED)}
    ${bowlArt(607, 893, .62, RED)}
    ${sfx("...", 556, 566, 55, RED, 7, 4)}
    ${captionBox(54, 477, 308, "ONE SPOON. NO MERCY.", YELLOW, -1)}
    ${captionBox(54, 963, 356, "TWO WARRIORS. ZERO EMOTIONAL MATURITY.", YELLOW, -1)}`;

  return pageShell(`${header}
    ${panel(30, 95, 360, 320, kiraEye, "p4-kira", "#ffd9d6")}
    ${panel(410, 95, 360, 320, mochiEye, "p4-mochi", "#dff5ff")}
    ${panel(30, 445, 740, 565, spoon, "p4-spoon")}`, Number(page.number) || 4, total);
}

/* =========================================================
   PAGE 5 — SAME TIME NEXT TUESDAY
   ========================================================= */

function pageFinale(page, total) {
  const header = `
    <rect x="30" y="24" width="740" height="52" fill="${INK}"/>
    <text x="46" y="58" font-family="${DISPLAY_FONT}" font-size="27" fill="${WHITE}">CHAPTER 4: SAME TIME NEXT TUESDAY</text>
    <text x="752" y="58" text-anchor="end" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${YELLOW}">CLOSED</text>`;

  const exterior = `
    <rect x="30" y="95" width="740" height="300" fill="${INK}"/>
    <g fill="${WHITE}" opacity=".85">
      <circle cx="95" cy="140" r="2.5"/><circle cx="156" cy="118" r="2"/><circle cx="250" cy="158" r="2"/><circle cx="699" cy="132" r="2.5"/><circle cx="618" cy="173" r="2"/><circle cx="544" cy="119" r="2"/>
    </g>
    <circle cx="664" cy="179" r="49" fill="${YELLOW}" stroke="${INK}" stroke-width="4"/>
    <circle cx="646" cy="162" r="10" fill="${CREAM}" opacity=".6"/>
    <path d="M92 360V221h519v139z" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>
    <path d="M64 221l38-53h521l38 53z" fill="${RED}" stroke="${INK}" stroke-width="5"/>
    <path d="M84 227h533v18H84z" fill="${INK}"/>
    <rect x="250" y="160" width="209" height="44" fill="${YELLOW}" stroke="${INK}" stroke-width="5"/>
    <text x="354" y="193" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="31" fill="${INK}">MOCHI&apos;S</text>
    <rect x="346" y="242" width="126" height="80" fill="${WHITE}" stroke="${INK}" stroke-width="5" transform="rotate(5 409 282)"/>
    <text x="409" y="270" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="21" fill="${RED}" transform="rotate(5 409 282)">CLOSED</text>
    <text x="409" y="295" text-anchor="middle" font-family="${MONO_FONT}" font-size="10" font-weight="bold" fill="${INK}" transform="rotate(5 409 282)">SORRY, CAT</text>
    <rect x="129" y="262" width="117" height="98" fill="#f6cf62" stroke="${INK}" stroke-width="5"/>
    <path d="M147 360V273M185 360V273M223 360V273" stroke="${INK}" stroke-width="3"/>
    <path d="M279 207c-22-33 16-53 38-32M590 207c-17-31 19-49 38-32" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round" opacity=".35"/>
    <path d="M30 371h740" stroke="${INK}" stroke-width="5"/>
    ${captionBox(48, 326, 282, "SAME PLACE. SAME BROTH. DIFFERENT TUESDAY.", YELLOW, -1)}`;

  const interior = `
    <rect x="30" y="425" width="740" height="380" fill="#fff3ce"/>
    <rect x="30" y="425" width="740" height="380" fill="url(#page-dots)" opacity=".42"/>
    <path d="M30 686h740" stroke="${INK}" stroke-width="8"/>
    <path d="M30 700h740" stroke="${INK}" stroke-width="3" opacity=".28"/>
    <g transform="translate(230 678) scale(.4)">
      ${kiraFigure(RED, "smirk")}
    </g>
    ${catMini(546, 704, .9, BLUE, true)}
    ${bowlArt(283, 742, .52, RED)}
    ${bowlArt(477, 742, .52, RED)}
    ${dialogue(52, 449, 270, "same time next Tuesday?", { fontSize: 18, tail: "left" })}
    ${dialogue(500, 449, 203, "mrrp.", { fontSize: 24, tail: "right" })}
    <path d="M157 708c29-10 53-8 77 1M526 712c23-9 48-7 68 2" fill="none" stroke="${INK}" stroke-width="3" opacity=".35"/>
    ${sfx("BURP.", 365, 676, 24, RED, -4, 4)}
    ${captionBox(51, 745, 302, "THE END... FOR NOW.", YELLOW, 1)}`;

  const endPanel = `
    <rect x="30" y="820" width="740" height="190" fill="${INK}"/>
    ${starBurst(90, 916, 11, 90, 57, RED, RED, -Math.PI / 2, 0)}
    <text x="400" y="886" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="48" fill="${YELLOW}">THE END... FOR NOW.</text>
    <text x="400" y="925" text-anchor="middle" font-family="${MONO_FONT}" font-size="13" font-weight="bold" letter-spacing="3" fill="${WHITE}">NEXT ISSUE: EVEN MORE CHAOS</text>
    <rect x="318" y="951" width="164" height="31" fill="${RED}" stroke="${YELLOW}" stroke-width="3" transform="rotate(-2 400 966)"/>
    <text x="400" y="972" text-anchor="middle" font-family="${MONO_FONT}" font-size="12" font-weight="bold" letter-spacing="2" fill="${WHITE}" transform="rotate(-2 400 966)">ISSUE #43 SOON</text>
    <text x="752" y="983" text-anchor="end" font-family="${MONO_FONT}" font-size="11" font-weight="bold" letter-spacing="1" fill="#a9a08c">THANKS FOR SLURPING.</text>`;

  return pageShell(`${header}
    ${panel(30, 95, 740, 300, exterior, "p5-exterior", INK)}
    ${panel(30, 425, 740, 380, interior, "p5-interior", "#fff3ce")}
    ${panel(30, 820, 740, 190, endPanel, "p5-end", INK)}`, Number(page.number) || 5, total);
}

function buildComicPage(page, index, comic) {
  const total = comic?.pageList?.length || 5;
  let svg = "";

  if (page.type === "cover-real" && comic?.cover) {
    return comic.cover;
  } else if (page.type === "preview") {
    const accent = accentFor(comic?.accent);
    const titleLines = wrapText(comic?.title || "Comic Preview", 18);
    svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="1120" viewBox="0 0 800 1120">
      <rect width="800" height="1120" fill="${CREAM}"/>
      <rect x="20" y="20" width="760" height="1080" fill="${WHITE}" stroke="${INK}" stroke-width="8"/>
      <rect x="20" y="20" width="760" height="150" fill="${INK}"/>
      <text x="40" y="62" font-family="${MONO_FONT}" font-size="14" font-weight="bold" letter-spacing="3" fill="${YELLOW}">COMICVERSE STORY PREVIEW</text>
      ${titleLines.map((line, lineIndex) => `<text x="400" y="${112 + lineIndex * 44}" text-anchor="middle" font-family="${DISPLAY_FONT}" font-size="46" fill="${WHITE}">${escapeXml(line)}</text>`).join("")}
      <rect x="55" y="210" width="690" height="610" fill="${accent}" stroke="${INK}" stroke-width="8"/>
      ${radialSpeed(400, 515, 24, 90, 350, INK, 0.16)}
      <circle cx="400" cy="505" r="210" fill="${WHITE}" stroke="${INK}" stroke-width="8"/>
      <path d="M400 295c-92 0-166 74-166 166s74 166 166 166 166-74 166-166-74-166-166-166zm0 54c62 0 112 50 112 112s-50 112-112 112-112-50-112-112 50-112 112-112z" fill="${accent}" stroke="${INK}" stroke-width="7"/>
      <path d="M400 350c-20 58-20 250 0 310M345 405c35 20 75 20 110 0M345 605c35-20 75-20 110 0" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
      ${dialogue(95, 850, 610, escapeXml(page.title), { fontSize: 28, accent: YELLOW, tail: "left" })}
      <rect x="55" y="930" width="690" height="120" fill="${INK}"/>
      <text x="80" y="975" font-family="${MONO_FONT}" font-size="18" font-weight="bold" fill="${WHITE}">${escapeXml(page.caption)}</text>
      <text x="745" y="1020" text-anchor="end" font-family="${MONO_FONT}" font-size="14" font-weight="bold" letter-spacing="2" fill="${YELLOW}">PAGE ${padNumber(Number(page.number) || index + 1)} / ${padNumber(total)}</text>
    </svg>`;
  } else if (page.type === "cover") {
    svg = pageCover(page, total);
  } else if (page.type === "ramen") {
    svg = pageRamen(page, total);
  } else if (page.type === "clash") {
    svg = pageClash(page, total);
  } else if (page.type === "stare") {
    svg = pageStare(page, total);
  } else {
    svg = pageFinale(page, total);
  }

  return svgToDataUri(svg);
}

/* =========================================================
   READER
   ========================================================= */

const readerState = {
  index: 0,
  pages: [],
  images: [],
  total: 0,
  mounted: false
};

function initReader(data) {
  const comic = data.comic;
  const pageImage = document.querySelector("#comicPage");
  const coverThumb = document.querySelector("#coverThumb");
  const pageStatus = document.querySelector("#pageStatus");
  const pageCaption = document.querySelector("#pageCaption");
  const pageDots = document.querySelector("#pageDots");
  const prevButton = document.querySelector("#prevPage");
  const nextButton = document.querySelector("#nextPage");
  const stage = document.querySelector("#pageStage");

  if (!comic || !pageImage || !pageStatus || !pageDots || !prevButton || !nextButton) {
    showToast("The comic pages are hiding under the desk. Please refresh.");
    return;
  }

  const titleNode = document.querySelector("#comicTitle");
  const synopsisNode = document.querySelector("#comicSynopsis");
  const bylineNode = document.querySelector("#comicByline");
  const tagsNode = document.querySelector("#comicTags");

  function loadComic(selectedComic) {
    if (titleNode) titleNode.textContent = selectedComic.title;
    if (synopsisNode) synopsisNode.textContent = selectedComic.synopsis;
    if (bylineNode) bylineNode.textContent = selectedComic.byline;
    if (tagsNode) {
      tagsNode.innerHTML = selectedComic.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("");
    }

    readerState.pages = selectedComic.pageList;
    readerState.total = selectedComic.pageList.length;
    readerState.images = selectedComic.pageList.map((page, index) => buildComicPage(page, index, selectedComic));

    if (coverThumb && readerState.images[0]) {
      coverThumb.src = readerState.images[0];
      coverThumb.alt = `Cover of ${selectedComic.title}`;
    }

    pageDots.innerHTML = readerState.pages.map((page, index) => `
      <button class="page-dot" type="button" data-page="${index}" aria-label="Go to page ${index + 1}: ${escapeHtml(page.title)}">
        ${index + 1}
      </button>`).join("");

    setPage(0, false);
  }

  function setPage(index, animate = true) {
    const nextIndex = Math.max(0, Math.min(index, readerState.total - 1));
    const page = readerState.pages[nextIndex];
    if (!page) return;

    readerState.index = nextIndex;
    pageImage.classList.remove("is-turning");
    pageImage.src = readerState.images[nextIndex];
    pageImage.alt = `Comic page ${nextIndex + 1}: ${page.title}. ${page.caption}`;

    if (animate) {
      void pageImage.offsetWidth;
      pageImage.classList.add("is-turning");
    }

    pageStatus.textContent = `Page ${padNumber(nextIndex + 1)} / ${padNumber(readerState.total)}`;
    if (pageCaption) pageCaption.textContent = page.caption;
    prevButton.disabled = nextIndex === 0;
    nextButton.disabled = nextIndex === readerState.total - 1;

    pageDots.querySelectorAll("[data-page]").forEach((dot, dotIndex) => {
      if (dotIndex === nextIndex) {
        dot.setAttribute("aria-current", "page");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    if (stage) {
      stage.setAttribute("aria-label", `Comic page ${nextIndex + 1} of ${readerState.total}: ${page.title}. Use left and right arrow keys to change pages.`);
    }
  }

  readerState.setPage = setPage;
  prevButton.addEventListener("click", () => setPage(readerState.index - 1));
  nextButton.addEventListener("click", () => setPage(readerState.index + 1));

  pageDots.addEventListener("click", (event) => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    setPage(Number(button.dataset.page));
  });

  document.addEventListener("keydown", (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;

    const tag = event.target.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

    const section = document.querySelector("#reader");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    const visible = rect.top < window.innerHeight * 0.9 && rect.bottom > window.innerHeight * 0.1;
    if (!visible) return;

    event.preventDefault();
    setPage(readerState.index + (event.key === "ArrowRight" ? 1 : -1));
  });

  let touchStartX = 0;
  let touchStartY = 0;

  if (stage) {
    stage.addEventListener("touchstart", (event) => {
      const touch = event.changedTouches[0];
      touchStartX = touch.clientX;
      touchStartY = touch.clientY;
    }, { passive: true });

    stage.addEventListener("touchend", (event) => {
      const touch = event.changedTouches[0];
      const deltaX = touch.clientX - touchStartX;
      const deltaY = touch.clientY - touchStartY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY)) return;
      setPage(readerState.index + (deltaX < 0 ? 1 : -1));
    }, { passive: true });
  }

  readerState.mounted = true;
  readerState.loadComic = loadComic;
  loadComic(comic);
}

/* =========================================================
   NAVIGATION + SMALL INTERACTIONS
   ========================================================= */

function initNavigation() {
  const toggle = document.querySelector("#navToggle");
  const nav = document.querySelector("#primaryNav");

  if (!toggle || !nav) return;

  function closeMenu() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("click", (event) => {
    if (!nav.classList.contains("is-open")) return;
    if (event.target.closest(".site-header")) return;
    closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 880) closeMenu();
  });
}

function initNewsletter() {
  const form = document.querySelector("#newsletter");
  const input = document.querySelector("#newsletterEmail");
  const note = document.querySelector("#newsletterNote");

  if (!form || !input || !note) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = input.value.trim();

    if (!email || !input.checkValidity()) {
      note.textContent = "That secret identity looks fake. Try a real email.";
      input.focus();
      return;
    }

    note.textContent = "You're in! Issue #43 is currently being inked by a very sleepy gremlin.";
    form.reset();
    showToast("Welcome to the ComicVerse Club! We saved you a sticker.");
  });
}

function initExtras() {
  document.querySelectorAll(".js-coming-soon").forEach((link) => {
    link.addEventListener("click", () => {
      showToast("Issue #43 is still at the printer. The printer is napping.");
    });
  });
}

/* =========================================================
   BOOT
   ========================================================= */

async function bootComicverse() {
  initNavigation();
  initNewsletter();
  initExtras();

  try {
    const data = await loadComicverse();
    renderCategories(data);
    renderCharacters(data);
    renderEpisodes(data);
    initReader(data);
  } catch (error) {
    console.error("ComicVerse failed to boot.", error);
    showToast("The ink spilled. Refresh to mop it up.");
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", bootComicverse, { once: true });
} else {
  bootComicverse();
}
