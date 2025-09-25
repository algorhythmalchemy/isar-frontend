// routes.js
const routes = {
  TEST: "/test",
  HOME: "/",
  DASHBOARD: "/dashboard",
  REGISTER: "/registration",
  UNAUTHORIZED: "/unauthorized",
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
  ASSESSOR: "/assessor",
  ADDASSESSOR: "/assessor/addassessordetails",
  ASSESSORLIST: "/assessor/assessorsdetails",
  MANAGEROLE: "/admin/managerole",
  MANAGEUSER: "/admin/manageuser",
  SETTINGQUESTIONS: "/admin/questions",
  MANAGEORGANIZATION: "/admin/manageorganization",
  ALLINSTITUTES: "/admin/allinstitutes",
  TRANSACTIONREPORT: "/reports/transactionreport",
  VIEWCOORDINATOR: "/reports/coordinator",
  IRBAREPORT: "/reports/irbareport",
  ISARREPORT: "/reports/isarreport",
  CHATBOTOVERVIEW: "/chatbot/overview",
  CHATBOTADMINSUPPORT: "/chatbot/adminsupport",
  CHATBOTANALYTICS: "/chatbot/analytics",
  CHATBOTUSERSDASHBOARD: "/chatbot/adminuserdashboard",
  CHATBOTAGENT: "/chatbot/agent",
  DEAN_TEAMLEAD: "/settings/dean",
  TL_REVIEWER: "/settings/teamlead",
  IRBAINSTITUTESASSIGN: "/isar/isarassignInstitutes",

  // ISAR - University - General
  ISAR_UNIVERSITY_DASHBOARD: "/isar/university/isardashboard",
  ISAR_UNIVERSITY_PROFILE_OF_UNIVERSITY: "/isar/university/profileofuniversity",
  ISAR_UNIVERSITY_EXECUTIVE_SUMMARY: "/isar/university/executivesummary",
  ISAR_UNIVERSITY_EXTENDED_PROFILE: "/isar/university/extendedprofile",
  ISAR_UNIVERSITY_QAF: "/isar/university/qaf",
  ISAR_UNIVERSITY_STUDENT_DETAILS: "/isar/university/studentdetails",

  // ISAR - Health Science University
  ISAR_HS_UNIVERSITY: "/isar/healthscienceuniversity",
  ISAR_HS_UNIVERSITY_DASHBOARD: "/isar/healthscienceuniversity/isardashboard",
  ISAR_HS_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/healthscienceuniversity/profileofuniversity",
  ISAR_HS_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/healthscienceuniversity/executivesummary",
  ISAR_HS_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/healthscienceuniversity/extendedprofile",
  ISAR_HS_UNIVERSITY_QAF: "/isar/healthscienceuniversity/qaf",
  ISAR_HS_UNIVERSITY_STUDENT_DETAILS:
    "/isar/healthscienceuniversity/studentdetails",

  // ISAR - Skill Intensive University
  ISAR_SK_UNIVERSITY: "/isar/skilluniversity",
  ISAR_SK_UNIVERSITY_DASHBOARD: "/isar/skilluniversity/isardashboard",
  ISAR_SK_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/skilluniversity/profileofuniversity",
  ISAR_SK_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/skilluniversity/executivesummary",
  ISAR_SK_UNIVERSITY_EXTENDED_PROFILE: "/isar/skilluniversity/extendedprofile",
  ISAR_SK_UNIVERSITY_QAF: "/isar/skilluniversity/qaf",
  ISAR_SK_UNIVERSITY_STUDENT_DETAILS: "/isar/skilluniversity/studentdetails",

  // ISAR - Legal Education University
  ISAR_LE_UNIVERSITY: "/isar/legaleducationuniversity",
  ISAR_LE_UNIVERSITY_DASHBOARD: "/isar/legaleducationuniversity/isardashboard",
  ISAR_LE_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/legaleducationuniversity/profileofuniversity",
  ISAR_LE_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/legaleducationuniversity/executivesummary",
  ISAR_LE_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/legaleducationuniversity/extendedprofile",
  ISAR_LE_UNIVERSITY_QAF: "/isar/legaleducationuniversity/qaf",
  ISAR_LE_UNIVERSITY_STUDENT_DETAILS:
    "/isar/legaleducationuniversity/studentdetails",

  // ISAR - Research Intensive University
  ISAR_RS_UNIVERSITY: "/isar/researchuniversity",
  ISAR_RS_UNIVERSITY_DASHBOARD: "/isar/researchuniversity/isardashboard",
  ISAR_RS_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/researchuniversity/profileofuniversity",
  ISAR_RS_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/researchuniversity/executivesummary",
  ISAR_RS_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/researchuniversity/extendedprofile",
  ISAR_RS_UNIVERSITY_QAF: "/isar/researchuniversity/qaf",
  ISAR_RS_UNIVERSITY_STUDENT_DETAILS: "/isar/researchuniversity/studentdetails",

  // ISAR - Community Engagement University
  ISAR_CE_UNIVERSITY: "/isar/communityengagementuniversity",
  ISAR_CE_UNIVERSITY_DASHBOARD:
    "/isar/communityengagementuniversity/isardashboard",
  ISAR_CE_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/communityengagementuniversity/profileofuniversity",
  ISAR_CE_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/communityengagementuniversity/executivesummary",
  ISAR_CE_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/communityengagementuniversity/extendedprofile",
  ISAR_CE_UNIVERSITY_QAF: "/isar/communityengagementuniversity/qaf",
  ISAR_CE_UNIVERSITY_STUDENT_DETAILS:
    "/isar/communityengagementuniversity/studentdetails",

  // ISAR - Teaching Intensive University
  ISAR_TEI_UNIVERSITY: "/isar/teachingintensiveuniversity",
  ISAR_TEI_UNIVERSITY_DASHBOARD:
    "/isar/teachingintensiveuniversity/isardashboard",
  ISAR_TEI_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/teachingintensiveuniversity/profileofuniversity",
  ISAR_TEI_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/teachingintensiveuniversity/executivesummary",
  ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/teachingintensiveuniversity/extendedprofile",
  ISAR_TEI_UNIVERSITY_QAF: "/isar/teachingintensiveuniversity/qaf",
  ISAR_TEI_UNIVERSITY_STUDENT_DETAILS:
    "/isar/teachingintensiveuniversity/studentdetails",

  // ISAR - Multidisciplinary University
  ISAR_MLT_UNIVERSITY: "/isar/multidisciplinaryuniversity",
  ISAR_MLT_UNIVERSITY_DASHBOARD:
    "/isar/multidisciplinaryuniversity/isardashboard",
  ISAR_MLT_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/multidisciplinaryuniversity/profileofuniversity",
  ISAR_MLT_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/multidisciplinaryuniversity/executivesummary",
  ISAR_MLT_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/multidisciplinaryuniversity/extendedprofile",
  ISAR_MLT_UNIVERSITY_QAF: "/isar/multidisciplinaryuniversity/qaf",
  ISAR_MLT_UNIVERSITY_STUDENT_DETAILS:
    "/isar/multidisciplinaryuniversity/studentdetails",

  // ISAR - Rural & Remote University
  ISAR_RAR_UNIVERSITY: "/isar/ruralandremoteuniversity",
  ISAR_RAR_UNIVERSITY_DASHBOARD: "/isar/ruralandremoteuniversity/isardashboard",
  ISAR_RAR_UNIVERSITY_PROFILE_OF_UNIVERSITY:
    "/isar/ruralandremoteuniversity/profileofuniversity",
  ISAR_RAR_UNIVERSITY_EXECUTIVE_SUMMARY:
    "/isar/ruralandremoteuniversity/executivesummary",
  ISAR_RAR_UNIVERSITY_EXTENDED_PROFILE:
    "/isar/ruralandremoteuniversity/extendedprofile",
  ISAR_RAR_UNIVERSITY_QAF: "/isar/ruralandremoteuniversity/qaf",
  ISAR_RAR_UNIVERSITY_STUDENT_DETAILS:
    "/isar/ruralandremoteuniversity/studentdetails",

  // ISAR - Affiliate College - General
  ISAR_COLLEGE_DASHBOARD: "/isar/affiliatecollege/isardashboard",
  ISAR_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/profileofaffiliatecollege",
  ISAR_COLLEGE_EXECUTIVE_SUMMARY: "/isar/affiliatecollege/executivesummary",
  ISAR_COLLEGE_EXTENDED_PROFILE: "/isar/affiliatecollege/extendedprofile",
  ISAR_COLLEGE_QAF: "/isar/affiliatecollege/qaf",
  ISAR_COLLEGE_STUDENT_DETAILS: "/isar/affiliatecollege/studentdetails",

  // ISAR - Health Science Affiliate College
  ISAR_HSC_COLLEGE_EXTENDED_PROFILE:
    "/isar/healthsciencecolleges/extendedprofile",
  ISAR_HSC_COLLEGE_QAF: "/isar/healthsciencecolleges/qaf",

  // ISAR - Legal Education Affiliate College
  ISAR_LEAGAL_COLLEGE_EXTENDED_PROFILE:
    "/isar/leagalaffiliatecollege/extendedprofile",
  ISAR_LEAGAL_COLLEGE_QAF: "/isar/leagalaffiliatecollege/qaf",

  // ISAR - Teacher Education Affiliate College
  ISAR_TEACHER_COLLEGE_EXTENDED_PROFILE:
    "/isar/teacheraffilityeducationcollege/extendedprofile",
  ISAR_TEACHER_COLLEGE_QAF: "/isar/teacheraffilityeducationcollege/qaf",

  // ISAR - Teaching Intensive Affiliate College
  ISAR_TIAF_COLLEGE_EXTENDED_PROFILE:
    "/isar/teachingintensiveaffilitycollege/extendedprofile",
  ISAR_TIAF_COLLEGE_QAF: "/isar/teachingintensiveaffilitycollege/qaf",

  // ISAR - Community Engagement Affiliate College
  ISAR_CESAF_COLLEGE_EXTENDED_PROFILE:
    "/isar/communityengagementaftcollege/extendedprofile",
  ISAR_CESAF_COLLEGE_QAF: "/isar/communityengagementaftcollege/qaf",

  // ISAR - Rural And Remote Affiliate College
  ISAR_RAR_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/ruralandremote/isardashboard",
  ISAR_RAR_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/ruralandremote/profileofaffiliatecollege",
  ISAR_RAR_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/ruralandremote/executivesummary",
  ISAR_RAR_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/ruralandremote/extendedprofile",
  ISAR_RAR_COLLEGE_QAF: "/isar/affiliatecollege/ruralandremote/qaf",
  ISAR_RAR_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/ruralandremote/studentdetails",

  // ISAR - Multidisciplinary Affiliate College
  ISAR_MLT_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/multidisciplinary/isardashboard",
  ISAR_MLT_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/multidisciplinary/profileofaffiliatecollege",
  ISAR_MLT_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/affiliatecollege/multidisciplinary/executivesummary",
  ISAR_MLT_COLLEGE_EXTENDED_PROFILE:
    "/isar/affiliatecollege/multidisciplinary/extendedprofile",
  ISAR_MLT_COLLEGE_QAF: "/isar/affiliatecollege/multidisciplinary/qaf",
  ISAR_MLT_COLLEGE_STUDENT_DETAILS:
    "/isar/affiliatecollege/multidisciplinary/studentdetails",

  // ISAR - Research Intensive Affiliate College
  ISAR_RS_COLLEGE_DASHBOARD:
    "/isar/affiliatecollege/researchintensive/isardashboard",
  ISAR_RS_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/affiliatecollege/researchintensive/profileofaffiliatecollege",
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
    "/isar/autonomouscollege/profileofautonomouscollege",
  ISAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/executivesummary",
  ISAR_AUTO_COLLEGE_EXTENDED_PROFILE: "/isar/autonomouscollege/extendedprofile",
  ISAR_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/qaf",
  ISAR_AUTO_COLLEGE_STUDENT_DETAILS: "/isar/autonomouscollege/studentdetails",

  // ISAR - Teaching Intensive Autonomous College
  ISAR_TIAU_COLLEGE_EXTENDED_PROFILE:
    "/isar/teachingintensiveautonomouscollege/extendedprofile",
  ISAR_TIAU_COLLEGE_QAF: "/isar/teachingintensiveautonomouscollege/qaf",

  // ISAR - Community Engagement Autonomous College
  ISAR_CESAU_COLLEGE_EXTENDED_PROFILE:
    "/isar/communityengagementaucollege/extendedprofile",
  ISAR_CESAU_COLLEGE_QAF: "/isar/communityengagementaucollege/qaf",

  // ISAR - Rural And Remote Autonomous College
  ISAR_RAR_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/ruralandremote/isardashboard",
  ISAR_RAR_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/ruralandremote/profileofautonomouscollege",
  ISAR_RAR_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/ruralandremote/executivesummary",
  ISAR_RAR_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/ruralandremote/extendedprofile",
  ISAR_RAR_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/ruralandremote/qaf",
  ISAR_RAR_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/ruralandremote/studentdetails",

  // ISAR - Multidisciplinary Autonomous College
  ISAR_MLT_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/multidisciplinary/isardashboard",
  ISAR_MLT_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/multidisciplinary/profileofautonomouscollege",
  ISAR_MLT_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/multidisciplinary/executivesummary",
  ISAR_MLT_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/multidisciplinary/extendedprofile",
  ISAR_MLT_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/multidisciplinary/qaf",
  ISAR_MLT_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/multidisciplinary/studentdetails",

  // ISAR - Research Intensive Autonomous College
  ISAR_RI_AUTO_COLLEGE_DASHBOARD:
    "/isar/autonomouscollege/researchintensive/isardashboard",
  ISAR_RI_AUTO_COLLEGE_PROFILE_OF_COLLEGE:
    "/isar/autonomouscollege/researchintensive/profileofautonomouscollege",
  ISAR_RI_AUTO_COLLEGE_EXECUTIVE_SUMMARY:
    "/isar/autonomouscollege/researchintensive/executivesummary",
  ISAR_RI_AUTO_COLLEGE_EXTENDED_PROFILE:
    "/isar/autonomouscollege/researchintensive/extendedprofile",
  ISAR_RI_AUTO_COLLEGE_QAF: "/isar/autonomouscollege/researchintensive/qaf",
  ISAR_RI_AUTO_COLLEGE_STUDENT_DETAILS:
    "/isar/autonomouscollege/researchintensive/studentdetails",

  // ISAR - Payment (i.e. - University | Affiliate | Autonomous)
  ISAR_PAYMENT: "/isar/payment",
  ISAR_PROFILE: "/isar/profile",
  ISAR_STUDENT_DETAILS: "/isar/studentdetails",

  //ISAR Clarification
  ISAR_CLARIFICATION: "/isar/clarification",

  //ISAR Summary
  ISAR_SUMMARY: "/isar/summary",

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
};

export default routes;
