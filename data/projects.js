window.PORTFOLIO_CATEGORIES = [
  {id: "videos", label: "Videos"},
  {id: "cover-art", label: "Cover Art"},
  {id: "posters", label: "Posters"},
  {id: "merch-cd", label: "Merch & CD"},
  {id: "logo", label: "Logo"}
];

const workImage = (id, index = null, label = "Artwork") => {
  const suffix = index === null ? "" : `-${String(index).padStart(2, "0")}`;
  const path = `assets/work/`;
  return {
    thumb: `${path}thumbs/${id}${suffix}.webp`,
    preview: `${path}previews/${id}${suffix}.webp`,
    label
  };
};

window.PORTFOLIO_PROJECTS = [
  {id: "gasnior-na-medal-video", category: "videos", title: "Gaśnior feat. gzuball - Na medal [Official Music Video]", videoId: "mBTn0BZ8U0g", roles: ["Editor", "VFX", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/mBTn0BZ8U0g/hqdefault.jpg", label: "Video"}]},
  {id: "gasnior-how-do-you-feel-video", category: "videos", title: "Gaśnior - HOW DO YOU FEEL [Official Music Video]", videoId: "Xyhh_1F0Djc", roles: ["Editor", "VFX", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/Xyhh_1F0Djc/hqdefault.jpg", label: "Video"}]},
  {id: "gasnior-mindset-video", category: "videos", title: "GAŚNIOR - MINDSET (OFFICIAL VIDEO)", videoId: "hWmFREFJLWQ", roles: ["Editor", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/hWmFREFJLWQ/hqdefault.jpg", label: "Video"}]},
  {id: "gasnior-3-lata-wstecz-video", category: "videos", title: "Gaśnior - 3 lata wstecz [prod. Kubsy]", videoId: "8Q5N4mMcGBk", roles: ["Editor", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/8Q5N4mMcGBk/hqdefault.jpg", label: "Video"}]},
  {id: "gasnior-japonia-video", category: "videos", title: "Gaśnior - Japonia [prod. Cobra]", videoId: "68xUa_rPLZ0", roles: ["Editor", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/68xUa_rPLZ0/hqdefault.jpg", label: "Video"}]},
  {id: "frvnek-origami-video", category: "videos", title: "FRVNEK - ORIGAMI (Official Music Video)", videoId: "BkwvIrbf5q8", roles: ["Editor", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/BkwvIrbf5q8/hqdefault.jpg", label: "Video"}]},
  {id: "frvnek-pare-tatuazy-video", category: "videos", title: "FRVNEK - PARĘ TATUAŻY (Official Music Video)", videoId: "uHNWEaEup64", roles: ["Editor", "VFX"], images: [{thumb: "https://i.ytimg.com/vi/uHNWEaEup64/hqdefault.jpg", label: "Video"}]},
  {id: "sy-sen-sie-spelni-video", category: "videos", title: "SY - Sen Się Spełni? (prod.Mongwok) [OFFICIAL VIDEO]", videoId: "xlSIO1Ks0Vg", roles: ["Editor", "VFX", "Creative Direction"], images: [{thumb: "https://i.ytimg.com/vi/xlSIO1Ks0Vg/hqdefault.jpg", label: "Video"}]},

  {id: "gasnior-bleeding", category: "cover-art", title: "Gaśnior – Bleeding", caption: "Cover art", images: [workImage("cover-01-gasnior-bleeding")]},
  {id: "gasnior-na-medal", category: "cover-art", title: "Gaśnior feat. gzuball – Na medal", caption: "Cover art", images: [workImage("cover-02-gasnior-na-medal")]},
  {id: "gasnior-presea25n", category: "cover-art", title: "Gaśnior – Presea25n", caption: "Cover art", images: [workImage("cover-03-gasnior-presea25n")]},
  {id: "intergalaktyka", category: "cover-art", title: "Urbek & Tuszek – Intergalaktyka", caption: "Cover art", images: [workImage("cover-04-intergalaktyka")]},
  {id: "frvnek-origami", category: "cover-art", title: "frvnek – Origami", caption: "Cover art", images: [workImage("cover-05-frvnek-origami")]},
  {id: "blx-lost-tape-vol-2", category: "cover-art", title: "BLX – Lost Tape vol. 2", caption: "Cover art, typography", images: [workImage("cover-06-blx-lost-tape-vol-2", 1), workImage("cover-06-blx-lost-tape-vol-2", 2)]},
  {id: "walka", category: "cover-art", title: "fez & dejlox – Walka", caption: "Cover art, typography", images: [workImage("cover-07-fez-dejlox-walka")]},
  {id: "wbrew-opozycji-cover", category: "cover-art", title: "lockedigor – Wbrew opozycji", caption: "Cover art, logo mark", images: [workImage("cover-08-wbrew-opozycji")]},
  {id: "oswiecenie", category: "cover-art", title: "pralicz – Oświecenie", caption: "Concept, typography", images: [workImage("cover-09-pralicz-oswiecenie", 1), workImage("cover-09-pralicz-oswiecenie", 2)]},

  {id: "spirit-agency-koncert", category: "posters", title: "Spirit Agency – Koncert", caption: "Poster", images: [workImage("poster-01-spirit-agency-koncert")]},
  {id: "kowarski-przeglad-hiphopowy", category: "posters", title: "Kowarski Przegląd Hiphopowy", caption: "Poster", images: [workImage("poster-02-kowarski-przeglad-hiphopowy")]},
  {id: "miksuj-styl", category: "posters", title: "Miksuj Styl", caption: "Concept poster", images: [workImage("poster-03-miksuj-styl")]},

  {id: "gasnior-bleeding-cd", category: "merch-cd", title: "Gaśnior – Bleeding", caption: "CD design", images: [workImage("merch-01-gasnior-bleeding-cd", 1, "CD mockup"), workImage("merch-01-gasnior-bleeding-cd", 2, "Disc artwork"), workImage("merch-01-gasnior-bleeding-cd", 3, "Tracklist"), workImage("merch-01-gasnior-bleeding-cd", 4, "CD graphic")]},
  {id: "biedra-deficyt", category: "merch-cd", title: "Biedra — Deficyt", caption: "T-shirt, CD design", images: [workImage("merch-02-biedra-deficyt-tshirt", 1, "T-shirt — front"), workImage("merch-02-biedra-deficyt-tshirt", 2, "T-shirt — back"), workImage("merch-03-biedra-deficyt-cd", null, "CD design / packaging")]},
  {id: "rabit-tshirt", category: "merch-cd", title: "Rabit", caption: "T-shirt", images: [workImage("merch-04-rabit-tshirt")]},

  {id: "rabit-logo", category: "logo", title: "Rabit", caption: "Logo", surface: "light", images: [workImage("logo-01-rabit")]},
  {id: "wbrew-opozycji-logo", category: "logo", title: "Wbrew opozycji", caption: "Logo mark", images: [workImage("logo-02-wbrew-opozycji")]},
  {id: "othervein-logo", category: "logo", title: "OTHERVEIN", caption: "Logo mark", images: [workImage("logo-03-othervein")]}
];
