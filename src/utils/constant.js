export const FILE_SIZE = 10 * 1024 * 1024; // 10 MB
export const SUPPORTED_FORMATS = ["application/pdf"];

//Check clarification message is empty when all data is empty
export function hasClarificationMessage(fieldsArray) {
  if (!Array.isArray(fieldsArray)) {
    return false;
  }

  return fieldsArray.some(
    (item) =>
      typeof item.clarificationMessage === "string" &&
      item.clarificationMessage.trim() !== ""
  );
}

export const ATTRIBUTE_TYPE = {
  UNIVERSITY: "university",
  COLLEGE: "college",
  AFFILIATE: "affiliated college",
  AUTONOMOUS: "autonomous college",
  STANDALONE: "stand-alone institution",
};
