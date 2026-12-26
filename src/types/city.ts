export type City = {
  slug: string;
  name_ar: string;
  name_en: string;
  latitude: number;
  longitude: number;
};

export type CityQuery = {
  search?: string;
  limit?: number;
  offset?: number;
};
