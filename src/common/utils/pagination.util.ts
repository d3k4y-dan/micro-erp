export function getPagination(
  page = 1,
  limit = 10,
): {
  skip: number;
  take: number;
} {
  return {
    skip: (page - 1) * limit,
    take: limit,
  };
}
