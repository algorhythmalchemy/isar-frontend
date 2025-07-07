/**
 * A robust helper function to set a value at a deep path within an object.
 * It creates nested objects and arrays as needed.
 * Example: deepSet(obj, 'a.b[0].c', 5)
 * @param {object} obj - The object to modify.
 * @param {string} path - The dot-and-bracket-notation path.
 * @param {*} value - The value to set at the path.
 */
const deepSet = (obj, path, value) => {
  // This regex handles both dot and bracket notation for splitting
  const keys = path.match(/[^.[\]]+/g) || [];
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];

    // Determine if the next key is an array index
    const isNextKeyArrayIndex = /^\d+$/.test(nextKey);

    if (current[key] === undefined || current[key] === null) {
      // Create an array if the next key is an index, otherwise an object
      current[key] = isNextKeyArrayIndex ? [] : {};
    }
    current = current[key];
  }

  // Set the value at the final key.
  current[keys[keys.length - 1]] = value;
  return obj;
};

/**
 * Builds the clarification payload by dynamically mapping formik field names
 * to API payload paths, including handling array fields.
 * This version is driven entirely by the fieldPathMap.
 *
 * @param {object} clarificationData - The formik values for clarification.
 * @param {object} fieldPathMap - The map from formik fields to API paths.
 * @returns {object} The structured API payload.
 */
const buildClarificationPayload = (
  clarificationData = {},
  fieldPathMap = {}
) => {
  const result = {};

  // Pre-compile dynamic path templates into regexes for efficiency
  const dynamicMappers = Object.entries(fieldPathMap)
    .filter(([key]) => key.includes("[]"))
    .map(([key, value]) => ({
      // Creates a regex like /^previouslyAccreditedYes\[(\d+)\]\.cycle$/
      regex: new RegExp(`^${key.replace("[]", "\\[(\\d+)\\]")}$`),
      // The destination template, e.g., "previousAccreditation.accreditationRecords[].cycle"
      destTemplate: value,
    }));

  // Iterate over every field that has a clarification message
  Object.entries(clarificationData).forEach(([field, val]) => {
    if (!val?.isClarificationRequired) return;

    let dotPath = null;

    // 1. Try a direct static lookup first (most common case)
    if (fieldPathMap[field]) {
      dotPath = fieldPathMap[field];
    } else {
      // 2. If not found, check against our pre-compiled dynamic mappers
      for (const mapper of dynamicMappers) {
        const match = field.match(mapper.regex);
        if (match) {
          const index = match[1]; // The captured index, e.g., "0"
          // Replace the placeholder in the destination template with the actual index
          dotPath = mapper.destTemplate.replace("[]", `[${index}]`);
          break; // Match found, no need to check other dynamic mappers
        }
      }
    }

    if (!dotPath) {
      console.warn(`No mapping found for clarification field: ${field}`);
      return; // Skip if no path could be determined
    }

    // Create the standard clarification object
    const clarificationValue = {
      isClarificationRequired: true,
      clarificationMessage: val.clarificationMessage,
    };

    // Use the robust deepSet helper to build the final payload
    deepSet(result, dotPath, clarificationValue);
  });

  return result;
};

// These helper hooks/functions remain the same and are correct.
export const useClarificationMapperForUniGeneralInfo = (fieldPathMap) => {
  return (clarificationData) =>
    buildClarificationPayload(clarificationData, fieldPathMap);
};

// NOTE: Your original buildClarificationData has a bug for dynamic arrays.
// It can't map incoming API data back to a Formik field like 'previouslyAccreditedYes[0].cycle'
// Here is the corrected version.
// export const buildClarificationData = (apiResponseData, fieldPathMap) => {
//   const clarificationData = {};
//   const reversedMap = Object.fromEntries(
//     Object.entries(fieldPathMap).map(([k, v]) => [v, k])
//   );

//   const traverse = (obj, path = []) => {
//     if (!obj || typeof obj !== "object") return;

//     Object.entries(obj).forEach(([key, value]) => {
//       const currentPath = [...path, key];

//       if (value?.isClarificationRequired) {
//         // Construct the API path string, e.g., "previousAccreditation.accreditationRecords[0].cycle"
//         const apiPathString = currentPath.join(".").replace(/\.(\d+)/g, "[$1]");

//         // Now, find the corresponding Formik field name
//         // For dynamic paths, we create a template and look it up
//         const apiPathTemplate = apiPathString.replace(/\[\d+\]/g, "[]");
//         const formikPathTemplate = reversedMap[apiPathTemplate];

//         if (formikPathTemplate) {
//           const formikFieldName = apiPathString.replace(
//             apiPathTemplate.replace("[]", ""),
//             formikPathTemplate.replace("[]", "")
//           );

//           const finalFormikField = formikPathTemplate.replace(
//             "[]",
//             apiPathString.match(/\[(\d+)\]/)[0]
//           );

//           clarificationData[finalFormikField] = {
//             isClarificationRequired: true,
//             clarificationMessage: value.clarificationMessage || "",
//           };
//         } else if (reversedMap[apiPathString]) {
//           // Handle static paths
//           const formikFieldName = reversedMap[apiPathString];
//           clarificationData[formikFieldName] = {
//             isClarificationRequired: true,
//             clarificationMessage: value.clarificationMessage || "",
//           };
//         }
//       } else {
//         // Recurse deeper into the object/array
//         traverse(value, currentPath);
//       }
//     });
//   };

//   traverse(apiResponseData);
//   return clarificationData;
// };

export const buildClarificationData = (data, fieldPathMap) => {
  const clarificationData = {};
  console.log("data::", data);

  Object.entries(fieldPathMap).forEach(([fieldName, pathTemplate]) => {
    if (pathTemplate.includes("[]")) {
      // Handle dynamic array field (e.g., accreditationRecords[].cycle)
      const [beforeArray, afterArray] = pathTemplate.split("[].");
      const arrayRef = beforeArray
        .split(".")
        .reduce((acc, key) => acc?.[key], data);

      if (Array.isArray(arrayRef)) {
        arrayRef.forEach((item, index) => {
          const value = item?.[afterArray];
          if (value?.isClarificationRequired) {
            const resolvedFieldKey = fieldName.replace("[]", `[${index}]`);
            clarificationData[resolvedFieldKey] = {
              isClarificationRequired: true,
              clarificationMessage: value.clarificationMessage || "",
            };
          }
        });
      }
    } else {
      // Handle normal path
      const keys = pathTemplate.split(".");
      let current = data;
      for (let key of keys) {
        if (!isNaN(key)) key = parseInt(key, 10); // numeric key = array index
        current = current?.[key];
        if (!current) break;
      }
      if (current?.isClarificationRequired) {
        clarificationData[fieldName] = {
          isClarificationRequired: true,
          clarificationMessage: current.clarificationMessage || "",
        };
      }
    }
  });

  return clarificationData;
};
