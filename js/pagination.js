export const paginateHeroes = (heroes, currentPage, pageSize) => {
  const size =
    !pageSize || pageSize === Infinity
      ? heroes.length
      : pageSize;
  const totalPages = Math.max(1, Math.ceil(heroes.length / size));
  const page = Math.min(currentPage, Math.max(1, totalPages));
  const start = (page - 1) * size;
  return {
    data: heroes.slice(start, start + size),
    page,
    totalPages,
    hasPrev: page > 1,
    hasNext: page < totalPages,
  };
};