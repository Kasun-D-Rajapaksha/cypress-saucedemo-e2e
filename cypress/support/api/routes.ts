/**
 * Toolshop's catalog call is HTTP QUERY (OpenAPI 3.2), not GET.
 * Match the path only so intercepts still work if the method changes.
 */
export const productsListRoute = {
  url: /api\.practicesoftwaretesting\.com\/products(\?|$)/,
}
