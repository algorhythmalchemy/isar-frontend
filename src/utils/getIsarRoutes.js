import { UNIVERSITY_SOB } from "./constant";
// This map connects discipline → URL segment
const DISCIPLINE_SLUG_MAP = {
  [UNIVERSITY_SOB.GENERAL]: "general",
  [UNIVERSITY_SOB.HEALTH_SCIENCE]: "healthscience",
  [UNIVERSITY_SOB.SKILL_INTENSIVE]: "skillintensive",
  [UNIVERSITY_SOB.LEGAL_EDUCATION]: "legaleducation",
  [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: "researchintensive",
  [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: "communityengagement",
  [UNIVERSITY_SOB.TEACHING_INTENSIVE]: "teachingintensive",
  [UNIVERSITY_SOB.TEACHER_EDUCATION]: "teachereducation",
  [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
    "multidisciplinaryeducation",
  [UNIVERSITY_SOB.RURAL_AND_REMOTE_LOCATION]: "ruralandremote",
};

// Sub-route templates
const ROUTE_TEMPLATES = {
  DASHBOARD: "isardashboard",
  PROFILE: "profileofuniversity", // auto adjust for college below
  EXEC_SUMMARY: "executivesummary",
  EXTENDED_PROFILE: "extendedprofile",
  QAF: "qaf",
  STUDENTS: "studentdetails",
};

export default function getIsarRoutes(
  instituteType,
  instituteDiscipline,
  isarAccessMap
) {
  const disciplineSlug =
    DISCIPLINE_SLUG_MAP[instituteDiscipline?.toLowerCase?.()] || "general"; // fallback

  // Fix profile names for college types
  const profileKey =
    instituteType?.toLowerCase().includes("college") &&
    !instituteType?.toLowerCase().includes("university")
      ? "profileofcollege"
      : "profileofuniversity";
  if (disciplineSlug === "general") {
    return {
      DASHBOARD: `${isarAccessMap}/${ROUTE_TEMPLATES.DASHBOARD}`,
      PROFILE: `${isarAccessMap}/${profileKey}`,
      EXEC_SUMMARY: `${isarAccessMap}/${ROUTE_TEMPLATES.EXEC_SUMMARY}`,
      EXTENDED_PROFILE: `${isarAccessMap}/${ROUTE_TEMPLATES.EXTENDED_PROFILE}`,
      QAF: `${isarAccessMap}/${ROUTE_TEMPLATES.QAF}`,
      STUDENTS: `${isarAccessMap}/${ROUTE_TEMPLATES.STUDENTS}`,
    };
  }
  return {
    DASHBOARD: `${isarAccessMap}/${disciplineSlug}/${ROUTE_TEMPLATES.DASHBOARD}`,
    PROFILE: `${isarAccessMap}/${disciplineSlug}/${profileKey}`,
    EXEC_SUMMARY: `${isarAccessMap}/${disciplineSlug}/${ROUTE_TEMPLATES.EXEC_SUMMARY}`,
    EXTENDED_PROFILE: `${isarAccessMap}/${disciplineSlug}/${ROUTE_TEMPLATES.EXTENDED_PROFILE}`,
    QAF: `${isarAccessMap}/${disciplineSlug}/${ROUTE_TEMPLATES.QAF}`,
    STUDENTS: `${isarAccessMap}/${disciplineSlug}/${ROUTE_TEMPLATES.STUDENTS}`,
  };
}

export function isMatchingIsarRoute(currentPath, routesObj) {
  if (!currentPath || !routesObj) return false;

  // Get all route values from the object
  const allRoutes = Object.values(routesObj);

  // Check if the current path matches exactly or starts with one of them
  return allRoutes.some((route) => currentPath.startsWith(route));
}
