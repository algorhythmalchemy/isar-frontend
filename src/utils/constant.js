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

export const API_VARIANT_TYPE = {
  // All University Variants
  UNIVERSITY: "university",
  HS_UNIVERSITY: "health-science-university",
  SK_UNIVERSITY: "skill-intensive-university",
  LE_UNIVERSITY: "legal-education-university",
  RS_UNIVERSITY: "research-intensive-university",
  CE_UNIVERSITY: "community-engagement-university",
  TEI_UNIVERSITY: "teaching-intensive-university",
  MLT_UNIVERSITY: "multidisciplinary-education-university",
  RAR_UNIVERSITY: "ruralandremote-university",
  // All Affiliate College Variants
  COLLEGE: "college",
  AFFILIATE: "affiliated-college",
  HS_COLLEGE: "health-science-affiliated-college",
  LE_COLLEGE: "legal-education-affiliated-college",
  TE_COLLEGE: "teacher-education-affiliated-college",
  TEI_COLLEGE: "teaching-intensive-affiliated-college",
  CE_COLLEGE: "community-engagement-affiliated-college",
  RAR_COLLEGE: "ruralandremote-affiliated-college",
  MLT_COLLEGE: "multidisciplinary-education-affiliated-college",
  RS_COLLEGE: "research-intensive-affiliated-college",
  // All Autonomous College Variants
  AUTONOMOUS: "autonomous-college",
  TEI_AUTO_COLLEGE: "teaching-intensive-autonomouscollege",
  CE_AUTO_COLLEGE: "community-engagement-autonomouscollege",
  RAR_AUTO_COLLEGE: "ruralandremote-autonomouscollege",
  MLT_AUTO_COLLEGE: "multidisciplinary-education-autonomouscollege",
  RS_AUTO_COLLEGE: "research-intensive-autonomouscollege",
};

export const LOCAL_YEAR_DATA = ["Year-1", "Year-2", "Year-3"];

export const universityVarientMap = {
  general: "university",
  "health science": "health-science-university",
  "skill intensive": "skill-intensive-university",
  "legal education": "legal-education-university",
  "research intensive": "research-intensive-university",
  "community engagement and service": "community-engagement-university",
  "teaching intensive": "teaching-intensive-university",
  "multi disciplinary education and research intensive":
    "multidisciplinary-education-university",
  "rural and remote location": "ruralandremote-university",
};

export const affiliatedVarientMap = {
  "community engagement and service": "community-engagement-affiliated-college",
  general: "affiliated-college",
  "health science": "health-science-affiliated-college",
  "legal education": "legal-education-affiliated-college",
  "multi disciplinary education and research intensive":
    "multidisciplinary-education-affiliated-college",
  "research intensive": "research-intensive-affiliated-college",
  "rural and remote location": "ruralandremote-affiliated-college",
  "teacher education": "teacher-education-affiliated-college",
  "teaching intensive": "teaching-intensive-affiliated-college",
};

export const autonomousVarientMap = {
  "community engagement and service": "community-engagement-autonomouscollege",
  general: "autonomous-college",
  "multi disciplinary education and research intensive":
    "multidisciplinary-education-autonomouscollege",
  "research intensive": "research-intensive-autonomouscollege",
  "rural and remote location": "ruralandremote-autonomouscollege",
  "teaching intensive": "teaching-intensive-autonomouscollege",
};
