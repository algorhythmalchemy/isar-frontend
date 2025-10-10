import { ATTRIBUTE_TYPE, UNIVERSITY_SOB } from "@/utils/constant";
import routes from "@/utils/routes";

/**
 * Gets the discipline prefix for route building
 */
const getDisciplinePrefix = (discipline) => {
  const disciplineMap = {
    [UNIVERSITY_SOB.GENERAL]: "",
    [UNIVERSITY_SOB.HEALTH_SCIENCE]: "HS_",
    [UNIVERSITY_SOB.SKILL_INTENSIVE]: "SK_",
    [UNIVERSITY_SOB.LEGAL_EDUCATION]: "LE_",
    [UNIVERSITY_SOB.RESEARCH_INTENSIVE]: "RS_",
    [UNIVERSITY_SOB.COMMUNITY_ENGAGEMENT_AND_SERVICE]: "CE_",
    [UNIVERSITY_SOB.TEACHING_INTENSIVE]: "TEI_",
    [UNIVERSITY_SOB.TEACHER_EDUCATION]: "TE_",
    [UNIVERSITY_SOB.MULTI_DISCIPLINARY_EDUCATION_AND_RESEARCH_INTENSIVE]:
      "MLT_",
    [UNIVERSITY_SOB.RURAL_AND_REMOTE_LOCATION]: "RAR_",
  };

  const normalizedDiscipline = discipline?.toLowerCase()?.trim();
  return disciplineMap[normalizedDiscipline] || "";
};

/**
 * Builds dynamic route key based on institution data
 */
export const buildRouteKey = (
  institutionType,
  subCategory,
  discipline,
  page
) => {
  const prefix = getDisciplinePrefix(discipline);
  const normalizedInstitutionType = institutionType?.toLowerCase()?.trim();
  const normalizedSubCategory = subCategory?.toLowerCase()?.trim();

  let routeKey = "ISAR_";

  // Add discipline prefix if not general
  if (prefix) {
    routeKey += prefix;
  }

  // Determine institution type
  if (normalizedInstitutionType === ATTRIBUTE_TYPE.UNIVERSITY) {
    routeKey += "UNIVERSITY_";
  } else if (normalizedInstitutionType === ATTRIBUTE_TYPE.COLLEGE) {
    if (normalizedSubCategory === ATTRIBUTE_TYPE.AFFILIATE) {
      routeKey += "COLLEGE_";
    } else if (
      normalizedSubCategory === ATTRIBUTE_TYPE.AUTONOMOUS ||
      normalizedSubCategory === ATTRIBUTE_TYPE.STANDALONE
    ) {
      routeKey += "AUTO_COLLEGE_";
    } else {
      routeKey += "COLLEGE_";
    }
  }

  // Add page name
  routeKey += page;

  return routeKey;
};

/**
 * Gets dynamic ISAR sidebar item based on institution data
 */
export const getIsarSidebarItem = (instituteData) => {
  const { institutionType, subCategory, instituteDiscipline } =
    instituteData || {};

  // Default routes if no institute data
  const defaultRoutes = {
    profile: routes.ISAR_PROFILE,
    dashboard: routes.ISAR_UNIVERSITY_DASHBOARD,
    profileOfInstitution: routes.ISAR_UNIVERSITY_PROFILE_OF_UNIVERSITY,
    executiveSummary: routes.ISAR_UNIVERSITY_EXECUTIVE_SUMMARY,
    extendedProfile: routes.ISAR_UNIVERSITY_EXTENDED_PROFILE,
    qaf: routes.ISAR_UNIVERSITY_QAF,
    studentDetails: routes.ISAR_UNIVERSITY_STUDENT_DETAILS,
  };

  // Generate dynamic routes based on institute data
  const isarRoutes = institutionType
    ? {
        profile: routes.ISAR_PROFILE,
        dashboard:
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "DASHBOARD"
            )
          ],
        profileOfInstitution:
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "PROFILE_OF_UNIVERSITY"
            )
          ] ||
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "PROFILE_OF_COLLEGE"
            )
          ],
        executiveSummary:
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "EXECUTIVE_SUMMARY"
            )
          ],
        extendedProfile:
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "EXTENDED_PROFILE"
            )
          ],
        qaf: routes[
          buildRouteKey(
            institutionType,
            subCategory,
            instituteDiscipline,
            "QAF"
          )
        ],
        studentDetails:
          routes[
            buildRouteKey(
              institutionType,
              subCategory,
              instituteDiscipline,
              "STUDENT_DETAILS"
            )
          ],
      }
    : defaultRoutes;

  // Return the manage_isar sidebar item
  return {
    text: "manage_isar",
    type: "accordion",
    roles: ["hei"],
    children: [
      {
        text: "isar_profile",
        path: isarRoutes.profileOfInstitution,
      },
      {
        text: "isar_dashboard",
        path: isarRoutes.dashboard,
      },
      {
        text: "isar_executive_summary",
        path: isarRoutes.executiveSummary,
      },
      {
        text: "isar_extended_profile",
        path: isarRoutes.extendedProfile,
      },
      {
        text: "isar_qaf",
        path: isarRoutes.qaf,
      },
      {
        text: "isar_sss",
        path: isarRoutes.studentDetails,
      },
    ],
  };
};
