import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  HSUniversityCurrentStep: 0,
  valuesA: {
    // Form 1 - Curriculum
    form1Curriculum1: "",
    form1Curriculum1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "1.1",
        previewUrl: "",
      },
    ],
    form1Curriculum2: [],
    form1Curriculum3: [],
    form1Curriculum4: [],
    // form1Curriculum41: "", // Auto calc
    // form1Curriculum42: "",
    // form1Curriculum43: "", // Auto calc
    // form1Curriculum44: "",
    // form1Curriculum45: "",
    // form1Curriculum4Doc: [
    //   {
    //     purpose: "",
    //     fileId: "",
    //     optionId: "",
    //     questionId: "1.4",
    //     previewUrl: "",
    //   },
    // ],
    // form1Curriculum5: {
    //   optionId: null,
    //   documents: {
    //     purpose: "",
    //     fileId: "",
    //     optionId: "",
    //     questionId: "1.5",
    //     previewUrl: "",
    //   },
    // },
    form1Curriculum6: [],
    form1Curriculum17: [],
    form1Curriculum7: "", // Auto calc
    form1Curriculum71: "",
    form1Curriculum7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "1.6",
        previewUrl: "",
      },
    ],
    form1Curriculum8: [],
    // form1Curriculum81: "",
    // form1Curriculum82: "",
    // form1Curriculum83: "",
    // form1Curriculum84: [
    //   {
    //     purpose: "",
    //     fileId: "",
    //     optionId: "",
    //     questionId: "1.8",
    //     previewUrl: "",
    //   },
    // ],

    // Form 2 - Faculty Resources
    form2Faculty1: "", // Auto calc
    form2Faculty2: "", // Auto calc
    form2Faculty3: "",
    form2Faculty4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.2.1.1",
        previewUrl: "",
      },
    ],
    form2Faculty5: "", // Auto calc
    form2Faculty6: "",
    form2Faculty7: "",
    form2Faculty7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.2.2.1",
        previewUrl: "",
      },
    ],
    form2Faculty8: "", // Auto calc
    form2Faculty8Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.2.3.1",
        previewUrl: "",
      },
    ],
    form2Faculty9: "",
    form2Faculty10: "",
    form2Faculty10Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.3.1",
        previewUrl: "",
      },
    ],
    // form2Faculty11: "", // Auto calc
    form2Faculty12: "",
    form2Faculty13Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.3.2",
        previewUrl: "",
      },
    ],

    // Form 3 - Infrastructure
    // form3InfrastructureType: "Essential",
    form3Infrastructure1: [],
    form3InfrastructureAuxilliary: [],
    // form3Infrastructure1Doc: [
    //   {
    //     purpose: "",
    //     fileId: "",
    //     optionId: "",
    //     questionId: "",
    //     previewUrl: "",
    //   },
    // ],
    form3Infrastructure2: "", // Auto calc
    // form3Infrastructure2Year1: "",
    // form3Infrastructure2Year2: "",
    // form3Infrastructure2Year3: "",
    form3Infrastructure21: [{ year1: "", year2: "", year3: "" }],
    form3Infrastructure22: [{ year1: "", year2: "", year3: "" }],
    form3Infrastructure2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "3.2",
        previewUrl: "",
      },
    ],
    form3Infrastructure3: [],
    form3Infrastructure3Other: "", // optional
    form3Infrastructure4: "",
    form3Infrastructure41: "", // Auto calc
    form3Infrastructure42: "",
    form3Infrastructure4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "3.4",
        previewUrl: "",
      },
    ],
    form3Infrastructure43: "",
    form3Infrastructure43Doc: {
      purpose: "",
      fileId: "",
      optionId: "",
      questionId: "3.4.3",
      previewUrl: "",
    },
    form3Infrastructure5: [],
    form3Infrastructures6: [],
    form3Infrastructures6Other: "", // optional
    form3InfrastructuresCM1: "", // Auto calc
    form3InfrastructuresCM2: "",
    form3InfrastructuresCM3: [
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
    ],
    form3InfrastructuresCM4: [
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
    ],
    form3InfrastructuresCM5: [
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
      {
        year1: { opd: "", ipd: "" },
        year2: { opd: "", ipd: "" },
        year3: { opd: "", ipd: "" },
      },
    ],

    // Form 4 - Financial Resources & Management
    // form4Financial1: "",
    form4Financial12: [{ year1: "", year2: "", year3: "" }],
    form4Financial12Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.1",
        previewUrl: "",
      },
    ],
    // form4Financial13: "",
    form4Financial14: [{ year1: "", year2: "", year3: "" }],
    form4Financial14Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.2",
        previewUrl: "",
      },
    ],
    // form4Financial2: "",
    form4Financial22: [{ year1: "", year2: "", year3: "" }],
    form4Financial21Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.2.1",
        previewUrl: "",
      },
    ],
    // form4Financial23: "",
    form4Financial24: [{ year1: "", year2: "", year3: "" }],
    form4Financial22Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.2.2",
        previewUrl: "",
      },
    ],
    form4Financial3: [],

    // Form 5 - Learning & Teaching
    form5Strategy: [],
    form5OtherStrategyDetails: "", // optional
    // form5OtherStrategyFile: null,
    // form5OtherStrategyOptions: [],
    // form5OtherComponentDetails: "",
    // form5OtherComponentFile: null,
    // form5OtherComponentDetailsOptions: [],
    form5IndustryAcademiaLinkage: [],
    form5AssessmentComponents: [],
    form5AssessmentOtherDetails: "", // optional
    form5LearningDiversitySupport: [],
    form5AcademicGrievanceRedressal: [],
    form5Learning7: "", // Auto calc
    form5TeachingDays: [{ year1: "", year2: "", year3: "" }],
    form5Learning72: "", // Auto calc
    form5ExamToResultDays: [{ year1: "", year2: "", year3: "" }],
    form5Learning74: "", // Auto calc
    form5ResultToDegreeDays: [{ year1: "", year2: "", year3: "" }],
    form5Learning7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "5.7",
        previewUrl: "",
      },
    ],
    form5EffectiveUses: [],

    // Form 6 - Extended Curricular Engagements
    form6Field1: [],
    form6Field2: [],
    form6Field3: [],
    form6Field4: "",
    form6Field5: "",
    form6Field6Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "6.4",
        previewUrl: "",
      },
    ],
    form6Field7: "", // Auto calc
    form6Field8: [
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
    ],
    form6Field9Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "6.5",
        previewUrl: "",
      },
    ],
    form6Field10: [],
    form6OtherCommunityDetails: "", // optional
    // form6OtherCommunityOptions: [],
    // form6OtherCommunityFile: [],
    form6Field11: [],
    form6Field12: "",
    form6Field12Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "6.6.3",
        previewUrl: "",
      },
    ],
    form6Field13: [],

    // Form 7 - Governance & Administration
    form7Field1: [],
    form7Field2: [],
    form7Field3: "",
    form7Field4: "",
    form7Field41: "",
    form7Field41Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "7.4.1",
        previewUrl: "",
      },
    ],
    form7Field42: [],
    form7Field43: [],
    form7Field5: [],
    form7Field6: [],
    form7Field7: [],
    form7Field7OtherDetails: "", // optional
    form7Field8: [],
    form7Field8OtherDetails: "", // optional
    form7Field9: [],
    form7Field9OtherDetails: "", // optional
    form7Field10: [],
    form7Field10OtherDetails: "", // optional
    form7Field11: [],
    // form7Field11Doc: [
    //   { purpose: "", fileId: "", optionId: "", questionId: "", previewUrl: "" },
    // ],
    form7Field12: "", // Auto calc

    // Form 8 - Student Outcomes
    form8Student1: "", // Auto calc
    form8Student12: [{ year1: "", year2: "", year3: "" }],
    form8Student13: [{ year1: "", year2: "", year3: "" }],
    form8Student1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.1",
        previewUrl: "",
      },
    ],
    form8Student2: "", // Auto calc
    form8Student21: [
      { higherEducation: "", placed: "", entrepreneur: "" },
      { higherEducation: "", placed: "", entrepreneur: "" },
      { higherEducation: "", placed: "", entrepreneur: "" },
    ],
    form8Student23: [{ year1: "", year2: "", year3: "" }],
    form8Student2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.2",
        previewUrl: "",
      },
    ],
    form8Student3: "",
    form8Student31: "",
    form8Student3Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.3",
        previewUrl: "",
      },
    ],
    // form8Student4Doc: [
    //   {
    //     purpose: "",
    //     fileId: "",
    //     questionId: "8.4",
    //     previewUrl: "",
    //   },
    //   // {
    //   //   purpose: "",
    //   //   fileId: "",
    //   //   questionId: "8.5",
    //   //   previewUrl: "",
    //   // },
    // ],

    // Form 9 - Research & Innovation Outcomes
    // form9External1: "",
    form9External12: [{ year1: "", year2: "", year3: "" }],
    // form9External13: "",
    form9External14: [{ year1: "", year2: "", year3: "" }],
    form9External1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.1",
        previewUrl: "",
      },
    ],
    form9External2: "",
    form9External21: "",
    form9External2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.2",
        previewUrl: "",
      },
    ],
    form9External3: "",
    form9External31: "",
    // form9External4: "",
    // form9External41: "",
    // form9External4Doc: [
    //   {
    //     purpose: "",
    //     fileId: "",
    //     optionId: "",
    //     questionId: "9.4",
    //     previewUrl: "",
    //   },
    // ],
    form9External5: "",
    form9External51: "",
    form9External5Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.4",
        previewUrl: "",
      },
    ],
    // form9External6: "",
    form9External61: [
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
    ],
    // form9External63: "",
    form9External64: [{ year1: "", year2: "", year3: "" }],
    form9External6Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.5",
        previewUrl: "",
      },
    ],
    // form9External7: "",
    form9External71: [{ year1: "", year2: "", year3: "" }],
    // form9External72: "",
    form9External73: [{ year1: "", year2: "", year3: "" }],
    // form9External74: "",
    form9External75: [{ year1: "", year2: "", year3: "" }],
    // form9External76: "",
    form9External77: [{ year1: "", year2: "", year3: "" }],
    form9External7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.6",
        previewUrl: "",
      },
    ],

    // Form 10 - Sustainability Outcomes
    form10Field1: "", // Auto calc
    // form10Field2: "",
    form10Field3: [{ year1: "", year2: "", year3: "" }],
    // form10Field4: "",
    form10Field5: [{ year1: "", year2: "", year3: "" }],
    // form10Field6: "",
    form10Field7: [{ year1: "", year2: "", year3: "" }],
    // form10Field8: "",
    form10Field9: [{ year1: "", year2: "", year3: "" }],
    form10Field10Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "10.1",
        previewUrl: "",
      },
    ],
    form10Field11: [],
    form10Field11Other: "",
    form10Field12: [],
    form10OtherMeasureDetails: "", // optional
    // form10OtherMeasureFile: null,
    // form10OtherMeasureOption: [],
    form10Field13: [],

    // Form 11 - Uniqueness & Impact - Institutional Uniqueness
    form11AttributeType: "institutional",
    // Part A
    form11IUPartA1: "",
    form11IUPartA2: "",
    form11IUPartA3: "",
    form11IUPartA4: "",
    form11IUPartA5: "",
    form11IUPartA6: "",
    form11IUPartASD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryA",
        previewUrl: "",
      },
    ],
    // Part B
    form11IUPartB1: "",
    form11IUPartB2: "",
    form11IUPartB3: "",
    form11IUPartB4: "",
    form11IUPartB5: "",
    form11IUPartB6: "",
    form11IUPartB7: "",
    form11IUPartBSD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryB",
        previewUrl: "",
      },
    ],
    // Part C
    form11IUPartC1: "",
    form11IUPartC2: "",
    form11IUPartC3: "",
    form11IUPartC4: "",
    form11IUPartC5: "",
    form11IUPartCSD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryC",
        previewUrl: "",
      },
    ],

    // Form 11 - Uniqueness & Impact - Situatedness
    // Part A
    form11SPartA1: "",
    form11SPartA2: "",
    form11SPartA3: "",
    form11SPartA4: "",
    form11SPartA5: "",
    form11SPartASD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryA",
        previewUrl: "",
      },
    ],
    // Part B
    form11SPartB1: "",
    form11SPartB2: "",
    form11SPartB3: "",
    form11SPartB4: "",
    form11SPartB5: "",
    form11SPartB6: "",
    form11SPartBSD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryB",
        previewUrl: "",
      },
    ],
    // Part C
    form11SPartC1: "",
    form11SPartC2: "",
    form11SPartC3: "",
    form11SPartC4: "",
    form11SPartC5: "",
    form11SPartCSD: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "entryC",
        previewUrl: "",
      },
    ],
  },
};

const formWizardSlice = createSlice({
  name: "hs_university",
  initialState,
  reducers: {
    saveHSUniversityStep: (state, action) => {
      state.valuesA = { ...state.valuesA, ...action.payload };
    },
    setHSUniversityStep: (state, action) => {
      state.HSUniversityCurrentStep = action.payload;
    },
  },
});

export const { saveHSUniversityStep, setHSUniversityStep } =
  formWizardSlice.actions;
export default formWizardSlice.reducer;
