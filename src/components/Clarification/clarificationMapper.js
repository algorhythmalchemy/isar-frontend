const deepSet = (obj, path, value) => {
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

const buildClarificationPayload = (
  clarificationData = {},
  fieldPathMap = {}
) => {
  const result = {};

  Object.entries(clarificationData).forEach(([field, val]) => {
    // if (!val?.isClarificationRequired) return;
    let dotPath = fieldPathMap[field];
    if (!dotPath) {
      const dynamicMatch = field.match(
        /^previouslyAccreditedYes\[(\d+)\]\.(.+)$/
      );

      if (dynamicMatch) {
        const index = dynamicMatch[1];
        const property = dynamicMatch[2];
        dotPath = `previousAccreditation.accreditationRecords[${index}].${property}`;
      }
    }

    if (!dotPath) return;
    const clarificationValue = {
      isClarificationRequired: val?.isClarificationRequired,
      clarificationMessage: val?.clarificationMessage,
    };
    deepSet(result, dotPath, clarificationValue);
  });

  return result;
};

export const useClarificationMapper = (fieldPathMap) => {
  return (clarificationData) =>
    buildClarificationPayload(clarificationData, fieldPathMap);
};

export const buildClarificationDataForGeneralClg = (data, fieldPathMap) => {
  const clarificationResult = {};
  const inverseFieldPathMap = Object.entries(fieldPathMap).reduce(
    (acc, [key, value]) => {
      if (value) {
        acc[value] = key;
      }
      return acc;
    },
    {}
  );
  const traverse = (current, path) => {
    if (current === null || typeof current !== "object") {
      return;
    }
    if (current.isClarificationRequired === true) {
      let formFieldName = null;
      formFieldName = inverseFieldPathMap[path];
      if (!formFieldName) {
        const accreditationMatch = path.match(
          /^previousAccreditation\.accreditationRecords\[(\d+)\]\.(.+)$/
        );

        if (accreditationMatch) {
          const index = accreditationMatch[1];
          const property = accreditationMatch[2];
          formFieldName = `previouslyAccreditedYes[${index}].${property}`;
        }
      }
      if (formFieldName) {
        clarificationResult[formFieldName] = {
          isClarificationRequired: true,
          clarificationMessage: current.clarificationMessage || "",
          clarificationResponse: current.clarificationResponse || null,
        };
      }
      return;
    }
    if (Array.isArray(current)) {
      current.forEach((item, index) => {
        traverse(item, `${path}[${index}]`);
      });
    } else {
      Object.keys(current).forEach((key) => {
        const newPath = path ? `${path}.${key}` : key;
        traverse(current[key], newPath);
      });
    }
  };
  traverse(data, "");

  return clarificationResult;
};

export const buildClarificationDataForAcadamicInfoClg = (data) => {
  const clarificationData = {};
  const findClarifications = (currentValue, path) => {
    if (typeof currentValue !== "object" || currentValue === null) {
      return;
    }
    if (currentValue.isClarificationRequired === true) {
      clarificationData[path] = {
        isClarificationRequired: true,
        clarificationMessage: currentValue.clarificationMessage || "",
        clarificationResponse: currentValue.clarificationResponse || null,
      };
      return;
    }
    if (Array.isArray(currentValue)) {
      currentValue.forEach((item, index) => {
        const newPath = `${path}[${index}]`;
        findClarifications(item, newPath);
      });
    } else {
      Object.entries(currentValue).forEach(([key, value]) => {
        const newPath = path ? `${path}.${key}` : key;
        findClarifications(value, newPath);
      });
    }
  };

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
        clarificationResponse: current.clarificationResponse || null,
      };
    }
  });
  return clarificationData;
};
