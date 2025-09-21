// 1. Executive Summary Response
const executiveSummaryFormResponse = {
  id: 1,
  instituteId: "eea8374c-bdee-43fb-b295-ef31ccbe71fd",
  visionMissionHistory:
    "<p>1. State the Vision, Mission, and History of the institution UNIVERSITY ANEESH</p>",
  achievementResearchDevelopment:
    "<p>2. Major achievements in academics, research and development, community engagements etc. UNIVERSITY ANEESH</p>",
  strengthWeaknessOpportunitiesChallenges:
    "<p>3. Strengths Weaknesses Opportunities and Challenges (SWOC) of the Institution UNIVERSITY ANEESH</p>",
  futureStrategicInititives:
    "<p>4. Future strategic initiatives UNIVERSITY ANEESH</p>",
  createdAt: "2025-07-29T11:10:53.466+00:00",
  instituteType: {
    id: 1,
    instituteType: "University",
    createdAt: "2025-07-24T13:20:36.465+00:00",
    updatedAt: "2025-07-24T13:20:36.465+00:00",
  },
  updatedAt: "2025-07-30T08:51:52.375+00:00",
};

// 2. Extended Profile Response
const extendedProfileFormResponse = {
  id: 1,
  instituteId: "eea8374c-bdee-43fb-b295-ef31ccbe71fd",
  lastThreeYearStudentsCountYear1: 11,
  lastThreeYearStudentsCountYear2: 12,
  lastThreeYearStudentsCountYear3: 13,
  lastThreeYearStudentCountSupportingDocuments: [
    {
      purpose: "testdocument.pdf",
      fileId: "0ca238b5-9dd8-4481-8194-5d48dc899263",
      optionId: "opt-0ca238b5-9dd8-4481-8194-5d48dc899263",
      questionId: "opt-0ca238b5-9dd8-4481-8194-5d48dc899263",
      instituteId: null,
      previewUrl:
        "/api/media/preview-file/0ca238b5-9dd8-4481-8194-5d48dc899263",
    },
  ],
  lastThreeYearTeachersCountYear1: 21,
  lastThreeYearTeachersCountYear2: 22,
  lastThreeYearTeachersCountYear3: 23,
  lastThreeYearTeachersCountSupportingDocuments: [
    {
      purpose: "testdocument.pdf",
      fileId: "011957fd-3d56-4d24-9248-b60c4c21937b",
      optionId: "opt-011957fd-3d56-4d24-9248-b60c4c21937b",
      questionId: "opt-011957fd-3d56-4d24-9248-b60c4c21937b",
      instituteId: null,
      previewUrl:
        "/api/media/preview-file/011957fd-3d56-4d24-9248-b60c4c21937b",
    },
  ],
  lastThreeYearTeachersWithoutRepeatCount: 33,
  lastThreeYearTeachersWithoutRepeatCountSupportingDocuments: [
    {
      purpose: "testdocument.pdf",
      fileId: "8cf685aa-034d-4e68-8e16-1ad8a7aadbae",
      optionId: "opt-8cf685aa-034d-4e68-8e16-1ad8a7aadbae",
      questionId: "opt-8cf685aa-034d-4e68-8e16-1ad8a7aadbae",
      instituteId: null,
      previewUrl:
        "/api/media/preview-file/8cf685aa-034d-4e68-8e16-1ad8a7aadbae",
    },
  ],
  numberOfCoursesWithoutRepeatCount: 44,
  numberOfCoursesWithoutRepeatCountSupportingDocuments: [
    {
      purpose: "testdocument.pdf",
      fileId: "2660e7be-0879-49b6-a38f-e7fa58bb6d59",
      optionId: "opt-2660e7be-0879-49b6-a38f-e7fa58bb6d59",
      questionId: "opt-2660e7be-0879-49b6-a38f-e7fa58bb6d59",
      instituteId: null,
      previewUrl:
        "/api/media/preview-file/2660e7be-0879-49b6-a38f-e7fa58bb6d59",
    },
  ],
  instituteType: {
    id: 1,
    instituteType: "University",
    createdAt: "2025-07-24T13:20:36.465+00:00",
    updatedAt: "2025-07-24T13:20:36.465+00:00",
  },
  createdAt: "2025-07-29T11:12:24.376+00:00",
  updatedAt: "2025-07-29T11:19:49.442+00:00",
};

// 3. QAF Forms
// Form 1 Response
const form1Response = {
  outcomeBasedCurriculum: {
    id: "1.1",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "ea2fe58b-286e-4205-a1ec-4be625b4e672",
        optionId: "",
        questionId: "1.1",
        previewUrl:
          "/api/media/preview-file/ea2fe58b-286e-4205-a1ec-4be625b4e672",
      },
    ],
    isObeAligned: true,
  },
  stakeholderParticipation: {
    id: "1.2",
    stakeholderDocuments: [
      {
        purpose: "Students",
        fileId: "2183e3f7-b51a-44ab-8493-ffcbb973303c",
        optionId: "0",
        questionId: "1.2",
        previewUrl:
          "/api/media/preview-file/2183e3f7-b51a-44ab-8493-ffcbb973303c",
      },
      {
        purpose: "Teachers",
        fileId: "4d0ec886-14f5-4788-a0e6-bb79881e1d4c",
        optionId: "1",
        questionId: "1.2",
        previewUrl:
          "/api/media/preview-file/4d0ec886-14f5-4788-a0e6-bb79881e1d4c",
      },
    ],
  },
  curriculumFlexibility: {
    id: "1.3",
    flexibilityOptions: [
      {
        optionId: ["1", "2"],
        documents: [
          {
            purpose: "Multiple Entry and Multiple Exit (MEME)",
            fileId: "ad1cb66d-9674-4d62-8909-05d366358e88",
            optionId: "1",
            questionId: "1.3",
            previewUrl:
              "/api/media/preview-file/ad1cb66d-9674-4d62-8909-05d366358e88",
          },
          {
            purpose: "Academic Bank of Credits",
            fileId: "ef7041a2-6d92-4434-b31a-76d7636f1843",
            optionId: "2",
            questionId: "1.3",
            previewUrl:
              "/api/media/preview-file/ef7041a2-6d92-4434-b31a-76d7636f1843",
          },
        ],
      },
    ],
  },
  practicalAndIndustryFocus: {
    id: "1.4",
    skillBasedCoursesCount: 1410,
    programsWithProjectsCount: 1421,
    totalProgramsCount: 1422,
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "d6a84934-b811-43ff-872f-e790c9b97c88",
        optionId: "",
        questionId: "1.4",
        previewUrl:
          "/api/media/preview-file/d6a84934-b811-43ff-872f-e790c9b97c88",
      },
    ],
    skillBasedPercentage: 4272.73,
    programsWithProjectsPercentage: 4306.06,
  },
  skillOrientation: {
    id: "1.5",
    frameworkDocuments: [
      {
        optionId: ["0", "1"],
        documents: [
          {
            purpose: "NSQF only",
            fileId: "ca3eae47-22c1-4e5e-b829-1427968cac7c",
            optionId: "0",
            questionId: "1.5",
            previewUrl:
              "/api/media/preview-file/ca3eae47-22c1-4e5e-b829-1427968cac7c",
          },
          {
            purpose: "NHEQF only",
            fileId: "09cc5a9b-1dca-4552-97bf-4ffa93563640",
            optionId: "1",
            questionId: "1.5",
            previewUrl:
              "/api/media/preview-file/09cc5a9b-1dca-4552-97bf-4ffa93563640",
          },
        ],
      },
    ],
  },
  indianKnowledgeSystem: {
    id: "1.6",
    promotionMethodDocuments: [
      {
        optionId: ["0", "1"],
        documents: [
          {
            purpose: "Guest lectures on IKS",
            fileId: "0ba02ca1-ef77-42d9-8a73-66c5cb6316d2",
            optionId: "0",
            questionId: "1.6",
            previewUrl:
              "/api/media/preview-file/0ba02ca1-ef77-42d9-8a73-66c5cb6316d2",
          },
          {
            purpose: "Workshops/seminars on IKS",
            fileId: "73a14081-c28f-495d-94cb-a1f20c67e10b",
            optionId: "1",
            questionId: "1.6",
            previewUrl:
              "/api/media/preview-file/73a14081-c28f-495d-94cb-a1f20c67e10b",
          },
        ],
      },
    ],
  },
  onlineAndBlendedLearning: {
    id: "1.7",
    onlineCoursesCount: 171,
    onlineCoursesPercentage: 518.18,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "aa12ca8f-e49f-4a00-b3e8-dbf16e84ae5c",
        optionId: "",
        questionId: "1.7",
        previewUrl:
          "/api/media/preview-file/aa12ca8f-e49f-4a00-b3e8-dbf16e84ae5c",
      },
    ],
  },
  curriculumRevision: {
    id: "1.8",
    revisedCoursesCount: 181,
    revisedCoursesPercentage: 548.48,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "ea0e4d36-7262-40af-9d05-15903407695f",
        optionId: "",
        questionId: "1.8",
        previewUrl:
          "/api/media/preview-file/ea0e4d36-7262-40af-9d05-15903407695f",
      },
    ],
  },
};

// Form 2 Response
const form2Response = {
  facultyQualityDoctoralDto: {
    id: "2.2.1.1",
    teachersWithDoctoralOrEquivalentCount: 2211,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "b17a7d37-8494-43c8-a399-3a98f733c504",
        optionId: "",
        questionId: null,
        previewUrl:
          "/api/media/preview-file/b17a7d37-8494-43c8-a399-3a98f733c504",
      },
    ],
    teachersWithDoctoralOrEquivalentPercentage: 6700.0,
  },
  facultyQualityExperienceDto: {
    id: "2.2.1.1",
    totalFacultyTeachingExperienceYears: 2221.0,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "b17a7d37-8494-43c8-a399-3a98f733c504",
        optionId: "",
        questionId: null,
        previewUrl:
          "/api/media/preview-file/b17a7d37-8494-43c8-a399-3a98f733c504",
      },
    ],
    averageExperienceYears: 105.76,
  },
  facultyDevelopmentDto: {
    id: "2.3.1.1",
    teachersInDevelopmentProgramsCount: 2311,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "f8e4a617-82cd-431e-ab9a-ee48e1d1bf62",
        optionId: "",
        questionId: null,
        previewUrl:
          "/api/media/preview-file/f8e4a617-82cd-431e-ab9a-ee48e1d1bf62",
      },
    ],
    teachersInDevelopmentProgramsPercentage: 7003.03,
  },
  facultyDevelopmentTrainingDto: {
    id: "2.3.1.1",
    facultySponsoredForTrainingCount: 2321,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "f8e4a617-82cd-431e-ab9a-ee48e1d1bf62",
        optionId: "",
        questionId: null,
        previewUrl:
          "/api/media/preview-file/f8e4a617-82cd-431e-ab9a-ee48e1d1bf62",
      },
    ],
    facultySponsoredForTrainingPercentage: 7033.33,
  },
  facultyStudentRatio: 0.54,
};

// Form 3 Response
const form3Response = {
  physicalInfrastructure: {
    id: "3.1",
    facilities: [
      {
        facilityId: "1",
        facilityType: "ESSENTIAL",
        details: {
          text: 1,
          capacity: null,
          facilitiesDescription: "test1",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Teaching Laboratories",
            fileId: "0d6c55bd-2e73-4726-9a76-bf2ad19a2dc1",
            optionId: "1",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/0d6c55bd-2e73-4726-9a76-bf2ad19a2dc1",
          },
        ],
      },
      {
        facilityId: "2",
        facilityType: "ESSENTIAL",
        details: {
          text: 2,
          capacity: null,
          facilitiesDescription: "test2",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Research labs",
            fileId: "cf9b375f-9eb9-4214-b1a7-900254dfbe48",
            optionId: "2",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/cf9b375f-9eb9-4214-b1a7-900254dfbe48",
          },
        ],
      },
      {
        facilityId: "3",
        facilityType: "ESSENTIAL",
        details: {
          text: 3,
          capacity: null,
          facilitiesDescription: "test3",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Smart classrooms",
            fileId: "e4f0265a-7710-4852-bdef-9b12cb1119d9",
            optionId: "3",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/e4f0265a-7710-4852-bdef-9b12cb1119d9",
          },
        ],
      },
      {
        facilityId: "4",
        facilityType: "ESSENTIAL",
        details: {
          text: 0,
          capacity: "4",
          facilitiesDescription: "4",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Hostel",
            fileId: "bb0e7704-9f7d-4fb3-904b-50eed1341948",
            optionId: "4",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/bb0e7704-9f7d-4fb3-904b-50eed1341948",
          },
        ],
      },
      {
        facilityId: "5",
        facilityType: "ESSENTIAL",
        details: {
          text: 0,
          capacity: "5",
          facilitiesDescription: "5",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Canteen",
            fileId: "1f4222e2-193b-4a3f-866a-f55c7313ac40",
            optionId: "5",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/1f4222e2-193b-4a3f-866a-f55c7313ac40",
          },
        ],
      },
      {
        facilityId: "6",
        facilityType: "ESSENTIAL",
        details: {
          text: 6,
          capacity: null,
          facilitiesDescription: "test6",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Sports facilities",
            fileId: "ed93c1ec-5e29-4ae0-b1b2-5f7e205b547d",
            optionId: "6",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/ed93c1ec-5e29-4ae0-b1b2-5f7e205b547d",
          },
        ],
      },
      {
        facilityId: "7",
        facilityType: "ESSENTIAL",
        details: {
          text: 7,
          capacity: null,
          facilitiesDescription: "test7",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Playgrounds",
            fileId: "7e6a8796-287d-481c-ab27-8bb8bb8b75f2",
            optionId: "7",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/7e6a8796-287d-481c-ab27-8bb8bb8b75f2",
          },
        ],
      },
      {
        facilityId: "8",
        facilityType: "ESSENTIAL",
        details: {
          text: 8,
          capacity: null,
          facilitiesDescription: "test8",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Separate, clean washrooms for girls & boys",
            fileId: "6b828f87-95d7-482f-b22c-75e543dee92f",
            optionId: "8",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/6b828f87-95d7-482f-b22c-75e543dee92f",
          },
        ],
      },
      {
        facilityId: "9",
        facilityType: "ESSENTIAL",
        details: {
          text: 0,
          capacity: "",
          facilitiesDescription: "",
        },
        booleanValue: {
          isAvailable: true,
          details: "test9",
          available: true,
        },
        supportingDocuments: [
          {
            purpose: "Potable drinking water facilities",
            fileId: "11a37ab1-92b5-4709-9622-fedfed3b4ac6",
            optionId: "9",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/11a37ab1-92b5-4709-9622-fedfed3b4ac6",
          },
        ],
      },
      {
        facilityId: "10",
        facilityType: "ESSENTIAL",
        details: {
          text: 10,
          capacity: null,
          facilitiesDescription: "test10",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Ladies Common Room",
            fileId: "701d63f5-fc28-4e26-9aff-c776e80efb3b",
            optionId: "10",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/701d63f5-fc28-4e26-9aff-c776e80efb3b",
          },
        ],
      },
      {
        facilityId: "11",
        facilityType: "AUXILIARY",
        details: {
          text: 1,
          capacity: null,
          facilitiesDescription: "test1",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Language lab",
            fileId: "2c271c86-7fe0-44ba-9e39-9a8fb9b51a50",
            optionId: "11",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/2c271c86-7fe0-44ba-9e39-9a8fb9b51a50",
          },
        ],
      },
      {
        facilityId: "12",
        facilityType: "AUXILIARY",
        details: {
          text: 2,
          capacity: null,
          facilitiesDescription: "test2",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Auditoriums",
            fileId: "af4006b7-f82e-4c71-8b63-0c65dbc54e30",
            optionId: "12",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/af4006b7-f82e-4c71-8b63-0c65dbc54e30",
          },
        ],
      },
      {
        facilityId: "13",
        facilityType: "AUXILIARY",
        details: {
          text: 3,
          capacity: null,
          facilitiesDescription: "test3",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Gymnasium",
            fileId: "98518cf2-018e-4b06-bc82-8eadc3759b9d",
            optionId: "13",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/98518cf2-018e-4b06-bc82-8eadc3759b9d",
          },
        ],
      },
      {
        facilityId: "14",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "4",
          facilitiesDescription: "4",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Seminar halls",
            fileId: "c23abaac-04ef-43a5-8012-abaa64926fd4",
            optionId: "14",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/c23abaac-04ef-43a5-8012-abaa64926fd4",
          },
        ],
      },
      {
        facilityId: "15",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "5",
          facilitiesDescription: "5",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Health and wellness center",
            fileId: "3b2236b9-ee8f-4947-8656-c37509175cd7",
            optionId: "15",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/3b2236b9-ee8f-4947-8656-c37509175cd7",
          },
        ],
      },
      {
        facilityId: "16",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "6",
          facilitiesDescription: "6",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Guest House",
            fileId: "d57d0038-e53a-4da1-a2c6-6c43ea1c83ee",
            optionId: "16",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/d57d0038-e53a-4da1-a2c6-6c43ea1c83ee",
          },
        ],
      },
      {
        facilityId: "17",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "7",
          facilitiesDescription: "test7",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Transportation facilities",
            fileId: "4a4821b7-3752-41e1-905f-c57b58668c2f",
            optionId: "17",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/4a4821b7-3752-41e1-905f-c57b58668c2f",
          },
        ],
      },
      {
        facilityId: "18",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "8",
          facilitiesDescription: "8",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Museum",
            fileId: "c0d03e6c-0636-4f45-8004-cac873434e4c",
            optionId: "18",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/c0d03e6c-0636-4f45-8004-cac873434e4c",
          },
        ],
      },
      {
        facilityId: "19",
        facilityType: "AUXILIARY",
        details: {
          text: 0,
          capacity: "9",
          facilitiesDescription: "test9",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose:
              "Artifacts (classification in terms of academic/non‑curriculum/Area)",
            fileId: "740c78ea-a952-4b47-9cbd-77b0efd18e35",
            optionId: "19",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/740c78ea-a952-4b47-9cbd-77b0efd18e35",
          },
        ],
      },
      {
        facilityId: "20",
        facilityType: "AUXILIARY",
        details: {
          text: 10,
          capacity: null,
          facilitiesDescription: "test10",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
          available: false,
        },
        supportingDocuments: [
          {
            purpose: "Ladies Common Room",
            fileId: "8f48214a-6b95-4cbe-917f-6ccd45dfdfb3",
            optionId: "20",
            questionId: "3.1",
            previewUrl:
              "/api/media/preview-file/8f48214a-6b95-4cbe-917f-6ccd45dfdfb3",
          },
        ],
      },
    ],
  },
  learningResources: {
    id: "3.2",
    percentageOfExpenditure: 99.65859714463066,
    expenditureOnBooks: {
      year1: 3211.0,
      year2: 3212.0,
      year3: 3210.0,
    },
    totalExpenditureExcludingSalary: {
      year1: 3221.0,
      year2: 3222.0,
      year3: 3223.0,
    },
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "795af4ec-1fa5-4462-ab57-f541f2bf935e",
        optionId: "",
        questionId: "3.2",
        previewUrl:
          "/api/media/preview-file/795af4ec-1fa5-4462-ab57-f541f2bf935e",
      },
    ],
  },
  researchResources: {
    id: "3.3",
    selectedResourceIds: ["0", "6"],
    otherResourceDetails: "Purpose 33",
    supportingDocuments: [
      {
        purpose: "e – journals / consortia membership/subscription",
        fileId: "87da85b1-2cd7-430a-8057-25334a688fef",
        optionId: "0",
        questionId: "3.3",
        previewUrl:
          "/api/media/preview-file/87da85b1-2cd7-430a-8057-25334a688fef",
      },
      {
        purpose: "Any other, please specify",
        fileId: "a440668e-b867-45d0-ace9-32e0cf585105",
        optionId: "6",
        questionId: "3.3",
        previewUrl:
          "/api/media/preview-file/a440668e-b867-45d0-ace9-32e0cf585105",
      },
    ],
  },
  itInfrastructure: {
    id: "3.4",
    studentComputerRatio: 0.003215434083601286,
    totalBandwidthMbps: 341,
    desktopsLaptopsForStudentsCount: 3421,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "4328ce3c-ce94-41f3-87dc-a1717cfcb5ec",
        optionId: "",
        questionId: "3.4",
        previewUrl:
          "/api/media/preview-file/4328ce3c-ce94-41f3-87dc-a1717cfcb5ec",
      },
    ],
  },
  divyangjanFriendlyFacilities: {
    id: "3.5",
    selectedFacilityIds: ["1"],
    supportingDocuments: [
      {
        purpose: "Divyangjan-friendly washrooms",
        fileId: "1759f7fa-0ba6-49f3-8877-55195ccb4258",
        optionId: "1",
        questionId: "3.5",
        previewUrl:
          "/api/media/preview-file/1759f7fa-0ba6-49f3-8877-55195ccb4258",
      },
    ],
  },
  innovationResources: {
    id: "3.6",
    availableResources: ["0", "1"],
    otherResourcesdetails: "PURPOSE 36",
    supportingDocuments: [
      {
        purpose: "Innovation/tinkering labs",
        fileId: "7a1b2fa1-129d-4d70-907a-00489b3104d7",
        optionId: "0",
        questionId: "3.6",
        previewUrl:
          "/api/media/preview-file/7a1b2fa1-129d-4d70-907a-00489b3104d7",
      },
      {
        purpose: "Any other, please specify",
        fileId: "77f9dcdb-5e71-4fb2-9e29-0f62982bb518",
        optionId: "1",
        questionId: "3.6",
        previewUrl:
          "/api/media/preview-file/77f9dcdb-5e71-4fb2-9e29-0f62982bb518",
      },
    ],
  },
};

// Form 4 Response
const form4Response = {
  capitalData: {
    capitalIncome: {
      id: "4.1.1",
      data: {
        year1: 4111.0,
        year2: 4112.0,
        year3: 4113.0,
      },
      supportingDocuments: [
        {
          purpose: "testdocument.pdf",
          fileId: "589f556a-55f3-4c53-aade-9b4a5514a694",
          optionId: "",
          questionId: "4.1.1",
          previewUrl:
            "/api/media/preview-file/589f556a-55f3-4c53-aade-9b4a5514a694",
        },
      ],
    },
    capitalExpenditure: {
      id: "4.1.2",
      data: {
        year1: 4121.0,
        year2: 4122.0,
        year3: 4123.0,
      },
      supportingDocuments: [
        {
          purpose: "testdocument.pdf",
          fileId: "f00a9d23-8374-44c8-a1db-1480f5d8d1ad",
          optionId: "",
          questionId: "4.1.2",
          previewUrl:
            "/api/media/preview-file/f00a9d23-8374-44c8-a1db-1480f5d8d1ad",
        },
      ],
    },
    ratioResult: {
      yearWiseRatios: {
        year1: 1.0024324981756263,
        year2: 1.002431906614786,
        year3: 1.0024313153415998,
      },
      overallRatio: 0.997573993111761,
    },
  },
  revenueData: {
    revenueIncome: {
      id: "4.2.1",
      data: {
        year1: 4211.0,
        year2: 4212.0,
        year3: 4213.0,
      },
      supportingDocuments: [
        {
          purpose: "testdocument.pdf",
          fileId: "652a9cfa-9156-4d14-b248-1faed8ed4cf6",
          optionId: "",
          questionId: "4.2.1",
          previewUrl:
            "/api/media/preview-file/652a9cfa-9156-4d14-b248-1faed8ed4cf6",
        },
      ],
    },
    revenueExpenditure: {
      id: "4.2.2",
      data: {
        year1: 4221.0,
        year2: 4222.0,
        year3: 4223.0,
      },
      supportingDocuments: [
        {
          purpose: "testdocument.pdf",
          fileId: "edb39800-068b-474b-bdf5-e58a1059f24d",
          optionId: "",
          questionId: "4.2.2",
          previewUrl:
            "/api/media/preview-file/edb39800-068b-474b-bdf5-e58a1059f24d",
        },
      ],
    },
    ratioResult: {
      yearWiseRatios: {
        year1: 1.0023747328425552,
        year2: 1.0023741690408356,
        year3: 1.0023736055067647,
      },
      overallRatio: 0.9976314541982737,
    },
  },
  financialSustainabilityControls: {
    id: "4.3",
    selectedSustainabilityIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Funds kept for exigencies",
        fileId: "7c053bb2-0b97-4f68-850c-da60ea0c7f2b",
        optionId: "0",
        questionId: "4.3",
        previewUrl:
          "/api/media/preview-file/7c053bb2-0b97-4f68-850c-da60ea0c7f2b",
      },
      {
        purpose: "Internal audits",
        fileId: "c40a2837-02e5-4e5a-ad62-03cf9a31497c",
        optionId: "1",
        questionId: "4.3",
        previewUrl:
          "/api/media/preview-file/c40a2837-02e5-4e5a-ad62-03cf9a31497c",
      },
    ],
  },
};

// Form 5 Response
const form5Response = {
  pedagogicalApproaches: {
    id: "5.1",
    selectedStrategyIds: ["0", "5"],
    otherStrategyDetails: "Purpose51",
    supportingDocuments: [
      {
        purpose: "Collaborative and Cooperative Learning",
        fileId: "6619c990-8755-48df-97d7-a4e34cc3e66e",
        optionId: "0",
        questionId: "5.1",
        previewUrl:
          "/api/media/preview-file/6619c990-8755-48df-97d7-a4e34cc3e66e",
      },
      {
        purpose: "Any other, please specify",
        fileId: "70a353ac-df63-4431-95d1-8538deb63c44",
        optionId: "5",
        questionId: "5.1",
        previewUrl:
          "/api/media/preview-file/70a353ac-df63-4431-95d1-8538deb63c44",
      },
    ],
  },
  learningManagementSystem: {
    id: "5.2",
    effectiveUses: [
      {
        optionId: "string",
        details: "string",
      },
    ],
    supportingDocuments: [
      {
        purpose: "Sharing teaching materials",
        fileId: "68b931e9-69c7-409e-8f99-ef0079b1c6d8",
        optionId: "0",
        questionId: "5.2",
        previewUrl:
          "/api/media/preview-file/68b931e9-69c7-409e-8f99-ef0079b1c6d8",
      },
      {
        purpose: "Discussion forum and chat rooms",
        fileId: "580184ab-8284-4bbd-b8a0-e9cf2ceb7934",
        optionId: "1",
        questionId: "5.2",
        previewUrl:
          "/api/media/preview-file/580184ab-8284-4bbd-b8a0-e9cf2ceb7934",
      },
    ],
    selectedLMSIds: ["0", "1"],
  },
  industryAcademiaLinkage: {
    id: "5.3",
    selectedCollaborationIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Lectures from Industry experts",
        fileId: "95782628-25c4-4cd5-9056-cd898e5d16fb",
        optionId: "0",
        questionId: "5.3",
        previewUrl:
          "/api/media/preview-file/95782628-25c4-4cd5-9056-cd898e5d16fb",
      },
      {
        purpose:
          "Collaborative workshops/ seminars/conferences/Webinars with industry and other stakeholders",
        fileId: "8092e949-d069-4809-abb2-cd780ede548a",
        optionId: "1",
        questionId: "5.3",
        previewUrl:
          "/api/media/preview-file/8092e949-d069-4809-abb2-cd780ede548a",
      },
    ],
  },
  assessmentComponents: {
    id: "5.4",
    selectedComponentIds: ["0", "5"],
    otherComponentDetails: "Purpose54",
    supportingDocuments: [
      {
        purpose: "Quiz with MCQ",
        fileId: "ca06ea89-e40a-46fb-9be1-337b9ea3048d",
        optionId: "0",
        questionId: "5.4",
        previewUrl:
          "/api/media/preview-file/ca06ea89-e40a-46fb-9be1-337b9ea3048d",
      },
      {
        purpose: "Any other, please specify",
        fileId: "896b1043-9a4f-4494-823d-8d6e2c9f511a",
        optionId: "5",
        questionId: "5.4",
        previewUrl:
          "/api/media/preview-file/896b1043-9a4f-4494-823d-8d6e2c9f511a",
      },
    ],
  },
  learningDiversitySupport: {
    id: "5.5",
    selectedSupportIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Remedial Teaching",
        fileId: "df1caeb9-4e93-4906-83a2-8a48f99ecfba",
        optionId: "0",
        questionId: "5.5",
        previewUrl:
          "/api/media/preview-file/df1caeb9-4e93-4906-83a2-8a48f99ecfba",
      },
      {
        purpose: "Bridge Courses",
        fileId: "b5c35742-498b-4cab-b9ce-9c8e2b922f15",
        optionId: "1",
        questionId: "5.5",
        previewUrl:
          "/api/media/preview-file/b5c35742-498b-4cab-b9ce-9c8e2b922f15",
      },
    ],
  },
  academicGrievanceRedressal: {
    id: "5.6",
    selectedRedressalIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Sharing copies of answer-scripts",
        fileId: "100d866a-3fec-4d12-847a-7b5449912bad",
        optionId: "0",
        questionId: "5.6",
        previewUrl:
          "/api/media/preview-file/100d866a-3fec-4d12-847a-7b5449912bad",
      },
      {
        purpose: "Re-totaling",
        fileId: "1a875005-f3af-44ff-ad5e-a7d402a1963a",
        optionId: "1",
        questionId: "5.6",
        previewUrl:
          "/api/media/preview-file/1a875005-f3af-44ff-ad5e-a7d402a1963a",
      },
    ],
  },
  academicCalendarAdherence: {
    id: "5.7",
    teachingDays: {
      year1: 57111.0,
      year2: 57112.0,
      year3: 57113.0,
    },
    examToResultDays: {
      year1: 57211.0,
      year2: 57212.0,
      year3: 57213.0,
    },
    resultToDegreeDays: {
      year1: 57311.0,
      year2: 57312.0,
      year3: 57313.0,
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "7637178b-a593-4451-9faa-9e94ec74c4fe",
        optionId: "",
        questionId: "5.7",
        previewUrl:
          "/api/media/preview-file/7637178b-a593-4451-9faa-9e94ec74c4fe",
      },
    ],
    averageTeachingDays: 57112.0,
    examToResultAvg: 57212.0,
    resultToDegreeAvg: 57312.0,
  },
  ojtAndInternships: null,
};

// Form 6 Response
const form6Response = {
  domainRelatedEngagements: {
    id: "6.1",
    selectedActivityIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Domain Clubs",
        fileId: "bcc0f08f-080a-496d-8e8a-87098646284f",
        optionId: "0",
        questionId: "6.1",
        previewUrl:
          "/api/media/preview-file/bcc0f08f-080a-496d-8e8a-87098646284f",
      },
      {
        purpose:
          "Hackathons, Workshops, Seminars, any other activities/ festivals conducted by the clubs",
        fileId: "f8b4246f-d136-4fc3-9776-ce2ee8b23433",
        optionId: "1",
        questionId: "6.1",
        previewUrl:
          "/api/media/preview-file/f8b4246f-d136-4fc3-9776-ce2ee8b23433",
      },
    ],
  },
  culturalEngagements: {
    id: "6.2",
    selectedActivityIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Cultural Clubs",
        fileId: "ca3afaa0-35f6-47c6-b8d0-f336d3863e9c",
        optionId: "0",
        questionId: "6.2",
        previewUrl:
          "/api/media/preview-file/ca3afaa0-35f6-47c6-b8d0-f336d3863e9c",
      },
      {
        purpose:
          "Ek Bharat Shreshta Bharat, Cultural activities, any other activities/festivals conducted by the clubs",
        fileId: "866f5d77-1542-469a-8790-b704b1f28027",
        optionId: "1",
        questionId: "6.2",
        previewUrl:
          "/api/media/preview-file/866f5d77-1542-469a-8790-b704b1f28027",
      },
    ],
  },
  mentalWellbeing: {
    id: "6.3",
    selectedActivityIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose: "Yoga",
        fileId: "2865f461-1553-4f4a-b2a7-483350867a55",
        optionId: "0",
        questionId: "6.3",
        previewUrl:
          "/api/media/preview-file/2865f461-1553-4f4a-b2a7-483350867a55",
      },
      {
        purpose: "Counselling",
        fileId: "403731f8-03f3-4bf0-ad9e-f22fc7d6d136",
        optionId: "1",
        questionId: "6.3",
        previewUrl:
          "/api/media/preview-file/403731f8-03f3-4bf0-ad9e-f22fc7d6d136",
      },
    ],
  },
  valueEducation: {
    id: "6.4",
    coursesCount: 641,
    lecturesSeminarsCount: 642,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "4cc6a900-8140-4927-b6fb-75f02afeafd5",
        optionId: "",
        questionId: "6.4",
        previewUrl:
          "/api/media/preview-file/4cc6a900-8140-4927-b6fb-75f02afeafd5",
      },
    ],
  },
  sportsParticipation: {
    id: "6.5",
    percentageOfStudentParticipated: 177673.63636363638,
    participationData: {
      state: {
        year1: 6511.0,
        year2: 6512.0,
        year3: 6513.0,
      },
      regional: {
        year1: 6514.0,
        year2: 6515.0,
        year3: 6516.0,
      },
      national: {
        year1: 6517.0,
        year2: 6518.0,
        year3: 6519.0,
      },
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "52530c94-4ecd-4ea2-8a86-28aca71fdebe",
        optionId: "",
        questionId: "6.5",
        previewUrl:
          "/api/media/preview-file/52530c94-4ecd-4ea2-8a86-28aca71fdebe",
      },
    ],
  },
  communityAndHealth: {
    id: "6.6",
    communityFocus: {
      selectedOptionIds: ["0", "12"],
      otherCommunityDetails: "Purpose661",
      supportingDocuments: [
        {
          purpose: "Improved gender ratio",
          fileId: "a31cc2cc-7d3e-4719-8f87-4e0b4e4e239b",
          optionId: "0",
          questionId: "6.6",
          previewUrl:
            "/api/media/preview-file/a31cc2cc-7d3e-4719-8f87-4e0b4e4e239b",
        },
        {
          purpose: "Any other, please specify",
          fileId: "a999e2e3-c953-49e6-826d-8589d1742e15",
          optionId: "12",
          questionId: "6.6",
          previewUrl:
            "/api/media/preview-file/a999e2e3-c953-49e6-826d-8589d1742e15",
        },
      ],
    },
    healthRelated: {
      healthRelatedOptionIds: ["0", "1"],
      supportingDocuments: [
        {
          purpose: "Medical camps",
          fileId: "7af817a4-7add-4f38-9fb5-4aaad52f3a15",
          optionId: "0",
          questionId: "6.6",
          previewUrl:
            "/api/media/preview-file/7af817a4-7add-4f38-9fb5-4aaad52f3a15",
        },
        {
          purpose: "Blood donation camps",
          fileId: "9237ce03-ca9a-47fb-b233-c1bcc7fd099f",
          optionId: "1",
          questionId: "6.6",
          previewUrl:
            "/api/media/preview-file/9237ce03-ca9a-47fb-b233-c1bcc7fd099f",
        },
      ],
    },
    villageAdopted: {
      supportingDocuments: [
        {
          purpose: "Adoption of villages (such as UBA",
          fileId: "c38137af-9984-45a1-a1cd-ab4b7ab7fd23",
          optionId: "0",
          questionId: "6.6",
          previewUrl:
            "/api/media/preview-file/c38137af-9984-45a1-a1cd-ab4b7ab7fd23",
        },
      ],
      adopted: false,
      isAdopted: false,
    },
  },
};

// Form 7 Response
const form7Response = {
  institutionalDevelopmentPlan: {
    id: "7.1",
    selectedPlanFeatureIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose:
          "Stakeholder’s involvement in the formulation of IDP/strategic plan",
        fileId: "a28d8b1d-a232-4d4f-bc61-b63dce55634f",
        optionId: "0",
        questionId: "7.1",
        previewUrl:
          "/api/media/preview-file/a28d8b1d-a232-4d4f-bc61-b63dce55634f",
      },
      {
        purpose:
          "Displaying vision and mission and quality policy in various strategic locations, on the website, brochures, and advertisements",
        fileId: "e19067a6-0ed4-45d4-a0f8-9dc913448268",
        optionId: "1",
        questionId: "7.1",
        previewUrl:
          "/api/media/preview-file/e19067a6-0ed4-45d4-a0f8-9dc913448268",
      },
    ],
  },
  effectiveLeadership: {
    id: "7.2",
    leadershipPractices: {
      selectedPracticeIds: ["0", "1"],
    },
    autonomousCollegesData: {
      autonomousCount: 7221,
      totalAffiliatedCount: 7222,
      autonomousPercentage: 99.98615342010524,
    },
    supportingDocuments: [
      {
        purpose: "Adequate representation of stakeholders in decision-making",
        fileId: "240d118d-6963-4d6b-9e47-5bd3ee036005",
        optionId: "0",
        questionId: "7.2",
        previewUrl:
          "/api/media/preview-file/240d118d-6963-4d6b-9e47-5bd3ee036005",
      },
      {
        purpose: "Delegation of administrative powers",
        fileId: "2b8fae0b-46c6-4b79-b580-fe694ad906f1",
        optionId: "1",
        questionId: "7.2",
        previewUrl:
          "/api/media/preview-file/2b8fae0b-46c6-4b79-b580-fe694ad906f1",
      },
    ],
  },
  qualityAssuranceSystem: {
    id: "7.3",
    selectedFacetIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose:
          "IQAS/IQAC/CIQA is aligned with IDP/Strategic Plan and involves all relevant stakeholders",
        fileId: "f13c92c2-aa6f-427c-835d-78d4715453d8",
        optionId: "0",
        questionId: "7.3",
        previewUrl:
          "/api/media/preview-file/f13c92c2-aa6f-427c-835d-78d4715453d8",
      },
      {
        purpose:
          "IQAC/IQAS/CIQA intertwines its activities with various committees of the institution",
        fileId: "f15bb9b0-bfb9-4ef1-89d2-87d47e0d5a4e",
        optionId: "1",
        questionId: "7.3",
        previewUrl:
          "/api/media/preview-file/f15bb9b0-bfb9-4ef1-89d2-87d47e0d5a4e",
      },
    ],
  },
  statutoryCompliance: {
    id: "7.4",
    selectedDisclosureIds: ["1", "0"],
    supportingDocuments: [
      {
        purpose:
          "Details of the members of different statutory committees and their functions",
        fileId: "63cc4405-dae1-4a83-9702-3844270a2d84",
        optionId: "1",
        questionId: "7.4",
        previewUrl:
          "/api/media/preview-file/63cc4405-dae1-4a83-9702-3844270a2d84",
      },
      {
        purpose:
          "Statutes, Regulations and Ordinances are framed as per the Acts and statutory guidelines",
        fileId: "27f678e1-fb0a-43bd-9ab8-f8166f6be9eb",
        optionId: "0",
        questionId: "7.4",
        previewUrl:
          "/api/media/preview-file/27f678e1-fb0a-43bd-9ab8-f8166f6be9eb",
      },
    ],
  },
  employeeWelfare: {
    id: "7.5",
    selectedWelfareIds: ["0", "8"],
    otherWelfareDetails: "Purpose75",
    supportingDocuments: [
      {
        purpose:
          "Subsidized interest/interest free loans for student and employee welfare",
        fileId: "481a802c-2da5-4436-99c1-57121458bad9",
        optionId: "0",
        questionId: "7.5",
        previewUrl:
          "/api/media/preview-file/481a802c-2da5-4436-99c1-57121458bad9",
      },
      {
        purpose: "Any other, please specify",
        fileId: "d7985418-2838-4bd7-8efd-55f714e4c311",
        optionId: "8",
        questionId: "7.5",
        previewUrl:
          "/api/media/preview-file/d7985418-2838-4bd7-8efd-55f714e4c311",
      },
    ],
  },
  effortsForEmployability: {
    id: "7.6",
    selectedEmployabilityIds: ["0", "1", "7"],
    otherEmployabilityDetails: "Purpose76",
    supportingDocuments: [
      {
        purpose: "Aptitude development",
        fileId: "39a0bf13-6f1a-4514-9dab-bd39bd2ce013",
        optionId: "0",
        questionId: "7.6",
        previewUrl:
          "/api/media/preview-file/39a0bf13-6f1a-4514-9dab-bd39bd2ce013",
      },
      {
        purpose: "Communication development",
        fileId: "37225890-ce11-4bfe-8ed1-66cfd856513a",
        optionId: "1",
        questionId: "7.6",
        previewUrl:
          "/api/media/preview-file/37225890-ce11-4bfe-8ed1-66cfd856513a",
      },
      {
        purpose: "Any other, please specify",
        fileId: "74172ee1-a774-4bf4-b9fb-58adee60beba",
        optionId: "7",
        questionId: "7.6",
        previewUrl:
          "/api/media/preview-file/74172ee1-a774-4bf4-b9fb-58adee60beba",
      },
    ],
  },
  grievanceHandling: {
    id: "7.7",
    selectedRedressalCellIds: ["0", "6"],
    otherCellDetails: "Purpose77",
    supportingDocuments: [
      {
        purpose: "Complaints committee",
        fileId: "be575dd8-0c43-466c-bf3c-4fea195f673b",
        optionId: "0",
        questionId: "7.7",
        previewUrl:
          "/api/media/preview-file/be575dd8-0c43-466c-bf3c-4fea195f673b",
      },
      {
        purpose: "Any other, please specify",
        fileId: "07278d8f-f846-4d2c-8690-14fbcd1ea3fc",
        optionId: "6",
        questionId: "7.7",
        previewUrl:
          "/api/media/preview-file/07278d8f-f846-4d2c-8690-14fbcd1ea3fc",
      },
    ],
  },
  collaborations: {
    id: "7.9",
    collaborationItems: [
      {
        collaborationId: "a",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-0",
            fileId: "dba368e4-d4e3-41aa-9997-3da95ecbf6cc",
            optionId: "a",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/dba368e4-d4e3-41aa-9997-3da95ecbf6cc",
          },
        ],
        national: true,
        international: false,
      },
      {
        collaborationId: "b",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-1",
            fileId: "641b095a-3d68-4156-a61b-d1cb3b8e32db",
            optionId: "b",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/641b095a-3d68-4156-a61b-d1cb3b8e32db",
          },
        ],
        national: false,
        international: true,
      },
      {
        collaborationId: "c",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-2",
            fileId: "3aa9a8eb-27d2-47c3-a80a-19e03d92e715",
            optionId: "c",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/3aa9a8eb-27d2-47c3-a80a-19e03d92e715",
          },
        ],
        national: true,
        international: false,
      },
      {
        collaborationId: "d",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-3",
            fileId: "604ca033-eafa-40bf-accc-aca9c7b1e386",
            optionId: "d",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/604ca033-eafa-40bf-accc-aca9c7b1e386",
          },
        ],
        national: false,
        international: true,
      },
      {
        collaborationId: "e",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-4",
            fileId: "8c010772-0ccb-4817-bb74-417cc8f68681",
            optionId: "e",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/8c010772-0ccb-4817-bb74-417cc8f68681",
          },
        ],
        national: true,
        international: false,
      },
      {
        collaborationId: "f",
        supportingDocuments: [
          {
            purpose: "supporting document undefined-5",
            fileId: "a933acfe-7b2b-49a0-b01c-bc1ebb79cfdc",
            optionId: "f",
            questionId: "7.9",
            previewUrl:
              "/api/media/preview-file/a933acfe-7b2b-49a0-b01c-bc1ebb79cfdc",
          },
        ],
        national: false,
        international: true,
      },
    ],
  },
  facultyRetention: {
    id: "7.10",
    retentionPercentage: 104.65362369445671,
  },
  egovernance: {
    id: "7.8",
    selectedEgovIds: ["0", "8"],
    otherEgovDetails: "Purpose78",
    supportingDocuments: [
      {
        purpose: "NAD implementation",
        fileId: "418000ee-a74d-4819-ba59-bfed38e912fd",
        optionId: "0",
        questionId: "7.8",
        previewUrl:
          "/api/media/preview-file/418000ee-a74d-4819-ba59-bfed38e912fd",
      },
      {
        purpose: "Any other, please specify",
        fileId: "e46b4332-3f4e-4ddf-85b1-4a5c423d7095",
        optionId: "8",
        questionId: "7.8",
        previewUrl:
          "/api/media/preview-file/e46b4332-3f4e-4ddf-85b1-4a5c423d7095",
      },
    ],
  },
};

// Form 8 Response
const form8Response = {
  studentEnrollment: {
    id: "8.1",
    studentsAdmitted: {
      year1: 8111.0,
      year2: 8112.0,
      year3: 8113.0,
    },
    sanctionedSeats: {
      year1: 8121.0,
      year2: 8122.0,
      year3: 8123.0,
    },
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "721cb47a-53e9-4519-bb7c-48ab280d57c3",
        optionId: "",
        questionId: "8.1",
        previewUrl:
          "/api/media/preview-file/721cb47a-53e9-4519-bb7c-48ab280d57c3",
      },
    ],
    studentsEnrollmentPercentage: 99.87687761635065,
  },
  graduateProgression: {
    id: "8.2",
    progressionData: {
      year1: {
        higherEducation: 8511,
        placed: 8512,
        entrepreneur: 8513,
      },
      year2: {
        higherEducation: 8514,
        placed: 8515,
        entrepreneur: 8516,
      },
      year3: {
        higherEducation: 8517,
        placed: 8518,
        entrepreneur: 8519,
      },
    },
    studentsGraduated: {
      year1: 8221.0,
      year2: 8222.0,
      year3: 8223.0,
    },
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "892d1c83-4f1b-4195-a2d0-5de283923a93",
        optionId: "",
        questionId: "8.2",
        previewUrl:
          "/api/media/preview-file/892d1c83-4f1b-4195-a2d0-5de283923a93",
      },
    ],
    graduateProgressionPercentage: 310.69082948187787,
  },
  awardsAndRecognitions: {
    id: "8.3",
    academicAwardsCount: "831",
    curricularAndSportsAwardsCount: "832",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "64e59ac2-829c-47c3-822a-69130538bb75",
        optionId: "",
        questionId: "8.3",
        previewUrl:
          "/api/media/preview-file/64e59ac2-829c-47c3-822a-69130538bb75",
      },
    ],
  },
  learningExperienceSurvey: {
    id: "8.4",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "c38ee080-7463-4ab0-85d2-379cd9a40612",
        optionId: null,
        questionId: "8.4",
        previewUrl:
          "/api/media/preview-file/c38ee080-7463-4ab0-85d2-379cd9a40612",
      },
    ],
  },
};

// Form 9 Response
const form9Response = {
  externalResearchGrants: {
    id: "9.1",
    projectsCount: {
      year1: 9111.0,
      year2: 9112.0,
      year3: 9113.0,
    },
    grantsReceived: {
      year1: 9121.0,
      year2: 9122.0,
      year3: 9123.0,
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "d8c18ca3-590b-4823-9700-4a3ec881a13f",
        optionId: "",
        questionId: "9.1",
        previewUrl:
          "/api/media/preview-file/d8c18ca3-590b-4823-9700-4a3ec881a13f",
      },
    ],
  },
  researchPublications: {
    id: "9.2",
    journalAndProceedingsCount: "9211",
    bookAndChapterCount: "9221",
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "cf7765a3-c569-4648-85de-3c66577e394f",
        optionId: "",
        questionId: "9.2",
        previewUrl:
          "/api/media/preview-file/cf7765a3-c569-4648-85de-3c66577e394f",
      },
    ],
  },
  researchQuality: {
    id: "9.3",
    highIndex: "931",
    citationIndex: "932",
  },
  phdsAwarded: {
    id: "9.4",
    phdsAwardedCount: "941",
    recognizedGuidesCount: "942",
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "a35839df-a769-43d8-b30c-c3dffa4a3b61",
        optionId: "",
        questionId: "9.4",
        previewUrl:
          "/api/media/preview-file/a35839df-a769-43d8-b30c-c3dffa4a3b61",
      },
    ],
  },
  researchFellowships: {
    id: "9.5",
    jrfSrfCount: "951",
    phdScholarsCount: "952",
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "7484ef66-bb5b-4556-a01a-58a3ba3c00d5",
        optionId: "",
        questionId: "9.5",
        previewUrl:
          "/api/media/preview-file/7484ef66-bb5b-4556-a01a-58a3ba3c00d5",
      },
    ],
  },
  intellectualProperty: {
    id: "9.6",
    iprGranted: {
      year1: 9611.0,
      year2: 9612.0,
      year3: 9613.0,
    },
    iprPublished: {
      year1: 9614.0,
      year2: 9615.0,
      year3: 9616.0,
    },
    oerContributed: {
      year1: 9621.0,
      year2: 9622.0,
      year3: 9623.0,
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "9d023f32-d27d-433f-bda2-1832be37b81c",
        optionId: "",
        questionId: "9.6",
        previewUrl:
          "/api/media/preview-file/9d023f32-d27d-433f-bda2-1832be37b81c",
      },
    ],
  },
  consultancyAndTraining: {
    id: "9.7",
    consultancy: {
      projectsCount: {
        year1: 97111.0,
        year2: 97112.0,
        year3: 97113.0,
      },
      revenueGenerated: {
        year1: 97121.0,
        year2: 97122.0,
        year3: 97123.0,
      },
    },
    training: {
      programsCount: {
        year1: 97211.0,
        year2: 97212.0,
        year3: 97213.0,
      },
      revenueGenerated: {
        year1: 97221.0,
        year2: 97222.0,
        year3: 97223.0,
      },
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "acd344af-b36d-4239-8281-92cbba56bd7a",
        optionId: "",
        questionId: "9.7",
        previewUrl:
          "/api/media/preview-file/acd344af-b36d-4239-8281-92cbba56bd7a",
      },
    ],
  },
};

// Form 10 Response
const form10Response = {
  communityActivities: {
    id: "10.1",
    nssNccActivities: {
      activitiesConducted: {
        year1: 101111.0,
        year2: 101112.0,
        year3: 101113.0,
      },
      studentsParticipated: {
        year1: 101121.0,
        year2: 101122.0,
        year3: 101123.0,
      },
    },
    collaborationActivities: {
      totalCommunityActivities: {
        year1: 101211.0,
        year2: 101212.0,
        year3: 101213.0,
      },
      collaborationActivitiesConducted: {
        year1: 101221.0,
        year2: 101222.0,
        year3: 101223.0,
      },
    },
    supportingDocuments: [
      {
        purpose: "studentFile.xls",
        fileId: "e1f59f57-031f-45a9-82a1-01eed73ec31c",
        optionId: "",
        questionId: "10.1",
        previewUrl:
          "/api/media/preview-file/e1f59f57-031f-45a9-82a1-01eed73ec31c",
      },
    ],
  },
  waterAndWasteManagement: {
    id: "10.2",
    selectedMeasureIds: ["0", "1"],
    supportingDocuments: [
      {
        purpose:
          "Rainwater Harvesting structures like Bore well recharge, Open well Recharge, Check dams, percolation and the like",
        fileId: "9b4c7d27-fb40-4346-b177-9b231f22daad",
        optionId: "0",
        questionId: "10.2",
        previewUrl:
          "/api/media/preview-file/9b4c7d27-fb40-4346-b177-9b231f22daad",
      },
      {
        purpose: "Waste water recycling and management",
        fileId: "cc5172a2-39d1-4c5f-9b74-15465c175db4",
        optionId: "1",
        questionId: "10.2",
        previewUrl:
          "/api/media/preview-file/cc5172a2-39d1-4c5f-9b74-15465c175db4",
      },
    ],
  },
  netZeroProgression: {
    id: "10.3",
    selectedProgressionIds: [],
    otherMeasureDetails: "Purpose103",
    supportingDocuments: [
      {
        purpose: "Solar energy",
        fileId: "a5e2aa40-5e14-44cf-9ac7-bfcf284f26a3",
        optionId: "0",
        questionId: "10.3",
        previewUrl:
          "/api/media/preview-file/a5e2aa40-5e14-44cf-9ac7-bfcf284f26a3",
      },
      {
        purpose: "Any other, please specify",
        fileId: "c38afde1-2885-42be-8e27-552e6a89dd34",
        optionId: "5",
        questionId: "10.3",
        previewUrl:
          "/api/media/preview-file/c38afde1-2885-42be-8e27-552e6a89dd34",
      },
    ],
  },
  greenAudits: {
    id: "10.4",
    selectedMonitoringIds: ["0", "3"],
    supportingDocuments: [
      {
        purpose: "Green Audit",
        fileId: "ce7cc7b9-3226-413b-b8d5-98c469c93fb8",
        optionId: "0",
        questionId: "10.4",
        previewUrl:
          "/api/media/preview-file/ce7cc7b9-3226-413b-b8d5-98c469c93fb8",
      },
      {
        purpose: "Use of electric vehicles",
        fileId: "d083d36c-c86a-447f-bd37-e2ebcfba082d",
        optionId: "3",
        questionId: "10.4",
        previewUrl:
          "/api/media/preview-file/d083d36c-c86a-447f-bd37-e2ebcfba082d",
      },
    ],
  },
};

//  Form 11 Response - Institutional
const form11Response = {
  id: "11.1",
  reportAttributeType: "institutional",
  entryA: {
    attributeType: "institutional",
    title: "IUPA-1",
    briefNote: "IUPA-2",
    contextOrLimitations: "IUPA-3",
    conceptualization: "IUPA-4",
    implementationPeriodFrom: "2025-07-01",
    implementationPeriodTo: "2025-07-24",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "ea76a9a5-fbd4-4bb1-b354-da984bf62776",
        optionId: "",
        questionId: "entryA",
        previewUrl:
          "/api/media/preview-file/ea76a9a5-fbd4-4bb1-b354-da984bf62776",
      },
    ],
  },
  entryB: {
    stakeholderOrSituatedness: "IUPB-1",
    areasToImproveOrStakeholders: "IUPB-2",
    stepsTaken: "IUPB-3",
    resources: "IUPB-4",
    communication: "IUPB-5",
    collaboration: "IUPB-6",
    challenges: "IUPB-7",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "beed7860-aa04-4ccc-a661-c7c0c51bd51d",
        optionId: "",
        questionId: "entryB",
        previewUrl:
          "/api/media/preview-file/beed7860-aa04-4ccc-a661-c7c0c51bd51d",
      },
    ],
  },
  entryC: {
    successStoriesOrImprovements: "IUPC-1",
    plan: "IUPC-2",
    impactOrInterventions: "IUPC-3",
    commentOrConcerns: "IUPC-4",
    details: "IUPC-5",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "053324b3-ce01-4bcf-a18f-41ada97e1304",
        optionId: "",
        questionId: "entryC",
        previewUrl:
          "/api/media/preview-file/053324b3-ce01-4bcf-a18f-41ada97e1304",
      },
    ],
  },
};

//  Form 11 Response - Situatedness
const form11SResponse = {
  id: "11.1",
  reportAttributeType: "situatedness",
  entryA: {
    attributeType: "situatedness",
    title: "PSA1",
    briefNote: "PSA2",
    contextOrLimitations: "PSA3",
    conceptualization: "",
    implementationPeriod: "",
    supportingDocuments: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryA",
      },
    ],
  },
  entryB: {
    stakeholderOrSituatedness: "PSB1",
    areasToImproveOrStakeholders: "PSB2",
    stepsTaken: "PSB3",
    resources: "PSB4",
    communication: "PSB5",
    collaboration: "PSB6",
    challenges: "",
    supportingDocuments: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryB",
      },
    ],
  },
  entryC: {
    successStoriesOrImprovements: "PSC1",
    plan: "PSC2",
    impactOrInterventions: "PSC3",
    commentOrConcerns: "PSC4",
    details: "PSC5",
    supportingDocuments: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryC",
      },
    ],
  },
};

// 4. Student Survey Details
const studentDetailsFromResponse = {
  studentData: [
    {
      purpose: "STUDENT_SURVEY",
      fileId: "6b42cf4a-d5d7-40a1-8dda-9a477e55774c",
      optionId: "0",
      questionId: "0",
      previewUrl:
        "/api/media/preview-file/6b42cf4a-d5d7-40a1-8dda-9a477e55774c",
    },
  ],
  alumniData: [
    {
      purpose: "ALUMNI_SURVEY",
      fileId: "c21b87df-e6c6-46fb-ae59-f1ad7e23a82c",
      optionId: "1",
      questionId: "1",
      previewUrl:
        "/api/media/preview-file/c21b87df-e6c6-46fb-ae59-f1ad7e23a82c",
    },
  ],
  id: 1,
};
