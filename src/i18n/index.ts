import { ARABIC, ENGLISH } from "@/constants/preferences";
import ar from "./ar.json";
import en from "./en.json";

function formatMessages(dictionary: typeof ar | typeof en) {
  const forms = dictionary.checkpointCount;

  return {
    ...dictionary,
    nearbyIntro: (radius: string) =>
      dictionary.nearbyIntro.replace("{radius}", radius),
    checkpointCount(count: number) {
      if ("zero" in forms) {
        if (count === 0) return forms.zero;
        if (count === 2) return forms.two;
        if (count >= 3 && count <= 10) {
          return forms.few.replace("{count}", String(count));
        }
      }
      const template = count === 1 ? forms.one : forms.other;
      return template.replace("{count}", String(count));
    },
    searchCount: (cities: number, checkpoints: number) =>
      dictionary.searchCount
        .replace("{cities}", String(cities))
        .replace("{checkpoints}", String(checkpoints)),
    cityTitle: (name: string) =>
      dictionary.cityTitle.replace("{name}", () => name),
    cityDescription: (name: string) =>
      dictionary.cityDescription.replace("{name}", () => name),
    sampleName: (number: number) =>
      dictionary.sampleName.replace("{number}", String(number)),
  };
}

export const messages = {
  [ARABIC]: formatMessages(ar),
  [ENGLISH]: formatMessages(en),
};
