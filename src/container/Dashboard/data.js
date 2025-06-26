import routes from "@/utils/routes";

export const sidebarItems = [
  { text: "Dashboard", type: "text", path: routes?.HOME },
  {
    text: "Registration",
    type: "accordion",
    children: [
      { text: "Form", path: routes?.MAINCONTENT },
      { text: "Clarification", path: routes?.CLARIFICATION },
    ],
  },
  {
    text: "Manage ISAR",
    type: "accordion",
    children: [
      {
        text: "ISAR Daashboard",
        path: routes?.ISARISARDASHBOARD,
      },
      { text: "Profile of University", path: routes?.ISARPROFILEUNIVERSITY },
      { text: "Executive Summary", path: routes?.ISAREXTENDEDSUMMARY },
      { text: "Extended Profile", path: routes?.ISAREXTENDEDPROFILE },
      { text: "Quality Attribute Framework (QAF)", path: routes?.ISARQAF },
      {
        text: "Student details for satisfaction survey",
        path: routes?.ISARSTUDENTDETAILS,
      },
    ],
  },
  {
    text: "Manage IRBA",
    type: "accordion",
    children: [
      { text: "IRBA Dashboard", path: routes?.IRBADASHBOARD },
      { text: "IRBA Table", path: routes?.IRBATABLE },
    ],
  },
  { text: "Manage DVV", type: "accordion", children: [] },
  { text: "Manage Assessment", type: "accordion", children: [] },
  { text: "Manage Appeal", type: "accordion", children: [] },
  { text: "Manage AQAR", type: "accordion", children: [] },
  { text: "Reports", type: "accordion", children: [] },
  { text: "Visit Feedback", type: "link" },
  { text: "Manage Profile Details", type: "link" },
  { text: "Mock Test", type: "link" },
  { text: "Support/ Helpdesk", type: "link" },
  { text: "Guidelines", type: "link" },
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
