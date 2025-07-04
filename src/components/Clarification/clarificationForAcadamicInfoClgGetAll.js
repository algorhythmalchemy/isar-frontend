// In your clarification utility file (clarificationMapper.js or similar)

/**
 * A robust helper to set a value at a deep path within an object.
 * Creates nested objects and arrays as needed.
 * Example: deepSet(obj, 'a.b[0].c', 5)
 */
const deepSet = (obj, path, value) => {
  const keys = path.replace(/\[/g, ".").replace(/\]/g, "").split(".");
  let current = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];
    if (
      current[key] === undefined ||
      typeof current[key] !== "object" ||
      current[key] === null
    ) {
      if (/^\d+$/.test(nextKey)) {
        current[key] = [];
      } else {
        current[key] = {};
      }
    }
    current = current[key];
  }
  current[keys[keys.length - 1]] = value;
  return obj;
};

// =========================================================================
// 1. FORWARD MAPPING (Form State -> API Payload)
// =========================================================================
export const useClarificationMapperForAcadamicClg = (fieldPathMap) => {
  return (clarificationData, formValues) => {
    const payload = {};
    if (!clarificationData || !formValues) return payload;

    // Pre-compile regexes for matching Formik field names
    const rules = Object.entries(fieldPathMap).map(
      ([formikTemplate, apiTemplate]) => ({
        formikTemplate,
        apiTemplate,
        formikRegex: new RegExp(
          "^" + formikTemplate.replace(/\[INDEX_\d+\]/g, "(\\d+)") + "$"
        ),
      })
    );

    for (const [formikField, value] of Object.entries(clarificationData)) {
      if (!value?.isClarificationRequired) continue;

      for (const rule of rules) {
        const match = formikField.match(rule.formikRegex);
        if (match) {
          const capturedIndices = match.slice(1); // e.g., ["0"], or ["0", "1"]
          let finalApiPath = rule.apiTemplate;

          // Special handling for the complex discipline mapping
          if (rule.apiTemplate.includes("programDisciplinesByLevel")) {
            const programmeFormIndex = capturedIndices[0];
            const levelId = formValues.programmes?.[programmeFormIndex]?.level;
            if (levelId) {
              finalApiPath = finalApiPath.replace("{{levelId}}", levelId);
            } else {
              continue; // Cannot map without levelId, skip
            }
          }

          // Replace all [INDEX_n] placeholders with captured indices
          let indexCounter = 0;
          finalApiPath = finalApiPath.replace(
            /\[INDEX_\d+\]/g,
            () => `[${capturedIndices[indexCounter++]}]`
          );

          const clarificationValue = {
            isClarificationRequired: true,
            clarificationMessage: value.clarificationMessage,
          };

          deepSet(payload, finalApiPath, clarificationValue);
          break; // Found the rule, move to the next field
        }
      }
    }
    return payload;
  };
};

// =========================================================================
// 2. REVERSE MAPPING (API Response -> Form State)
// =========================================================================
export const buildClarificationData = (
  apiResponseData,
  fieldPathMap,
  formValues = {}
) => {
  const clarificationResult = {};
  if (!apiResponseData) return clarificationResult;

  const inverseMap = Object.entries(fieldPathMap).map(
    ([formikTemplate, apiTemplate]) => ({
      formikTemplate,
      apiTemplate,
      apiRegex: new RegExp(
        "^" +
          apiTemplate
            .replace(/\./g, "\\.")
            .replace(/\{\{([a-zA-Z0-9_]+)\}\}/g, "([^.]+)")
            .replace(/\[INDEX_\d+\]/g, "\\[(\\d+)\\]") +
          "$"
      ),
    })
  );

  const traverse = (current, path) => {
    if (current === null || typeof current !== "object") return;

    if (current.isClarificationRequired === true) {
      for (const rule of inverseMap) {
        const match = path.match(rule.apiRegex);
        if (match) {
          const captured = match.slice(1);
          let finalFormikField = rule.formikTemplate;
          let capturedIdx = 0;

          if (rule.apiTemplate.includes("programDisciplinesByLevel")) {
            const levelId = captured[0];
            const disciplineApiIndex = captured[1];
            const programmeFormIndex = formValues.programmes?.findIndex(
              (p) => p.level == levelId
            );

            if (programmeFormIndex > -1) {
              finalFormikField = finalFormikField
                .replace("[INDEX_1]", `[${programmeFormIndex}]`)
                .replace("[INDEX_2]", `[${disciplineApiIndex}]`);
            } else {
              continue; // Cannot map, skip.
            }
          } else {
            finalFormikField = finalFormikField.replace(
              /\[INDEX_\d+\]/g,
              () => `[${captured[capturedIdx++]}]`
            );
          }

          if (finalFormikField) {
            clarificationResult[finalFormikField] = {
              isClarificationRequired: true,
              clarificationMessage: current.clarificationMessage || "",
            };
          }
          return; // Matched, exit inner loop
        }
      }
    }

    if (Array.isArray(current)) {
      current.forEach((item, index) => traverse(item, `${path}[${index}]`));
    } else {
      Object.keys(current).forEach((key) => {
        const newPath = path ? `${path}.${key}` : key;
        traverse(current[key], newPath);
      });
    }
  };

  traverse(apiResponseData, "");
  return clarificationResult;
};
