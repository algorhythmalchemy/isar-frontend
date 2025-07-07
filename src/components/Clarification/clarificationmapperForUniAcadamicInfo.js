/**
 * A robust helper function to set a value at a deep path within an object.
 * It intelligently creates nested objects and arrays based on the path notation.
 * - 'key' creates an object property.
 * - '[index]' creates an array element.
 *
 * @param {object} obj - The object to modify.
 * @param {string} path - The dot-and-bracket-notation path (e.g., 'a.b[0].c').
 * @param {*} value - The value to set at the path.
 */
const deepSet = (obj, path, value) => {
  // Regex to split the path into property names and array indices.
  // It matches sequences of non-dot/bracket characters, OR bracketed numbers.
  // e.g., 'a.b[0][1].c' -> ['a', 'b', '[0]', '[1]', 'c']
  const keys = path.match(/[^.\[\]]+|\[\d+\]/g);

  if (!keys) {
    throw new Error(`Invalid path: ${path}`);
  }

  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];

    // Determine if the *next* segment is an array index (e.g., "[0]")
    const nextIsArray = nextKey.startsWith("[");

    if (key.startsWith("[")) {
      // Current key is an array index like "[0]"
      const index = parseInt(key.slice(1, -1));

      // If the slot in the array doesn't exist, create it.
      // It will be an array if the next key is an index, otherwise an object.
      if (current[index] === undefined || current[index] === null) {
        current[index] = nextIsArray ? [] : {};
      }
      current = current[index];
    } else {
      // Current key is a property name like "programDisciplinesByLevel"

      // If the property doesn't exist, create it.
      // It will be an array if the next key is an index, otherwise an object.
      if (current[key] === undefined || current[key] === null) {
        current[key] = nextIsArray ? [] : {};
      }
      current = current[key];
    }
  }

  // Set the final value
  const lastKey = keys[keys.length - 1];
  if (lastKey.startsWith("[")) {
    const index = parseInt(lastKey.slice(1, -1));
    current[index] = value;
  } else {
    current[lastKey] = value;
  }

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
        const placeholderNames = (
          templateKey.match(/\$\{(pIndex|dIndex|index)\}/g) || []
        ).map((p) => p.slice(2, -1)); // Extracts the name from "${name}"

        // 2. Create a map from the placeholder name to its captured value
        // e.g., { pIndex: "0", dIndex: "1" }
        const indexMap = {};
        placeholderNames.forEach((name, i) => {
          indexMap[name] = capturedIndices[i];
        });

        destinationPath = destinationPath.replace(
          /\[\$\{(pIndex|dIndex|index)\}\]/g,
          (fullMatch) => {
            const placeholderName = fullMatch.slice(3, -2); // Extracts 'dIndex' from '[${dIndex}]'
            const indexValue = indexMap[placeholderName];
            return `[${indexValue}]`;
          }
        );
        if (destinationPath.includes("[LEVEL_ID]")) {
          // Use the named index from our map for clarity and correctness
          const pIndex = indexMap["pIndex"];

          if (pIndex === undefined) {
            console.warn(
              `Could not find pIndex for field: ${formikFieldKey} to resolve [LEVEL_ID]. Skipping.`
            );
            continue;
          }

          const levelId = formikValues.programmes?.[pIndex]?.level;

          if (levelId) {
            destinationPath = destinationPath.replace("[LEVEL_ID]", levelId);
          } else {
            // This case is important: if the user hasn't selected a level yet, we can't build the path.
            console.warn(
              `Could not resolve [LEVEL_ID] for field: ${formikFieldKey} because programmes[${pIndex}].level is not set. Skipping.`
            );
            continue; // Skip this field if the level ID is missing
          }
        }
        // // 2. Handle the special [LEVEL_ID] case
        // if (destinationPath.includes("[LEVEL_ID]")) {
        //   const pIndex = capturedIndices[0]; // Assumes pIndex is the first capture
        //   const levelId = formikValues.programmes?.[pIndex]?.level;

        //   if (levelId) {
        //     destinationPath = destinationPath.replace("[LEVEL_ID]", levelId);
        //   } else {
        //     console.warn(
        //       `Could not resolve [LEVEL_ID] for field: ${formikFieldKey}. Skipping.`
        //     );
        //     continue; // Skip this field if the level ID is missing
        //   }
        // }

        // 3. Set the value in the final payload
        deepSet(result, destinationPath, clarificationValue);
        break; // Found the rule, move to the next field
      }
    }
  }

  return result;
};
// const buildClarificationPayload = (formikValues = {}, fieldPathMap = {}) => {
//   const result = {};
//   const clarificationData = formikValues.clarificationData || {};

//   // For each field that has a clarification message...
//   for (const [formikFieldKey, clarificationValue] of Object.entries(
//     clarificationData
//   )) {
//     if (!clarificationValue?.isClarificationRequired) continue;

//     // Find the matching template rule in the map
//     for (const [templateKey, destinationTemplate] of Object.entries(
//       fieldPathMap
//     )) {
//       // Convert the template key into a regular expression
//       // e.g., 'campuses[${index}].address' -> /^campuses\[(\d+)\]\.address$/
//       const regex = new RegExp(
//         `^${templateKey
//           .replace(/\[/g, "\\[")
//           .replace(/\]/g, "\\]")
//           .replace(/\./g, "\\.")
//           .replace(/\$\{(pIndex|dIndex|index)\}/g, "(\\d+)")}$`
//       );

//       const match = formikFieldKey.match(regex);

//       if (match) {
//         let destinationPath = destinationTemplate;
//         const capturedIndices = match.slice(1); // [ "0", "1", ... ]

//         // 1. Substitute standard indices like [${index}], [${pIndex}], etc.
//         let i = 0;
//         destinationPath = destinationPath.replace(
//           /\[\$\{(pIndex|dIndex|index)\}\]/g,
//           () => `[${capturedIndices[i++]}]`
//         );

//         // 2. Handle the special [LEVEL_ID] case
//         if (destinationPath.includes("[LEVEL_ID]")) {
//           const pIndex = capturedIndices[0]; // Assumes pIndex is the first capture
//           const levelId = formikValues.programmes?.[pIndex]?.level;

//           if (levelId) {
//             destinationPath = destinationPath.replace("[LEVEL_ID]", levelId);
//           } else {
//             console.warn(
//               `Could not resolve [LEVEL_ID] for field: ${formikFieldKey}. Skipping.`
//             );
//             continue; // Skip this field if the level ID is missing
//           }
//         }

//         // 3. Set the value in the final payload
//         deepSet(result, destinationPath, clarificationValue);
//         break; // Found the rule, move to the next field
//       }
//     }
//   }

//   return result;
// };

/**
 * Builds the Formik clarificationData state from the nested API response.
 * This is the reverse of buildClarificationPayload.
 *
 * @param {object} apiData - The nested clarification data from the API.
 * @param {object} fieldPathMap - The mapping configuration.
 * @param {object} previewData - The original form data to resolve dynamic keys.
 * @returns {object} A flat object for formik.values.clarificationData.
 */

// Replace your entire `buildClarificationData` function with this one.

export const buildClarificationDataForAcadamicInfoUni = (
  clarificationResponse,
  fieldPathMap,
  formikValues
) => {
  const newClarificationData = {};

  const getValueByPath = (obj, path) => {
    // This helper safely gets a value from a nested object path like 'a.b[0].c'
    return path
      .replace(/\[/g, ".")
      .replace(/\]/g, "")
      .split(".")
      .reduce((o, k) => (o || {})[k], obj);
  };

  // Section 1: Handle all simple, non-array fields
  Object.entries(fieldPathMap).forEach(([fieldName, path]) => {
    if (!path.includes("[${")) {
      const data = getValueByPath(clarificationResponse, path);
      if (data?.isClarificationRequired) {
        newClarificationData[fieldName] = { ...data };
      }
    }
  });

  // =====================================================================
  // NEW SECTION for SRA Compliance
  // =====================================================================
  const recognizedSraPrograms =
    clarificationResponse?.sraCompliance?.recognizedPrograms;
  if (Array.isArray(recognizedSraPrograms)) {
    recognizedSraPrograms.forEach((program, index) => {
      if (!program) return; // Safety check for null entries

      if (program.selectedSra?.isClarificationRequired) {
        newClarificationData[`sraRecognitions[${index}].sraRecognition`] = {
          ...program.selectedSra,
        };
      }
      if (program.recognitionDocument?.isClarificationRequired) {
        newClarificationData[`sraRecognitions[${index}].isSRAFile`] = {
          ...program.recognitionDocument,
        };
      }
    });
  }

  // =====================================================================
  // NEW SECTION for Recognized Regional Units (Campuses)
  // This anticipates the next problem you would have with the campuses array.
  // =====================================================================
  const recognizedCampuses = clarificationResponse?.recognizedRegionalUnits;
  if (Array.isArray(recognizedCampuses)) {
    recognizedCampuses.forEach((campus, index) => {
      if (!campus) return; // Safety check

      if (campus.campusName?.isClarificationRequired) {
        newClarificationData[`campuses[${index}].nameofcampus`] = {
          ...campus.campusName,
        };
      }
      if (campus.approvalDocument?.isClarificationRequired) {
        newClarificationData[`campuses[${index}].uploadUGC`] = {
          ...campus.approvalDocument,
        };
      }
      if (campus.country?.isClarificationRequired) {
        newClarificationData[`campuses[${index}].country`] = {
          ...campus.country,
        };
      }
      if (campus.state?.isClarificationRequired) {
        newClarificationData[`campuses[${index}].state`] = { ...campus.state };
      }
      if (campus.address?.isClarificationRequired) {
        newClarificationData[`campuses[${index}].address`] = {
          ...campus.address,
        };
      }
    });
  }

  // Section 2: Handle `totalProgramsByLevel` array (Existing Logic)
  const totalProgramsByLevel =
    clarificationResponse?.academicProgramDetails?.totalProgramsByLevel;
  if (Array.isArray(totalProgramsByLevel)) {
    totalProgramsByLevel.forEach((program, index) => {
      if (!program) return; // Safety check
      if (program.level?.isClarificationRequired) {
        newClarificationData[`programmes[${index}].level`] = {
          ...program.level,
        };
      }
      if (program.numberOfPrograms?.isClarificationRequired) {
        newClarificationData[`programmes[${index}].numberOfProgrammes`] = {
          ...program.numberOfPrograms,
        };
      }
    });
  }

  // Section 3: Handle `programDisciplinesByLevel` object (Existing Logic)
  const programDisciplinesByLevel =
    clarificationResponse?.academicProgramDetails?.programDisciplinesByLevel;
  if (
    programDisciplinesByLevel &&
    typeof programDisciplinesByLevel === "object"
  ) {
    Object.keys(programDisciplinesByLevel).forEach((levelId) => {
      const numericLevelId = parseInt(levelId, 10);
      const pIndex = formikValues.programmes.findIndex(
        (p) => p.level === numericLevelId
      );

      if (pIndex !== -1) {
        const disciplinesForLevel = programDisciplinesByLevel[levelId];
        if (Array.isArray(disciplinesForLevel)) {
          disciplinesForLevel.forEach((discipline, dIndex) => {
            if (!discipline) return; // Safety check

            if (discipline.degreeName?.isClarificationRequired) {
              newClarificationData[
                `programmes[${pIndex}].disciplines[${dIndex}].degree`
              ] = { ...discipline.degreeName };
            }
            if (discipline.departmentName?.isClarificationRequired) {
              newClarificationData[
                `programmes[${pIndex}].disciplines[${dIndex}].department`
              ] = { ...discipline.departmentName };
            }
            if (discipline.specializationName?.isClarificationRequired) {
              newClarificationData[
                `programmes[${pIndex}].disciplines[${dIndex}].specialization`
              ] = { ...discipline.specializationName };
            }
            if (discipline.sraRecognitionStatus?.isClarificationRequired) {
              newClarificationData[
                `programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`
              ] = { ...discipline.sraRecognitionStatus };
            }
          });
        }
      }
    });
  }

  return newClarificationData;
};

// export const buildClarificationData = (apiData, fieldPathMap, previewData) => {
//   const formikClarificationData = {};

//   for (const [templateKey, destinationTemplate] of Object.entries(
//     fieldPathMap
//   )) {
//     // This is a complex reverse-mapping problem. For now, we provide a simplified version.
//     // A full implementation would need to parse the destinationTemplate and iterate through arrays in apiData.

//     // Simple path traversal (will work for non-array fields)
//     const value = deepGet(apiData, destinationTemplate);
//     if (value?.isClarificationRequired) {
//       formikClarificationData[templateKey] = {
//         isClarificationRequired: true,
//         clarificationMessage: value.clarificationMessage || "",
//       };
//     }
//   }
//   // NOTE: A complete `buildClarificationData` for dynamic paths is highly complex.
//   // The provided `buildClarificationData` in the original prompt is a good starting point for simple paths,
//   // but a fully dynamic one is outside the scope of a simple function and often requires manual mapping logic.
//   // The one provided in your original code is a decent approximation for demonstration.
//   return formikClarificationData;
// };

/**
 * React hook that returns a memoized function for building the clarification payload.
 *
 * @param {object} fieldPathMap - The mapping configuration.
 * @returns {function(object): object} A function that takes formikValues and returns the API payload.
 */
export const useClarificationMapperForUniAcadanicInfo = (fieldPathMap) => {
  // The hook returns a function that expects the complete formik values
  return (formikValues) =>
    buildClarificationPayload(formikValues, fieldPathMap);
};
