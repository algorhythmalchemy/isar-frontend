export const sidebarItems = [
    { text: 'Dashboard', type: 'link' },
    { text: 'Registration', type: 'accordion', children: [{ text: 'Form' }, { text: 'Clarification' }] },
    { text: 'Manage ISAR', type: 'accordion', children: [] },
    { text: 'Manage DVV', type: 'accordion', children: [] },
    { text: 'Manage Assessment', type: 'accordion', children: [] },
    { text: 'Manage Appeal', type: 'accordion', children: [] },
    { text: 'Manage AQAR', type: 'accordion', children: [] },
    { text: 'Reports', type: 'accordion', children: [] },
    { text: 'Visit Feedback', type: 'link' },
    { text: 'Manage Profile Details', type: 'link' },
    { text: 'Mock Test', type: 'link' },
    { text: 'Support/ Helpdesk', type: 'link' },
    { text: 'Guidelines', type: 'link' },
];

export const registrationSteps = [
    { id: 1, title: 'Basic Eligibility', answered: 1, total: 1 },
    { id: 2, title: 'General Details', answered: 2, total: 2 },
    { id: 3, title: 'Academic Details', answered: 8, total: 8 },
    { id: 4, title: 'Declaration & Payment', answered: 8, total: 8 },
];

export const clarificationData = {
  clarifications: {
    Clarification1: {
      reviewedDate: "19-06-2025",
      submissionDate: "30-06-2025",
      status: "open",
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
