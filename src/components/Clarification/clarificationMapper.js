// utils/buildClarificationPayload.js

const buildClarificationPayload = (
  clarificationData = {},
  fieldPathMap = {}
) => {
  const result = {};

  Object.entries(clarificationData).forEach(([field, val]) => {
    if (!val?.isClarificationRequired) return;

    const dotPath = fieldPathMap[field];
    if (!dotPath) return;

    // Convert bracket notation to dot: "a[0].b" → "a.0.b"
    const keys = dotPath.replace(/\[(\d+)\]/g, ".$1").split(".");

    let current = result;

    keys.forEach((key, index) => {
      const isLast = index === keys.length - 1;
      const nextKey = keys[index + 1];

      const isNextIndex = /^\d+$/.test(nextKey);
      const isCurrentIndex = /^\d+$/.test(key);

      // If last key, assign value
      if (isLast) {
        current[key] = {
          isClarificationRequired: true,
          clarificationMessage: val.clarificationMessage,
        };
      } else {
        // Init next level as array or object
        if (!current[key]) {
          current[key] = isNextIndex ? [] : {};
        }

        // If it's an array, ensure array slot exists
        if (Array.isArray(current[key])) {
          const idx = parseInt(nextKey, 10);
          if (typeof current[key][idx] === "undefined") {
            current[key][idx] = {};
          }
        }

        current = current[key];
      }
    });
  });

  return result;
};

export const useClarificationMapper = (fieldPathMap) => {
  return (clarificationData) =>
    buildClarificationPayload(clarificationData, fieldPathMap);
};

export const buildClarificationData = (data, fieldPathMap) => {
  const clarificationData = {};

  Object.entries(fieldPathMap).forEach(([fieldName, path]) => {
    const keys = path.split(".");
    let current = data;

    for (let key of keys) {
      current = current?.[key];
      if (!current) break;
    }

    if (current?.isClarificationRequired) {
      clarificationData[fieldName] = {
        isClarificationRequired: true,
        clarificationMessage: current.clarificationMessage || "",
      };
    }
  });

  return clarificationData;
};
