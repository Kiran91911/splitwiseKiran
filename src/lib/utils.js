/**
 * Format a number as currency string
 * @param {number|string} value
 * @returns {string}
 */
export function formatCurrency(value) {
  const num = typeof value === "string" ? parseFloat(value) : value;
  if (Number.isNaN(num)) return "$0.00";
  return `$${num.toFixed(2)}`;
}

/**
 * Format a balance with + sign for positive values
 * @param {number} value
 * @returns {string}
 */
export function formatBalance(value) {
  if (value > 0) return `+${value.toFixed(2)}`;
  return value.toFixed(2);
}

/**
 * Get balance CSS class
 * @param {number} value
 * @returns {string}
 */
export function getBalanceClass(value) {
  if (value > 0) return "green";
  if (value < 0) return "red";
  return "";
}

/**
 * Generate a unique ID from MongoDB or local ID
 * @param {object} item
 * @returns {string}
 */
export function getId(item) {
  return item?._id || item?.id || "";
}

/**
 * Deep clone an object
 * @param {object} obj
 * @returns {object}
 */
export function clone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Debounce function
 * @param {Function} fn
 * @param {number} ms
 * @returns {Function}
 */
export function debounce(fn, ms = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), ms);
  };
}

