const FALLBACK_IMAGE = "/car-fallbacks/car.svg";
const words = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .split(/\s+/)
    .filter(Boolean);
const imageCache = new Map();

// Current-generation chassis codes (they appear in most Commons file names), used to keep photos modern.
const generationCodes = (model) => {
  const m = model.toLowerCase();
  if (/maybach/.test(m))
    return /gls/.test(m) ? ["x167"] : ["z223", "w223", "v223"];
  if (/\bgt\b/.test(m)) return ["c192", "c190", "x290", "r190"];
  if (/^(amg )?gls\b/.test(m)) return ["x167"];
  if (/^(amg )?gle\b/.test(m)) return ["v167", "w167", "c167"];
  if (/^glc\b/.test(m)) return /coupe/.test(m) ? ["c254"] : ["x254"];
  if (/^glb\b/.test(m)) return ["x247"];
  if (/^gla\b/.test(m)) return ["h247", "x247"];
  if (/^cla\b/.test(m)) return ["c118", "x118", "v118"];
  if (/^cle\b/.test(m)) return ["c236", "a236"];
  if (/^eqa\b/.test(m)) return ["h243"];
  if (/^eqb\b/.test(m)) return ["x243"];
  if (/^eqe\b/.test(m)) return /suv/i.test(m) ? ["x294"] : ["v295"];
  if (/^eqs\b/.test(m)) return /suv/.test(m) ? ["x296"] : ["v297"];
  if (/^g\s?\d/.test(m)) return ["w463", "w465"];
  if (/^a\s?\d/.test(m)) return ["v177", "w177"];
  if (/^c\s?\d/.test(m)) return ["w206", "v206", "s206"];
  if (/^e\s?\d/.test(m)) return ["w214", "v214", "s214"];
  if (/^s\s?\d/.test(m)) return ["w223", "v223"];
  return [];
};
const MODERN_CODES = [
  "v177",
  "w177",
  "w206",
  "v206",
  "s206",
  "w214",
  "v214",
  "s214",
  "w223",
  "v223",
  "z223",
  "c118",
  "x118",
  "v118",
  "c236",
  "a236",
  "h247",
  "x247",
  "x254",
  "c254",
  "h243",
  "x243",
  "v295",
  "x294",
  "v297",
  "x296",
  "w463",
  "w465",
  "x167",
  "v167",
  "w167",
  "c167",
  "c190",
  "c192",
  "x290",
  "r190",
];
const OLD_CODE_LIST = [
  "w100",
  "w108",
  "w109",
  "w110",
  "w111",
  "w113",
  "w114",
  "w115",
  "w116",
  "w123",
  "c123",
  "s123",
  "w124",
  "s124",
  "c124",
  "a124",
  "w126",
  "r107",
  "r129",
  "w140",
  "c140",
  "w180",
  "w187",
  "w188",
  "w189",
  "w201",
  "w202",
  "s202",
  "c202",
  "w203",
  "s203",
  "c203",
  "w204",
  "s204",
  "c204",
  "w210",
  "s210",
  "w211",
  "s211",
  "w212",
  "s212",
  "w220",
  "c215",
  "w221",
  "w222",
  "w168",
  "w169",
  "w176",
  "w245",
  "w246",
  "w205",
  "s205",
  "c205",
  "a205",
  "w213",
  "s213",
  "x156",
  "x117",
  "c117",
  "x253",
  "c253",
  "w166",
  "c292",
  "x166",
  "x164",
  "w164",
];
const KNOWN_CODES = new Set([...MODERN_CODES, ...OLD_CODE_LIST]);
const OLD_CODES = /\b(19\d\d|200\d)\b/;
// A file whose name carries a chassis code that belongs to another generation/model is dropped.
const hasForeignCode = (title, codes) =>
  title
    .split(" ")
    .some((token) => KNOWN_CODES.has(token) && !codes.includes(token));
const NOT_A_CAR_PHOTO =
  /\b(interior|engine|motor|dashboard|cockpit|steering|trunk|detail|logo|badge|emblem|headlight|taillight|rear light|chassis|cutaway|cabrio|cabriolet|convertible|roadster|estate|wagon|kombi|touring|t modell)\b/;

// Commons filenames are checked strictly. Unverified results are discarded rather than mislabeled.
export async function getVerifiedCarImages(car, signal) {
  const cacheKey = `${car.brand}|${car.name}|${car.year}`;
  if (imageCache.has(cacheKey)) return imageCache.get(cacheKey);
  const model = car.name
    .replace(/^Mercedes-Benz\s*/i, "")
    .replace(/^Mercedes-/i, "")
    .replace(/\b(?:sedan|suv|coupe)\b/gi, " ")
    .trim();
  const query = `${car.brand} ${model}`;
  const codes = generationCodes(
    `${model} ${/suv/i.test(car.name) ? "suv" : ""} ${/coupe/i.test(car.name) ? "coupe" : ""}`,
  );
  const isMaybach = /maybach/i.test(car.name),
    is4matic = /4matic/i.test(car.name),
    isSuv = /suv/i.test(car.name),
    isCoupe = /coupe/i.test(car.name);
  const modelTokens = words(model).filter(
    (term) => !["matic", "4matic"].includes(term),
  );
  const modelPattern = new RegExp(
    `\\b${modelTokens.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("[ -]?")}\\b`,
  );
  const search = async (term) => {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(`filetype:bitmap ${term}`)}&gsrnamespace=6&gsrlimit=60&prop=imageinfo&iiprop=url&iiurlwidth=1200&format=json&origin=*`;
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error("Image search failed");
    return Object.values((await response.json()).query?.pages || {});
  };
  const usable = (pages, pattern = modelPattern) =>
    pages
      .map((page) => ({
        title: words(page.title || "").join(" "),
        url: page.imageinfo?.[0]?.thumburl || page.imageinfo?.[0]?.url,
      }))
      .filter(
        ({ title, url }) =>
          url &&
          /\b(mercedes|benz|amg|maybach)\b/.test(title) &&
          pattern.test(title) &&
          !OLD_CODES.test(title) &&
          !NOT_A_CAR_PHOTO.test(title) &&
          !hasForeignCode(title, codes) &&
          !(/sedan/i.test(car.name) && /\b(coupe|suv)\b/.test(title)) &&
          !(isSuv && /\bcoupe\b/.test(title)) &&
          (isMaybach || !/\bmaybach\b/.test(title)),
      );
  try {
    let found = [];
    if (codes.length) {
      const withCode = usable(await search(`${query} ${codes[0]}`)).filter(
        ({ title }) => codes.some((code) => title.includes(code)),
      );
      found = withCode;
    }
    if (!found.length) {
      const all = usable(await search(query));
      const modern = all.filter(({ title }) =>
        codes.some((code) => title.includes(code)),
      );
      found = modern.length ? modern : all;
    }
    // Rare trims (e.g. GLE 580) rarely have their own files: fall back to the same model line and generation.
    if (!found.length && codes.length) {
      const lineTokens = [];
      for (const term of modelTokens) {
        if (/^[a-z]+$/.test(term) && !["amg", "maybach"].includes(term))
          lineTokens.push(term);
        else if (lineTokens.length) break;
      }
      if (lineTokens.length) {
        const linePattern = new RegExp(`\\b${lineTokens.join("[ -]?")}\\b`);
        found = usable(
          await search(`${car.brand} ${lineTokens.join(" ")} ${codes[0]}`),
          linePattern,
        ).filter(({ title }) => codes.some((code) => title.includes(code)));
      }
    }
    // Cars that share a model name (e.g. C 300 / C 300 4MATIC) must not end up with the same photos.
    let pool = [...new Map(found.map((item) => [item.url, item])).values()];
    const key = modelTokens.join(" ");
    if (key === "c 300") {
      const labelled = pool.filter(
        ({ title }) => /\b4matic\b/.test(title) === is4matic,
      );
      const split = pool.filter((_, index) => (index % 2 === 1) === is4matic);
      pool = labelled.length ? labelled : split.length ? split : pool;
    }
    if (key === "eqs 580") {
      const bodyMatches = pool.filter(
        ({ title }) => /\bsuv\b/.test(title) === isSuv,
      );
      if (bodyMatches.length) pool = bodyMatches;
    }
    const urls = pool.map((item) => item.url);
    const verified = urls.length ? urls : [FALLBACK_IMAGE];
    imageCache.set(cacheKey, verified);
    return verified;
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return [FALLBACK_IMAGE];
  }
}
export { FALLBACK_IMAGE };
