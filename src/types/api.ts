export type HealthResponse = {
  status: "ok";
};

export type PaginatedResponse<Item> = {
  items: Item[];
  total: number;
  limit: number;
  offset: number;
};
