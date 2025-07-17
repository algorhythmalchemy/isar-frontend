// routes.js
const routes = {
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
  TRANSACTIONREPORT: "/reports/transactionreport",
  IRBAREPORT: "/reports/irbareport",
  ISARREPORT: "/reports/isarreport",

  ISARISARDASHBOARD: "/isar/university/isardashboard",
  ISARPROFILEUNIVERSITY: "/isar/university/profileofuniversity",
  ISAREXTENDEDSUMMARY: "/isar/university/executivesummary",
  ISAREXTENDEDPROFILE: "/isar/university/extendedprofile",
  ISARQAF: "/isar/qaf",
  ISARSTUDENTDETAILS: "/isar/university/studentdetails",

  // COORDINATOR_CLARIFICATION: "/coordinator",
  COORDINATOR_CLARIFICATION_COLLEGE: "/irbatable/college",
  COORDINATOR_CLARIFICATION_UNIVERSITY: "/irbatable/university",

  MANAGEUSER: "/admin/manageuser",
  MANAGEROLE: "/admin/managerole",
  MANAGEORGANIZATION: "/admin/manageorganization",
  ALLINSTITUTES: "/admin/allinstitutes",

  // ISAR - University (need to be used)
  isarUniversityDashboard: "/isar/university/isardashboard",
  isarUniversityProfileOfUniversity: "/isar/university/profileofuniversity",
  isarUniversityExecutiveSummary: "/isar/university/executivesummary",
  isarUniversityExtendedProfile: "/isar/university/extendedprofile",
  isarUniversityQaf: "/isar/university/qaf",
  isarUniversityStudentDetails: "/isar/university/studentdetails",

  // ISAR - AffiliateCollege
  isarCollegeDashboard: "/isar/affiliatecollege/isardashboard",
  isarCollegeProfileOfCollege:
    "/isar/affiliatecollege/profileofaffiliatecollege",
  isarCollegeExecutiveSummary: "/isar/affiliatecollege/executivesummary",
  isarCollegeExtendedProfile: "/isar/affiliatecollege/extendedprofile",
  isarCollegeQaf: "/isar/affiliatecollege/qaf",
  isarCollegeStudentDetails: "/isar/affiliatecollege/studentdetails",

  // ISAR - AutonomousCollege
  isarAutoCollegeDashboard: "/isar/autonomouscollege/isardashboard",
  isarAutoCollegeProfileOfCollege:
    "/isar/autonomouscollege/profileofautonomouscollege",
  isarAutoCollegeExecutiveSummary: "/isar/autonomouscollege/executivesummary",
  isarAutoCollegeExtendedProfile: "/isar/autonomouscollege/extendedprofile",
  isarAutoCollegeQaf: "/isar/autonomouscollege/qaf",
  isarAutoCollegeStudentDetails: "/isar/autonomouscollege/studentdetails",
};

export default routes;
