const curatedPhotoEntries = [
  {
    file: "IMG_3610.JPG",
    title: "Dáyat: A Visual Art Exhibit",
    chapter: "Gallery IV",
    topFeature: {
      rank: 1,
      lens: "Opening statement",
      teaser: "A curatorial statement glows behind blue water-light, setting the rhythm of the entire exhibit.",
      story:
        "Before the rattan waves and suspended fish, the wall speaks first. Dáyat — drawn from the vernacular of Pangasinan — names the coastal rhythms that the whole installation will embody. To read these words is to already begin the submersion."
    },
    highlightText:
      "The exhibit begins with language. Every work that follows is an answer to what these words have already promised.",
    description:
      "The curatorial statement for Dáyat appears not on a quiet gallery wall but inside the installation itself — caught in blue light, framed by kinetic shadow. Clyde Aedriel Rafael's 2026 installation draws from the vernacular language of Pangasinan to name the lived rhythms of coastal life, where sea, labor, and culture move as a single continuous current. To stand before this text is not to read about the exhibit. It is to enter it.",
    alt: "Curatorial statement for Dáyat, a 2026 visual art exhibit by Clyde Aedriel Rafael, displayed on a glowing blue panel."
  },
  {
    file: "IMG_3665.JPG",
    title: "The Natural History Wall",
    chapter: "Gallery III",
    topFeature: {
      rank: 2,
      lens: "Specimen and study",
      teaser: "A green wall dense with painted flora, fauna, and framed specimens turns observation into taxonomy.",
      story:
        "Each frame holds a different creature — fish, bird, spider, snake, beetle, plant. Arranged without strict symmetry, they form a collective portrait of the natural world as subject, specimen, and wonder. The fossil shell below anchors all of it in deep time."
    },
    highlightText:
      "The wall does not display nature so much as classify affection for it — each painting a careful act of noticing.",
    description:
      "This green gallery wall assembles natural history studies into a dense, salon-style arrangement. Paintings of local flora and fauna — bitter gourd, tamarind pods, a Philippine turtle dove, a sea bass, bamboo — sit beside carved bird sculptures and a massive clam fossil in acrylic display. The wall resists hierarchy: no single specimen dominates. Instead, the eye travels from frame to frame in the same restless, curious motion that field study demands.",
    alt: "A green museum wall covered in framed paintings of Philippine plants and animals, with fossil and carved bird sculptures on pedestals below."
  },
  {
    file: "IMG_3688.JPG",
    title: "The Bolinao Skull",
    chapter: "Gallery II",
    topFeature: {
      rank: 3,
      lens: "National treasure",
      teaser: "A skull recovered from a 14th-century burial site rests in glass, its gold-ornamented teeth still intact.",
      story:
        "Excavated in 1964 from Balingasay, Bolinao, Pangasinan, the skull carries Ming dynasty coins, oyster shells, and fish-scale gold ornaments on its teeth. In 2010, it was declared a National Cultural Treasure — a monument to the reach of pre-colonial trade and the intimacy of burial practice."
    },
    highlightText:
      "The ornamentation is not decoration. It is identity, preserved for six hundred years in the earth of Pangasinan.",
    description:
      "Among the most significant archaeological finds from Pangasinan, the Bolinao Skull was excavated from a 14th to 15th century burial site at Balingasay in the town of Bolinao. A National Museum team unearthed human remains whose graves were marked by oyster shells, Ming Dynasty wares, 11th century Chinese coins, beads, and metal accessories. The skull's fish-scale patterned gold ornaments on the anterior teeth represent a singular expression of pre-colonial Pangasinense identity. It was declared a National Cultural Treasure in 2010.",
    alt: "The Bolinao Skull displayed in a glass case beside an antique map panel on a terracotta-colored wall."
  },
  {
    file: "IMG_3716.JPG",
    title: "Figures of Faith and Resistance",
    chapter: "Gallery I",
    topFeature: {
      rank: 4,
      lens: "Historical archive",
      teaser: "Three photographs on a blue wall trace a lineage of spiritual leadership and collective memory in Pangasinan.",
      story:
        "Guardia de Honor de Maria, 1872. Juan Auyar and the Unión Espiritista Christiana de Filipinas, 1907. And beside them, the man known as the Pyramid of Asia — hands pressed together, eyes closed, a life of devotion rendered in color against a stage of light. The wall holds all three in the same calm register."
    },
    highlightText:
      "History here is not arranged chronologically. It is arranged by devotion — and the photographs understand that completely.",
    description:
      "This section of the exhibit gathers archival photographs that document the spiritual and cultural movements rooted in Pangasinan. The Guardia de Honor de Maria (1872) appears in military formation, their faith organized into discipline. Juan Auyar stands beside the founding of the Unión Espiritista Christiana de Filipinas (1907), a movement born from indigenous and colonial encounter. The third figure — the Pyramid of Asia — is shown in prayer, his posture alone carrying the weight of a public life given to belief.",
    alt: "Three large photographs mounted on a blue museum wall: a historical military group, a portrait of Juan Auyar, and a man in prayer labeled Pyramid of Asia."
  },
  {
    file: "IMG_3740.JPG",
    title: "Portraits of the Literary Pangasinan",
    chapter: "Gallery II",
    topFeature: {
      rank: 5,
      lens: "Commemorative hall",
      teaser: "Two portrait paintings hang above medals and manuscripts on a deep plum wall — a room built for legacy.",
      story:
        "The glass cases hold the physical residue of lives devoted to letters: a medallion on red velvet, stacked books with familiar names on their spines, a certificate, a scroll. Above them, two painted portraits in gold frames look outward with the quiet confidence of those who knew their work would outlast them."
    },
    highlightText:
      "A room arranged for legacy asks visitors to slow down. The display cases do not hurry, and neither should the eye.",
    description:
      "This commemorative gallery honors Pangasinense literary figures through formal painted portraiture and carefully arranged vitrine displays. The two men depicted — rendered in the warm, textured style of commemorative portraiture — are flanked by glass cases containing a gold medallion on red velvet, books bearing the name F. Sionil José, and institutional certificates. A bookshelf to the right holds titles including Gagamba and Sherds. The room's deep plum walls and spot-lit cases give it the quality of a private study preserved as public memory.",
    alt: "Two ornate portrait paintings on a dark plum wall, flanked by lit display cases containing medals, books, and manuscripts."
  },
  {
    file: "IMG_3779.JPG",
    title: "Into The Stone",
    chapter: "Gallery II",
    description:
      "Something shifts in Gallery II. The warmth of painted surfaces gives way to something older and less certain. The architecture no longer decorates — it insists. The figures who enter it are entering a different kind of attention.",
    alt: "Students posing inside a museum room designed like ancient ruins with tall columns."
  },
  {
    file: "IMG_3780.JPG",
    title: "The Gathering",
    chapter: "Gallery II",
    description:
      "What the ruins cannot hold, the people fill. Drawn closer together, as if the weight of the space required it, they form their own structure — temporary, warm, and unmistakably alive against the permanence around them.",
    alt: "Friends sitting and standing together in a themed museum ruins room."
  },
  {
    file: "IMG_3781.JPG",
    title: "Levity In The Ruin",
    chapter: "Gallery II",
    description:
      "The ruin asks for gravity. These figures offer something else entirely — ease, play, the quiet refusal to be solemn. That tension is what makes the image work. Not despite the backdrop, but in full conversation with it.",
    alt: "Friends making playful hand gestures in front of a ruins-style museum backdrop."
  },
  {
    file: "IMG_3782.JPG",
    title: "Motion Against Stone",
    chapter: "Gallery II",
    description:
      "The installation borrows the grammar of ruins — permanence, weight, historical silence — and this image tests it. The raised hands are not performing for a camera so much as for the space itself, asserting something vital against all that stone has been designed to outlast.",
    alt: "Group of students waving and smiling inside a museum exhibit with dramatic lighting."
  },
  {
    file: "IMG_3775.JPG",
    title: "Among The Framed",
    chapter: "Gallery III",
    description:
      "There is no clean boundary between viewer and exhibit here. The green wall, dense with framed studies, pulls everyone who stands before it into its own logic of arrangement. The people become another layer of the display, held by the same impulse that organized the works around them.",
    alt: "Friends posing in front of a green museum wall filled with framed drawings and paintings."
  },
  {
    file: "IMG_5964.JPG",
    title: "At Ease, Gallery III",
    chapter: "Gallery III",
    description:
      "Comfort is its own kind of statement. Where the first image tested how to stand inside an exhibit, this one has already forgotten to ask. The room is no longer a stage — it has become familiar.",
    alt: "Group of friends posing with peace signs in front of framed museum artworks."
  },
  {
    file: "IMG_5869.JPG",
    title: "Before The Light Changed",
    chapter: "Gallery I",
    description:
      "Gallery I asks nothing of the people inside it except to be present. The projected horizon holds no narrative, no drama — only the quality of light at a specific and unrepeatable moment. The figures are not looking at the sunset so much as resting inside what it does to the air.",
    alt: "Students standing in front of a projected sunset landscape inside the museum."
  },
  {
    file: "IMG_5892.JPG",
    title: "First Immersion",
    chapter: "Gallery IV",
    description:
      "The body's first response to total immersion is always a kind of recalibration. In Gallery IV, the room stops being a container and becomes a condition — one that changes how the figures inside it read themselves and each other.",
    alt: "Students observing a blue ocean-themed light installation with suspended fish art."
  },
  {
    file: "IMG_5902.JPG",
    title: "Held By The Blue",
    chapter: "Gallery IV",
    description:
      "The installation works by dissolving distinctions — between surface and air, between floor and ceiling, between person and place. What remains when those distinctions go is something closer to feeling than form. The figures seated here are not watching the work. They have been absorbed into it.",
    alt: "Friends sitting for a group photo in a deep blue immersive museum room."
  },
  {
    file: "IMG_5911.JPG",
    title: "Overhead, Suspended",
    chapter: "Gallery IV",
    description:
      "Look up, and the room proposes a different kind of depth. The suspended forms overhead do not float so much as preside — patient, deliberate, occupying the space above the human eye line as if they have always been there and always will be.",
    alt: "Wide view of a blue art installation with fish sculptures hanging from the ceiling."
  },
  {
    file: "IMG_5921.JPG",
    title: "Deeper In",
    chapter: "Gallery IV",
    description:
      "The further in you go, the less the room resembles a room. What the light outlines here is not architecture — it is threshold. The figures moving through it are not walking toward something so much as becoming part of how the space continues.",
    alt: "People walking through a blue neon-lit museum installation."
  },
  {
    file: "IMG_5922.JPG",
    title: "Dissolved In Light",
    chapter: "Gallery IV",
    description:
      "The installation's final argument is made through erasure. Faces, expressions, the particularity of each person — all of it surrendered to the glow. What the blue light keeps is presence without detail, which may be the most honest thing art can offer: the proof that someone stood here and was changed by it.",
    alt: "Silhouetted visitors inside a bright blue immersive art exhibit."
  },
  {
    file: "IMG_5923.JPG",
    title: "The Last Room",
    chapter: "Gallery IV",
    description:
      "Every exhibit has a moment where it stops asking to be understood and simply asks to be felt. This is that moment. The figures have grown quieter, the room has grown larger, and what remains between them is something the visit has been building toward all along.",
    alt: "Visitors standing in a glowing blue room with hanging sea-inspired art pieces."
  }
];

document.body.classList.add("js-enhanced");

const additionalMuseumNumbers = [
  3562, 3564, 3565, 3566, 3570, 3574, 3575, 3580, 3581, 3583, 3595, 3597, 3598, 3600, 3601, 3609, 3610, 3623, 3661, 3662,
  3665, 3670, 3671, 3672, 3673, 3674, 3677, 3678, 3679, 3680, 3682, 3683, 3685, 3688, 3689, 3690, 3691, 3693, 3697, 3698,
  3700, 3701, 3703, 3704, 3705, 3707, 3709, 3710, 3711, 3712, 3714, 3716, 3718, 3720, 3721, 3723, 3725, 3726, 3728, 3729,
  3730, 3731, 3733, 3735, 3738, 3739, 3740, 3741, 3746
];

const duplicateFiles = new Set(["IMG_5964.JPG", "IMG_3780.JPG", "IMG_3697.JPG", "IMG_3701.JPG", "IMG_3728.JPG"]);
const topArtworkFiles = ["IMG_3610.JPG", "IMG_3665.JPG", "IMG_3688.JPG", "IMG_3716.JPG", "IMG_3740.JPG"];
const artMoodPhrases = [
  "Soft light and layered texture let each room read like its own small installation.",
  "Across the sequence, painted walls and staged interiors keep shifting the emotional temperature of the work.",
  "The strongest frames hold a balance between portraiture and the architecture around it.",
  "Color does most of the storytelling here: green, stone, gold, and finally electric blue."
];
const teamMembers = [
  "BAUTISTA, LYNDON A.",
  "GARCIA, JAYVIE G.",
  "ALIPOYO, ANGELICA PAULINE G.",
  "CANTO, CHRISTIAN RAYNALD",
  "ANDAYA, EILIS MAE S.",
  "LEANO, TRICIA SALAZAR",
  "BIACAN, TIFFANY QUENN DIAZ",
  "PARAS, KURT JERSEY V.",
  "AGOSTO, LIEZEL JERAINE I.",
  "CORPUZ, STEPHANIE VICTORIO"
];
const teamPhotoSlides = [
  {
    file: "IMG_3775.JPG",
    alt: "Team photo in front of the green gallery wall.",
    caption: "At the green wall gallery."
  },
  {
    file: "IMG_3779.JPG",
    alt: "Friends posing in a museum space with stone-inspired architecture.",
    caption: "Inside the ruins-inspired set."
  },
  {
    file: "IMG_5964.JPG",
    alt: "Friends posing with museum artworks in the background.",
    caption: "Another gallery group shot."
  },
  {
    file: "IMG_3780.JPG",
    alt: "Team portrait in the ruins-inspired museum set.",
    caption: "The gathering in Gallery II."
  },
  {
    file: "IMG_3782.JPG",
    alt: "Group waving inside a dramatic museum installation.",
    caption: "Motion and energy in the room."
  },
  {
    file: "IMG_3781.JPG",
    alt: "Friends making playful hand gestures in front of a museum backdrop.",
    caption: "Playful moment in Gallery II."
  },
  {
    file: "IMG_5869.JPG",
    alt: "Students standing in front of a projected sunset image.",
    caption: "Before the light changed."
  },
  {
    file: "IMG_5892.JPG",
    alt: "Students looking at an immersive blue installation.",
    caption: "First immersion."
  },
  {
    file: "IMG_5902.JPG",
    alt: "Group photo in the blue immersive museum room.",
    caption: "Inside the blue installation."
  },
  {
    file: "IMG_5911.JPG",
    alt: "Wide view of a blue installation with suspended fish forms.",
    caption: "Overhead, suspended."
  },
  {
    file: "IMG_5921.JPG",
    alt: "People walking through a blue neon-lit museum installation.",
    caption: "Deeper in."
  },
  {
    file: "IMG_5922.JPG",
    alt: "Silhouetted visitors inside a bright blue immersive exhibit.",
    caption: "Dissolved in light."
  },
  {
    file: "IMG_5923.JPG",
    alt: "Visitors standing in a glowing blue room with hanging art pieces.",
    caption: "The last room."
  }
];
const teamMemoryImageFiles = [
  "192e935e-f8a9-4f24-8888-4c333e595485.jpg",
  "1989178a-3885-43c0-8b74-087e74dc6f4b.jpg",
  "1eb65ad5-796f-4886-8a3b-048d6652186e.jpg",
  "2e60583e-543b-48f3-9496-da5d6b98c0dd.jpg",
  "5028528c-6069-46f7-9c55-0bf2046db168.jpg",
  "f09da2ea-4b7a-40fb-b0d5-314ad4a3a867.jpg",
  "f60dd5eb-6c70-473f-8b73-1ad88897dd32.jpg",
  "IMG_3570.HEIC",
  "IMG_3574.HEIC",
  "IMG_3575.HEIC",
  "IMG_3580.HEIC",
  "IMG_3775.JPG",
  "IMG_3779.JPG",
  "IMG_3780.JPG",
  "IMG_3781.JPG",
  "IMG_3782.JPG",
  "IMG_5869.JPG",
  "IMG_5892.JPG",
  "IMG_5902.JPG",
  "IMG_5911.JPG",
  "IMG_5921.JPG",
  "IMG_5922.JPG",
  "IMG_5923.JPG",
  "IMG_5964.JPG"
];
const teamMemoryVideoFiles = [
  "AQPXyDTQtFj3fK36NewqfshxGOH_rHZT5mv_NqW3ORNokjJyuUXr4-TwgSFKM6-OINIv_Rc4KMn_NJzEvG-P6-XQ3iOJuY0hM51hbk023Q.mp4",
  "VID_20260423_134031 (1).mp4",
  "VID_20260423_134031.mp4",
  "VID_20260423_134207.mp4",
  "VID_20260423_134303.mp4"
];
const hiGuysClipSources = [
  "assets/audio%20for%20team/2026-04-27%2018-09-43.mp4",
  "assets/audio%20for%20team/2026-04-27%2018-10-00.mp4",
  "assets/audio%20for%20team/2026-04-27%2018-10-19.mp4",
  "assets/audio%20for%20team/4.mp4"
];
const friendSadQuotes = [
  "Some friendships fade quietly, but the memories stay loud.",
  "We did not know those simple days would become the ones we miss most.",
  "The hardest part of growing up is outgrowing the people who felt like home.",
  "Even after years, some friends still visit us in our quietest thoughts.",
  "We promised forever, but life had a different plan.",
  "Not every goodbye is spoken; some are just slowly lived.",
  "The photos stayed the same, but the people in them kept moving away."
];
const phonographTracks = [
  {
    artist: "Ben&Ben",
    title: "Saranggola",
    files: ["ben-and-ben-saranggola.mp3.mp3", "ben-and-ben-saranggola.mp3"]
  },
  {
    artist: "Ed Sheeran",
    title: "Photograph",
    files: ["photograhp by ed sheeran.mp3", "photograph by ed sheeran.mp3"]
  }
];

let activeGalleryFilter = "all";
let revealObserver = null;

function chapterFromNumber(number) {
  if (number <= 3623) {
    return "The Passage";
  }
  if (number <= 3701) {
    return "The Atrium";
  }
  return "The Wing";
}

function buildAdditionalDescription(chapter, sequence) {
  const templates = {
    "The Passage": [
      "The work here is about in-between states — the pause before the next room, the residue of what was just seen. Circulation becomes its own form of attention.",
      "Not every image is an arrival. Some are about the quality of moving through, the way a corridor changes a person before they know the next room has already begun.",
      "The museum does not end at its exhibits. These transitional spaces hold their own kind of meaning — unhurried, unremarked, and for that reason, honest.",
      "What a person notices when they are not looking for anything in particular is often the truest record of where they were."
    ],
    "The Atrium": [
      "Space itself is the argument here. The room does not support the work — it is the work, and everything inside it is answering that proposition.",
      "Scale changes what the body knows. In rooms this large, the human figure stops being the measure of things and becomes one element among many.",
      "The geometry of exhibition architecture is never neutral. Every angle, every surface carries a decision about what deserves attention and how.",
      "To stand in a space like this is to feel the building thinking. The proportions are not incidental — they are the first thing the exhibit asks you to feel."
    ],
    "The Wing": [
      "By this point in the visit, the distance between viewer and work has closed. These images carry the particular warmth of people who have stopped performing for a space and started belonging to it.",
      "Something loosens in the later rooms. The poses are less composed, the attention more diffuse — and in that looseness, the photographs become more true.",
      "The exhibit does not end cleanly. It lingers in the people moving through its final spaces, in the way they carry themselves after hours of looking.",
      "There is a quality of presence in these images that only arrives after sustained time with art — a kind of quiet that is not disengagement but its opposite."
    ]
  };

  const list = templates[chapter] || templates["The Passage"];
  return list[(sequence - 1) % list.length];
}

function imagePath(fileName) {
  return `assets/images/${fileName}`;
}

function teamImagePath(fileName) {
  return `assets/team/${encodeURIComponent(fileName)}`;
}

function audioPath(fileName) {
  return `assets/audio/${encodeURIComponent(fileName)}`;
}

function stripExtension(fileName) {
  return fileName.replace(/\.[^/.]+$/, "");
}

function teamMemoryTitle(fileName, index, type) {
  if (/^IMG_/i.test(fileName)) {
    return stripExtension(fileName).replace(/_/g, " ");
  }

  const label = type === "video" ? "Memory Video" : "Memory Photo";
  return `${label} ${String(index + 1).padStart(2, "0")}`;
}

function teamMemoryDescription(fileName, type) {
  const extension = fileName.split(".").pop()?.toUpperCase() || "";
  if (type === "video") {
    return "Captured moment from our team memories collection.";
  }
  if (extension === "HEIC") {
    return "HEIC photo from the team folder. If it does not show in your browser, convert it to JPG.";
  }
  return "Friends and group memories from our shared museum day.";
}

function teamMemorySources(fileName) {
  const sources = [teamImagePath(fileName)];
  if (/\.heic$/i.test(fileName)) {
    const museumJpg = `assets/images/${stripExtension(fileName)}.JPG`;
    sources.push(museumJpg);
  }

  return Array.from(new Set(sources));
}

function setupMemoryImageFallback(img) {
  if (img.dataset.memoryFallbackBound === "true") {
    return;
  }

  img.dataset.memoryFallbackBound = "true";
  img.addEventListener("error", () => {
    const sources = (img.dataset.memorySources || "").split("||").filter(Boolean);
    const currentIndex = Number(img.dataset.memorySourceIndex || "0");
    const nextIndex = currentIndex + 1;

    if (nextIndex < sources.length) {
      img.dataset.memorySourceIndex = String(nextIndex);
      img.src = sources[nextIndex];

      const card = img.closest("[data-lightbox-image]");
      if (card) {
        card.dataset.lightboxImage = sources[nextIndex];
      }
      return;
    }

    img.style.display = "none";
    const card = img.closest(".memory-card, .memory-fade-stage");
    if (card && !card.querySelector(".image-warning")) {
      const warning = document.createElement("p");
      warning.className = "image-warning";
      warning.textContent = "Image unavailable in this browser copy.";
      card.appendChild(warning);
    }
  });
}

function toSlug(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function shuffleArray(items) {
  for (let index = items.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [items[index], items[swapIndex]] = [items[swapIndex], items[index]];
  }
}

const chapterSequenceCounter = {};
const additionalMuseumEntries = additionalMuseumNumbers.map((number) => {
  const chapter = chapterFromNumber(number);
  chapterSequenceCounter[chapter] = (chapterSequenceCounter[chapter] || 0) + 1;
  const sequence = chapterSequenceCounter[chapter];

  return {
    file: `IMG_${number}.JPG`,
    title: `${chapter} Study ${String(sequence).padStart(2, "0")}`,
    chapter,
    description: buildAdditionalDescription(chapter, sequence),
    alt: `${chapter} artwork photo ${number} from the museum trip.`
  };
});

const rawPhotoEntries = [...curatedPhotoEntries, ...additionalMuseumEntries];
const seenFiles = new Set();
const photoEntries = rawPhotoEntries.filter((photo) => {
  if (duplicateFiles.has(photo.file) || seenFiles.has(photo.file)) {
    return false;
  }
  seenFiles.add(photo.file);
  return true;
});

function getChapterCounts(entries) {
  return entries.reduce((accumulator, photo) => {
    accumulator[photo.chapter] = (accumulator[photo.chapter] || 0) + 1;
    return accumulator;
  }, {});
}

function getRandomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function getCircularIndex(index, total) {
  if (!total) {
    return 0;
  }

  return ((index % total) + total) % total;
}

function getVisibleGalleryCount(selectedFilter) {
  if (selectedFilter === "all") {
    return photoEntries.length;
  }

  return photoEntries.filter((photo) => toSlug(photo.chapter) === selectedFilter).length;
}

function updateGalleryCount(selectedFilter) {
  const count = getVisibleGalleryCount(selectedFilter);
  document.querySelectorAll("[data-gallery-count]").forEach((element) => {
    element.textContent = String(count);
  });
}

function updateMoodText() {
  const element = document.querySelector("[data-art-mood]");
  if (!element) {
    return;
  }

  element.textContent = getRandomItem(artMoodPhrases);
}

function buildHighlightMarkup(photo, index, badge) {
  return `
    <article
      class="highlight-card reveal"
      style="--delay: ${index * 70}ms"
      data-lightbox-image="${imagePath(photo.file)}"
      data-lightbox-alt="${photo.alt}"
      data-lightbox-title="${photo.title}"
      data-lightbox-chapter="${photo.chapter}"
      data-lightbox-description="${photo.description}"
    >
      <img src="${imagePath(photo.file)}" alt="${photo.alt}" loading="lazy" data-artwork="true">
      <div class="highlight-copy">
        <p class="highlight-badge">${badge}</p>
        <h3>${photo.title}</h3>
        <p class="highlight-chapter">${photo.chapter}</p>
        <p class="scroll-copy">${photo.highlightText || photo.description}</p>
      </div>
    </article>
  `;
}

function buildTopArtworkMarkup(photo, index) {
  const feature = photo.topFeature || {};
  return `
    <article
      class="highlight-card topwork-card reveal"
      style="--delay: ${index * 70}ms"
      data-topwork-select="${photo.file}"
      data-lightbox-image="${imagePath(photo.file)}"
      data-lightbox-alt="${photo.alt}"
      data-lightbox-title="${photo.title}"
      data-lightbox-chapter="${photo.chapter}"
      data-lightbox-description="${photo.description}"
    >
      <div class="topwork-rank">0${feature.rank || index + 1}</div>
      <img src="${imagePath(photo.file)}" alt="${photo.alt}" loading="lazy" data-artwork="true">
      <div class="highlight-copy">
        <div class="topwork-head">
          <p class="highlight-badge">Top 5</p>
          <p class="topwork-lens">${feature.lens || "Curatorial focus"}</p>
        </div>
        <h3>${photo.title}</h3>
        <p class="highlight-chapter">${photo.chapter}</p>
        <p class="scroll-copy">${feature.teaser || photo.highlightText || photo.description}</p>
      </div>
    </article>
  `;
}

function renderHomeHighlights() {
  const container = document.querySelector("[data-home-highlights]");
  const panel = document.querySelector("[data-topwork-panel]");
  if (!container) {
    return;
  }

  const items = topArtworkFiles
    .map((file) => photoEntries.find((photo) => photo.file === file))
    .filter(Boolean);

  container.innerHTML = items.map((photo, index) => buildTopArtworkMarkup(photo, index)).join("");
  if (panel) {
    renderTopArtworkPanel(items[0]);
  }
  observeNewRevealElements(container);
  wireImageFallbacks(container);

  container.querySelectorAll("[data-topwork-select]").forEach((card) => {
    const updatePanel = () => {
      const photo = items.find((item) => item.file === card.dataset.topworkSelect);
      if (photo) {
        renderTopArtworkPanel(photo);
      }
    };

    card.addEventListener("mouseenter", updatePanel);
    card.addEventListener("focusin", updatePanel);
  });
}

function renderTopArtworks() {
  const container = document.querySelector("[data-top-artworks]");
  const panel = document.querySelector("[data-topwork-panel]");
  if (!container) {
    return;
  }

  const items = topArtworkFiles
    .map((file) => photoEntries.find((photo) => photo.file === file))
    .filter(Boolean);

  container.innerHTML = items.map((photo, index) => buildTopArtworkMarkup(photo, index)).join("");
  if (panel) {
    renderTopArtworkPanel(items[0]);
  }
  observeNewRevealElements(container);
  wireImageFallbacks(container);

  container.querySelectorAll("[data-topwork-select]").forEach((card) => {
    const updatePanel = () => {
      const photo = items.find((item) => item.file === card.dataset.topworkSelect);
      if (photo) {
        renderTopArtworkPanel(photo);
      }
    };

    card.addEventListener("mouseenter", updatePanel);
    card.addEventListener("focusin", updatePanel);
  });
}

function renderTopArtworkPanel(photo) {
  const panel = document.querySelector("[data-topwork-panel]");
  if (!panel || !photo) {
    return;
  }

  const feature = photo.topFeature || {};
  panel.innerHTML = `
    <div class="topwork-panel-copy">
      <p class="eyebrow">Story fragment</p>
      <h3>${photo.title}</h3>
      <p class="topwork-panel-meta">Rank 0${feature.rank || 1} | ${feature.lens || photo.chapter}</p>
      <p class="topwork-story scroll-copy">${feature.story || feature.teaser || photo.description}</p>
    </div>
    <figure class="topwork-panel-media">
      <img src="${imagePath(photo.file)}" alt="${photo.alt}" loading="lazy" data-artwork="true">
    </figure>
  `;

  wireImageFallbacks(panel);
}

function renderGallerySpotlight() {
  const container = document.querySelector("[data-spotlight]");
  if (!container) {
    return;
  }

  const photo = getRandomItem(photoEntries);
  if (!photo) {
    container.innerHTML = '<div class="spotlight-empty">No spotlight image available.</div>';
    return;
  }

  container.innerHTML = `
    <article
      class="spotlight-card reveal"
      data-lightbox-image="${imagePath(photo.file)}"
      data-lightbox-alt="${photo.alt}"
      data-lightbox-title="${photo.title}"
      data-lightbox-chapter="${photo.chapter}"
      data-lightbox-description="${photo.description}"
    >
      <div class="spotlight-media">
        <img src="${imagePath(photo.file)}" alt="${photo.alt}" loading="lazy" data-artwork="true">
      </div>
      <div class="spotlight-copy">
        <p class="eyebrow">Wall spotlight</p>
        <h3>${photo.title}</h3>
        <p class="spotlight-chapter">${photo.chapter}</p>
        <p class="scroll-copy">${photo.description}</p>
      </div>
    </article>
  `;

  observeNewRevealElements(container);
  wireImageFallbacks(container);
}

function setGalleryFilter(selectedFilter) {
  const cards = document.querySelectorAll("#photo-grid .photo-card");
  cards.forEach((card) => {
    const shouldShow = selectedFilter === "all" || card.dataset.chapter === selectedFilter;
    card.classList.toggle("hidden", !shouldShow);
  });

  document.querySelectorAll("[data-filter-row] .filter-chip").forEach((chip) => {
    chip.classList.toggle("active", chip.dataset.filter === selectedFilter);
  });

  activeGalleryFilter = selectedFilter;
  updateGalleryCount(selectedFilter);
}

function renderGallery(selectedFilter = activeGalleryFilter) {
  const grid = document.getElementById("photo-grid");
  const filterRow = document.querySelector("[data-filter-row]");
  if (!grid || !filterRow) {
    return;
  }

  if (!photoEntries.length) {
    grid.innerHTML = '<div class="photo-empty">No photos are available at the moment.</div>';
    filterRow.innerHTML = "";
    updateGalleryCount("all");
    return;
  }

  grid.innerHTML = photoEntries
    .map((photo, index) => {
      const chapterSlug = toSlug(photo.chapter);
      return `
        <article
          class="photo-card reveal"
          data-chapter="${chapterSlug}"
          data-lightbox-image="${imagePath(photo.file)}"
          data-lightbox-alt="${photo.alt}"
          data-lightbox-title="${photo.title}"
          data-lightbox-chapter="${photo.chapter}"
          data-lightbox-description="${photo.description}"
          style="--delay: ${Math.min(index * 24, 320)}ms"
        >
          <img src="${imagePath(photo.file)}" alt="${photo.alt}" loading="lazy" data-artwork="true">
          <div class="photo-meta">
              <div class="photo-top">
                <h3>${photo.title}</h3>
                <span class="photo-tag">${photo.chapter}</span>
              </div>
              <p class="scroll-copy">${photo.description}</p>
            </div>
          </article>
      `;
    })
    .join("");

  const chapterCounts = getChapterCounts(photoEntries);
  const chapterOrder = ["Gallery I", "Gallery II", "Gallery III", "Gallery IV", "The Passage", "The Atrium", "The Wing"];
  const chips = [
    { label: `All (${photoEntries.length})`, value: "all" },
    ...Object.entries(chapterCounts)
      .sort(([a], [b]) => {
        const ai = chapterOrder.indexOf(a);
        const bi = chapterOrder.indexOf(b);
        if (ai === -1 && bi === -1) return a.localeCompare(b);
        if (ai === -1) return 1;
        if (bi === -1) return -1;
        return ai - bi;
      })
      .map(([chapter, count]) => ({
        label: `${chapter} (${count})`,
        value: toSlug(chapter)
      }))
  ];

  filterRow.innerHTML = chips
    .map(
      (chip) =>
        `<button type="button" class="filter-chip${chip.value === selectedFilter ? " active" : ""}" data-filter="${chip.value}">${chip.label}</button>`
    )
    .join("");

  filterRow.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      setGalleryFilter(chip.dataset.filter);
    });
  });

  setGalleryFilter(selectedFilter);
  observeNewRevealElements(grid);
  wireImageFallbacks(grid);
}

function shuffleGallery() {
  shuffleArray(photoEntries);
  renderGallery(activeGalleryFilter);
  renderGallerySpotlight();
}

function wireImageFallbacks(scope = document) {
  scope.querySelectorAll('img[data-artwork="true"]').forEach((img) => {
    if (img.dataset.fallbackBound === "true") {
      return;
    }

    img.dataset.fallbackBound = "true";
    img.addEventListener(
      "error",
      () => {
        img.style.display = "none";
        const meta = img.closest(".photo-card, .highlight-card, .spotlight-card")?.querySelector(".photo-meta, .highlight-copy, .spotlight-copy");
        if (meta && !meta.querySelector(".image-warning")) {
          const warning = document.createElement("p");
          warning.className = "image-warning";
          warning.textContent = "Image unavailable in this browser copy.";
          meta.appendChild(warning);
        }
      },
      { once: true }
    );
  });
}

function wireVideoFallbacks(scope = document) {
  scope.querySelectorAll('video[data-team-video="true"]').forEach((video) => {
    if (video.dataset.fallbackBound === "true") {
      return;
    }

    video.dataset.fallbackBound = "true";
    video.addEventListener(
      "error",
      () => {
        video.style.display = "none";
        const card = video.closest(".memory-video-card");
        if (card && !card.querySelector(".image-warning")) {
          const warning = document.createElement("p");
          warning.className = "image-warning";
          warning.textContent = "Video unavailable in this browser copy.";
          card.appendChild(warning);
        }
      },
      { once: true }
    );
  });
}

function renderTeamMemoriesGallery() {
  const imageGrid = document.querySelector("[data-team-memory-grid]");
  const videoGrid = document.querySelector("[data-team-video-grid]");
  if (!imageGrid && !videoGrid) {
    return;
  }

  if (imageGrid) {
    if (!teamMemoryImageFiles.length) {
      imageGrid.innerHTML = '<div class="photo-empty">No team photos found.</div>';
    } else {
      imageGrid.innerHTML = teamMemoryImageFiles
        .map((fileName, index) => {
          const sources = teamMemorySources(fileName);
          const source = sources[0];
          const sourcesList = sources.join("||");
          const title = teamMemoryTitle(fileName, index, "image");

          return `
            <article
              class="photo-card memory-card reveal"
              style="--delay: ${Math.min(index * 18, 320)}ms"
              data-lightbox-image="${source}"
              data-lightbox-alt="${title}"
              data-lightbox-title="${title}"
              data-lightbox-chapter="Team Memories"
              data-lightbox-description="Friends memory photo."
            >
              <img
                src="${source}"
                alt="${title}"
                loading="lazy"
                data-memory-image="true"
                data-memory-sources="${sourcesList}"
                data-memory-source-index="0"
              >
            </article>
          `;
        })
        .join("");
    }

    observeNewRevealElements(imageGrid);
    imageGrid.querySelectorAll('img[data-memory-image="true"]').forEach((img) => {
      setupMemoryImageFallback(img);
    });
  }

  if (videoGrid) {
    if (!teamMemoryVideoFiles.length) {
      videoGrid.innerHTML = '<div class="photo-empty">No team videos found.</div>';
    } else {
      videoGrid.innerHTML = teamMemoryVideoFiles
        .map((fileName, index) => {
          const source = teamImagePath(fileName);

          return `
            <article class="photo-card memory-video-card reveal" style="--delay: ${Math.min(index * 32, 240)}ms">
              <video controls preload="metadata" playsinline data-team-video="true">
                <source src="${source}" type="video/mp4">
              </video>
            </article>
          `;
        })
        .join("");
    }

    observeNewRevealElements(videoGrid);
    wireVideoFallbacks(videoGrid);
  }

  document.querySelectorAll("[data-team-image-count]").forEach((element) => {
    element.textContent = String(teamMemoryImageFiles.length);
  });

  document.querySelectorAll("[data-team-video-count]").forEach((element) => {
    element.textContent = String(teamMemoryVideoFiles.length);
  });
}

function initTeamMemoriesFadeShow() {
  const image = document.querySelector("[data-memory-fade-image]");
  if (!image || !teamMemoryImageFiles.length) {
    return;
  }

  const entries = teamMemoryImageFiles.map((fileName, index) => ({
    title: teamMemoryTitle(fileName, index, "image"),
    sources: teamMemorySources(fileName)
  }));

  let activeIndex = 0;
  let timer = null;
  const fadeDelay = 3600;
  const fadeSwapDelay = 340;

  const applySlide = (index) => {
    activeIndex = getCircularIndex(index, entries.length);
    const entry = entries[activeIndex];
    const firstSource = entry.sources[0];
    image.alt = entry.title;
    image.dataset.memorySources = entry.sources.join("||");
    image.dataset.memorySourceIndex = "0";
    image.src = firstSource;
  };

  const runNext = () => {
    image.classList.add("is-fading");
    window.setTimeout(() => {
      applySlide(activeIndex + 1);
      image.classList.remove("is-fading");
    }, fadeSwapDelay);
  };

  const stop = () => {
    if (!timer) {
      return;
    }

    window.clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    if (entries.length < 2) {
      return;
    }

    timer = window.setInterval(runNext, fadeDelay);
  };

  setupMemoryImageFallback(image);
  applySlide(0);
  start();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stop();
      return;
    }
    start();
  });
}

function initTeamTabPhonograph() {
  const recordDisc = document.querySelector("[data-record-disc]");
  const phonograph = document.querySelector("[data-phonograph]");
  const toggleButton = document.querySelector("[data-record-toggle]");
  const nextTrackButton = document.querySelector("[data-track-next]");
  const statusElement = document.querySelector("[data-player-status]");
  const audioNote = document.querySelector("[data-audio-note]");
  const audio = document.querySelector("[data-team-audio]");
  const videos = Array.from(document.querySelectorAll('video[data-team-video="true"]'));

  if (!audio || !toggleButton || !recordDisc || !phonograph) {
    return;
  }

  let activeTrackIndex = 0;
  let activeTrackFileIndex = 0;
  const baseMusicVolume = 0.84;
  const duckedMusicVolume = 0.28;
  let volumeFadeFrame = null;

  const getActiveTrack = () => phonographTracks[activeTrackIndex];
  const getActiveTrackFile = (track, fileIndex = activeTrackFileIndex) => track?.files?.[fileIndex] || "";

  const shouldDuckMusic = () => videos.some((video) => !video.paused && !video.muted && video.volume > 0);

  const fadeMusicVolumeTo = (target, duration = 260) => {
    const clampedTarget = Math.max(0, Math.min(1, target));
    const from = audio.volume;
    const delta = clampedTarget - from;
    if (Math.abs(delta) < 0.01) {
      audio.volume = clampedTarget;
      return;
    }

    if (volumeFadeFrame) {
      window.cancelAnimationFrame(volumeFadeFrame);
    }

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      audio.volume = from + delta * progress;
      if (progress < 1) {
        volumeFadeFrame = window.requestAnimationFrame(tick);
      } else {
        volumeFadeFrame = null;
      }
    };

    volumeFadeFrame = window.requestAnimationFrame(tick);
  };

  const syncMusicDucking = () => {
    const targetVolume = shouldDuckMusic() ? duckedMusicVolume : baseMusicVolume;
    fadeMusicVolumeTo(targetVolume);
  };

  const setPlayerState = (isPlaying) => {
    const activeTrack = getActiveTrack();
    const trackTitle = activeTrack?.title || "Music";
    const trackArtist = activeTrack?.artist || "Unknown artist";

    recordDisc.classList.toggle("is-spinning", isPlaying);
    phonograph.classList.toggle("playing", isPlaying);
    toggleButton.textContent = isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`;
    toggleButton.setAttribute("aria-pressed", String(isPlaying));

    if (statusElement) {
      statusElement.textContent = isPlaying
        ? `Now playing: ${trackArtist} - ${trackTitle}.`
        : `Ready to play ${trackArtist} - ${trackTitle}.`;
    }
  };

  const showAudioHelp = (track) => {
    if (!track) {
      return;
    }

    if (audioNote) {
      audioNote.hidden = false;
    }
    if (statusElement) {
      const options = (track.files || []).map((file) => `assets/audio/${file}`).join(" or ");
      statusElement.textContent = `Audio file not found. Check ${options}.`;
    }
  };

  const setTrackSource = (track, fileIndex = 0) => {
    const fileName = getActiveTrackFile(track, fileIndex);
    activeTrackFileIndex = fileIndex;
    audio.src = audioPath(fileName);
    audio.load();
  };

  const tryFallbackFile = (track) => {
    if (!track?.files?.length) {
      return false;
    }

    const nextFileIndex = activeTrackFileIndex + 1;
    if (nextFileIndex >= track.files.length) {
      return false;
    }

    setTrackSource(track, nextFileIndex);
    return true;
  };

  const loadTrack = (index) => {
    if (!phonographTracks.length) {
      return null;
    }

    activeTrackIndex = getCircularIndex(index, phonographTracks.length);
    const activeTrack = getActiveTrack();
    setTrackSource(activeTrack, 0);
    setPlayerState(false);
    syncMusicDucking();
    return activeTrack;
  };

  const playActiveTrack = async () => {
    const activeTrack = getActiveTrack();
    if (!activeTrack) {
      return;
    }

    try {
      await audio.play();
    } catch (error) {
      setPlayerState(false);
      showAudioHelp(activeTrack);
    }
  };

  toggleButton.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }

    await playActiveTrack();
  });

  if (nextTrackButton) {
    nextTrackButton.addEventListener("click", async () => {
      const wasPlaying = !audio.paused;
      const nextTrack = loadTrack(activeTrackIndex + 1);
      if (!nextTrack) {
        return;
      }

      if (audioNote) {
        audioNote.hidden = true;
      }

      if (wasPlaying) {
        await playActiveTrack();
      }
    });
  }

  videos.forEach((video) => {
    ["play", "pause", "ended", "volumechange"].forEach((eventName) => {
      video.addEventListener(eventName, syncMusicDucking);
    });
  });

  audio.addEventListener("loadeddata", () => {
    if (audioNote) {
      audioNote.hidden = true;
    }
  });

  audio.addEventListener("play", () => {
    if (audioNote) {
      audioNote.hidden = true;
    }
    setPlayerState(true);
    syncMusicDucking();
  });

  audio.addEventListener("pause", () => setPlayerState(false));

  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    setPlayerState(false);
  });

  audio.addEventListener("error", () => {
    const track = getActiveTrack();
    if (tryFallbackFile(track)) {
      playActiveTrack();
      return;
    }

    setPlayerState(false);
    showAudioHelp(track);
  });

  audio.volume = baseMusicVolume;
  const initialTrack = loadTrack(0);
  if (!initialTrack && statusElement) {
    statusElement.textContent = "No audio tracks configured.";
  }
}

function initHiGuysClipButton() {
  const button = document.querySelector("[data-hi-guys-toggle]");
  const clip = document.querySelector("[data-hi-guys-video]");
  const status = document.querySelector("[data-hi-guys-status]");

  if (!button || !clip || !hiGuysClipSources.length) {
    return;
  }

  let activeClipFileIndex = 0;
  let isSequencePlaying = false;

  const setState = (isPlaying) => {
    button.setAttribute("aria-pressed", String(isPlaying));
    if (status) {
      if (isPlaying) {
        status.textContent = `Playing "hi guys" ${activeClipFileIndex + 1}/${hiGuysClipSources.length}.`;
      } else {
        status.textContent = 'Tap "hi guys" to play all clips.';
      }
    }
  };

  const setClipSource = (fileIndex = 0) => {
    activeClipFileIndex = Math.max(0, Math.min(fileIndex, hiGuysClipSources.length - 1));
    clip.src = hiGuysClipSources[activeClipFileIndex];
    clip.load();
  };

  const stopSequence = () => {
    isSequencePlaying = false;
    clip.pause();
    clip.currentTime = 0;
    setClipSource(0);
    setState(false);
  };

  const playCurrentClip = async () => {
    try {
      await clip.play();
      setState(true);
      return true;
    } catch (error) {
      return false;
    }
  };

  const playFromIndex = async (index) => {
    if (!isSequencePlaying) {
      return;
    }

    setClipSource(index);
    const played = await playCurrentClip();
    if (played) {
      return;
    }

    const nextIndex = activeClipFileIndex + 1;
    if (nextIndex < hiGuysClipSources.length) {
      await playFromIndex(nextIndex);
      return;
    }

    isSequencePlaying = false;
    setState(false);
    if (status) {
      status.textContent = `Cannot play clips. Check ${hiGuysClipSources.join(" or ")}.`;
    }
  };

  button.addEventListener("click", async () => {
    if (isSequencePlaying) {
      stopSequence();
      return;
    }

    isSequencePlaying = true;
    await playFromIndex(0);
  });

  clip.addEventListener("ended", async () => {
    if (!isSequencePlaying) {
      return;
    }

    const nextIndex = activeClipFileIndex + 1;
    if (nextIndex < hiGuysClipSources.length) {
      await playFromIndex(nextIndex);
      return;
    }

    stopSequence();
  });

  clip.addEventListener("pause", () => {
    if (!isSequencePlaying) {
      setState(false);
    }
  });

  clip.addEventListener("error", async () => {
    if (!isSequencePlaying) {
      setState(false);
      return;
    }

    const nextIndex = activeClipFileIndex + 1;
    if (nextIndex < hiGuysClipSources.length) {
      await playFromIndex(nextIndex);
      return;
    }

    stopSequence();
  });

  setClipSource(0);
  setState(false);
}

function initGalleryActions() {
  const shuffleButton = document.getElementById("shuffle-gallery");
  if (shuffleButton) {
    shuffleButton.addEventListener("click", () => {
      shuffleButton.disabled = true;
      shuffleGallery();
      window.setTimeout(() => {
        shuffleButton.disabled = false;
      }, 350);
    });
  }

  const moodButton = document.getElementById("refresh-mood");
  if (moodButton) {
    moodButton.addEventListener("click", updateMoodText);
  }
}

function initTeamFeature() {
  const teamList = document.querySelector("[data-team-members]");
  const photoElement = document.querySelector("[data-team-photo]");
  const captionElement = document.querySelector("[data-team-caption]");
  const dotsContainer = document.querySelector("[data-team-dots]");
  const quoteElement = document.querySelector("[data-friend-quote]");
  const prevButton = document.querySelector("[data-team-prev]");
  const nextButton = document.querySelector("[data-team-next]");
  const recordLabel = document.querySelector("[data-record-label]");
  const recordDisc = document.querySelector("[data-record-disc]");
  const phonograph = document.querySelector("[data-phonograph]");
  const toggleButton = document.querySelector("[data-record-toggle]");
  const nextTrackButton = document.querySelector("[data-track-next]");
  const statusElement = document.querySelector("[data-player-status]");
  const audioNote = document.querySelector("[data-audio-note]");
  const audio = document.querySelector("[data-team-audio]");

  if (teamList) {
    teamList.innerHTML = teamMembers.map((member) => `<li>${member}</li>`).join("");
  }

  if (!photoElement || !captionElement || !dotsContainer || !prevButton || !nextButton || !teamPhotoSlides.length) {
    return;
  }

  let activeSlide = 0;
  let autoSlideTimer = null;
  const autoSlideDelay = 3200;

  const renderSlide = () => {
    const photo = teamPhotoSlides[activeSlide];
    const source = teamImagePath(photo.file);

    photoElement.src = source;
    photoElement.alt = photo.alt;
    captionElement.textContent = photo.caption;

    if (recordLabel) {
      recordLabel.src = source;
      recordLabel.alt = `Record label showing ${photo.caption.toLowerCase()}`;
    }

    dotsContainer.querySelectorAll("[data-team-dot]").forEach((dot) => {
      const index = Number(dot.dataset.teamDot);
      dot.classList.toggle("active", index === activeSlide);
    });

    if (quoteElement && friendSadQuotes.length) {
      const quoteIndex = activeSlide % friendSadQuotes.length;
      quoteElement.textContent = `"${friendSadQuotes[quoteIndex]}"`;
    }
  };

  const showSlide = (index) => {
    activeSlide = getCircularIndex(index, teamPhotoSlides.length);
    renderSlide();
  };

  const stopAutoSlide = () => {
    if (!autoSlideTimer) {
      return;
    }

    window.clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  };

  const startAutoSlide = () => {
    stopAutoSlide();
    if (teamPhotoSlides.length < 2) {
      return;
    }

    autoSlideTimer = window.setInterval(() => {
      showSlide(activeSlide + 1);
    }, autoSlideDelay);
  };

  const restartAutoSlide = () => {
    startAutoSlide();
  };

  dotsContainer.innerHTML = teamPhotoSlides
    .map(
      (_, index) =>
        `<button type="button" class="team-dot${index === 0 ? " active" : ""}" data-team-dot="${index}" aria-label="Show group photo ${index + 1}"></button>`
    )
    .join("");

  dotsContainer.querySelectorAll("[data-team-dot]").forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.teamDot));
      restartAutoSlide();
    });
  });

  prevButton.addEventListener("click", () => {
    showSlide(activeSlide - 1);
    restartAutoSlide();
  });
  nextButton.addEventListener("click", () => {
    showSlide(activeSlide + 1);
    restartAutoSlide();
  });

  renderSlide();
  startAutoSlide();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAutoSlide();
      return;
    }
    startAutoSlide();
  });

  if (!audio || !toggleButton || !recordDisc || !phonograph) {
    return;
  }

  let activeTrackIndex = 0;
  let activeTrackFileIndex = 0;

  const getActiveTrack = () => phonographTracks[activeTrackIndex];
  const getActiveTrackFile = (track, fileIndex = activeTrackFileIndex) => track?.files?.[fileIndex] || "";

  const setPlayerState = (isPlaying) => {
    const activeTrack = getActiveTrack();
    const trackTitle = activeTrack?.title || "Music";
    const trackArtist = activeTrack?.artist || "Unknown artist";

    recordDisc.classList.toggle("is-spinning", isPlaying);
    phonograph.classList.toggle("playing", isPlaying);
    toggleButton.textContent = isPlaying ? `Pause ${trackTitle}` : `Play ${trackTitle}`;
    toggleButton.setAttribute("aria-pressed", String(isPlaying));

    if (statusElement) {
      statusElement.textContent = isPlaying
        ? `Now playing: ${trackArtist} - ${trackTitle}.`
        : `Ready to play ${trackArtist} - ${trackTitle}.`;
    }
  };

  const showAudioHelp = (track) => {
    if (!track) {
      return;
    }

    if (audioNote) {
      audioNote.hidden = false;
    }
    if (statusElement) {
      const options = (track.files || []).map((file) => `assets/audio/${file}`).join(" or ");
      statusElement.textContent = `Audio file not found. Check ${options}.`;
    }
  };

  const setTrackSource = (track, fileIndex = 0) => {
    const fileName = getActiveTrackFile(track, fileIndex);
    activeTrackFileIndex = fileIndex;
    audio.src = audioPath(fileName);
    audio.load();
  };

  const tryFallbackFile = (track) => {
    if (!track?.files?.length) {
      return false;
    }

    const nextFileIndex = activeTrackFileIndex + 1;
    if (nextFileIndex >= track.files.length) {
      return false;
    }

    setTrackSource(track, nextFileIndex);
    return true;
  };

  const loadTrack = (index) => {
    if (!phonographTracks.length) {
      return null;
    }

    activeTrackIndex = getCircularIndex(index, phonographTracks.length);
    const activeTrack = getActiveTrack();
    setTrackSource(activeTrack, 0);
    setPlayerState(false);
    return activeTrack;
  };

  const playActiveTrack = async () => {
    const activeTrack = getActiveTrack();
    if (!activeTrack) {
      return;
    }

    try {
      await audio.play();
    } catch (error) {
      setPlayerState(false);
      showAudioHelp(activeTrack);
    }
  };

  toggleButton.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }

    await playActiveTrack();
  });

  if (nextTrackButton) {
    nextTrackButton.addEventListener("click", async () => {
      const wasPlaying = !audio.paused;
      const nextTrack = loadTrack(activeTrackIndex + 1);
      if (!nextTrack) {
        return;
      }

      if (audioNote) {
        audioNote.hidden = true;
      }

      if (wasPlaying) {
        await playActiveTrack();
      }
    });
  }

  audio.addEventListener("loadeddata", () => {
    if (audioNote) {
      audioNote.hidden = true;
    }
  });

  audio.addEventListener("play", () => {
    if (audioNote) {
      audioNote.hidden = true;
    }
    setPlayerState(true);
  });

  audio.addEventListener("pause", () => setPlayerState(false));

  audio.addEventListener("ended", () => {
    audio.currentTime = 0;
    setPlayerState(false);
  });

  audio.addEventListener("error", () => {
    const track = getActiveTrack();
    if (tryFallbackFile(track)) {
      playActiveTrack();
      return;
    }

    setPlayerState(false);
    showAudioHelp(track);
  });

  const initialTrack = loadTrack(0);
  if (!initialTrack && statusElement) {
    statusElement.textContent = "No audio tracks configured.";
  }
}

function updateLiveStats() {
  const chapterTotal = Object.keys(getChapterCounts(photoEntries)).length;
  const totalPhotos = photoEntries.length;

  document.querySelectorAll("[data-total-photos]").forEach((element) => {
    element.textContent = String(totalPhotos);
  });

  document.querySelectorAll("[data-total-chapters]").forEach((element) => {
    element.textContent = String(chapterTotal);
  });

  updateGalleryCount(activeGalleryFilter);
}

function initMenu() {
  const button = document.querySelector("[data-menu-btn]");
  const nav = document.querySelector("[data-nav]");

  if (!button || !nav) {
    return;
  }

  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open", !expanded);
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 720) {
      button.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    }
  });
}

function initLightbox() {
  const markup = `
    <div class="lightbox" data-lightbox hidden>
      <div class="lightbox-backdrop" data-lightbox-close></div>
      <div class="lightbox-dialog" role="dialog" aria-modal="true" aria-label="Artwork preview">
        <button class="lightbox-close" type="button" aria-label="Close preview" data-lightbox-close>&times;</button>
        <div class="lightbox-media">
          <img src="" alt="" data-lightbox-img>
        </div>
        <div class="lightbox-copy">
          <p class="eyebrow" data-lightbox-chapter></p>
          <h2 data-lightbox-title></h2>
          <p data-lightbox-description></p>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", markup);

  const lightbox = document.querySelector("[data-lightbox]");
  const lightboxImg = lightbox?.querySelector("[data-lightbox-img]");
  const lightboxTitle = lightbox?.querySelector("[data-lightbox-title]");
  const lightboxChapter = lightbox?.querySelector("[data-lightbox-chapter]");
  const lightboxDescription = lightbox?.querySelector("[data-lightbox-description]");

  if (!lightbox || !lightboxImg || !lightboxTitle || !lightboxChapter || !lightboxDescription) {
    return;
  }

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.classList.remove("lightbox-open");
    lightboxImg.src = "";
    lightboxImg.alt = "";
  };

  const openLightbox = (card) => {
    lightboxImg.src = card.dataset.lightboxImage || "";
    lightboxImg.alt = card.dataset.lightboxAlt || "";
    lightboxTitle.textContent = card.dataset.lightboxTitle || "";
    lightboxChapter.textContent = card.dataset.lightboxChapter || "";
    lightboxDescription.textContent = card.dataset.lightboxDescription || "";
    lightbox.hidden = false;
    document.body.classList.add("lightbox-open");
  };

  document.addEventListener("click", (event) => {
    const closeTrigger = event.target.closest("[data-lightbox-close]");
    if (closeTrigger) {
      closeLightbox();
      return;
    }

    const card = event.target.closest(".highlight-card, .photo-card, .spotlight-card");
    if (!card || !card.dataset.lightboxImage) {
      return;
    }

    openLightbox(card);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !lightbox.hidden) {
      closeLightbox();
    }
  });
}

function initReveal() {
  const elements = document.querySelectorAll(".reveal");
  if (!elements.length) {
    return;
  }

  const showAll = () => {
    elements.forEach((element) => element.classList.add("is-visible"));
  };

  if (!("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.14,
      rootMargin: "0px 0px -8% 0px"
    }
  );

  elements.forEach((element) => revealObserver.observe(element));
  window.setTimeout(showAll, 1400);
}

function observeNewRevealElements(container) {
  const elements = container.querySelectorAll(".reveal");
  if (!elements.length) {
    return;
  }

  if (!revealObserver) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  elements.forEach((element) => revealObserver.observe(element));
}

function setYear() {
  const year = String(new Date().getFullYear());
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = year;
  });
}

try {
  initReveal();
  renderHomeHighlights();
  renderTopArtworks();
  renderGallery();
  renderGallerySpotlight();
  updateMoodText();
  initTeamFeature();
  renderTeamMemoriesGallery();
  initTeamMemoriesFadeShow();
  initTeamTabPhonograph();
  initHiGuysClipButton();
  initGalleryActions();
  wireImageFallbacks();
  updateLiveStats();
  initMenu();
  initLightbox();
  setYear();
} catch (error) {
  console.error("Museum script initialization failed:", error);
}
