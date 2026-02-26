import { ROLES } from "@/utils/roles";
import routes from "@/utils/routes";

export const sidebarItems = [
  {
    text: "dashboard",
    type: "text",
    path: routes?.HOME,
    roles: [ROLES?.ALL],
  },
  {
    text: "irba",
    type: "accordion",
    roles: [ROLES?.HEI],
    children: [
      { text: "irba_preview", path: routes?.MAINCONTENT },
      { text: "View Clarifications", path: routes?.CLARIFICATION },
      { text: "irba_report", path: routes?.IRBAREPORT },
      // { text: "score_management", path: routes?.SCOREMANAGEMENT },
      // { text: "variant_management", path: routes?.VARIANTMANAGEMENT },
    ],
  },
  {
    text: "ISAR",
    type: "accordion",
    roles: [ROLES?.HEI],
    children: [
      { text: "ISAR Preview", path: routes?.ISAR_PREVIEW },
      { text: "View Clarifications", path: routes?.ISAR_SUMMARY },
      { text: "ISAR Report", path: routes?.ISAR_REPORTS },
      { text: "Manage Meeting", path: routes?.ISAR_MANAGE_MEETINGS },
    ],
  },
  {
    text: "Certificate",
    type: "text",
    path: routes?.ISAR_CERTIFICATE,
    roles: [ROLES?.HEI],
  },
  {
    text: "manage_irba",
    type: "accordion",
    roles: [ROLES?.COORDINATOR],
    children: [{ text: "manage_irba_assigned", path: routes?.IRBATABLE }],
  },
  // {
  //   text: "Ims",
  //   type: "accordion",
  //   roles: [ROLES?.COORDINATOR],
  //   children: [
  //     { text: "Category Management", path: routes?.CATEGORY },
  //     { text: "Role Management", path: routes?.ROLES },
  //     { text: "Staff Management", path: routes?.STAFF },
  //     { text: "Ticket Overview", path: routes?.TICKET_OVERVIEW },
  //   ],
  // },
  // {
  //   text: "manageisar",
  //   type: "accordion",
  //   roles: [ROLES?.TEAMLEAD],
  //   children: [
  //     {
  //       text: "manage_isar_assigned_institute",
  //       path: routes?.IRBAINSTITUTESASSIGN,
  //     },
  //   ],
  // },
  {
    text: "Manage",
    roles: [ROLES?.ADMIN],
    type: "accordion",
    children: [
      {
        text: "Roles",
        path: routes?.MANAGEROLE,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Organization",
        path: routes?.MANAGEORGANIZATION,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Users",
        path: routes?.MANAGEUSER,
        roles: [ROLES?.ADMIN],
      },
      // {
      //   text: "Questions Mapping",
      //   path: routes?.SETTINGQUESTIONS,
      //   roles: [ROLES?.ADMIN],
      // },
      {
        text: "Assessor Registered",
        path: routes?.ASSESSOR,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Assessor Add-IN Bulk",
        path: routes?.ADDASSESSOR,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Assessor List",
        path: routes?.ASSESSORLIST,
        roles: [ROLES?.ADMIN],
      },

      // {
      //   text: "settings_manage_users",
      //   path: routes?.DEAN_TEAMLEAD,
      //   roles: [ROLES?.DEAN],
      // },
      // {
      //   text: "settings_manage_users",
      //   path: routes?.TL_REVIEWER,
      //   roles: [ROLES?.TEAMLEAD],
      // },
    ],
  },
  {
    text: "Manage Committee",
    type: "accordion",
    roles: [ROLES?.ADMIN],
    children: [
      {
        text: "Registered Committee",
        path: routes?.COMMITTEE,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Add-IN Bulk Committee",
        path: routes?.ADDCOMMITTEE,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Committee List",
        path: routes?.COMMITTEELIST,
        roles: [ROLES?.ADMIN],
      },
    ],
  },

  // {
  //   text: "Manage Assessor",
  //   type: "accordion",
  //   roles: [ROLES?.ADMIN],
  //   children: [
  //     {
  //       text: "Registered Assessor",
  //       path: routes?.ASSESSOR,
  //       roles: [ROLES?.ADMIN],
  //     },
  //     {
  //       text: "Add-IN Bulk Assessor",
  //       path: routes?.ADDASSESSOR,
  //       roles: [ROLES?.ADMIN],
  //     },
  //     {
  //       text: "Assessor List",
  //       path: routes?.ASSESSORLIST,
  //       roles: [ROLES?.ADMIN],
  //     },
  //   ],
  // },

  {
    text: "View Coordinator",
    type: "text",
    path: routes?.VIEWCOORDINATOR,
    roles: [ROLES?.ADMIN],
  },
  {
    text: "View ORT",
    type: "text",
    path: routes?.VIEWORT,
    roles: [ROLES?.ADMIN],
  },
  {
    text: "View Dean",
    type: "text",
    path: routes?.VIEWDEAN,
    roles: [ROLES?.ADMIN],
  },
  {
    text: "Manage Mentor",
    roles: [ROLES?.ADMIN],
    type: "accordion",
    children: [
      {
        text: "View Registered Mentors",
        path: routes?.MANAGE_MENTOR,
        roles: [ROLES?.ADMIN],
      },
      {
        text: " View Approved Mentors",
        path: routes?.MANAGE_ViEW_APPREVOED_MENTORS,
        roles: [ROLES?.ADMIN],
      },
      // {
      //   text: "Mentor List",
      //   path: routes?.MANAGE_MENTOR_LIST,
      //   roles: [ROLES?.ADMIN],
      // },
    ],
  },

  {
    text: "manage_isar",
    type: "accordion",
    roles: [ROLES?.HEI],
    children: [
      {
        text: "isar_profile",
        path: routes?.ISAR_PROFILE,
      },
      { text: "isar_executive_summary", path: routes?.ISAR_EXECUTIVE_SUMMARY },
      { text: "isar_extended_profile", path: routes?.ISAR_EXTENDED_PROFILE },
      { text: "isar_qaf", path: routes?.ISAR_QAF_FORM },
      {
        text: "isar_sss",
        path: routes?.ISAR_STUDENT_DETAILS,
      },
    ],
  },
  {
    text: "Mentor Support",
    type: "text",
    roles: [ROLES?.HEI],
    path: routes?.MENTOR_SUPPORT,
  },
  {
    text: "reports",
    type: "accordion",
    roles: [ROLES?.ADMIN, ROLES?.FINANCE],
    children: [
      {
        text: "reports_irba",
        path: routes?.IRBAREPORT,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "reports_isar",
        path: routes?.ADMIN_ISAR_REPORT,
        roles: [ROLES?.ADMIN],
      },
      {
        text: "Transaction",
        path: routes?.TRANSACTIONREPORT,
        roles: [ROLES?.ADMIN, ROLES?.FINANCE],
      },
    ],
  },

  {
    text: "Ims",
    type: "accordion",
    roles: [ROLES?.ADMIN],
    children: [
      { text: "Category Management", path: routes?.CATEGORY },
      { text: "Role Management", path: routes?.ROLES },
      { text: "Staff Management", path: routes?.STAFF },
      { text: "Ticket Overview", path: routes?.TICKET_OVERVIEW },
    ],
  },
  {
    text: "Survey",
    type: "accordion",
    roles: [ROLES?.ADMIN],
    children: [
      {
        text: "Survey Summary",
        path: routes?.SURVEY,
        roles: [ROLES?.ADMIN],
      },
    ],
  },

  // {
  //   text: "Manage DVV",
  //   type: "accordion",
  //   children: [],
  //   roles: [ROLES?.ADMIN],
  // },
  // {
  //   text: "Manage Assessment",
  //   type: "accordion",
  //   children: [],
  //   roles: [ROLES?.ADMIN],
  // },
  // {
  //   text: "Manage Appeal",
  //   type: "accordion",
  //   children: [],
  //   roles: [ROLES?.ADMIN],
  // },
  // {
  //   text: "Manage AQAR",
  //   type: "accordion",
  //   children: [],
  //   roles: [ROLES?.ADMIN],
  // },

  // { text: "Visit Feedback", type: "link", roles: [ROLES?.ALL] },
  // {
  //   text: "Manage Profile Details",
  //   type: "link",
  //   roles: [ROLES?.ALL],
  // },
  // { text: "Mock Test", type: "link", roles: [ROLES?.ALL] },
  // { text: "Support/ Helpdesk", type: "link", roles: [ROLES?.ALL] },
  // { text: "Guidelines", type: "link", roles: [ROLES?.ALL] },
  {
    text: "need_help",
    type: "text",
    roles: [ROLES?.HEI],
    path: routes?.TICKET_RAISING,
  },
  {
    text: "ims",
    type: "accordion",
    roles: [ROLES?.IRBAADMIN, ROLES?.COORDINATOR],
    children: [
      // { text: "Role Management", path: routes?.ROLES },
      // { text: "Category Management", path: routes?.CATEGORY },
      // { text: "Staff Management", path: routes?.STAFF },
      { text: "Issues Management", path: routes?.TICKET_RESLOVED },
    ],
  },
  {
    text: "List of HEI",
    type: "text",
    roles: [ROLES?.IRBAADMIN],
    path: routes?.TICKET_STATUS,
  },

  {
    text: "Support_24/7",
    type: "text",
    roles: [ROLES?.SUPPORT],
    path: routes?.ADMIN_24_7,
  },
  {
    text: "View Meeting",
    type: "text",
    roles: [ROLES?.PROCESSOWNER],
    path: routes?.MANAGE_MEETINGS_PO,
  },
  {
    text: "Create Meeting",
    type: "text",
    roles: [ROLES?.PROCESSOWNER],
    path: routes?.CREATE_MEETING,
  },
  {
    text: "Media Management",
    type: "text",
    roles: [ROLES?.ADMIN],
    path: routes?.FILE_LISTING,
  },

  {
    text: "chatbot",
    roles: [ROLES?.ADMIN],
    type: "accordion",
    children: [
      {
        text: "chatbot_overview",
        path: routes?.CHATBOTOVERVIEW,
        roles: [ROLES?.ADMIN],
      },
      // {
      //   text: "Analytics",
      //   path: routes?.CHATBOTANALYTICS,
      //   roles: [ROLES?.ADMIN],
      // },
      // {
      //   text: "Admin Support",
      //   path: routes?.CHATBOTADMINSUPPORT,
      //   roles: [ROLES?.ADMIN],
      // },
      {
        text: "chatbot_user_dashboard",
        path: routes?.CHATBOTUSERSDASHBOARD,
        roles: [ROLES?.ADMIN],
      },
      // {
      //   text: "Agent",
      //   path: routes?.CHATBOTAGENT,
      //   roles: [ROLES?.COORDINATOR],
      // },
    ],
  },
  {
    text: "Mentor",
    type: "accordion",
    roles: [ROLES?.MENTOR],
    children: [
      {
        text: "View Requested Institute",
        path: routes?.MENTOR_VIEW_REQUSTED,
        roles: [ROLES?.MENTOR],
      },
      {
        text: "View Accepted Institute",
        path: routes?.MENTOR_VIEW_ACCEPTED,
        roles: [ROLES?.MENTOR],
      },
    ],
  },
];

export const registrationSteps = [
  { id: 1, title: "Basic Eligibility", answered: 1, total: 1 },
  { id: 2, title: "General Details", answered: 2, total: 2 },
  { id: 3, title: "Academic Details", answered: 8, total: 8 },
  { id: 4, title: "Declaration & Payment", answered: 8, total: 8 },
];

export const clarificationData = {
  clarifications: {
    Clarification1: {
      reviewedDate: "19-06-2025",
      submissionDate: "30-06-2025",
      status: "open",
      comments: [
        {
          section: "Basic Eligibility",
          itemId: "doeotu",
          label: "Document for Establishment of Institution",
          clarification: "Please upload the correct file",
        },
        {
          section: "section2",
          itemId: "abcf",
          clarification: "AISHE ID is not matching with the uploaded document",
        },
        {
          section: "section2",
          itemId: "asdasd",
          clarification: "Provided website url is not working",
        },
        {
          section: "General Details",
          itemId: "minority_status_doc",
          clarification: "Document is not valid",
        },
      ],
    },
    Clarification2: {
      reviewedDate: "01-07-2025",
      submissionDate: "15-07-2025",
      status: "submitted",
      comments: [
        {
          section: "section1",
          itemId: "date_of_establishment_doc",
          clarification: "Please upload the correct file",
        },
        {
          section: "section2",
          itemId: "AISHE_ID_DOC",
          clarification: "AISHE ID is not matching with the uploaded document",
        },
        {
          section: "section2",
          itemId: "website",
          clarification: "Provided website url is not working",
        },
        {
          section: "section2",
          itemId: "minority_status_doc",
          clarification: "Document is not valid",
        },
      ],
    },
  },
};

export const heiDashboard = {
  cards: [
    {
      title: "Total Assigned IRBA",
      value: 0,
      college: 0,
      university: 0,
      bgColor: "#f5a623",
    },
    {
      title: "Total Approved",
      value: 0,
      college: 0,
      university: 0,
      bgColor: "#27ae60",
    },
    {
      title: "Total Pending",
      value: 0,
      college: 0,
      university: 0,
      bgColor: "#c0392b",
    },
    // {
    //   title: "SSR FILLING STAGE",
    //   value: 16,
    //   college: 9,
    //   university: 7,
    //   bgColor: "#2980b9",
    // },
  ],
  barChart: {
    labels: ["College", "University", "Total"],
    newRegistration: [10554, 970, 11524],
    // oldRegistration: [185, 14, 199],
    total: [10739, 984, 11723],
  },
};

export const irbatabledata = [
  {
    id: 1,
    name: "ABC College",
    type: "College",
    address: "123 Main Street, City A",
  },
  {
    id: 2,
    name: "XYZ University",
    type: "University",
    address: "456 University Rd, City B",
  },
  {
    id: 3,
    name: "DEF College",
    type: "College",
    address: "789 College Ave, City C",
  },
];

export const universityClarificationData = {
  id: "4815e6c8-58f1-4827-80d0-eba8030afbe3",
  basicDetails: {
    registrationId: "U01250600006",
    nameOfInstitute:
      "Indian Agricultural Research Institute (KRISHI PUSHA) New Delhi",
    institutionType: "University",
    mhrdAisheId: "U-0101",
    institutionEmailId: "naacuniversity@yopmail.com",
    mobileNo: "8421045354",
    isPreviouslyAccredited: false,
  },
  basicEligibility: {
    establishmentInfo: {
      establishmentDocument: {
        fileId: "sdf678sd78fs8d76ftsd",
        purpose: "establishmentDocument",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      establishmentDate: {
        date: 12 - 2004,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },

    graduationRecord: {
      recordsAvailable: true,
      latestGraduationYear: {
        latestGraduationYear: 2021,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      secondLatestGraduationYear: {
        secondLatestGraduationYear: 2019,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
  },
  generalInformationForUniversity: {
    institutionDetails: {
      name: {
        name: "institutionDetails_name_University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      aisheCertificateDocument: {
        fileId: "soidufy98sdfy7sd6f7",
        purpose: "aisheCertificateDocument",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },

      addressLine1: {
        address: "institutionDetails_addressLine1_University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      addressLine2: {
        address: "institutionDetails_addressLine2_University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      townOrCity: {
        name: "institutionDetails_townOrCity_University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      district: {
        districtId: 1,
        districtName: "North and Middle Andaman",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      pincode: {
        pincode: "416216",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      locationType: {
        type: "Urban",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      websiteUrl: {
        url: "https://google.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      state: {
        stateId: 1,
        stateName: "Andaman and Nicobar",
        stateCode: "AN",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    communicationDetails: {
      headOfInstitution: {
        name: "Director",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      headDesignation: {
        designationName: "Director of Super",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateMobileNumber: {
        altNumber: "8898999998",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateEmailId: {
        email: "samnayakawadi@gmail.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    qualityAssuranceDetails: {
      iqacDirectorName: {
        name: "Iqac Director",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      directorDesignation: {
        designation: "Director Designation",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      primaryMobileNumber: {
        primaryNumber: "9999998887",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateMobileNumber: {
        altNumber: "9998889998",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      officialEmailId: {
        officialEmail: "samnayakawadi@gmail.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateEmailId: {
        alternateEmail: "samnayakawadi@outlook.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    classification: {
      natureByAct: {
        establishId: 1,
        establishName: "Central University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      specialStatus: {
        specialStatusId: 1,
        statusName: "Institutions of Eminence (IoE)",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      natureByManagement: {
        managementId: 1,
        managementName: "Government",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      genderClassification: {
        universityByGenderId: 1,
        genderName: "Women's University",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      type: {
        typeName: "Affiliating",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      discipline: {
        disciplineId: 1,
        disciplineName: "General",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    minorityStatus: {
      minorityCertificateDocument: {
        fileId: "DSFADFSF3543FDV",
        purpose: "purpose",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      minorityInstitution: true,
    },
    studentEnrollment: {
      male: {
        count: 1,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      female: {
        count: 2,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      transgender: {
        count: 3,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      total: {
        count: 4,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    previousAccreditation: {
      accreditationRecords: [
        {
          cycle: {
            cycleCount: 1,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          grade: {
            gradeId: 1,
            gradeName: "A++",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          cgpa: {
            count: 3,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          declarationDate: {
            date: 12 - 2002,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
        {
          cycle: {
            cycleCount: 1,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          grade: {
            gradeId: 2,
            gradeName: "A+",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          cgpa: {
            count: 4,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          declarationDate: {
            date: 12 - 2002,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
      accreditedBefore: true,
    },
  },
  generalInformationForClg: null,
  academicInformation: {
    sraCompliance: {
      isOffersRecognizedPrograms: true,
      recognizedPrograms: [
        {
          selectedSra: {
            sraId: 1,
            sraName: "NMC",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          recognitionDocument: {
            fileId: "dfasd34odflasdf",
            purpose: "purpose",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
        {
          selectedSra: {
            sraId: 2,
            sraName: "OT PT",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          recognitionDocument: {
            fileId: "dfasd34odflasdf",
            purpose: "purpose",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
    },
    recognizedRegionalUnits: [
      {
        isRecognized: false,
        campusName: {
          name: "Campus one",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        approvalDocument: {
          fileId: "dfasd34odflasdf",
          purpose: "purpose",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        country: {
          countryName: "Others",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        state: {
          stateName: "maharashtra",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        address: {
          addressName: "Mumbai Mumbai",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
      {
        isRecognized: true,
        campusName: {
          name: "Campus Two",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        approvalDocument: {
          fileId: "dfasd34odflasdf",
          purpose: "purpose",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        country: {
          countryName: "Others",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        state: {
          stateName: "maharashtra",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        address: {
          addressName: "country",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
    ],
    ugcRecognitionDetails: {
      section2f: {
        recognitionStatus: "Yes",
        recognitionDocument: {
          fileId: "dfasd34odflasdf",
          purpose: "purpose",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        dateOfRecognition: {
          date: "12-2000",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
      section12b: {
        recognitionStatus: "Yes",
        recognitionDocument: {
          fileId: "dfasd34odflasdf",
          purpose: "purpose",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        dateOfRecognition: {
          date: "12-2002",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
      section3: {
        recognitionStatus: {
          status: "Yes",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        recognitionDocument: {
          fileId: "dfasd34odflasdf",
          purpose: "purpose",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        dateOfRecognition: {
          date: "12-2002",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
    },
    parentMinistryJurisdiction: {
      isUnderJurisdiction: true,
      jurisdictionType: {
        type: "Central",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      jurisdictionDocument: {
        fileId: "dfasd34odflasdf",
        purpose: "purpose",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      nameOfTheMinistry: {
        centralMinistryId: 2,
        centralMinistryName:
          "Ministry of Animal Husbandry, Dairying and Fisheries",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    academicProgramDetails: {
      totalProgramsByLevel: [
        {
          level: {
            levelId: 1,
            levelName: "UG",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          numberOfPrograms: {
            count: 3,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
        {
          level: {
            levelId: 3,
            levelName:
              "PG Diploma recognised by statutory authority including university",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          numberOfPrograms: {
            count: 1,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
      programDisciplinesByLevel: {
        1: [
          {
            degreeName: {
              programId: 1,
              programName: "Acharya",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            departmentName: {
              departmentName: "Department one",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            specializationName: {
              name: "Spel. one",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            sraRecognitionStatus: {
              sraId: 1,
              sraName: "NMC",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
          },
          {
            degreeName: {
              programId: 6,
              programName: "BA",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            departmentName: {
              departmentName: "Department Two",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            specializationName: {
              name: "Spel. Two",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            sraRecognitionStatus: {
              sraId: 1,
              sraName: "NMC",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
          },
          {
            degreeName: {
              programId: 6,
              programName: "BA",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            departmentName: {
              departmentName: "Department Three",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            specializationName: {
              name: "Spel. three",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            sraRecognitionStatus: {
              sraId: 1,
              sraName: "NMC",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
          },
        ],
        3: [
          {
            degreeName: {
              programId: 6,
              programName: "BA",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            departmentName: {
              departmentName: "Department four",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            specializationName: {
              name: "Spel. Four",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            sraRecognitionStatus: {
              sraId: 2,
              sraName: "OT PT",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
          },
        ],
      },
    },
  },
  academicInformationForClg: null,
  declarationAndPayment: {
    affidavitDocument: {
      fileId: "3afa388f-067b-4486-9cdf-4240e911a7c7",
      purpose: "affidavitDocument",
      isClarificationRequired: true,
      clarificationMessage:
        "This is a clarification message provided by institution",
    },
    gstNumber: {
      number: "",
      isClarificationRequired: true,
      clarificationMessage:
        "This is a clarification message provided by institution",
    },
    paymentCompleted: false,
  },
  completedSteps: 4,
  databaseVersion: "3.2.0",
  clarificationVersion: "1",
};

export const collegeClarificationData = {
  id: "e7adb16d-f8c6-4313-8e7b-a187b1f32ef4",
  basicDetails: {
    registrationId: "C45250600010",
    nameOfInstitute: "KVSR SIDDHARTHA COLLEGE OF PHARMACEUTICAL SCIENCES",
    institutionType: "College",
    mhrdAisheId: "C-25345",
    institutionEmailId: "yopmail2@yopmail.com",
    mobileNo: "9440741790",
    isPreviouslyAccredited: false,
  },
  basicEligibility: {
    establishmentInfo: {
      establishmentDocument: {
        fileId: "f4f9ff59-7a34-4194-88fb-07db534625b2",
        purpose: "establishmentDocument",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      establishmentDate: {
        date: "02-2003",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    graduationRecord: {
      latestGraduationYear: {
        latestGraduationYear: 2006,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      secondLatestGraduationYear: {
        secondLatestGraduationYear: 2005,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      recordsAvailable: true,
    },
  },
  generalInformation: null,
  generalInformationForCollege: {
    institutionDetails: {
      name: {
        name: "KVSR SIDDHARTHA COLLEGE OF PHARMACEUTICAL SCIENCES",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      aisheCertificateDocument: {
        fileId: "2ab35fd1-9113-4a04-8769-726c038dbbe7",
        purpose: "establishmentDocument",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      addressLine1: {
        address: "asddasd asdfdsf",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      addressLine2: {
        address: "",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      district: {
        districtId: 82,
        districtName: "Bhojpur",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      townOrCity: {
        name: "asdsd",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      pincode: {
        pincode: 555555,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      locationType: {
        type: "Semi-Urban",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      websiteUrl: {
        url: "www.cdac.in",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      state: {
        stateId: 5,
        stateName: "Bihar",
        stateCode: "BR",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    communicationDetails: {
      headOfInstitution: {
        name: "asdasd",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      headDesignation: {
        designationName: "qweqwe",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateMobileNumber: {
        altNumber: "0928347823",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateEmailId: {
        email: "testing34567@yopmail.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    qualityAssuranceDetails: {
      iqacDirectorName: {
        name: "tesing test",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      directorDesignation: {
        designation: "wwer werwe",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      primaryMobileNumber: {
        primaryNumber: "7326507744",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateMobileNumber: {
        altNumber: "",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      officialEmailId: {
        officialEmail: "yopmail1@yopmail.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      alternateEmailId: {
        alternateEmail: "yopmail1@yopmail.com",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    classification: {
      genderClassification: {
        genderId: 2,
        genderCategory: "Men's College",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      natureByManagement: {
        ownership: {
          status: "Private",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        privateCategory: {
          managementTypeId: 1,
          managementTypeName: "Grant-in-aid",
          managementType: 1,
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
    },
    minorityStatus: {
      minorityCertificateDocument: {
        fileId: "725e7f1f-3cc1-4aea-acee-c027518f7d19",
        purpose: "minorityCertificateDocument",
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      minorityInstitution: true,
    },
    studentEnrollment: {
      male: {
        count: 3,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      female: {
        count: 4,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      transgender: {
        count: 5,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
      total: {
        count: 12,
        isClarificationRequired: true,
        clarificationMessage:
          "This is a clarification message provided by institution",
      },
    },
    previousAccreditation: {
      accreditationRecords: [
        {
          cycle: {
            cycleCount: "1",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          grade: {
            gradeId: 2,
            gradeName: "A+",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          cgpa: {
            count: 1.5,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          declarationDate: {
            date: "2025-06-24T18:30:00.000Z",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
      accreditedBefore: true,
    },
  },
  academicInformation: {
    sraCompliance: {
      isOffersRecognizedPrograms: true,
      recognizedPrograms: [
        {
          selectedSra: {
            sraId: 6,
            sraName: "COA",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          recognitionDocument: {
            fileId: "8a35fda4-37f4-4765-8522-e9762262ec90",
            purpose: "recognizedProgram-recognitionDocument",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
        {
          selectedSra: {
            sraId: 10,
            sraName: "BCI",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          recognitionDocument: {
            fileId: "8aed1ef8-4696-4873-9ee4-cdc00afaa4ed",
            purpose: "recognizedProgram-recognitionDocument",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
    },
    collegeAffiliationDetails: {
      collegeType: "affiliated",
      universityAffiliationDocumentId: {
        fileId: "146fd128-a1df-4a43-9d02-49f49658faea",
        purpose: "universityAffiliationDocument",
      },
      collegeDiscipline: {
        disciplineId: 2,
        disciplineName: "Health Science",
      },
    },
    ugcRecognitionDetails: {
      section2f: {
        recognitionStatus: "Yes",
        recognitionDocument: {
          fileId: "",
          purpose: "affiliationLetterDocument",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        dateOfRecognition: {
          date: "2011-01",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
      section12b: {
        recognitionStatus: "No",
        recognitionDocument: {
          fileId: "",
          purpose: "affiliationLetterDocument",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
        dateOfRecognition: {
          date: "2024-02",
          isClarificationRequired: true,
          clarificationMessage:
            "This is a clarification message provided by institution",
        },
      },
    },
    academicProgramDetails: {
      totalProgramsByLevel: [
        {
          level: {
            levelId: 4,
            levelName: "Pre Doctoral (M.Phil)",
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
          numberOfPrograms: {
            count: 1,
            isClarificationRequired: true,
            clarificationMessage:
              "This is a clarification message provided by institution",
          },
        },
      ],
      programDisciplinesByLevel: {
        4: [
          {
            degreeName: {
              programId: 156,
              programName: "PGDM",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            specializationName: {
              name: "qasdad",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            departmentName: {
              departmentName: "qweqwe",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            universityAffiliated: {
              universityId: 6,
              universityName: "Adi Kavi Nannaya University",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            sraRecognitionStatus: {
              sraId: 6,
              sraName: "COA",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
            affiliationStatus: {
              affiliationStatusId: 1,
              affiliationStatusName: "Permanent",
              isClarificationRequired: true,
              clarificationMessage:
                "This is a clarification message provided by institution",
            },
          },
        ],
      },
    },
    affiliatingUniversities: [
      {
        state: {
          stateId: 2,
          stateName: "Andhra Pradesh",
          stateCode: "AP",
        },
        universityName: {
          universityId: 5,
          universityName: "Adikavi Nannaya University",
        },
        affiliationLetterDocument: {
          fileId: "42349ad9-88ce-48b2-99a0-c6696b6f0ba9",
          purpose: "affiliationLetterDocument",
        },
      },
    ],
  },
  declarationAndPayment: {
    affidavitDocument: {
      fileId: "e19d37a0-80bf-463b-b45d-0f99df796ae4",
      purpose: "affidavitDocument",
      isClarificationRequired: true,
      clarificationMessage:
        "This is a clarification message provided by institution",
    },
    gstNumber: {
      number: "29AAECA9058R1ZR",
      isClarificationRequired: true,
      clarificationMessage:
        "This is a clarification message provided by institution",
    },
    paymentCompleted: false,
  },
  completedSteps: 4,
  clarificationVersion: "1",
  databaseVersion: "3.2.0",
};

export const SummaryTableDataForCollege = {
  basicEligibility: [
    {
      fieldId: "establishmentDocument",
      fieldName: "Establishment Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "establishmentDate",
      fieldName: "Establishment Date",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "latestGraduationYear",
      fieldName: "Latest Graduation Year",
      clarificationMessage: "graduationRecord.latestGraduationYear",
      clarificationResponse: "",
    },
    {
      fieldId: "secondLatestGraduationYear",
      fieldName: "Second Latest Graduation Year",
      clarificationMessage: "abbbccdd XX",
      clarificationResponse: "",
    },
  ],
  generalInformation: [
    {
      fieldId: "name",
      fieldName: "Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "aisheCertificateDocument",
      fieldName: "Aishe Certificate Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "addressLine1",
      fieldName: "Address Line 1",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "addressLine2",
      fieldName: "Address Line 2",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "townOrCity",
      fieldName: "Town Or City",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "district",
      fieldName: "District",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "state",
      fieldName: "State",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "pincode",
      fieldName: "Pincode",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "locationType",
      fieldName: "Location Type",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "websiteUrl",
      fieldName: "Website Url",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "headOfInstitution",
      fieldName: "Head Of Institution",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "headDesignation",
      fieldName: "Head Designation",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateMobileNumber",
      fieldName: "Alternate Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateEmailId",
      fieldName: "Alternate Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "iqacDirectorName",
      fieldName: "Iqac Director Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "directorDesignation",
      fieldName: "Director Designation",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "primaryMobileNumber",
      fieldName: "Primary Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateMobileNumber",
      fieldName: "Alternate Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "officialEmailId",
      fieldName: "Official Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateEmailId",
      fieldName: "Alternate Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "genderClassification",
      fieldName: "Gender Classification",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "ownership",
      fieldName: "Ownership",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "privateCategory",
      fieldName: "Private Category",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "minorityCertificateDocument",
      fieldName: "Minority Certificate Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "male",
      fieldName: "Male",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "female",
      fieldName: "Female",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "transgender",
      fieldName: "Transgender",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "total",
      fieldName: "Total",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "cycle",
      fieldName: "Cycle",
      clarificationMessage:
        "previousAccreditation.accreditationRecords[0].cycle",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "grade",
      fieldName: "Grade",
      clarificationMessage:
        "previousAccreditation.accreditationRecords[0].grade",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "cgpa",
      fieldName: "Cgpa",
      clarificationMessage:
        "previousAccreditation.accreditationRecords[0].cgpa",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "declarationDate",
      fieldName: "Declaration Date",
      clarificationMessage: "",
      clarificationResponse: "",
    },
  ],
  academicInformation: [
    {
      fieldIndex: 0,
      fieldId: "selectedSra",
      fieldName: "Selected Sra",
      clarificationMessage: "abcde",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage:
        "sraCompliance.recognizedPrograms[0].recognitionDocument",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "selectedSra",
      fieldName: "Selected Sra",
      clarificationMessage: "abcde",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage:
        "sraCompliance.recognizedPrograms[0].recognitionDocument",
      clarificationResponse: "",
    },
    {
      fieldId: "collegeType",
      fieldName: "College Type",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "universityAffiliationDocument",
      fieldName: "University Affiliation Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "collegeDiscipline",
      fieldName: "College Discipline",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "state",
      fieldName: "State",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "universityName",
      fieldName: "University Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "affiliationLetterDocument",
      fieldName: "Affiliation Letter Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "state",
      fieldName: "State",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "universityName",
      fieldName: "University Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "affiliationLetterDocument",
      fieldName: "Affiliation Letter Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "dateOfRecognition",
      fieldName: "Date Of Recognition",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "dateOfRecognition",
      fieldName: "Date Of Recognition",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "level",
      fieldName: "Level",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "numberOfPrograms",
      fieldName: "Number Of Programs",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "degreeName",
      fieldName: "Degree Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "departmentName",
      fieldName: "Department Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "specializationName",
      fieldName: "Specialization Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "sraRecognitionStatus",
      fieldName: "Sra Recognition Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "universityAffiliated",
      fieldName: "University Affiliated",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "affiliationStatus",
      fieldName: "Affiliation Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "degreeName",
      fieldName: "Degree Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "departmentName",
      fieldName: "Department Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "specializationName",
      fieldName: "Specialization Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "sraRecognitionStatus",
      fieldName: "Sra Recognition Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "universityAffiliated",
      fieldName: "University Affiliated",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 1,
      fieldId: "affiliationStatus",
      fieldName: "Affiliation Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
  ],
  declarationAndPayment: [
    {
      fieldId: "affidavitDocument",
      fieldName: "Affidavit Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "gstNumber",
      fieldName: "Gst Number",
      clarificationMessage: "abcdef",
      clarificationResponse: "",
    },
  ],
};

export const SummaryTableDataForUniversity = {
  basicEligibility: [
    {
      fieldId: "establishmentDocument",
      fieldName: "Establishment Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "establishmentDate",
      fieldName: "Establishment Date",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "latestGraduationYear",
      fieldName: "Latest Graduation Year",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "secondLatestGraduationYear",
      fieldName: "Second Latest Graduation Year",
      clarificationMessage: "abbbccdd XX",
      clarificationResponse: "",
    },
  ],
  generalInformation: [
    {
      fieldId: "name",
      fieldName: "Name",
      clarificationMessage: "institutionDetails.name",
      clarificationResponse: "",
    },
    {
      fieldId: "aisheCertificateDocument",
      fieldName: "Aishe Certificate Document",
      clarificationMessage: "institutionDetails.aisheCertificateDocument",
      clarificationResponse: "",
    },
    {
      fieldId: "addressLine1",
      fieldName: "Address Line 1",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "addressLine2",
      fieldName: "Address Line 2",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "townOrCity",
      fieldName: "Town Or City",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "district",
      fieldName: "District",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "state",
      fieldName: "State",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "pincode",
      fieldName: "Pincode",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "locationType",
      fieldName: "Location Type",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "websiteUrl",
      fieldName: "Website Url",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "headOfInstitution",
      fieldName: "Head Of Institution",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "headDesignation",
      fieldName: "Head Designation",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateMobileNumber",
      fieldName: "Alternate Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateEmailId",
      fieldName: "Alternate Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "iqacDirectorName",
      fieldName: "Iqac Director Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "directorDesignation",
      fieldName: "Director Designation",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "primaryMobileNumber",
      fieldName: "Primary Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateMobileNumber",
      fieldName: "Alternate Mobile Number",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "officialEmailId",
      fieldName: "Official Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "alternateEmailId",
      fieldName: "Alternate Email Id",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "natureByAct",
      fieldName: "Nature By Act",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "specialStatus",
      fieldName: "Special Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "natureByManagement",
      fieldName: "Nature By Management",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "genderClassification",
      fieldName: "Gender Classification",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "type",
      fieldName: "Type",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "discipline",
      fieldName: "Discipline",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "minorityCertificateDocument",
      fieldName: "Minority Certificate Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "male",
      fieldName: "Male",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "female",
      fieldName: "Female",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "transgender",
      fieldName: "Transgender",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "total",
      fieldName: "Total",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "cycle",
      fieldName: "Cycle",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "grade",
      fieldName: "Grade",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "cgpa",
      fieldName: "Cgpa",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "declarationDate",
      fieldName: "Declaration Date",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "cycle",
      fieldName: "Cycle",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "grade",
      fieldName: "Grade",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "cgpa",
      fieldName: "Cgpa",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 1,
      fieldId: "declarationDate",
      fieldName: "Declaration Date",
      clarificationMessage: "",
      clarificationResponse: "",
    },
  ],
  academicInformation: [
    {
      fieldIndex: 0,
      fieldId: "selectedSra",
      fieldName: "Selected Sra",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "campusName",
      fieldName: "Campus Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "approvalDocument",
      fieldName: "Approval Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "country",
      fieldName: "Country",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "state",
      fieldName: "State",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "address",
      fieldName: "Address",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "dateOfRecognition",
      fieldName: "Date Of Recognition",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "dateOfRecognition",
      fieldName: "Date Of Recognition",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionStatus",
      fieldName: "Recognition Status",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "recognitionDocument",
      fieldName: "Recognition Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "dateOfRecognition",
      fieldName: "Date Of Recognition",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "jurisdictionType",
      fieldName: "Jurisdiction Type",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "nameOfTheMinistry",
      fieldName: "Name Of The Ministry",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "jurisdictionDocument",
      fieldName: "Jurisdiction Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "level",
      fieldName: "Level",
      clarificationMessage:
        "academicProgramDetails.totalProgramsByLevel[0].level",
      clarificationResponse: "",
    },
    {
      fieldIndex: 0,
      fieldId: "numberOfPrograms",
      fieldName: "Number Of Programs",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "degreeName",
      fieldName: "Degree Name",
      clarificationMessage:
        "academicProgramDetails.programDisciplinesByLevel.1[0].degreeNameacademicProgramDetails.programDisciplinesByLevel.1[0].degreeNameacademicProgramDetails.programDisciplinesByLevel.1[0].degreeNameacademicProgramDetails.programDisciplinesByLevel.1[0].degreeNameacademicProgramDetails.programDisciplinesByLevel.1[0].degreeNameacademicProgramDetails.programDisciplinesByLevel.1[0].degreeName",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "departmentName",
      fieldName: "Department Name",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "specializationName",
      fieldName: "Specialization Name",
      clarificationMessage:
        "academicProgramDetails.programDisciplinesByLevel.1[0].specializationName",
      clarificationResponse: "",
    },
    {
      levelId: "1",
      fieldIndex: 0,
      fieldId: "sraRecognitionStatus",
      fieldName: "Sra Recognition Status",
      clarificationMessage:
        "academicProgramDetails.programDisciplinesByLevel.1[0].sraRecognitionStatus",
      clarificationResponse: "",
    },
  ],
  declarationAndPayment: [
    {
      fieldId: "affidavitDocument",
      fieldName: "Affidavit Document",
      clarificationMessage: "",
      clarificationResponse: "",
    },
    {
      fieldId: "gstNumber",
      fieldName: "Gst Number",
      clarificationMessage: "abcdef",
      clarificationResponse: "",
    },
  ],
};
