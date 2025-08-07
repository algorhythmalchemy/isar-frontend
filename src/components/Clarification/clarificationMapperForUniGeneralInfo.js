const deepSet = (obj, path, value) => {
  const keys = path.match(/[^.[\]]+/g) || [];
  let current = obj;

  for (let i = 0; i < keys.length - 1; i++) {
    const key = keys[i];
    const nextKey = keys[i + 1];

    const isNextKeyArrayIndex = /^\d+$/.test(nextKey);

    if (current[key] === undefined || current[key] === null) {
      current[key] = isNextKeyArrayIndex ? [] : {};
    }
    current = current[key];
  }
  current[keys[keys.length - 1]] = value;
  return obj;
};

const buildClarificationPayload = (
  clarificationData = {},
  fieldPathMap = {}
) => {
  const result = {};
  const dynamicMappers = Object.entries(fieldPathMap)
    .filter(([key]) => key.includes("[]"))
    .map(([key, value]) => ({
      regex: new RegExp(`^${key.replace("[]", "\\[(\\d+)\\]")}$`),
      destTemplate: value,
    }));

  Object.entries(clarificationData).forEach(([field, val]) => {
    // if (!val?.isClarificationRequired) return;
    let dotPath = null;
    if (fieldPathMap[field]) {
      dotPath = fieldPathMap[field];
    } else {
      for (const mapper of dynamicMappers) {
        const match = field.match(mapper.regex);
        if (match) {
          const index = match[1];
          dotPath = mapper.destTemplate.replace("[]", `[${index}]`);
          break;
        }
      }
    }

    if (!dotPath) {
      //`No mapping found for clarification field: ${field}`);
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

export const useClarificationMapperForUniGeneralInfo = (fieldPathMap) => {
  return (clarificationData) =>
    buildClarificationPayload(clarificationData, fieldPathMap);
};

export const buildClarificationData = (data, fieldPathMap) => {
  const clarificationData = {};

  Object.entries(fieldPathMap).forEach(([fieldName, pathTemplate]) => {
    if (pathTemplate.includes("[]")) {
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
              clarificationResponse: value.clarificationResponse || null,
            };
          }
        });
      }
    } else {
      // Handle normal path
      const keys = pathTemplate.split(".");
      let current = data;
      for (let key of keys) {
        if (!isNaN(key)) key = parseInt(key, 10);
        current = current?.[key];
        if (!current) break;
      }
      if (current?.isClarificationRequired) {
        clarificationData[fieldName] = {
          isClarificationRequired: true,
          clarificationMessage: current.clarificationMessage || "",
          clarificationResponse: current.clarificationResponse || null,
        };
      }
    }
  });
  return clarificationData;
};
