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
