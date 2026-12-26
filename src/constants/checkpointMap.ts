import { OPENSTREETMAP_COPYRIGHT_URL } from "./directory";

export const MAP_TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
export const MAP_ATTRIBUTION = `&copy; <a href="${OPENSTREETMAP_COPYRIGHT_URL}">OpenStreetMap contributors</a>`;
export const MAX_TILE_ZOOM = 19;
export const MAX_FIT_ZOOM = 14;
export const MAP_PADDING = 30;
export const MAP_VIEW = { map: "map", list: "list" } as const;
export const openStreetMapHref = (lat: number, lng: number) =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=16/${lat}/${lng}`;
