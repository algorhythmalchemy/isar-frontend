/**
 * A robust helper function to set a value at a deep path within an object.
 * It creates nested objects and arrays as needed.
 * Example: deepSet(obj, 'a.b[0].c', 5)
 * @param {object} obj - The object to modify.
 * @param {string} path - The dot-and-bracket-notation path.
 * @param {*} value - The value to set at the path.
 */
const deepSet = (obj, path, value) => {
  // This regex splits the path into property names and array indices,
  // preserving the brackets for array indices.
  // e.g., 'a.b[0].1' => ['a', 'b', '[0]', '1']
  const keys = path.match(/[^.\[\]]+|\[\d+\]/g) || [];

  if (keys.length === 0) return obj;

  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    let key = keys[i];
    const nextKey = keys[i + 1];

    // Check if the NEXT key is an array index (e.g., '[0]', '[12]')
    const isNextKeyArray = /^\[\d+\]$/.test(nextKey);

    // If the current key is an array index, clean it for access (e.g., '[0]' -> '0')
    if (/^\[\d+\]$/.test(key)) {
      key = key.slice(1, -1);
    }

    // If the path doesn't exist, create it.
    if (
      current[key] === undefined ||
      current[key] === null ||
      typeof current[key] !== "object"
    ) {
      // Create an array ONLY if the next key is in bracket-notation.
      // Otherwise, create an object.
      current[key] = isNextKeyArray ? [] : {};
    }

    current = current[key];
  }

  // Handle the very last key in the path.
  let lastKey = keys[keys.length - 1];
  if (/^\[\d+\]$/.test(lastKey)) {
    lastKey = lastKey.slice(1, -1);
  }

  current[lastKey] = value;

  return obj;
};

/**
 * Builds the nested clarification payload by mapping flat field names
 * to deep object paths, including dynamic array indices.
 * @param {object} clarificationData - The flat object of clarification messages, e.g., { 'programmes[0]...': { ... } }
 * @param {object} allFormValues - The complete Formik values object, needed for complex mappings.
 * @param {object} fieldPathMap - The map defining source-to-target path translations.
 */
const buildClarificationPayload = (
  clarificationData = {},
  allFormValues = {},
  fieldPathMap = {}
) => {
  const result = {};

  const oneLevelArrayRegex = /^(\w+)\[(\d+)\]\.(.+)$/;
  const twoLevelArrayRegex = /^(\w+)\[(\d+)\]\.(\w+)\[(\d+)\]\.(.+)$/;

  Object.entries(clarificationData).forEach(([field, val]) => {
    if (!val?.isClarificationRequired) return;

    let dotPath = null;

    // 1. Try a direct static match first
    if (fieldPathMap[field]) {
      dotPath = fieldPathMap[field];
    } else {
      // 2. Try to match dynamic array patterns
      const twoLevelMatch = field.match(twoLevelArrayRegex);
      const oneLevelMatch = field.match(oneLevelArrayRegex);

      if (twoLevelMatch) {
        // e.g., field = "programmes[0].disciplines[1].degree"
        const [, base, index1, sub, index2, property] = twoLevelMatch;
        const lookupKey = `${base}.${sub}.${property}`; // Creates "programmes.disciplines.degree"
        let targetPathPattern = fieldPathMap[lookupKey];

        if (targetPathPattern) {
          // Special case: path depends on the 'levelId' from the form values.
          if (targetPathPattern.includes("{{levelId}}")) {
            // CRITICAL: Get the levelId from the corresponding programme in the form values.
            const levelId = allFormValues[base]?.[index1]?.level;

            if (levelId) {
              targetPathPattern = targetPathPattern.replace(
                "{{levelId}}",
                levelId
              );
            } else {
              // This is the most likely reason for failure. The `level` for this programme is not set.
              console.warn(
                `Could not find 'levelId' for field "${field}". The value at 'allFormValues.${base}[${index1}].level' is missing. Skipping this field.`
              );
              return; // Skip this field
            }
          }
          // Now, construct the final path by replacing the index placeholders.
          dotPath = targetPathPattern.replace("[INDEX_2]", `[${index2}]`);
        }
      } else if (oneLevelMatch) {
        // e.g., field = "affiliations[0].state" or "programmes[0].level"
        const [, base, index1, property] = oneLevelMatch;
        const lookupKey = `${base}.${property}`; // Creates "affiliations.state"
        const targetPathPattern = fieldPathMap[lookupKey];

        if (targetPathPattern) {
          dotPath = targetPathPattern.replace("[INDEX_1]", `[${index1}]`);
        }
      }
    }

    if (!dotPath) {
      console.warn(
        `No mapping could be determined for clarification field: "${field}". Please check fieldPathMap.`
      );
      return; // Skip if no path could be determined
    }

    // 3. Create the standard clarification object
    const clarificationValue = {
      isClarificationRequired: true,
      clarificationMessage: val.clarificationMessage,
    };

    // 4. Use the robust deepSet helper to build the payload
    deepSet(result, dotPath, clarificationValue);
  });

  return result;
};

// Update the hook to pass the form values through
export const useClarificationMapperForAcadamicClg = (fieldPathMap) => {
  return (clarificationData, allFormValues) =>
    buildClarificationPayload(clarificationData, allFormValues, fieldPathMap);
};

// This function remains the same
// export const buildClarificationData = (data, fieldPathMap) => {
//   const clarificationData = {};
//   Object.entries(fieldPathMap).forEach(([fieldName, path]) => {
//     const keys = path.split(".");
//     let current = data;
//     for (let key of keys) {
//       current = current?.[key];
//       if (!current) break;
//     }
//     if (current?.isClarificationRequired) {
//       clarificationData[fieldName] = {
//         isClarificationRequired: true,
//         clarificationMessage: current.clarificationMessage || "",
//       };
//     }
//   });
//   return clarificationData;
// };
/**
 * Builds the Formik-side clarification data object from a nested API response.
 * This function manually traverses the API data structure and maps it to the
 * flat array-based structure used by Formik.
 *
 * @param {object} apiData - The clarification data received from the API.
 * @param {Array<object>} formProgrammes - The `formik.values.programmes` array, needed to find the correct index for a given levelId.
 * @returns {object} - A flattened clarification data object suitable for Formik state.
 */
export const buildClarificationData = (apiData, formProgrammes = []) => {
  const newClarificationData = {};

  if (!apiData) {
    return newClarificationData;
  }

  // Helper to add a clarification if it exists
  const addClarification = (target, formikFieldName) => {
    if (target?.isClarificationRequired) {
      newClarificationData[formikFieldName] = {
        isClarificationRequired: true,
        clarificationMessage: target.clarificationMessage || "",
      };
    }
  };

  // 3.1 Type of College
  if (apiData.collegeAffiliationDetails) {
    addClarification(
      apiData.collegeAffiliationDetails.collegeType,
      "typeOfCollege"
    );
    addClarification(
      apiData.collegeAffiliationDetails.universityAffiliationDocument,
      "typeOfCollegeFile"
    );
    addClarification(
      apiData.collegeAffiliationDetails.collegeDiscipline,
      "specTypeOfCollege"
    );
  }

  // 3.2 SRA Compliance (Array)
  if (apiData.sraCompliance?.recognizedPrograms) {
    apiData.sraCompliance.recognizedPrograms.forEach((program, index) => {
      addClarification(
        program.selectedSra,
        `sraRecognitions[${index}].sraRecognition`
      );
      addClarification(
        program.recognitionDocument,
        `sraRecognitions[${index}].isSRAFile`
      );
    });
  }

  // 3.3 Affiliating Universities (Array)
  if (apiData.affiliatingUniversities) {
    apiData.affiliatingUniversities.forEach((uni, index) => {
      addClarification(uni.state, `affiliations[${index}].state`);
      addClarification(uni.universityName, `affiliations[${index}].university`);
      addClarification(
        uni.affiliationLetterDocument,
        `affiliations[${index}].file`
      );
    });
  }

  // 3.5 UGC Recognition
  if (apiData.ugcRecognitionDetails) {
    // Section 2f
    if (apiData.ugcRecognitionDetails.section2f) {
      // NOTE: Your API response doesn't show a clarification for the radio button `section2f` itself,
      // but if it could, you would add it here.
      // addClarification(apiData.ugcRecognitionDetails.section2f.status, "section2f");
      addClarification(
        apiData.ugcRecognitionDetails.section2f.recognitionDocument,
        "section2fFile"
      );
      addClarification(
        apiData.ugcRecognitionDetails.section2f.dateOfRecognition,
        "section2fDate"
      );
    }
    // Section 12B
    if (apiData.ugcRecognitionDetails.section12b) {
      // addClarification(apiData.ugcRecognitionDetails.section12b.status, "section12B");
      addClarification(
        apiData.ugcRecognitionDetails.section12b.recognitionDocument,
        "section12BFile"
      );
      addClarification(
        apiData.ugcRecognitionDetails.section12b.dateOfRecognition,
        "section12BDate"
      );
    }
  }

  // 3.6 Programme Details
  if (apiData.academicProgramDetails) {
    // 3.6a Programme Level & Count
    if (apiData.academicProgramDetails.totalProgramsByLevel) {
      apiData.academicProgramDetails.totalProgramsByLevel.forEach(
        (progLevel, index) => {
          addClarification(progLevel.level, `programmes[${index}].level`);
          addClarification(
            progLevel.numberOfPrograms,
            `programmes[${index}].numberOfProgrammes`
          );
        }
      );
    }

    // 3.6b Programme Disciplines (Dynamic Key Object + Array)
    if (apiData.academicProgramDetails.programDisciplinesByLevel) {
      Object.entries(
        apiData.academicProgramDetails.programDisciplinesByLevel
      ).forEach(([levelId, disciplinesArray]) => {
        // Find the index in the formik state that corresponds to this levelId
        const pIndex = formProgrammes.findIndex((p) => p.level == levelId);

        if (pIndex === -1) {
          console.warn(
            `Could not find a programme with levelId: ${levelId} in the form state.`
          );
          return; // Skip if no matching programme level is found
        }

        disciplinesArray.forEach((discipline, dIndex) => {
          addClarification(
            discipline.degreeName,
            `programmes[${pIndex}].disciplines[${dIndex}].degree`
          );
          addClarification(
            discipline.departmentName,
            `programmes[${pIndex}].disciplines[${dIndex}].department`
          );
          addClarification(
            discipline.specializationName,
            `programmes[${pIndex}].disciplines[${dIndex}].specialization`
          );
          addClarification(
            discipline.sraRecognitionStatus,
            `programmes[${pIndex}].disciplines[${dIndex}].sRARecognition`
          );
          addClarification(
            discipline.universityAffiliated,
            `programmes[${pIndex}].disciplines[${dIndex}].universityAffiliated`
          );
          addClarification(
            discipline.affiliationStatus,
            `programmes[${pIndex}].disciplines[${dIndex}].statusOfAffilation`
          );
        });
      });
    }
  }

  return newClarificationData;
};
