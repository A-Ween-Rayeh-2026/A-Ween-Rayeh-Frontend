import L from "leaflet";
import {
  MAP_ATTRIBUTION,
  MAP_TILE_URL,
  MAX_TILE_ZOOM,
  MAX_FIT_ZOOM,
  MAP_PADDING,
} from "@/constants/checkpointMap";
import { conditionColors } from "@/theme/conditions";
import type { Checkpoint } from "@/types/checkpoint";
import type { Locale, Messages } from "@/types/preferences";
import { placeName } from "./directory";

function addMarker(
  map: L.Map,
  item: Checkpoint,
  locale: Locale,
  t: Messages,
  onSelect: (slug: string) => void,
) {
  const position = L.latLng(item.latitude, item.longitude);

  const name = placeName(item, locale);
  const entering = item.entering.condition;
  const leaving = item.leaving.condition;
  const label = [
    name,
    t.entering + " " + t.conditions[entering].label,
    t.leaving + " " + t.conditions[leaving].label,
  ].join(" • ");
  const pin = document.createElement("span");
  pin.style.background =
    "linear-gradient(90deg," +
    conditionColors.light[entering] +
    " 49%,white 49% 51%," +
    conditionColors.light[leaving] +
    " 51%)";
  const marker = L.marker(position, {
    title: label,
    riseOnHover: true,
    icon: L.divIcon({
      html: pin,
      className: "checkpoint-pin",
      iconSize: [26, 26],
    }),
  }).addTo(map);
  const tip = document.createElement("span");
  tip.dir = "auto";
  tip.textContent = name;
  marker.bindTooltip(tip, { direction: "top", offset: [0, -12] });
  marker.getElement()?.setAttribute("aria-label", label);
  marker.on("click", () => onSelect(item.slug));
  marker.on("keydown", (event) => {
    if (["Enter", " "].includes(event.originalEvent.key)) {
      event.originalEvent.preventDefault();
      onSelect(item.slug);
    }
  });

  return position;
}

export function createCheckpointMap(
  element: HTMLDivElement,
  points: Checkpoint[],
  locale: Locale,
  t: Messages,
  onSelect: (slug: string) => void,
  setFailed: (failed: boolean) => void,
) {
  const map = L.map(element, {
    scrollWheelZoom: false,
    zoomControl: false,
    maxZoom: MAX_TILE_ZOOM,
  });
  L.control.zoom({ zoomInTitle: t.zoomIn, zoomOutTitle: t.zoomOut }).addTo(map);
  const bounds = L.latLngBounds([]);
  const layer = L.tileLayer(MAP_TILE_URL, {
    maxZoom: MAX_TILE_ZOOM,
    attribution: MAP_ATTRIBUTION,
  });
  layer
    .on("tileerror", () => setFailed(true))
    .on("tileload", () => setFailed(false))
    .addTo(map);

  for (const item of points) {
    bounds.extend(addMarker(map, item, locale, t, onSelect));
  }
  map.fitBounds(bounds, {
    padding: [MAP_PADDING, MAP_PADDING],
    maxZoom: MAX_FIT_ZOOM,
    animate: false,
  });
  const resize = new ResizeObserver(() => map.invalidateSize());
  resize.observe(element);
  return () => {
    resize.disconnect();
    layer.off("tileerror").off("tileload");
    map.remove();
  };
}
