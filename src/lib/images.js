// Image ids are Unsplash photo ids, which resize on the fly and get a srcset.
// A path ("/projects/room.jpg") or full URL is used as-is, so real photos drop straight in.
const BASE = "https://images.unsplash.com/photo-";

const isOwn = (id) => id.startsWith("/") || id.startsWith("http");

export const photo = (id, width = 1200, quality = 70) =>
  isOwn(id) ? id : `${BASE}${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

export const srcSet = (id, widths = [480, 768, 1200, 1800], quality) =>
  isOwn(id) ? undefined : widths.map((w) => `${photo(id, w, quality)} ${w}w`).join(", ");
