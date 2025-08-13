export function removeByValueKey(arr, targetValue) {
  return arr.filter((item) => item.value !== targetValue);
}
export const formatToMonthInput = (dateString) => {
  if (!dateString) return "";
  const parts = dateString.split("-");
  if (parts.length === 2) {
    // Format: MM-YYYY -> convert to YYYY-MM
    if (parts[0].length === 2 && parts[1].length === 4) {
      return `${parts[1]}-${parts[0]}`;
    }
    // Format: YYYY-MM -> already valid
    return dateString;
  }
  return "";
};

// Helper function to count words in a string
export const countWords = (str) => {
  if (!str) return 0;
  // Remove HTML tags if your editors return HTML content
  const textOnly = str.replace(/<[^>]*>/g, " ");
  return textOnly.trim().split(/\s+/).filter(Boolean).length;
};

// To convert a number like 1, 2, 3, 4 into 1st, 2nd, 3rd, 4th and so on (ordinal numbers),
export const getOrdinalSuffix = (n) => {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
};

// Converts 'YYYY-MM-DD' to 'DD-MM-YYYY'
export const formatToDDMMYYYY = (dateStr) => {
  if (!dateStr) return "";
  const [year, month, day] = dateStr.split("-");
  return `${day}-${month}-${year}`;
};

// Converts 'DD-MM-YYYY' to 'YYYY-MM-DD' for <input type="date" />
export const formatToInputDate = (dateStr) => {
  if (!dateStr) return "";
  const parts = dateStr.split("-");
  if (parts.length !== 3) return dateStr;
  return `${parts[2]}-${parts[1]}-${parts[0]}`; // YYYY-MM-DD
};
