// Form 1 Payloads
const form1Payload = {
  outcomeBasedCurriculum: {
    id: "1.1",
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "4d122ec4-16e8-490f-981c-0223fd9daec7",
        questionId: "1.1",
        previewUrl:
          "/api/media/preview-file/4d122ec4-16e8-490f-981c-0223fd9daec7",
      },
    ],
    obeAligned: "true",
    isObeAligned: "true",
  },
  stakeholderParticipation: {
    id: "1.2",
    stakeholderDocuments: [
      {
        purpose: "Students",
        fileId: "36f59ced-99ec-422a-8811-4bb4c00cb30d",
        previewUrl:
          "/api/media/preview-file/36f59ced-99ec-422a-8811-4bb4c00cb30d",
        uploaded: true,
        questionId: "1.2",
        optionId: 0,
      },
      {
        purpose: "Teachers",
        fileId: "7067a663-e822-4147-b3cd-806c953cb635",
        previewUrl:
          "/api/media/preview-file/7067a663-e822-4147-b3cd-806c953cb635",
        uploaded: true,
        questionId: "1.2",
        optionId: 1,
      },
    ],
  },
  curriculumFlexibility: {
    id: "1.3",
    flexibilityOptions: [
      {
        optionId: ["0", "1"],
        documents: [
          {
            purpose: "Choice Based Credit System (CBCS)",
            fileId: "b20827d5-f5e4-4049-836a-262c18888d66",
            previewUrl:
              "/api/media/preview-file/b20827d5-f5e4-4049-836a-262c18888d66",
            uploaded: true,
            questionId: "1.3",
            optionId: 0,
          },
          {
            purpose: "Multiple Entry and Multiple Exit (MEME)",
            fileId: "1aa1b512-4ea9-443d-b404-54b028c9bc17",
            previewUrl:
              "/api/media/preview-file/1aa1b512-4ea9-443d-b404-54b028c9bc17",
            uploaded: true,
            questionId: "1.3",
            optionId: 1,
          },
        ],
      },
    ],
  },
  practicalAndIndustryFocus: {
    id: "1.4",
    skillBasedCoursesCount: 12,
    programsWithProjectsCount: 13,
    totalProgramsCount: 14,
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "29e29897-50df-4e9a-93fc-24a8f1ec3e47",
        questionId: "1.4",
        previewUrl:
          "/api/media/preview-file/29e29897-50df-4e9a-93fc-24a8f1ec3e47",
      },
      {
        purpose: "testdocument.pdf",
        fileId: "272262b0-eaee-432e-a48f-62f16e2cb8bc",
        questionId: "1.4.2.2",
        previewUrl:
          "/api/media/preview-file/272262b0-eaee-432e-a48f-62f16e2cb8bc",
      },
    ],
  },
  skillOrientation: {
    id: "1.5",
    frameworkDocuments: [
      {
        optionId: ["0", "1"],
        documents: [
          {
            purpose: "NSQF only",
            fileId: "3cdb3320-f8ef-4d4b-b2bd-0ef3431d8d2f",
            previewUrl:
              "/api/media/preview-file/3cdb3320-f8ef-4d4b-b2bd-0ef3431d8d2f",
            uploaded: true,
            questionId: "1.5",
            optionId: 0,
          },
          {
            purpose: "NHEQF only",
            fileId: "88ca0111-24d7-4784-b342-0250dd765823",
            previewUrl:
              "/api/media/preview-file/88ca0111-24d7-4784-b342-0250dd765823",
            uploaded: true,
            questionId: "1.5",
            optionId: 1,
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
            fileId: "18619d87-47aa-4134-8ec2-a2364577cc78",
            previewUrl:
              "/api/media/preview-file/18619d87-47aa-4134-8ec2-a2364577cc78",
            uploaded: true,
            questionId: "1.6",
            optionId: 0,
          },
          {
            purpose: "Workshops/seminars on IKS",
            fileId: "f094e8a6-a04a-4548-8255-ff1c4ccb4c23",
            previewUrl:
              "/api/media/preview-file/f094e8a6-a04a-4548-8255-ff1c4ccb4c23",
            uploaded: true,
            questionId: "1.6",
            optionId: 1,
          },
        ],
      },
    ],
  },
  onlineAndBlendedLearning: {
    id: "1.7",
    onlineCoursesCount: 15,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "",
        questionId: "1.7",
      },
      {
        purpose: "",
        fileId: "",
        questionId: "1.7.1",
      },
    ],
  },
  curriculumRevision: {
    id: "1.8",
    revisedCoursesCount: 16,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "8788c3fa-72d9-4443-ab4c-3ce65b6028e4",
        questionId: "1.8",
      },
      {
        purpose: "",
        fileId: "f227c642-665b-4d9d-86ca-b09ac47caf0f",
        questionId: "1.8.1",
      },
    ],
  },
};

// Form 2 Payloads
const form2Payload = {
  facultyQualityDoctoralDto: {
    id: "2.2.1.1",
    teachersWithDoctoralOrEquivalentCount: 12,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "5e07d537-bd8d-4675-add6-5b7b324306a0",
        questionId: "",
      },
      {
        purpose: "",
        fileId: "55b25827-9152-4729-9b3b-40ae033f7dae",
      },
    ],
  },
  facultyQualityExperienceDto: {
    id: "2.2.2.1",
    totalFacultyTeachingExperienceYears: 13,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "b5f54b3b-45c6-4d62-83ae-6869f5a40f90",
        questionId: "",
      },
      {
        purpose: "",
        fileId: "fdf63ff2-9991-4d8d-92cc-85df0231599e",
      },
    ],
  },
  facultyDevelopmentDto: {
    id: "2.3.1.1",
    teachersInDevelopmentProgramsCount: 14,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "eeb6abdd-ee6a-4710-8a85-953af9741a4d",
        questionId: "",
      },
      {
        purpose: "",
        fileId: "4ffb7029-44d9-46cb-b644-a3a2c89e468d",
      },
    ],
  },
  facultyDevelopmentTrainingDto: {
    id: "2.3.2.1",
    facultySponsoredForTrainingCount: 15,
    supportingDocuments: [
      {
        purpose: "",
        fileId: "50387320-0bfb-4b82-8cf5-7d874f25e09f",
        questionId: "",
      },
      {
        purpose: "",
        fileId: "e3652d5f-5e8a-4f11-8c04-c928f27378e7",
      },
    ],
  },
};

// Form 3 Payloads
const form3Paylod = {
  physicalInfrastructure: {
    id: "3.1",
    facilities: [
      {
        facilityId: 1,
        facilityType: "ESSENTIAL",
        details: {
          text: "11",
          capacity: null,
          facilitiesDescription: "12",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Teaching Laboratories",
            fileId: "4d01e7b4-32f5-4a56-aa6f-a7b8357d8c78",
            document: {},
            optionId: 1,
            previewUrl:
              "/api/media/preview-file/4d01e7b4-32f5-4a56-aa6f-a7b8357d8c78",
          },
        ],
      },
      {
        facilityId: 2,
        facilityType: "ESSENTIAL",
        details: {
          text: "12",
          capacity: null,
          facilitiesDescription: "12",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Research labs",
            fileId: "439a4974-ba26-4383-be48-9bb42d34fdc9",
            document: {},
            optionId: 2,
            previewUrl:
              "/api/media/preview-file/439a4974-ba26-4383-be48-9bb42d34fdc9",
          },
        ],
      },
      {
        facilityId: 3,
        facilityType: "ESSENTIAL",
        details: {
          text: "13",
          capacity: null,
          facilitiesDescription: "13",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Smart classrooms",
            fileId: "46daaaa5-214f-4917-ad61-3006b02a7ee9",
            document: {},
            optionId: 3,
            previewUrl:
              "/api/media/preview-file/46daaaa5-214f-4917-ad61-3006b02a7ee9",
          },
        ],
      },
      {
        facilityId: 4,
        facilityType: "ESSENTIAL",
        details: {
          text: null,
          capacity: "14",
          facilitiesDescription: "14",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Hostel",
            fileId: "40d06cba-2d83-4cec-96a0-c77f4627e7f1",
            document: {},
            optionId: 4,
            previewUrl:
              "/api/media/preview-file/40d06cba-2d83-4cec-96a0-c77f4627e7f1",
          },
        ],
      },
      {
        facilityId: 5,
        facilityType: "ESSENTIAL",
        details: {
          text: null,
          capacity: "15",
          facilitiesDescription: "15",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Canteen",
            fileId: "d6594093-5cb6-4351-ad02-97a1c7930cb2",
            document: {},
            optionId: 5,
            previewUrl:
              "/api/media/preview-file/d6594093-5cb6-4351-ad02-97a1c7930cb2",
          },
        ],
      },
      {
        facilityId: 6,
        facilityType: "ESSENTIAL",
        details: {
          text: "16",
          capacity: null,
          facilitiesDescription: "16",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Sports facilities",
            fileId: "fdfcc4f2-caf2-4e71-a5f9-ecf712294417",
            document: {},
            optionId: 6,
            previewUrl:
              "/api/media/preview-file/fdfcc4f2-caf2-4e71-a5f9-ecf712294417",
          },
        ],
      },
      {
        facilityId: 7,
        facilityType: "ESSENTIAL",
        details: {
          text: "17",
          capacity: null,
          facilitiesDescription: "17",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Playgrounds",
            fileId: "44d563ba-df3c-432c-b86a-09d141bea3e5",
            document: {},
            optionId: 7,
            previewUrl:
              "/api/media/preview-file/44d563ba-df3c-432c-b86a-09d141bea3e5",
          },
        ],
      },
      {
        facilityId: 8,
        facilityType: "ESSENTIAL",
        details: {
          text: "18",
          capacity: null,
          facilitiesDescription: "18",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Separate, clean washrooms for girls & boys",
            fileId: "70c9d337-1c0c-473a-954b-d032128c5982",
            document: {},
            optionId: 8,
            previewUrl:
              "/api/media/preview-file/70c9d337-1c0c-473a-954b-d032128c5982",
          },
        ],
      },
      {
        facilityId: 9,
        facilityType: "ESSENTIAL",
        details: {
          text: "",
          capacity: "",
          facilitiesDescription: "",
        },
        booleanValue: {
          isAvailable: true,
          details: "19",
        },
        supportingDocuments: [
          {
            purpose: "Potable drinking water facilities",
            fileId: "7f28dc0f-7b18-4f89-ba8a-a7a56c8cf23c",
            document: {},
            optionId: 9,
            previewUrl:
              "/api/media/preview-file/7f28dc0f-7b18-4f89-ba8a-a7a56c8cf23c",
          },
        ],
      },
      {
        facilityId: 10,
        facilityType: "ESSENTIAL",
        details: {
          text: "10",
          capacity: null,
          facilitiesDescription: "10",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Ladies Common Room",
            fileId: "358c728b-4a38-40b3-9222-892c9537e0b9",
            document: {},
            optionId: 10,
            previewUrl:
              "/api/media/preview-file/358c728b-4a38-40b3-9222-892c9537e0b9",
          },
        ],
      },
      {
        facilityId: 1,
        facilityType: "AUXILIARY",
        details: {
          text: "21",
          capacity: null,
          facilitiesDescription: "21",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Language lab",
            fileId: "5bd9f768-77fc-464b-b841-4cc46c1253ac",
            document: {},
            optionId: 1,
          },
        ],
      },
      {
        facilityId: 2,
        facilityType: "AUXILIARY",
        details: {
          text: "22",
          capacity: null,
          facilitiesDescription: "22",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Auditoriums",
            fileId: "f5978e22-a5b1-4a79-8d70-d1d11d93725d",
            document: {},
            optionId: 2,
          },
        ],
      },
      {
        facilityId: 3,
        facilityType: "AUXILIARY",
        details: {
          text: "23",
          capacity: null,
          facilitiesDescription: "23",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Gymnasium",
            fileId: "f52cc76d-2923-45bd-8d61-82522ec0e2ea",
            document: {},
            optionId: 3,
          },
        ],
      },
      {
        facilityId: 4,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "24",
          facilitiesDescription: "24",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Seminar halls",
            fileId: "76df0961-f48b-41c9-b247-5eee722500b6",
            document: {},
            optionId: 4,
          },
        ],
      },
      {
        facilityId: 5,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "25",
          facilitiesDescription: "25",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Health and wellness center",
            fileId: "32d0bab9-c285-4d16-9c2d-193e43e05714",
            document: {},
            optionId: 5,
          },
        ],
      },
      {
        facilityId: 6,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "26",
          facilitiesDescription: "26",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Guest House",
            fileId: "b510074b-4f07-48ec-b8f6-f9c870e69775",
            document: {},
            optionId: 6,
          },
        ],
      },
      {
        facilityId: 7,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "27",
          facilitiesDescription: "27",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Transportation facilities",
            fileId: "ffd77741-0070-43d0-8383-e92bda264dab",
            document: {},
            optionId: 7,
          },
        ],
      },
      {
        facilityId: 8,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "28",
          facilitiesDescription: "28",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Museum",
            fileId: "0bb55985-0183-474c-9bd5-a65778dd60f9",
            document: {},
            optionId: 8,
          },
        ],
      },
      {
        facilityId: 9,
        facilityType: "AUXILIARY",
        details: {
          text: null,
          capacity: "29",
          facilitiesDescription: "29",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose:
              "Artifacts (classification in terms of academic/non‑curriculum/Area)",
            fileId: "334cea09-9c41-41eb-8ee6-577ff672ce5d",
            document: {},
            optionId: 9,
          },
        ],
      },
      {
        facilityId: 10,
        facilityType: "AUXILIARY",
        details: {
          text: "210",
          capacity: null,
          facilitiesDescription: "210",
        },
        booleanValue: {
          isAvailable: false,
          details: "",
        },
        supportingDocuments: [
          {
            purpose: "Ladies Common Room",
            fileId: "fa3ca7e6-3e34-4a69-9458-5e1e59d31983",
            document: {},
            optionId: 10,
            previewUrl:
              "/api/media/preview-file/fa3ca7e6-3e34-4a69-9458-5e1e59d31983",
          },
        ],
      },
    ],
  },
  learningResources: {
    id: "3.2",
    expenditureOnBooks: {
      year1: 31,
      year2: 32,
      year3: 33,
    },
    totalExpenditureExcludingSalary: {
      year1: 31,
      year2: 32,
      year3: 33,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "a71d3597-90e7-4ef5-b5dd-849717e40c13",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/a71d3597-90e7-4ef5-b5dd-849717e40c13",
      },
    ],
  },
  researchResources: {
    id: "3.3",
    selectedResourceIds: [0, 1],
    otherResourceDetails: "string",
    supportingDocuments: [
      {
        purpose: "e – journals / consortia membership/subscription",
        fileId: "ff3b9233-854b-43b8-8f75-0e104c67ef9f",
        previewUrl:
          "/api/media/preview-file/ff3b9233-854b-43b8-8f75-0e104c67ef9f",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Membership/subscription of e – Shodh Sindhu",
        fileId: "4dcd7ab8-4189-4ea5-be66-e0a8e56d8f75",
        previewUrl:
          "/api/media/preview-file/4dcd7ab8-4189-4ea5-be66-e0a8e56d8f75",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  itInfrastructure: {
    id: "3.4",
    totalBandwidthMbps: 44,
    desktopsLaptopsForStudentsCount: 41,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "01893c8a-1bc9-4116-bc68-ce73fd336617",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/01893c8a-1bc9-4116-bc68-ce73fd336617",
      },
    ],
  },
  divyangjanFriendlyFacilities: {
    id: "3.5",
    selectedFacilityIds: [0, 1],
    supportingDocuments: [
      {
        purpose:
          "Built environment with ramps/lifts and other facilities for easy access to classrooms.",
        fileId: "6e458d8c-ed6a-401c-92e0-b08dbad039d7",
        previewUrl:
          "/api/media/preview-file/6e458d8c-ed6a-401c-92e0-b08dbad039d7",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Divyangjan-friendly washrooms",
        fileId: "b1641f26-173e-4595-a0c3-b29970afd2f7",
        previewUrl:
          "/api/media/preview-file/b1641f26-173e-4595-a0c3-b29970afd2f7",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  innovationResources: {
    id: "3.6",
    availableResources: [0, 1],
    supportingDocuments: [
      {
        purpose: "Innovation/tinkering labs",
        fileId: "20607f32-61a1-4c2b-adcf-452cbe0cdbe1",
        previewUrl:
          "/api/media/preview-file/20607f32-61a1-4c2b-adcf-452cbe0cdbe1",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Any other",
        fileId: "43ae00e6-62ad-449f-a516-4e5234aba94c",
        previewUrl:
          "/api/media/preview-file/43ae00e6-62ad-449f-a516-4e5234aba94c",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
};

// Form 4 Payloads
const form4PayLoad = {
  capitalData: {
    capitalIncome: {
      id: "4.1.1",
      data: {
        year1: 23,
        year2: 32,
        year3: 32,
      },
      supportingDocuments: [
        {
          purpose: "HindiSample.pdf",
          fileId: "2c566350-697d-4a2c-8a27-ef52c9e84c16",
          questionId: "4.1.1",
          previewUrl:
            "/api/media/preview-file/2c566350-697d-4a2c-8a27-ef52c9e84c16",
        },
        {
          purpose: "testdocument.pdf",
          fileId: "b3ba14a2-69d1-4916-af85-ddcfa22af85b",
          previewUrl:
            "/api/media/preview-file/b3ba14a2-69d1-4916-af85-ddcfa22af85b",
        },
      ],
    },
    capitalExpenditure: {
      id: "4.1.2",
      data: {
        year1: 32,
        year2: 23,
        year3: 23,
      },
      supportingDocuments: [
        {
          purpose: "HindiSample.pdf",
          fileId: "794752b8-ee8b-49df-b535-c723c38b5ce7",
          questionId: "4.1.2",
          previewUrl:
            "/api/media/preview-file/794752b8-ee8b-49df-b535-c723c38b5ce7",
        },
        {
          purpose: "testdocument.pdf",
          fileId: "3097c9f6-b1cb-41b3-9c69-09f730dd3b3f",
          previewUrl:
            "/api/media/preview-file/3097c9f6-b1cb-41b3-9c69-09f730dd3b3f",
        },
      ],
    },
  },
  revenueData: {
    revenueIncome: {
      id: "4.2.1",
      data: {
        year1: 23,
        year2: 32,
        year3: 23,
      },
      supportingDocuments: [
        {
          purpose: "HindiSample.pdf",
          fileId: "76c286dc-87f5-4037-afae-14e1fe95c689",
          questionId: "4.2.1",
          previewUrl:
            "/api/media/preview-file/76c286dc-87f5-4037-afae-14e1fe95c689",
        },
        {
          purpose: "testdocument.pdf",
          fileId: "44703a82-d592-4300-81e6-85839a3eae9f",
          previewUrl:
            "/api/media/preview-file/44703a82-d592-4300-81e6-85839a3eae9f",
        },
      ],
    },
    revenueExpenditure: {
      id: "4.2.2",
      data: {
        year1: 43,
        year2: 34,
        year3: 34,
      },
      supportingDocuments: [
        {
          purpose: "testdocument.pdf",
          fileId: "73e623d7-a61c-4852-97e0-512813ff43fd",
          questionId: "4.2.2",
          previewUrl:
            "/api/media/preview-file/73e623d7-a61c-4852-97e0-512813ff43fd",
        },
      ],
    },
  },
  financialSustainabilityControls: {
    id: "4.3",
    selectedSustainabilityIds: [0, 1],
    supportingDocuments: [
      {
        purpose: "Funds kept for exigencies",
        fileId: "3d7664b6-7e15-46a3-954d-1fa9db717b0e",
        previewUrl:
          "/api/media/preview-file/3d7664b6-7e15-46a3-954d-1fa9db717b0e",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Internal audits",
        fileId: "ddeb63bc-0b35-4b06-ac2f-ec2af41427eb",
        previewUrl:
          "/api/media/preview-file/ddeb63bc-0b35-4b06-ac2f-ec2af41427eb",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
};

// Form 5 Payload
const form5Payload = {
  pedagogicalApproaches: {
    id: "5.1",
    selectedStrategyIds: [0, 1],
    otherStrategyDetails: "",
    supportingDocuments: [
      {
        purpose: "Collaborative and Cooperative Learning",
        fileId: "8a492f6b-cd94-41d3-9ead-f4d90120556e",
        previewUrl:
          "/api/media/preview-file/8a492f6b-cd94-41d3-9ead-f4d90120556e",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Individual learning/self-study",
        fileId: "326b8bb4-b0e5-4abb-a7a0-4c3e888238bf",
        previewUrl:
          "/api/media/preview-file/326b8bb4-b0e5-4abb-a7a0-4c3e888238bf",
        uploaded: true,
        optionId: 1,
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
        fileId: "3c1d2dd4-731d-4904-a005-23a626080860",
        previewUrl:
          "/api/media/preview-file/3c1d2dd4-731d-4904-a005-23a626080860",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Discussion forum and chat rooms",
        fileId: "46e5875f-9160-4124-a397-8bf127c13410",
        previewUrl:
          "/api/media/preview-file/46e5875f-9160-4124-a397-8bf127c13410",
        uploaded: true,
        optionId: 1,
      },
    ],
    selectedLMSIds: [0, 1],
  },
  industryAcademiaLinkage: {
    id: "5.3",
    selectedCollaborationIds: [0, 1],
    supportingDocuments: [
      {
        purpose: "Lectures from Industry experts",
        fileId: "99b1dd3b-872c-4d04-8231-f5dc7a32c175",
        previewUrl:
          "/api/media/preview-file/99b1dd3b-872c-4d04-8231-f5dc7a32c175",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose:
          "Collaborative workshops/ seminars/conferences/Webinars with industry and other stakeholders",
        fileId: "37dd2a1f-e2c8-46c6-b3ae-1603657c3a35",
        previewUrl:
          "/api/media/preview-file/37dd2a1f-e2c8-46c6-b3ae-1603657c3a35",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  assessmentComponents: {
    id: "5.4",
    selectedComponentIds: [0, 1],
    otherComponentDetails: "string",
    supportingDocuments: [
      {
        purpose: "Quiz with MCQ",
        fileId: "0edc0be5-76ee-4fe7-b8b3-93dc5568fbcb",
        previewUrl:
          "/api/media/preview-file/0edc0be5-76ee-4fe7-b8b3-93dc5568fbcb",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Case Study",
        fileId: "a1b48972-37f8-432e-96b0-e398e57405df",
        previewUrl:
          "/api/media/preview-file/a1b48972-37f8-432e-96b0-e398e57405df",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  learningDiversitySupport: {
    id: "5.5",
    selectedSupportIds: [0, 1],
    supportingDocuments: [
      {
        purpose: "Remedial Teaching",
        fileId: "61ae13c5-f5d1-405b-ab00-e0bec2183905",
        previewUrl:
          "/api/media/preview-file/61ae13c5-f5d1-405b-ab00-e0bec2183905",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Bridge Courses",
        fileId: "4fc21dfb-20ea-4074-80a0-7ebd92c46410",
        previewUrl:
          "/api/media/preview-file/4fc21dfb-20ea-4074-80a0-7ebd92c46410",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  academicGrievanceRedressal: {
    id: "5.6",
    selectedRedressalIds: [0, 1],
    supportingDocuments: [
      {
        purpose: "Sharing copies of answer-scripts",
        fileId: "910bfce5-8344-49da-8972-428dd6ce8503",
        previewUrl:
          "/api/media/preview-file/910bfce5-8344-49da-8972-428dd6ce8503",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Re-totaling",
        fileId: "46b2feec-e389-4fa4-a8fc-1f381b69b8b7",
        previewUrl:
          "/api/media/preview-file/46b2feec-e389-4fa4-a8fc-1f381b69b8b7",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  academicCalendarAdherence: {
    id: "5.7",
    teachingDays: {
      year1: 34,
      year2: 32,
      year3: 23,
    },
    examToResultDays: {
      year1: 43,
      year2: 34,
      year3: 43,
    },
    resultToDegreeDays: {
      year1: 34,
      year2: 43,
      year3: 34,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "ab2eb160-ad29-4c35-8415-25072ccd9139",
        questionId: "5.7",
        previewUrl:
          "/api/media/preview-file/ab2eb160-ad29-4c35-8415-25072ccd9139",
      },
      {
        purpose: "testdocument.pdf",
        fileId: "d3536c71-7572-463e-9faa-03dcae78a6e4",
        questionId: "5.7",
        previewUrl:
          "/api/media/preview-file/d3536c71-7572-463e-9faa-03dcae78a6e4",
      },
    ],
    averageTeachingDays: 0,
    examToResultAvg: 0,
    resultToDegreeAvg: 0,
  },
};

// Form 6 Payload
const form6Payload = {
  domainRelatedEngagements: {
    id: "string",
    selectedActivityIds: ["string"],
    supportingDocuments: [
      {
        purpose: "string",
        fileId: "string",
        optionId: "string",
        questionId: "string",
      },
    ],
  },
  culturalEngagements: {
    id: "string",
    selectedActivityIds: ["string"],
    supportingDocuments: [
      {
        purpose: "string",
        fileId: "string",
        optionId: "string",
        questionId: "string",
      },
    ],
  },
  mentalWellbeing: {
    id: "string",
    selectedActivityIds: ["string"],
    supportingDocuments: [
      {
        purpose: "string",
        fileId: "string",
        optionId: "string",
        questionId: "string",
      },
    ],
  },
  valueEducation: {
    id: "string",
    coursesCount: 0,
    lecturesSeminarsCount: 0,
    supportingDocuments: [
      {
        purpose: "string",
        fileId: "string",
        optionId: "string",
        questionId: "string",
      },
    ],
  },
  sportsParticipation: {
    id: "string",
    percentageOfStudentParticipated: 0,
    participationData: {
      state: {
        year1: 0,
        year2: 0,
        year3: 0,
      },
      regional: {
        year1: 0,
        year2: 0,
        year3: 0,
      },
      national: {
        year1: 0,
        year2: 0,
        year3: 0,
      },
    },
    supportingDocuments: [
      {
        purpose: "string",
        fileId: "string",
        optionId: "string",
        questionId: "string",
      },
    ],
  },
  communityAndHealth: {
    id: "string",
    communityFocus: {
      selectedOptionIds: ["string"],
      otherCommunityDetails: "string",
      supportingDocuments: [
        {
          purpose: "string",
          fileId: "string",
          optionId: "string",
          questionId: "string",
        },
      ],
    },
    healthRelated: {
      healthRelatedOptionIds: ["string"],
      supportingDocuments: [
        {
          purpose: "string",
          fileId: "string",
          optionId: "string",
          questionId: "string",
        },
      ],
    },
    villageAdopted: {
      supportingDocuments: [
        {
          purpose: "string",
          fileId: "string",
          optionId: "string",
          questionId: "string",
        },
      ],
      adopted: true,
    },
  },
};

// Form 7 Payload
const form7Payload = {};

// Form 8 Payload
const form8Payload = {
  studentEnrollment: {
    id: "8.1",
    studentsAdmitted: {
      year1: 32,
      year2: 32,
      year3: 32,
    },
    sanctionedSeats: {
      year1: 32,
      year2: 32,
      year3: 23,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "1d4468ce-cf36-424c-8a8b-1a6cc220d838",
        previewUrl:
          "/api/media/preview-file/1d4468ce-cf36-424c-8a8b-1a6cc220d838",
      },
    ],
  },
  graduateProgression: {
    id: "8.2",
    progressionData: {
      year1: {
        higherEducation: 54,
        placed: 45,
        entrepreneur: 45,
      },
      year2: {
        higherEducation: 23,
        placed: 32,
        entrepreneur: 32,
      },
      year3: {
        higherEducation: 324,
        placed: 34,
        entrepreneur: 34,
      },
    },
    studentsGraduated: {
      year1: 34,
      year2: 34,
      year3: 43,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "3efccc51-c9ee-46fb-814e-0e893ddec962",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/3efccc51-c9ee-46fb-814e-0e893ddec962",
      },
    ],
  },
  awardsAndRecognitions: {
    id: "8.3",
    academicAwardsCount: 34,
    curricularAndSportsAwardsCount: 43,
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "824aa119-4363-4d70-b62c-aaafb92fea18",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/824aa119-4363-4d70-b62c-aaafb92fea18",
      },
    ],
  },
  learningExperienceSurvey: {
    id: "8.4",
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "bc254891-e38e-4ff1-a4d7-e23194e9c6df",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/bc254891-e38e-4ff1-a4d7-e23194e9c6df",
      },
    ],
  },
};

// Form 9 Payload
const form9Payload = {
  externalResearchGrants: {
    id: "9.1",
    projectsCount: {
      year1: 34,
      year2: 43,
      year3: 43,
    },
    grantsReceived: {
      year1: 43,
      year2: 43,
      year3: 43,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "5483321d-5b29-455d-bf8a-580a6dfae907",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/5483321d-5b29-455d-bf8a-580a6dfae907",
      },
    ],
  },
  researchPublications: {
    id: "9.2",
    journalAndProceedingsCount: 342,
    bookAndChapterCount: 324,
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "3fc1b8f9-0884-416b-b3b7-fa88f81d9558",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/3fc1b8f9-0884-416b-b3b7-fa88f81d9558",
      },
    ],
  },
  researchQuality: {
    id: "9.3",
    hIndex: 32423,
    citationIndex: 34,
  },
  phdsAwarded: {
    id: "9.4",
    phdsAwardedCount: 34,
    recognizedGuidesCount: 343,
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "5d66c08a-4619-4bc0-bd89-c0314b8f9e13",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/5d66c08a-4619-4bc0-bd89-c0314b8f9e13",
      },
    ],
  },
  researchFellowships: {
    id: "9.5",
    jrfSrfCount: 234,
    phdScholarsCount: 23,
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "23fc1e2c-5a14-49b7-add5-805d1765027a",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/23fc1e2c-5a14-49b7-add5-805d1765027a",
      },
    ],
  },
  intellectualProperty: {
    id: "9.6",
    iprGranted: {
      year1: 23,
      year2: 23,
      year3: 23,
    },
    iprPublished: {
      year1: 234,
      year2: 34,
      year3: 324,
    },
    oerContributed: {
      year1: 34,
      year2: 34,
      year3: 23,
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "4579c228-36c0-49e4-9b1f-e684e536f99a",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/4579c228-36c0-49e4-9b1f-e684e536f99a",
      },
    ],
  },
  consultancyAndTraining: {
    id: "9.7",
    consultancy: {
      projectsCount: {
        year1: 34,
        year2: 34,
        year3: 4,
      },
      revenueGenerated: {
        year1: 34,
        year2: 43,
        year3: 3,
      },
    },
    training: {
      programsCount: {
        year1: 4324,
        year2: 43,
        year3: 4,
      },
      revenueGenerated: {
        year1: 34,
        year2: 43,
        year3: 43,
      },
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "49b3b3d5-cd9d-475f-b925-b4af11c97dc9",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/49b3b3d5-cd9d-475f-b925-b4af11c97dc9",
      },
    ],
  },
};

// Form 10 Payload
const form10Payload = {
  communityActivities: {
    id: "10.1",
    nssNccActivities: {
      activitiesConducted: {
        year1: 324,
        year2: 32,
        year3: 23,
      },
      studentsParticipated: {
        year1: 32,
        year2: 32,
        year3: 32,
      },
    },
    collaborationActivities: {
      totalCommunityActivities: {
        year1: 23,
        year2: 23,
        year3: 32,
      },
      collaborationActivitiesConducted: {
        year1: 23,
        year2: 23,
        year3: 23,
      },
    },
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "abba3112-02e6-42d0-a2ea-eb65769d8174",
        questionId: "",
        previewUrl:
          "/api/media/preview-file/abba3112-02e6-42d0-a2ea-eb65769d8174",
      },
      {
        purpose: "testdocument.pdf",
        fileId: "adf4c218-5047-4eaa-8831-907037c336c8",
        previewUrl:
          "/api/media/preview-file/adf4c218-5047-4eaa-8831-907037c336c8",
      },
    ],
  },
  waterAndWasteManagement: {
    id: "10.2",
    selectedMeasureIds: [0, 1],
    supportingDocuments: [
      {
        purpose:
          "Rainwater Harvesting structures like Bore well recharge, Open well Recharge, Check dams, percolation and the like",
        fileId: "a2ef921d-b56d-43c7-a9e0-b2de7b66a642",
        previewUrl:
          "/api/media/preview-file/a2ef921d-b56d-43c7-a9e0-b2de7b66a642",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Waste water recycling and management",
        fileId: "c2720921-b692-41d7-ab22-5d1cac354005",
        previewUrl:
          "/api/media/preview-file/c2720921-b692-41d7-ab22-5d1cac354005",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  netZeroProgression: {
    id: "10.3",
    selectedMeasureIds: [0, 1],
    otherMeasureDetails: "",
    supportingDocuments: [
      {
        purpose: "Solar energy",
        fileId: "69dbca94-6e22-4a48-b21f-1925e5cdf03b",
        previewUrl:
          "/api/media/preview-file/69dbca94-6e22-4a48-b21f-1925e5cdf03b",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Biogas plant",
        fileId: "6368da82-0407-472f-b589-8874d331cb07",
        previewUrl:
          "/api/media/preview-file/6368da82-0407-472f-b589-8874d331cb07",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
  greenAudits: {
    id: "10.4",
    selectedMonitoringIds: [0, 1],
    supportingDocuments: [
      {
        purpose: "Green Audit",
        fileId: "1b991a4b-a08d-4c00-be32-305b76e7d57f",
        previewUrl:
          "/api/media/preview-file/1b991a4b-a08d-4c00-be32-305b76e7d57f",
        uploaded: true,
        optionId: 0,
      },
      {
        purpose: "Energy Audit",
        fileId: "22ab17da-258e-4602-808e-b6f87b62fab8",
        previewUrl:
          "/api/media/preview-file/22ab17da-258e-4602-808e-b6f87b62fab8",
        uploaded: true,
        optionId: 1,
      },
    ],
  },
};

// Form 11 Payload - Institutional
const form11Payload = {
  id: "11.1",
  reportAttributeType: "institutional",
  entryA: {
    attributeType: "institutional",
    title: "I-A1",
    briefNote: "I-A2",
    contextOrLimitations: "I-A3",
    conceptualization: "I-A4",
    implementationPeriod: "I-A5",
    supportingDocuments: [
      {
        purpose: "testdocument.pdf",
        fileId: "0cdcc045-088b-4d59-8194-b3f1a6e325ad",
        optionId: "",
        questionId: "entryA",
        previewUrl:
          "/api/media/preview-file/0cdcc045-088b-4d59-8194-b3f1a6e325ad",
      },
    ],
  },
  entryB: {
    stakeholderOrSituatedness: "I-B1",
    areasToImproveOrStakeholders: "I-B2",
    stepsTaken: "I-B3",
    resources: "I-B4",
    communication: "I-B5",
    collaboration: "I-B6",
    challenges: "I-B7",
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "86549fbd-72c7-484f-9b4a-05da9733e840",
        optionId: "",
        questionId: "entryB",
        previewUrl:
          "/api/media/preview-file/86549fbd-72c7-484f-9b4a-05da9733e840",
      },
    ],
  },
  entryC: {
    successStoriesOrImprovements: "I-C1",
    plan: "I-C2",
    impactOrInterventions: "I-C3",
    commentOrConcerns: "I-C4",
    details: "I-C5",
    supportingDocuments: [
      {
        purpose: "HindiSample.pdf",
        fileId: "f231ed52-62df-40b3-8706-b91add0c03d8",
        optionId: "",
        questionId: "entryC",
        previewUrl:
          "/api/media/preview-file/f231ed52-62df-40b3-8706-b91add0c03d8",
      },
    ],
  },
};

//  Form 11 Payload - Situatedness
form11Payload = {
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
