const buildClarificationPayload = (clarificationData, fieldPathMap) => {
  const result = {};

  Object.entries(clarificationData || {}).forEach(([field, val]) => {
    if (!val?.isClarificationRequired) return;

    const dotPath = fieldPathMap[field];
    if (!dotPath) return;

    const keys = dotPath.split(".");
    let current = result;

    keys.forEach((key, index) => {
      if (index === keys.length - 1) {
        current[key] = {
          isClarificationRequired: true,
          clarificationMessage: val.clarificationMessage, // ✅ Use user message
        };
      } else {
        current[key] = current[key] || {};
        current = current[key];
      }
    });
  });

  return result;
};

export const useClarificationMapper = (fieldPathMap) => {
  return (clarificationData) =>
    buildClarificationPayload(clarificationData, fieldPathMap);
};
