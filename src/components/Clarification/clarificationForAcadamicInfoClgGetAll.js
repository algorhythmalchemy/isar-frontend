export const buildClarificationData = (data, fieldPathMap) => {
  const clarificationData = {};

  const escapeRegExp = (str) => str.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&");

  const extractClarifications = (obj, currentPath = "") => {
    if (!obj || typeof obj !== "object") return;

    if (obj.isClarificationRequired) {
      // Reverse lookup path using RegExp match
      const matchedKey = Object.entries(fieldPathMap).find(
        ([mapKey, mapPath]) => {
          const escapedPath = escapeRegExp(mapPath)
            .replace(/\\\[INDEX_1\\\]/g, "\\[\\d+\\]")
            .replace(/\\\[INDEX_2\\\]/g, "\\[\\d+\\]")
            .replace(/\\{\\{levelId\\}\\}/g, "[^.]+");
          const regex = new RegExp("^" + escapedPath + "$");
          return regex.test(currentPath);
        }
      );

      if (matchedKey) {
        const [clarificationKey] = matchedKey;
        clarificationData[clarificationKey] = {
          isClarificationRequired: obj.isClarificationRequired,
          clarificationMessage: obj.clarificationMessage || "",
        };
      }
      return;
    }

    Object.entries(obj).forEach(([key, value]) => {
      if (Array.isArray(value)) {
        value.forEach((item, index) => {
          const newPath = currentPath
            ? `${currentPath}.${key}[${index}]`
            : `${key}[${index}]`;
          extractClarifications(item, newPath);
        });
      } else if (typeof value === "object") {
        const newPath = currentPath ? `${currentPath}.${key}` : key;
        extractClarifications(value, newPath);
      }
    });
  };

  extractClarifications(data);
  return clarificationData;
};
