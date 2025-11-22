const deepSet = (obj, path, value) => {
  const keys = path.match(/[^.\[\]]+|\[\d+\]/g) || [];

  if (keys.length === 0) return obj;

  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    let key = keys[i];
    const nextKey = keys[i + 1];
    const isNextKeyArray = /^\[\d+\]$/.test(nextKey);
    if (/^\[\d+\]$/.test(key)) {
      key = key.slice(1, -1);
    }
    if (
      current[key] === undefined ||
      current[key] === null ||
      typeof current[key] !== "object"
    ) {
      current[key] = isNextKeyArray ? [] : {};
    }

    current = current[key];
  }
  let lastKey = keys[keys.length - 1];
  if (/^\[\d+\]$/.test(lastKey)) {
    lastKey = lastKey.slice(1, -1);
  }
  current[lastKey] = value;
  return obj;
};

const buildClarificationPayload = (
  clarificationData = {},
  allFormValues = {},
  fieldPathMap = {}
) => {
  const result = {};
  const oneLevelArrayRegex = /^(\w+)\[(\d+)\]\.(.+)$/;
  const twoLevelArrayRegex = /^(\w+)\[(\d+)\]\.(\w+)\[(\d+)\]\.(.+)$/;
  Object.entries(clarificationData).forEach(([field, val]) => {
    // if (!val?.isClarificationRequired) return;
    let dotPath = null;
    if (fieldPathMap[field]) {
      dotPath = fieldPathMap[field];
    } else {
      const twoLevelMatch = field.match(twoLevelArrayRegex);
      const oneLevelMatch = field.match(oneLevelArrayRegex);
      if (twoLevelMatch) {
        const [, base, index1, sub, index2, property] = twoLevelMatch;
        const lookupKey = `${base}.${sub}.${property}`;
        let targetPathPattern = fieldPathMap[lookupKey];

        if (targetPathPattern) {
          if (targetPathPattern.includes("{{levelId}}")) {
            const levelId = allFormValues[base]?.[index1]?.level;
            if (levelId) {
              targetPathPattern = targetPathPattern.replace(
                "{{levelId}}",
                levelId
              );
            } else {
              // `Could not find 'levelId' for field "${field}". The value at 'allFormValues.${base}[${index1}].level' is missing. Skipping this field.`

              return;
            }
          }
          dotPath = targetPathPattern.replace("[INDEX_2]", `[${index2}]`);
        }
      } else if (oneLevelMatch) {
        const [, base, index1, property] = oneLevelMatch;
        const lookupKey = `${base}.${property}`;
        const targetPathPattern = fieldPathMap[lookupKey];
        if (targetPathPattern) {
          dotPath = targetPathPattern.replace("[INDEX_1]", `[${index1}]`);
        }
      }
    }

    if (!dotPath) {
      // `No mapping could be determined for clarification field: "${field}". Please check fieldPathMap.`

      return;
    }
    const clarificationValue = {
      isClarificationRequired: val?.isClarificationRequired,
      clarificationMessage: val?.clarificationMessage,
    };
    deepSet(result, dotPath, clarificationValue);
  });
  return result;
};

export const useClarificationMapperForAcadamicClg = (fieldPathMap) => {
  return (clarificationData, allFormValues) =>
    buildClarificationPayload(clarificationData, allFormValues, fieldPathMap);
};

export const buildClarificationData = (apiData, formProgrammes = []) => {
  const newClarificationData = {};
  if (!apiData) {
    return newClarificationData;
  }
  const addClarification = (target, formikFieldName) => {
    if (target?.isClarificationRequired) {
      newClarificationData[formikFieldName] = {
        isClarificationRequired: true,
        clarificationMessage: target.clarificationMessage || "",
        clarificationResponse: target.clarificationResponse || null,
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

  // 3.2 SRA Compliance
  if (apiData.sraCompliance) {
    // --- Add isOffersRecognizedPrograms clarification ---
    addClarification(
      apiData.sraCompliance.isOffersRecognizedPrograms,
      "isOffersRecognizedPrograms"
    );

    if (apiData.sraCompliance.recognizedPrograms) {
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
      addClarification(
        apiData.ugcRecognitionDetails.section2f.recognitionStatus,
        "section2f"
      );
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
      addClarification(
        apiData.ugcRecognitionDetails.section12b.recognitionStatus,
        "section12B" 
      );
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
        const pIndex = formProgrammes.findIndex((p) => p.level == levelId);

        if (pIndex === -1) {
          // `Could not find a programme with levelId: ${levelId} in the form state.`
          return;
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
