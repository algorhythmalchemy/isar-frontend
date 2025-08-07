const deepSet = (obj, path, value) => {
  const keys = path.match(/[^.\[\]]+|\[\d+\]/g);
  if (!keys) {
    throw new Error(`Invalid path: ${path}`);
  }
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    const nextIsArray = nextKey.startsWith("[");
    if (key.startsWith("[")) {
      const index = parseInt(key.slice(1, -1));
      if (current[index] === undefined || current[index] === null) {
        current[index] = nextIsArray ? [] : {};
      }
      current = current[index];
    } else {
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

const buildClarificationPayload = (formikValues = {}, fieldPathMap = {}) => {
  const result = {};
  console.log("clarificationValue", formikValues, fieldPathMap);

  const clarificationData = formikValues.clarificationData || {};
  for (const [formikFieldKey, clarificationValue] of Object.entries(
    clarificationData
  )) {
    // if (!clarificationValue?.isClarificationRequired) continue;
    console.log("clarificationValue", clarificationValue);

    for (const [templateKey, destinationTemplate] of Object.entries(
      fieldPathMap
    )) {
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
        const capturedIndices = match.slice(1);
        const placeholderNames = (
          templateKey.match(/\$\{(pIndex|dIndex|index)\}/g) || []
        ).map((p) => p.slice(2, -1));
        const indexMap = {};
        placeholderNames.forEach((name, i) => {
          indexMap[name] = capturedIndices[i];
        });

        destinationPath = destinationPath.replace(
          /\[\$\{(pIndex|dIndex|index)\}\]/g,
          (fullMatch) => {
            const placeholderName = fullMatch.slice(3, -2);
            const indexValue = indexMap[placeholderName];
            return `[${indexValue}]`;
          }
        );
        if (destinationPath.includes("[LEVEL_ID]")) {
          const pIndex = indexMap["pIndex"];

          if (pIndex === undefined) {
            // `Could not find pIndex for field: ${formikFieldKey} to resolve [LEVEL_ID]. Skipping.`

            continue;
          }

          const levelId = formikValues.programmes?.[pIndex]?.level;

          if (levelId) {
            destinationPath = destinationPath.replace("[LEVEL_ID]", levelId);
          } else {
            // `Could not resolve [LEVEL_ID] for field: ${formikFieldKey} because programmes[${pIndex}].level is not set. Skipping.`

            continue;
          }
        }
        // 3. Set the value in the final payload
        deepSet(result, destinationPath, clarificationValue);
        break;
      }
    }
  }

  return result;
};

export const buildClarificationDataForAcadamicInfoUni = (
  clarificationResponse,
  fieldPathMap,
  formikValues
) => {
  const newClarificationData = {};

  const getValueByPath = (obj, path) => {
    return path
      .replace(/\[/g, ".")
      .replace(/\]/g, "")
      .split(".")
      .reduce((o, k) => (o || {})[k], obj);
  };

  Object.entries(fieldPathMap).forEach(([fieldName, path]) => {
    if (!path.includes("[${")) {
      const data = getValueByPath(clarificationResponse, path);
      if (data?.isClarificationRequired) {
        newClarificationData[fieldName] = { ...data };
      }
    }
  });

  const recognizedSraPrograms =
    clarificationResponse?.sraCompliance?.recognizedPrograms;
  if (Array.isArray(recognizedSraPrograms)) {
    recognizedSraPrograms.forEach((program, index) => {
      if (!program) return;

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

  const recognizedCampuses =
    clarificationResponse?.recognizedRegionalUnits?.recognizedRegionalUnitsList;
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

export const useClarificationMapperForUniAcadanicInfo = (fieldPathMap) => {
  return (formikValues) =>
    buildClarificationPayload(formikValues, fieldPathMap);
};
