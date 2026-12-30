export const HTTP_ERROR_MESSAGES: Readonly<Partial<Record<number, string>>> = {
  400: "Bad request",
  401: "Authentication required",
  403: "Access denied",
  404: "Resource not found",
  408: "Request timed out",
  409: "Resource conflict",
  422: "Validation failed",
  429: "Too many requests",
  500: "Internal server error",
  502: "Bad gateway",
  503: "Service unavailable",
  504: "Gateway timeout",
};
