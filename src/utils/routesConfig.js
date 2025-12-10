// routesConfig.js
import { ROLES } from "./roles";
import routes from "./routes";

const routesConfig = {
  // Test Route
  [routes?.TEST]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
    ],
  },

  // Home Route
  [routes?.HOME]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
      ROLES?.IRBAADMIN,
      ROLES?.FINANCE,
      ROLES?.SUPPORT,
      ROLES?.DEAN,
      // ROLES?.TEAMLEAD,
      ROLES?.PROCESSOWNER,
    ],
  },

  // Register Route
  [routes?.REGISTER]: {
    guestOnly: true,
    protected: false,
  },

  // Unauthorized Route
  [routes?.UNAUTHORIZED]: {
    protected: false,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
      ROLES?.IRBAADMIN,
      ROLES?.FINANCE,
      // ROLES?.DEAN,
      // ROLES?.TEAMLEAD,
      ROLES?.PROCESSOWNER,
    ],
  },

  // Not found Page
  [routes?.NOT_FOUND_PAGE]: {
    protected: false,
    guestOnly: false,
    allowedRoles: [
      ROLES?.ADMIN,
      ROLES?.DIRECTOR,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
      ROLES?.IRBAADMIN,
      ROLES?.FINANCE,
      // ROLES?.DEAN,
      // ROLES?.TEAMLEAD,
      ROLES?.PROCESSOWNER,
    ],
  },

  // Manage IRBAREG Routes (HEI)
  [routes?.PREVIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.CLARIFICATION]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.IRBAREPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.MAINCONTENT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // Manage Asssigned Institutes (CO-ORDINATOR)
  [routes?.IRBATABLE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  [routes?.COORDINATOR_CLARIFICATION_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  [routes?.COORDINATOR_CLARIFICATION_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },

  // Manage ISAR Routes
  [routes?.ISAR]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - University - General
  [routes?.ISAR_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Health Science University
  [routes?.ISAR_HS_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Skill Intensive University
  [routes?.ISAR_SK_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SK_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SK_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SK_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SK_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SK_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Legal Education University
  [routes?.ISAR_LE_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Research Intensive University
  [routes?.ISAR_RS_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Community Engagement University
  [routes?.ISAR_CE_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Teaching Intensive University
  [routes?.ISAR_TEI_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Multidisciplinary Education University
  [routes?.ISAR_MLT_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Rural & Remote University
  [routes?.ISAR_RAR_UNIVERSITY_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_UNIVERSITY_PROFILE_OF_UNIVERSITY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_UNIVERSITY_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_UNIVERSITY_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_UNIVERSITY_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_UNIVERSITY_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Affiliate College - General
  [routes?.ISAR_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Health Science Affiliate College
  [routes?.ISAR_HS_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_HS_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Legal Education Affiliate College
  [routes?.ISAR_LE_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_LE_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Teacher Education Affiliate College
  [routes?.ISAR_TE_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TE_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TE_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TE_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TE_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TE_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Teaching Intensive Affiliate College
  [routes?.ISAR_TEI_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Community Engagement Affiliate College
  [routes?.ISAR_CE_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Rural & Remote Affiliate College
  [routes?.ISAR_RAR_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Multidisciplinary Education Affiliate College
  [routes?.ISAR_MLT_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Research Intensive Affiliate College
  [routes?.ISAR_RS_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Autonomous College - General
  [routes?.ISAR_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Teaching Intensive Autonomous College
  [routes?.ISAR_TEI_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_TEI_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Community Engagement Autonomous College
  [routes?.ISAR_CE_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CE_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Rural & Remote Autonomous College
  [routes?.ISAR_RAR_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RAR_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // ISAR - Multidisciplinary Education Autonomous College
  [routes?.ISAR_MLT_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MLT_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  // ISAR - Research Intensive Autonomous College
  [routes?.ISAR_RS_AUTO_COLLEGE_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_AUTO_COLLEGE_PROFILE_OF_COLLEGE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_AUTO_COLLEGE_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_AUTO_COLLEGE_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_AUTO_COLLEGE_QAF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_RS_AUTO_COLLEGE_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  // Admin , Dean , TeamLead
  [routes?.COMMITTEE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.ADDCOMMITTEE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.COMMITTEELIST]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.ASSESSOR]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.ADDASSESSOR]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.ASSESSORLIST]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.MANAGEROLE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.MANAGEUSER]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.SURVEY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.SETTINGQUESTIONS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  // [routes?.DEAN_TEAMLEAD]: {
  //   guestOnly: false,
  //   protected: true,
  //   allowedRoles: [ROLES?.DEAN],
  // },
  // [routes?.TL_REVIEWER]: {
  //   guestOnly: false,
  //   protected: true,
  //   allowedRoles: [ROLES?.TEAMLEAD],
  // },
  [routes?.MANAGEORGANIZATION]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.ALLINSTITUTES]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.IRBAREPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN, ROLES?.HEI],
  },
  [routes?.TRANSACTIONREPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN, ROLES?.FINANCE],
  },
  [routes?.VIEWCOORDINATOR]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.VIEWORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.VIEWDEAN]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.CHATBOTOVERVIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.CHATBOTANALYTICS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.CHATBOTADMINSUPPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.CHATBOTUSERSDASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.CHATBOTAGENT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },
  // TEAMLEAD : IRBA_INSTITUTES_ASSIGN
  // [routes?.IRBAINSTITUTESASSIGN]: {
  //   guestOnly: false,
  //   protected: true,
  //   allowedRoles: [ROLES?.TEAMLEAD],
  // },

  [routes?.TICKET_RAISING]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.TICKET_RESLOVED]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN],
  },
  [routes?.TICKET_STATUS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN],
  },
  [routes?.TICKET_VIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN, ROLES?.HEI, ROLES?.ADMIN],
  },
  [routes?.ADMIN_24_7]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.SUPPORT],
  },
  [routes?.CATEGORY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN, ROLES?.ADMIN],
  },
  [routes?.ROLES]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN, ROLES?.ADMIN],
  },
  [routes?.STAFF]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN, ROLES?.ADMIN],
  },
  [routes?.TICKET_OVERVIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },
  //processOwner
  [routes?.MANAGE_MEETINGS_PO]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.PROCESSOWNER],
  },
  [routes?.FILE_LISTING]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },

  [routes?.ADMIN_ISAR_REPORT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.ADMIN],
  },

  //ISAR Protect Routes from Other Roles
  [routes?.ISAR_CLARIFICATION]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_STUDENT_DETAILS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_CERTIFICATE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },

  [routes?.ISAR_EXTENDED_PROFILE]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_EXECUTIVE_SUMMARY]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_QAF_FORM]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_DASHBOARD]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_PREVIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_MANAGE_MEETINGS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_PAYMENT]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.HEI],
  },
  [routes?.ISAR_REPORTS]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.HEI],
  },
};

export default routesConfig;
