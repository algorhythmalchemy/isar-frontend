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
      ROLES?.MENTOR,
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
      ROLES?.MENTOR,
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
      ROLES?.MENTOR,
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
  [routes?.SCOREMANAGEMENT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
  },
  [routes?.VARIANTMANAGEMENT]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.COORDINATOR],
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
    allowedRoles: [ROLES?.IRBAADMIN, ROLES?.COORDINATOR],
  },
  [routes?.TICKET_STATUS]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [ROLES?.IRBAADMIN],
  },
  [routes?.TICKET_VIEW]: {
    guestOnly: false,
    protected: true,
    allowedRoles: [
      ROLES?.IRBAADMIN,
      ROLES?.COORDINATOR,
      ROLES?.HEI,
      ROLES?.ADMIN,
    ],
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
  [routes?.CREATE_MEETING]: {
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
  [routes?.MENTOR_SUPPORT]: {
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

  //admin mentor routes
  [routes?.MANAGE_MENTOR]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.MANAGE_ViEW_APPREVOED_MENTORS]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.ADMIN],
  },
  [routes?.MANAGE_MENTOR_LIST]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.ADMIN],
  },

  // mentor user routes
  [routes?.MENTOR_VIEW_ACCEPTED]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.MENTOR],
  },
  [routes?.MENTOR_VIEW_REQUSTED]: {
    protected: true,
    guestOnly: false,
    allowedRoles: [ROLES?.MENTOR],
  },
};

export default routesConfig;
