const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// "2026-05" -> a running month count, so months can be subtracted
export const monthIndex = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return y * 12 + (m - 1);
};

export const monthLabel = (ym) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[m - 1]} ${y}`;
};

export const rangeLabel = (start, end) =>
  start === end ? monthLabel(start) : `${monthLabel(start)} to ${monthLabel(end)}`;

// Counts both the first and the last month
export const durationLabel = (start, end) => {
  const n = monthIndex(end) - monthIndex(start) + 1;
  return n === 1 ? '1 month' : `${n} months`;
};
