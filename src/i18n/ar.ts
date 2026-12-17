export const ar = {
  title: "ع وين رايح",
  description: "أحوال الطرق والحواجز في فلسطين",
  language: "اللغة",
  appearance: "المظهر",
  light: "فاتح",
  dark: "داكن",
  switchLight: "التبديل إلى المظهر الفاتح",
  switchDark: "التبديل إلى المظهر الداكن",
  skip: "تخطّي إلى المحتوى",
  navigation: "التنقّل الرئيسي",
  home: "الرئيسية",
  pinned: "المثبّتة",
  settings: "الإعدادات",
  region: "فلسطين",
  overview: "أحوال الطرق والحواجز",
  reminder: "قبل ما تطلع، تأكّد من وقت آخر تحديث.",
  updates: "آخر التحديثات",
  noUpdates: "لا تتوفر تحديثات حاليًا",
  noUpdatesHint: "غياب التحديثات لا يعني أن الطريق سالك.",
  clearSearch: "مسح البحث",
  searchDirectory: "ابحث عن مدينة أو حاجز",
  searchCheckpoint: "ابحث عن حاجز",
  cities: "المدن",
  checkpoints: "الحواجز",
  allCheckpoints: "كل الحواجز",
  checkpointCount: (count: number): string => {
    if (count === 0) return "لا توجد حواجز";
    if (count === 1) return "حاجز واحد";
    if (count === 2) return "حاجزان";
    return `${count} ${count <= 10 ? "حواجز" : "حاجزًا"}`;
  },
  searchCount: (cities: number, checkpoints: number) =>
    `عدد المدن ${cities}، عدد الحواجز ${checkpoints}`,
  noMatches: "ما لقينا نتائج",
  noMatchesHint: "جرّب اسمًا آخر بالعربية أو الإنجليزية.",
  noLocations: "لا توجد حواجز مسجّلة لهذه المدينة.",
  directoryNote:
    "هذا الدليل يعرض أسماء المدن والحواجز. ما في تحديثات مباشرة لحالة الطرق حاليًا.",
  guide: "دليل الحالات",
  conditions: {
    open: { label: "سالك", detail: "حركة السير طبيعية." },
    traffic: { label: "أزمة", detail: "حركة السير بطيئة مع بعض التأخير." },
    heavy_traffic: {
      label: "أزمة شديدة",
      detail: "حركة السير بطيئة جدًا والتأخير طويل.",
    },
    closed: { label: "مغلق", detail: "المرور غير متاح." },
    unknown: {
      label: "غير معروف",
      detail: "ما وصلنا مؤخرًا معلومات موثوقة عن حالة الطريق.",
    },
  },
  pinnedTitle: "الحواجز المثبّتة",
  pinnedIntro: "حواجزك المفضّلة في مكان واحد على هذا الجهاز.",
  noPins: "ما في حواجز مثبّتة بعد",
  noPinsHint: "لما تثبّت حاجز، رح تلاقيه هون وبأعلى الصفحة الرئيسية.",
  backHome: "العودة للرئيسية",
  settingsIntro: "اختَر لغة الواجهة والمظهر المناسب إلك.",
  display: "اللغة والمظهر",
  autoSave: "تُحفظ اختياراتك تلقائيًا على هذا الجهاز.",
};
