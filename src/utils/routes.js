// routes.js
const routes = {
  TEST: "/test",
  HOME: "/",
  DASHBOARD: "/dashboard",
  REGISTER: "/registration",
  UNAUTHORIZED: "/unauthorized",
  NOT_FOUND_PAGE: "/notfound",
  IRBAREG: "/irbareg",
  IRBAREGISTERATION: "/irbaregistration",
  COLLEGE: "/irbaregistration/college",
  UNIVERSITY: "/irbaregistration/university",
  PREVIEW: "/preview",
  MAINCONTENT: "/maincontent",
  CLARIFICATION: "/clarification",
  IRBADASHBOARD: "/irba",
  IRBATABLE: "/irbatable",
  SCOREMANAGEMENT: "/isar/scoremanagement",
  VARIANTMANAGEMENT: "/isar/variantmanagement",

  ISAR: "/isar",

  // COORDINATOR_CLARIFICATION: "/coordinator",
  COORDINATOR_CLARIFICATION_COLLEGE: "/irbatable/college",
  COORDINATOR_CLARIFICATION_UNIVERSITY: "/irbatable/university",

  // Admin
  COMMITTEE: "/committee",
  ADDCOMMITTEE: "/committee/addcommitteedetails",
  COMMITTEELIST: "/committee/committeedetails",
  ASSESSOR: "/assessor",
  ADDASSESSOR: "/assessor/addassessordetails",
  ASSESSORLIST: "/assessor/assessorsdetails",
  MANAGEROLE: "/admin/managerole",
  MANAGEUSER: "/admin/manageuser",
  SURVEY: "/admin/surveydashboard",
  SETTINGQUESTIONS: "/admin/questions",
  MANAGEORGANIZATION: "/admin/manageorganization",
  ALLINSTITUTES: "/admin/allinstitutes",
  TRANSACTIONREPORT: "/reports/transactionreport",
  VIEWCOORDINATOR: "/admin/coordinatorperformance",
  VIEWORT: "/admin/ortperformance",
  VIEWDEAN: "/admin/deanperformance",
  IRBAREPORT: "/reports/irbareport",
  ADMIN_ISAR_REPORT: "/reports/isarreport",
  CHATBOTOVERVIEW: "/chatbot/overview",
  CHATBOTADMINSUPPORT: "/chatbot/adminsupport",
  CHATBOTANALYTICS: "/chatbot/analytics",
  CHATBOTUSERSDASHBOARD: "/chatbot/adminuserdashboard",
  CHATBOTAGENT: "/chatbot/agent",
  // DEAN_TEAMLEAD: "/settings/dean",
  // TL_REVIEWER: "/settings/teamlead",
  IRBAINSTITUTESASSIGN: "/isar/isarassignInstitutes",
  //Protect Routes for ISAR
  ISAR_EXTENDED_PROFILE: "/isar/extended-profile",
  ISAR_EXECUTIVE_SUMMARY: "/isar/executive-summary",
  ISAR_QAF_FORM: "/isar/qaf-form",
  ISAR_DASHBOARD: "/isar/isar-dashboard",
  ISAR_PREVIEW: "/isar/isar-preview",
  ISAR_MANAGE_MEETINGS: "/isar/manage-meetings",
  ISAR_REPORTS: "/isar/reports",
  //MENTOR
  MENTOR_SUPPORT: "/mentor_support",

  // ISAR - Payment (i.e. - University | Affiliate | Autonomous)
  ISAR_PAYMENT: "/isar/payment",
  ISAR_PROFILE: "/isar/profile",
  ISAR_STUDENT_DETAILS: "/isar/studentdetails",

  //ISAR Clarification
  ISAR_CLARIFICATION: "/isar/clarification",

  //ISAR Summary
  ISAR_SUMMARY: "/isar/summary",

  //ISAR Certificate
  ISAR_CERTIFICATE: "/isar/certificate",

  //tickets Rasing Routes
  TICKET_RAISING: "/ticket/ticketraising",
  TICKET_RESLOVED: "/ticket/ticketresloved",
  TICKET_STATUS: "/ticket/irbastatus",
  TICKET_VIEW: "/ticket/viewticket",

  //admin support 24/7
  ADMIN_24_7: "/admin/adminsupport",

  //Category Routes
  CATEGORY: "/ticket/category",

  //Roles Routes
  ROLES: "/ticket/roles",

  //Staff Routes
  STAFF: "/ticket/staff",

  //issues management from admin side Routes
  TICKET_OVERVIEW: "/ticket/overview",
  //manage meeting processowner
  MANAGE_MEETINGS_PO: "/meeting/manage-meeting-po",
  FILE_LISTING: "/filelist",
  CREATE_MEETING: "/meeting/create-meeting",

  //Mentor Admin
  MANAGE_ViEW_APPREVOED_MENTORS: "/managementor/manage_approved_mentors",
  MANAGE_MENTOR_LIST: "/managementor/mentorList",
  MANAGE_MENTOR: "/managementor/view_mentor",

  //Mentor User
  MENTOR_VIEW_ACCEPTED: "/managementor/view_accepted",
  MENTOR_VIEW_REQUSTED: "/managementor/view_requested",
};

export default routes;
