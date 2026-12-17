import type { Messages } from "@/types/preferences";

export const en: Messages = {
  title: "A Ween Rayeh",
  description: "Road and checkpoint conditions in Palestine",
  language: "Language",
  appearance: "Appearance",
  light: "Light",
  dark: "Dark",
  switchLight: "Switch to light mode",
  switchDark: "Switch to dark mode",
  skip: "Skip to content",
  navigation: "Main navigation",
  home: "Home",
  pinned: "Pinned",
  settings: "Settings",
  region: "Palestine",
  overview: "Roads and checkpoints",
  reminder: "Check when a report was last updated before you leave.",
  updates: "Latest updates",
  noUpdates: "No updates available",
  noUpdatesHint: "A lack of updates doesn’t mean the road is clear.",
  clearSearch: "Clear search",
  searchDirectory: "Search for a city or checkpoint",
  searchCheckpoint: "Search for a checkpoint",
  cities: "Cities",
  checkpoints: "Checkpoints",
  allCheckpoints: "All checkpoints",
  checkpointCount: (count) =>
    `${count} ${count === 1 ? "checkpoint" : "checkpoints"}`,
  searchCount: (cities, checkpoints) =>
    `${cities} cities, ${checkpoints} checkpoints`,
  noMatches: "No matches found",
  noMatchesHint: "Try a different name in Arabic or English.",
  noLocations: "There are no checkpoints listed for this city.",
  directoryNote:
    "This directory lists cities and checkpoints. Live traffic updates are currently unavailable.",
  guide: "Status guide",
  conditions: {
    open: { label: "Open", detail: "Traffic is moving normally." },
    traffic: {
      label: "Congestion",
      detail: "Traffic is slow with some delays.",
    },
    heavy_traffic: {
      label: "Heavy congestion",
      detail: "Traffic is moving very slowly with long delays.",
    },
    closed: { label: "Closed", detail: "Traffic cannot pass through." },
    unknown: {
      label: "Unknown",
      detail: "There is no recent, reliable update for this location.",
    },
  },
  pinnedTitle: "Pinned checkpoints",
  pinnedIntro: "Your favorite checkpoints in one place on this device.",
  noPins: "No pinned checkpoints yet",
  noPinsHint:
    "Checkpoints you pin will appear here and at the top of the home page.",
  backHome: "Back to home",
  settingsIntro: "Choose your preferred language and appearance.",
  display: "Language and appearance",
  autoSave: "Your preferences are saved automatically on this device.",
};
