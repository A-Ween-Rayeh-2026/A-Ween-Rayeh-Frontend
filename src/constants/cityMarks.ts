export const HILLS_PATH = "M2 41Q17 15 36 33T62 36L58 44H6Z";
export const GROUND_PATH = "M4 43h56m-48 4h24m3 0h10M47 12q3-3 6-2";
export const DEFAULT_CITY_MARK =
  "M12 43V28h12v15M24 43V23h15v20m0-13h13v13M16 33h3m9-5h6m-6 6h6m9 1h5";

export const CITY_MARKS: ReadonlyMap<string, string> = new Map([
  [
    "jerusalem",
    "M17 43V32h31v11 M15 32h35 M21 31a11 11 0 0 1 22 0 M32 20v-5 M22 37v6m5-6v6m5-6v6m5-6v6m5-6v6 M49 31V20l3-5 3 5v22m-7-20h8",
  ],
  [
    "jericho",
    "M19 43V16m0 0q-10-4-13 6q9-6 13-6q-8-9-12-3m12 3q11-4 13 6q-8-6-13-6q6-10 11-4 M31 43V29h7v-5h9v5h6v14 M39 43v-6q3-6 6 0v6 M29 31h26",
  ],
  [
    "nablus",
    "M10 43V32h9v-4h10v15m-15-7v2m10-6v2 M29 43V22h9v21m-11-20h13m-10-1v-4l4-5 4 5v4 M34 36v7m4-12h8v-4h8v16m-13-7v2m8-6v2 M32 28h3",
  ],
  [
    "bethlehem",
    "M11 43V30l11-7 11 7v13 M17 43v-6q5-8 10 0v6 M33 34h17v9m-11-9V20l5-7 5 7v14m-7-9q2-6 4 0v3h-4z M39 21h10M22 29v1",
  ],
  [
    "hebron",
    "M10 43V24h7v19M9 24l4-7 5 7m-2 5h29 M44 43V18h8v25m-9-25 5-7 5 7m-10 4h10 M20 43v-6q4-9 8 0v6m4 0v-6q4-9 8 0v6",
  ],
  [
    "ramallah",
    "M9 43V30h17v13 M14 35v3m6-3v3 M18 30v-9h15v22m-10-17h4 M33 43V14h11v29m-6-24v2m0 5v2m0 5v2 M44 25h8v18",
  ],
  [
    "jenin",
    "M11 43V31h21v12m-17-12a7 7 0 0 1 14 0 M21 24v-4m-4 23v-5q4-8 8 0v5 M34 43V22l3-8 3 8v21m-8-18h10m0 7h10v11m-6-6h2",
  ],
  [
    "tulkarm",
    "M14 43V25m0 13q-11-10 0-22 11 12 0 22 M21 43V29l9-7 10 7v14 M28 43v-7h5v7 M49 43V22m0 15q-10-10 0-24 10 14 0 24",
  ],
  [
    "qalqilya",
    "M11 43V33h11v10 M24 43V27h18v16 M28 43v-6q5-10 10 0v6 M21 27h24M26 23h14 M49 43V32m0 3a8 8 0 1 1 1 0",
  ],
  [
    "salfit",
    "M12 43V25q-8 1-6-6q0-7 6-5 6-4 8 4 3 7-8 7m0 6 6-4 M25 43V29l10-6 11 6v14 M32 43v-9h6v9M52 43V23m0 12q-8-11 0-20 8 11 0 20",
  ],
  [
    "tubas",
    "M8 43V31h12v12 M18 31v-5h18v17m-13-9h2m5 0h1 M36 31h9v12 M51 43V19m-1 17q-9-7 0-21 9 14 0 21",
  ],
]);
