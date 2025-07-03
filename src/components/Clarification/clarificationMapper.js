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

export const buildClarificationDataForGeneralClg = (data, fieldPathMap) => {
  const clarificationResult = {};

  // 1. Create an "inverse map" for quick lookups of static paths.
  // e.g., { 'institutionDetails.name': 'collegeName' }
  const inverseFieldPathMap = Object.entries(fieldPathMap).reduce(
    (acc, [key, value]) => {
      if (value) {
        acc[value] = key;
      }
      return acc;
    },
    {}
  );

  // 2. A recursive helper function to traverse the data.
  const traverse = (current, path) => {
    // If not a valid object or array, stop.
    if (current === null || typeof current !== "object") {
      return;
    }

    // A. Check if the current node is a clarification leaf node.
    if (current.isClarificationRequired === true) {
      let formFieldName = null;

      // B. --- MAPPING LOGIC (API Path -> Form Field) ---

      // B1. Try to find a static mapping first.
      formFieldName = inverseFieldPathMap[path];

      // B2. If not found, check for known dynamic array patterns.
      if (!formFieldName) {
        // CORRECTION HERE: The regex now correctly matches the path
        // generated from your input data, which starts with 'previousAccreditation...'.
        const accreditationMatch = path.match(
          /^previousAccreditation\.accreditationRecords\[(\d+)\]\.(.+)$/
        );

        if (accreditationMatch) {
          const index = accreditationMatch[1]; // e.g., "0"
          const property = accreditationMatch[2]; // e.g., "cycle", "grade"

          // Construct the dynamic Formik field name, which matches your component's `name` attribute.
          formFieldName = `previouslyAccreditedYes[${index}].${property}`;
        }
      }

      // Add more 'else if' blocks here for other dynamic arrays if needed.

      // C. If a form field name was found, add it to the result.
      if (formFieldName) {
        clarificationResult[formFieldName] = {
          isClarificationRequired: true,
          clarificationMessage: current.clarificationMessage || "",
        };
      }

      // Stop traversing deeper from a clarification leaf.
      return;
    }

    // 3. --- RECURSION STEP ---
    // If the current node is an array, iterate and recurse.
    if (Array.isArray(current)) {
      current.forEach((item, index) => {
        traverse(item, `${path}[${index}]`);
      });
    }
    // If it's an object, iterate over its properties and recurse.
    else {
      Object.keys(current).forEach((key) => {
        const newPath = path ? `${path}.${key}` : key;
        traverse(current[key], newPath);
      });
    }
  };

  // Start the traversal from the root of the data object.
  traverse(data, "");

  return clarificationResult;
};

export const buildClarificationDataForAcadamicInfoClg = (data) => {
  const clarificationData = {};

  // Inner recursive function
  const findClarifications = (currentValue, path) => {
    // Stop if the value is not an object or is null (base case for recursion)
    if (typeof currentValue !== "object" || currentValue === null) {
      return;
    }

    // Check if the current object is a clarification field
    if (currentValue.isClarificationRequired === true) {
      // We found one! Add it to our results using its path as the key.
      clarificationData[path] = {
        isClarificationRequired: true,
        clarificationMessage: currentValue.clarificationMessage || "",
      };
      // Once found, we don't need to look inside this clarification object's children
      // (like 'clarificationMessage' itself), so we return.
      return;
    }

    // If it's not a clarification field, continue searching its children.
    // Check if the current value is an array
    if (Array.isArray(currentValue)) {
      currentValue.forEach((item, index) => {
        // For arrays, the path segment is `[index]`
        const newPath = `${path}[${index}]`;
        findClarifications(item, newPath);
      });
    } else {
      // Otherwise, it's a regular object
      Object.entries(currentValue).forEach(([key, value]) => {
        // For objects, the path segment is `.key`
        const newPath = path ? `${path}.${key}` : key;
        findClarifications(value, newPath);
      });
    }
  };

  // Start the recursive search from the top level
  findClarifications(data, "");

  return clarificationData;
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

/**
 * Recursively traverses a data structure (object or array) and returns a new
 * structure containing only the nodes (and their parents) that have
 * the property `isClarificationRequired: true`.
 *
 * @param {any} data The data to process (typically the root object of your response).
 * @returns {object | null} A new object with the filtered structure, or null if no clarifications are found.
 */
