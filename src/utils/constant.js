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

export const UNIVERSITY_S = [
  "general",
  "health science",
  "skill intensive",
  "legal education",
  "research intensive",
  "community engagement and service",
  "teaching intensive",
  "multi disciplinary education and research intensive",
  "rural and remote location",
];

export const UNIVERSITY_SOB = {
  GENERAL: "general",
  HEALTH_SCIENCE: "health science",
  SKILL_INTENSIVE: "skill intensive",
  LEGAL_EDUCATION: "legal education",
  RESEARCH_INTENSIVE: "research intensive",
  COMMUNITY_ENGAGEMENT_AND_SERVICE: "community engagement and service",
  TEACHING_INTENSIVE: "teaching intensive",
  TEACHER_EDUCATION: "teacher education",
  MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE:
    "multi disciplinary education and research intensive",
  RURAL_AND_REMOTE_LOCATION: "rural and remote location",
};
