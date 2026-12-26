"use client";
import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { Checkpoint } from "@/types/checkpoint";
import { usePreferences } from "@/hooks/usePreferences";
import { conditionColors } from "@/theme/conditions";
import { located } from "@/utils/mapLocations";
import { placeName } from "@/utils/directory";
import CheckpointDetails from "@/components/checkpoints/CheckpointDetails";
import { Canvas } from "./CheckpointMapStyles";

export default function CheckpointMap({ items }: { items: Checkpoint[] }) {
  const { locale, messages: t } = usePreferences();
  const element = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState("");
  const [failed, setFailed] = useState(false);
  const points = items.filter(located);

  useEffect(() => {
    if (!element.current) return;
    const map = L.map(element.current, {
      scrollWheelZoom: false,
      zoomControl: false,
      maxZoom: 19,
    });
    L.control
      .zoom({ zoomInTitle: t.zoomIn, zoomOutTitle: t.zoomOut })
      .addTo(map);
    const bounds = L.latLngBounds([]);
    const layer = L.tileLayer(
      "https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>',
      },
    );
    layer
      .on("tileerror", () => setFailed(true))
      .on("tileload", () => setFailed(false))
      .addTo(map);
    for (const item of items) {
      if (!located(item)) continue;
      const position = L.latLng(item.latitude, item.longitude);
      bounds.extend(position);
      const name = placeName(item, locale);
      const a = item.entering.condition,
        b = item.leaving.condition;
      const label = [
        name,
        t.entering + " " + t.conditions[a].label,
        t.leaving + " " + t.conditions[b].label,
      ].join(" • ");
      const pin = document.createElement("span");
      pin.style.background =
        "linear-gradient(90deg," +
        conditionColors.light[a] +
        " 49%,white 49% 51%," +
        conditionColors.light[b] +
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
      marker.on("click", () => setSelected(item.slug));
      marker.on("keydown", (event) => {
        if (["Enter", " "].includes(event.originalEvent.key)) {
          event.originalEvent.preventDefault();
          setSelected(item.slug);
        }
      });
    }
    const fit = () =>
      map.fitBounds(bounds, { padding: [30, 30], maxZoom: 14, animate: false });
    fit();
    const resize = new ResizeObserver(() => map.invalidateSize());
    resize.observe(element.current);
    return () => {
      resize.disconnect();
      layer.off("tileerror").off("tileload");
      map.remove();
    };
  }, [items, locale, t]);

  return (
    <Stack spacing={1.25}>
      <Typography variant="body2" role="status">
        {t.checkpointCount(points.length)} · {t.mapHint}
      </Typography>
      {points.length !== items.length && (
        <Alert severity="info">{t.missingCoordinates}</Alert>
      )}
      {failed && <Alert severity="warning">{t.tileError}</Alert>}
      {points.length > 0 && (
        <Canvas ref={element} dir="ltr" role="region" aria-label={t.mapLabel} />
      )}
      {selected && (
        <CheckpointDetails slug={selected} onClose={() => setSelected("")} />
      )}
    </Stack>
  );
}
