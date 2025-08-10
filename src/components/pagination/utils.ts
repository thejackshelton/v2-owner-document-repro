export function getPaginationItems(
  totalPages: number,
  selectedPage: number,
  siblingCount = 1
): Array<number | "..."> {
  const page = Math.max(1, Math.min(selectedPage, totalPages));
  const range: Array<number | "..."> = [];

  const start = Math.max(2, page - siblingCount);
  const end = Math.min(totalPages - 1, page + siblingCount);

  if (start > 2) {
    range.push("...");
  }

  for (let i = start; i <= end; i++) {
    range.push(i);
  }

  return range;
}
