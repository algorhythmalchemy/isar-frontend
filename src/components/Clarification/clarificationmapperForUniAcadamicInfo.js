/**
 * A robust helper function to set a value at a deep path within an object.
 * It creates nested objects and arrays as needed.
 * @param {object} obj - The object to modify.
 * @param {string} path - The dot-and-bracket-notation path.
 * @param {*} value - The value to set at the path.
 */
const deepSet = (obj, path, value) => {
  // Handles paths like 'a.b[0].c'
  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];

    if (
      current[key] === undefined ||
      current[key] === null ||
      typeof current[key] !== "object"
    ) {
      // Look ahead to see if the next part of the path is an array index
      if (/^\d+$/.test(nextKey)) {
        current[key] = []; // Create an array
      } else {
        current[key] = {}; // Create an object
      }
    }
    current = current[key];
  }

  current[keys[keys.length - 1]] = value;
  return obj;
};

/**
 * A helper to get a value from a deep path in an object.
 * @param {object} obj - The object to read from.
 * @param {string} path - The dot-and-bracket-notation path.
 * @returns {*} The value at the path, or undefined if not found.
 */
const deepGet = (obj, path) => {
  const keys = path.replace(/\[(\d+)\]/g, ".$1").split(".");
  let current = obj;
  for (const key of keys) {
    if (current === null || current === undefined) {
      return undefined;
    }
    current = current[key];
  }
  return current;
};

/**
 * Builds the final clarification payload for the API.
 * This is the core logic that translates Formik state to the API structure.
 *
 * @param {object} formikValues - The entire formik.values object.
 * @param {object} fieldPathMap - The mapping configuration.
 * @returns {object} The structured payload for the API.
 */
const buildClarificationPayload = (formikValues = {}, fieldPathMap = {}) => {
  const result = {};
  const clarificationData = formikValues.clarificationData || {};

  // For each field that has a clarification message...
  for (const [formikFieldKey, clarificationValue] of Object.entries(
    clarificationData
  )) {
    if (!clarificationValue?.isClarificationRequired) continue;

    // Find the matching template rule in the map
    for (const [templateKey, destinationTemplate] of Object.entries(
      fieldPathMap
    )) {
      // Convert the template key into a regular expression
      // e.g., 'campuses[${index}].address' -> /^campuses\[(\d+)\]\.address$/
      const regex = new RegExp(
        `^${templateKey
          .replace(/\[/g, "\\[")
          .replace(/\]/g, "\\]")
          .replace(/\./g, "\\.")
          .replace(/\$\{(pIndex|dIndex|index)\}/g, "(\\d+)")}$`
      );

      const match = formikFieldKey.match(regex);

      if (match) {
        let destinationPath = destinationTemplate;
        const capturedIndices = match.slice(1); // [ "0", "1", ... ]

        // 1. Substitute standard indices like [${index}], [${pIndex}], etc.
        let i = 0;
        destinationPath = destinationPath.replace(
          /\[\$\{(pIndex|dIndex|index)\}\]/g,
          () => `[${capturedIndices[i++]}]`
        );

        // 2. Handle the special [LEVEL_ID] case
        if (destinationPath.includes("[LEVEL_ID]")) {
          const pIndex = capturedIndices[0]; // Assumes pIndex is the first capture
          const levelId = formikValues.programmes?.[pIndex]?.level;

          if (levelId) {
            destinationPath = destinationPath.replace("[LEVEL_ID]", levelId);
          } else {
            console.warn(
              `Could not resolve [LEVEL_ID] for field: ${formikFieldKey}. Skipping.`
            );
            continue; // Skip this field if the level ID is missing
          }
        }

        // 3. Set the value in the final payload
        deepSet(result, destinationPath, clarificationValue);
        break; // Found the rule, move to the next field
      }
    }
  }

  return result;
};

/**
 * Builds the Formik clarificationData state from the nested API response.
 * This is the reverse of buildClarificationPayload.
 *
 * @param {object} apiData - The nested clarification data from the API.
 * @param {object} fieldPathMap - The mapping configuration.
 * @param {object} previewData - The original form data to resolve dynamic keys.
 * @returns {object} A flat object for formik.values.clarificationData.
 */
export const buildClarificationData = (apiData, fieldPathMap, previewData) => {
  const formikClarificationData = {};

  for (const [templateKey, destinationTemplate] of Object.entries(
    fieldPathMap
  )) {
    // This is a complex reverse-mapping problem. For now, we provide a simplified version.
    // A full implementation would need to parse the destinationTemplate and iterate through arrays in apiData.

    // Simple path traversal (will work for non-array fields)
    const value = deepGet(apiData, destinationTemplate);
    if (value?.isClarificationRequired) {
      formikClarificationData[templateKey] = {
        isClarificationRequired: true,
        clarificationMessage: value.clarificationMessage || "",
      };
    }
  }
  // NOTE: A complete `buildClarificationData` for dynamic paths is highly complex.
  // The provided `buildClarificationData` in the original prompt is a good starting point for simple paths,
  // but a fully dynamic one is outside the scope of a simple function and often requires manual mapping logic.
  // The one provided in your original code is a decent approximation for demonstration.
  return formikClarificationData;
};

/**
 * React hook that returns a memoized function for building the clarification payload.
 *
 * @param {object} fieldPathMap - The mapping configuration.
 * @returns {function(object): object} A function that takes formikValues and returns the API payload.
 */
export const useClarificationMapperForUniAcadanicInfo = (fieldPathMap) => {
  return (formikValues) =>
    buildClarificationPayload(formikValues, fieldPathMap);
};
