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

  // ISAR - University - General
  ISAR_UNIVERSITY_DASHBOARD: "/isar/university/isardashboard",
  ISAR_UNIVERSITY_PROFILE_OF_UNIVERSITY: "/isar/university/profileofuniversity",
  ISAR_UNIVERSITY_EXECUTIVE_SUMMARY: "/isar/university/executivesummary",
  ISAR_UNIVERSITY_EXTENDED_PROFILE: "/isar/university/extendedprofile",
  ISAR_UNIVERSITY_QAF: "/isar/university/qaf",
  ISAR_UNIVERSITY_STUDENT_DETAILS: "/isar/university/studentdetails",

  // ISAR - Health Science University
  ISAR_HS_UNIVERSITY_DASHBOARD: "/isar/university/healthscience/isardashboard",
  ISAR_HS_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/healthscience/profileofuniversity",
  ISAR_HS_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/healthscience/executivesummary",
  ISAR_HS_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/healthscience/extendedprofile",
  ISAR_HS_UNIVERSITY_QAF: "/isar/university/healthscience/qaf",
  ISAR_HS_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/healthscience/studentdetails",

  // ISAR - Skill Intensive University
  ISAR_SK_UNIVERSITY_DASHBOARD: "/isar/university/skillintensive/isardashboard",
  ISAR_SK_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/skillintensive/profileofuniversity",
  ISAR_SK_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/skillintensive/executivesummary",
  ISAR_SK_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/skillintensive/extendedprofile",
  ISAR_SK_UNIVERSITY_QAF: "/isar/university/skillintensive/qaf",
  ISAR_SK_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/skillintensive/studentdetails",

  // ISAR - Legal Education University
  ISAR_LE_UNIVERSITY_DASHBOARD: "/isar/university/legaleducation/isardashboard",
  ISAR_LE_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/legaleducation/profileofuniversity",
  ISAR_LE_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/legaleducation/executivesummary",
  ISAR_LE_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/legaleducation/extendedprofile",
  ISAR_LE_UNIVERSITY_QAF: "/isar/university/legaleducation/qaf",
  ISAR_LE_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/legaleducation/studentdetails",

  // ISAR - Research Intensive University
  ISAR_RS_UNIVERSITY_DASHBOARD:
    "/isar/university/researchintensive/isardashboard",
  ISAR_RS_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/researchintensive/profileofuniversity",
  ISAR_RS_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/researchintensive/executivesummary",
  ISAR_RS_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/researchintensive/extendedprofile",
  ISAR_RS_UNIVERSITY_QAF: "/isar/university/researchintensive/qaf",
  ISAR_RS_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/researchintensive/studentdetails",

  // ISAR - Community Engagement University
  ISAR_CE_UNIVERSITY_DASHBOARD:
    "/isar/university/communityengagement/isardashboard",
  ISAR_CE_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/communityengagement/profileofuniversity",
  ISAR_CE_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/communityengagement/executivesummary",
  ISAR_CE_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/communityengagement/extendedprofile",
  ISAR_CE_UNIVERSITY_QAF: "/isar/university/communityengagement/qaf",
  ISAR_CE_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/communityengagement/studentdetails",

  // ISAR - Teaching Intensive University
  ISAR_TEI_UNIVERSITY_DASHBOARD:
    "/isar/university/teachingintensive/isardashboard",
  ISAR_TEI_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/teachingintensive/profileofuniversity",
  ISAR_TEI_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/teachingintensive/executivesummary",
  ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/teachingintensive/extendedprofile",
  ISAR_TEI_UNIVERSITY_QAF: "/isar/university/teachingintensive/qaf",
  ISAR_TEI_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/teachingintensive/studentdetails",

  // ISAR - Multidisciplinary Education University
  ISAR_MLT_UNIVERSITY_DASHBOARD:
    "/isar/university/multidisciplinaryeducation/isardashboard",
  ISAR_MLT_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/multidisciplinaryeducation/profileofuniversity",
  ISAR_MLT_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/multidisciplinaryeducation/executivesummary",
  ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/multidisciplinaryeducation/extendedprofile",
  ISAR_MLT_UNIVERSITY_QAF: "/isar/university/multidisciplinaryeducation/qaf",
  ISAR_MLT_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/multidisciplinaryeducation/studentdetails",

  // ISAR - Rural & Remote University
  ISAR_RAR_UNIVERSITY_DASHBOARD:
    "/isar/university/ruralandremote/isardashboard",
  ISAR_RAR_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/university/ruralandremote/profileofuniversity",
  ISAR_RAR_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/university/ruralandremote/executivesummary",
  ISAR_RAR_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/university/ruralandremote/extendedprofile",
  ISAR_RAR_UNIVERSITY_QAF: "/isar/university/ruralandremote/qaf",
  ISAR_RAR_UNIVERSITY_STUDENT_DETAILS:
    "/isar/university/ruralandremote/studentdetails",

  // ISAR - Affiliate College - General
  ISAR_COLLEGE_DASHBOARD: "/isar/affiliatecollege/isardashboard",
  ISAR_COLLEGE_PROFILE_OF_COLLEGE: "/isar/affiliatecollege/profileofcollege",
  ISAR_COLLEGE_EXECUTIVE_SUMMARY: "/isar/affiliatecollege/executivesummary",
  ISAR_COLLEGE_EXTENDED_PROFILE: "/isar/affiliatecollege/extendedprofile",
  ISAR_COLLEGE_QAF: "/isar/affiliatecollege/qaf",
  ISAR_COLLEGE_STUDENT_DETAILS: "/isar/affiliatecollege/studentdetails",

  // ISAR - Health Science Affiliate College
  ISAR_HS_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/healthscience/isardashboard",
  ISAR_HS_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/healthscience/profileofcollege",
  ISAR_HS_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/healthscience/executivesummary",
  ISAR_HS_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/healthscience/extendedprofile",
  ISAR_HS_COLLEGE_QAF: "/isar/affiliatecollege/healthscience/qaf",
  ISAR_HS_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/healthscience/studentdetails",

  // ISAR - Legal Education Affiliate College
  ISAR_LE_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/legaleducation/isardashboard",
  ISAR_LE_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/legaleducation/profileofcollege",
  ISAR_LE_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/legaleducation/executivesummary",
  ISAR_LE_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/legaleducation/extendedprofile",
  ISAR_LE_COLLEGE_QAF: "/isar/affiliatecollege/legaleducation/qaf",
  ISAR_LE_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/legaleducation/studentdetails",

  // ISAR - Teacher Education Affiliate College
  ISAR_TE_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/teachereducation/isardashboard",
  ISAR_TE_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/teachereducation/profileofcollege",
  ISAR_TE_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/teachereducation/executivesummary",
  ISAR_TE_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/teachereducation/extendedprofile",
  ISAR_TE_COLLEGE_QAF: "/isar/affiliatecollege/teachereducation/qaf",
  ISAR_TE_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/teachereducation/studentdetails",

  // ISAR - Teaching Intensive Affiliate College
  ISAR_TEI_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/teachingintensive/isardashboard",
  ISAR_TEI_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/teachingintensive/profileofcollege",
  ISAR_TEI_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/teachingintensive/executivesummary",
  ISAR_TEI_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/teachingintensive/extendedprofile",
  ISAR_TEI_COLLEGE_QAF: "/isar/affiliatecollege/teachingintensive/qaf",
  ISAR_TEI_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/teachingintensive/studentdetails",

  // ISAR - Community Engagement Affiliate College
  ISAR_CE_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/communityengagement/isardashboard",
  ISAR_CE_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/communityengagement/profileofcollege",
  ISAR_CE_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/communityengagement/executivesummary",
  ISAR_CE_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/communityengagement/extendedprofile",
  ISAR_CE_COLLEGE_QAF: "/isar/affiliatecollege/communityengagement/qaf",
  ISAR_CE_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/communityengagement/studentdetails",

  // ISAR - Rural & Remote Affiliate College
  ISAR_RAR_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/ruralandremote/isardashboard",
  ISAR_RAR_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/ruralandremote/profileofcollege",
  ISAR_RAR_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/ruralandremote/executivesummary",
  ISAR_RAR_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/ruralandremote/extendedprofile",
  ISAR_RAR_COLLEGE_QAF: "/isar/affiliatecollege/ruralandremote/qaf",
  ISAR_RAR_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/ruralandremote/studentdetails",

  // ISAR - Multidisciplinary Education Affiliate College
  ISAR_MLT_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/multidisciplinaryeducation/isardashboard",
  ISAR_MLT_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/multidisciplinaryeducation/profileofcollege",
  ISAR_MLT_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/multidisciplinaryeducation/executivesummary",
  ISAR_MLT_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/multidisciplinaryeducation/extendedprofile",
  ISAR_MLT_COLLEGE_QAF: "/isar/affiliatecollege/multidisciplinaryeducation/qaf",
  ISAR_MLT_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/multidisciplinaryeducation/studentdetails",

  // ISAR - Research Intensive Affiliate College
  ISAR_RS_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/researchintensive/isardashboard",
  ISAR_RS_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/researchintensive/profileofcollege",
  ISAR_RS_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/researchintensive/executivesummary",
  ISAR_RS_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/researchintensive/extendedprofile",
  ISAR_RS_COLLEGE_QAF: "/isar/affiliatecollege/researchintensive/qaf",
  ISAR_RS_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/researchintensive/studentdetails",

  // ISAR - Autonomous College - General
  ISAR_AUTO_COLLEGE_DASHBOARD: "/isar/autonomouscollege/isardashboard",
  ISAR_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/profileofcollege",
  ISAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/executivesummary",
  ISAR_AUTO_COLLEGE_EXTENDED_PROFILE: "/isar/autonomouscollege/extendedprofile",
  ISAR_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/qaf",
  ISAR_AUTO_COLLEGE_STUDENT_DETAILS: "/isar/autonomouscollege/studentdetails",

  // ISAR - Teaching Intensive Autonomous College
  ISAR_TEI_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/teachingintensive/isardashboard",
  ISAR_TEI_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/teachingintensive/profileofcollege",
  ISAR_TEI_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/teachingintensive/executivesummary",
  ISAR_TEI_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/teachingintensive/extendedprofile",
  ISAR_TEI_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/teachingintensive/qaf",
  ISAR_TEI_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/teachingintensive/studentdetails",

  // ISAR - Community Engagement Autonomous College
  ISAR_CE_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/communityengagement/isardashboard",
  ISAR_CE_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/communityengagement/profileofcollege",
  ISAR_CE_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/communityengagement/executivesummary",
  ISAR_CE_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/communityengagement/extendedprofile",
  ISAR_CE_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/communityengagement/qaf",
  ISAR_CE_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/communityengagement/studentdetails",

  // ISAR - Rural & Remote Autonomous College
  ISAR_RAR_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/ruralandremote/isardashboard",
  ISAR_RAR_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/ruralandremote/profileofcollege",
  ISAR_RAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/ruralandremote/executivesummary",
  ISAR_RAR_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/ruralandremote/extendedprofile",
  ISAR_RAR_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/ruralandremote/qaf",
  ISAR_RAR_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/ruralandremote/studentdetails",

  // ISAR - Multidisciplinary Education Autonomous College
  ISAR_MLT_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/multidisciplinaryeducation/isardashboard",
  ISAR_MLT_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/multidisciplinaryeducation/profileofcollege",
  ISAR_MLT_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/multidisciplinaryeducation/executivesummary",
  ISAR_MLT_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/multidisciplinaryeducation/extendedprofile",
  ISAR_MLT_AUTO_COLLEGE_QAF:
    "/isar/autonomouscollege/multidisciplinaryeducation/qaf",
  ISAR_MLT_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/multidisciplinaryeducation/studentdetails",

  // ISAR - Research Intensive Autonomous College
  ISAR_RS_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/researchintensive/isardashboard",
  ISAR_RS_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/researchintensive/profileofcollege",
  ISAR_RS_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/researchintensive/executivesummary",
  ISAR_RS_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/researchintensive/extendedprofile",
  ISAR_RS_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/researchintensive/qaf",
  ISAR_RS_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/researchintensive/studentdetails",

  //Protect Routes for ISAR
  ISAR_EXTENDED_PROFILE: "/isar/extended-profile",
  ISAR_EXECUTIVE_SUMMARY: "/isar/executive-summary",
  ISAR_QAF_FORM: "/isar/qaf-form",
  ISAR_DASHBOARD: "/isar/isar-dashboard",
  ISAR_PREVIEW: "/isar/isar-preview",
  ISAR_MANAGE_MEETINGS: "/isar/manage-meetings",
  ISAR_REPORTS: "/isar/reports",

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
};

export default routes;
