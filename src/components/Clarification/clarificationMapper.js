/**
 * A robust helper function to set a value at a deep path within an object.
 * It creates nested objects and arrays as needed.
 * Example: deepSet(obj, 'a.b[0].c', 5)
 * @param {object} obj - The object to modify.
 * @param {string} path - The dot-and-bracket-notation path.
 * @param {*} value - The value to set at the path.
 */
const deepSet = (obj, path, value) => {
  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];

    // If the path doesn't exist, or is not an object/array, create it.
    if (
      current[key] === undefined ||
      current[key] === null ||
      typeof current[key] !== "object"
    ) {
      // Look ahead to see if the next part of the path is an array index.
      if (/^\d+$/.test(nextKey)) {
        current[key] = []; // Create an array
      } else {
        current[key] = {}; // Create an object
      }
    }
    // Move to the next level in the path.
    current = current[key];
  }

  // Set the value at the final key.
  current[keys[keys.length - 1]] = value;
  return obj; // Return the modified object
};

const buildClarificationPayload = (
  clarificationData = {},
  fieldPathMap = {}
) => {
  const result = {};

  Object.entries(clarificationData).forEach(([field, val]) => {
    if (!val?.isClarificationRequired) return;

    let dotPath = fieldPathMap[field]; // 1. Try static map lookup

    // 2. If not found, check for the dynamic array pattern
    if (!dotPath) {
      const dynamicMatch = field.match(
        /^previouslyAccreditedYes\[(\d+)\]\.(.+)$/
      );

      if (dynamicMatch) {
        const index = dynamicMatch[1]; // e.g., "0", "1"
        const property = dynamicMatch[2]; // e.g., "cycle", "grade"

        // 3. Construct the destination path dynamically
        dotPath = `previousAccreditation.accreditationRecords[${index}].${property}`;
      }
    }

    if (!dotPath) return; // Skip if no path could be determined

    // 4. Create the standard clarification object
    const clarificationValue = {
      isClarificationRequired: true,
      clarificationMessage: val.clarificationMessage,
    };

    // 5. Use the robust deepSet helper to build the payload
    deepSet(result, dotPath, clarificationValue);
  });

  return result;
};

// These helper hooks/functions remain the same and are correct.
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
