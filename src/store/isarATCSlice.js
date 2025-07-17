import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  CollegATCCurrentStep: 0,
  valuesA: {
    // Form 1 - Curriculum
    form1Curriculum1: "",
    form1Curriculum1Doc: {
      purpose: "",
      fileId: "",
      optionId: "",
      questionId: "1.1",
      previewUrl: "",
    },
    form1Curriculum2: [],
    form1Curriculum3: [],
    form1Curriculum41: "",
    form1Curriculum42: "",
    form1Curriculum43: "",
    form1Curriculum44: "",
    form1Curriculum45: "",
    form1Curriculum4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "1.4",
        previewUrl: "",
      },
    ],
    form1Curriculum5: [],
    form1Curriculum6: [],
    form1Curriculum7: "",
    form1Curriculum71: "",
    form1Curriculum7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "1.7",
        previewUrl: "",
      },
    ],
    form1Curriculum8: "",
    form1Curriculum81: "",
    // form1Curriculum82: "",
    // form1Curriculum83: "",
    form1Curriculum84: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "1.8",
        previewUrl: "",
      },
    ],

    // Form 2 - Faculty Resources
    form2faculty1: "",
    form2faculty2: "",
    form2faculty3: "",
    form2faculty4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.2.1.1",
        previewUrl: "",
      },
    ],
    form2faculty5: "",
    form2faculty6: "",
    form2faculty7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.2.2.1",
        previewUrl: "",
      },
    ],
    form2faculty8: "",
    form2faculty9: "",
    form2faculty10Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.3.1.1",
        previewUrl: "",
      },
    ],
    // form2faculty11: "",
    form2faculty12: "",
    form2faculty13Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "2.3.2.1",
        previewUrl: "",
      },
    ],

    // Form 3 - Faculty Resources
    form1InfrastructureType: "Essential",
    form1Infrastructure1: [],
    form1InfrastructureAuxilliary: [],
    form1Infrastructure1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "",
        previewUrl: "",
      },
    ],
    form1Infrastructure2: "",
    form1Infrastructure2Year1: "",
    form1Infrastructure2Year2: "",
    form1Infrastructure2Year3: "",
    form1Infrastructure21: [{ year1: "", year2: "", year3: "" }],
    form1Infrastructure2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "3.2",
        previewUrl: "",
      },
    ],
    form1Infrastructure3: [],
    form1Infrastructure4: "",
    form1Infrastructure41: "",
    form1Infrastructure42: "",
    form1Infrastructure4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "3.4",
        previewUrl: "",
      },
    ],
    form1Infrastructure5: [],
    form1Infrastructures6: [],

    // Form 4 - Financial Resources & Management
    form1Financial1: "",
    form1Financial12: [{ year1: "", year2: "", year3: "" }],
    form1Financial12Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.1",
        previewUrl: "",
      },
    ],
    form1Financial13: "",
    form1Financial14: [{ year1: "", year2: "", year3: "" }],
    form1Financial14Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.2",
        previewUrl: "",
      },
    ],
    form1Financial2: "",
    form1Financial22: [{ year1: "", year2: "", year3: "" }],
    form1Financial21Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.1",
        previewUrl: "",
      },
    ],
    form1Financial23: "",
    form1Financial24: [{ year1: "", year2: "", year3: "" }],
    form1Financial22Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "4.1.2",
        previewUrl: "",
      },
    ],
    form1Financial3: [],

    // Form 5 - Learning & Teaching
    form5Strategy: [],
    form5OtherStrategyDetails: "",
    form5OtherStrategyFile: null,
    form5OtherStrategyOptions: [],
    form5OtherComponentDetails: "",
    form5otherComponentFile: null,
    form5otherComponentDetailsOptions: [],
    form5IndustryAcademiaLinkage: [],
    form5AssessmentComponents: [],
    form5AssessmentOtherDetails: "",
    form5LearningDiversitySupport: [],
    form5AcademicGrievanceRedressal: [],
    form2Learning7: "",
    form5TeachingDays: [{ year1: "", year2: "", year3: "" }],
    form2Learning72: "",
    form5ExamToResultDays: [{ year1: "", year2: "", year3: "" }],
    form2Learning74: "",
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
    form5effectiveUses: [],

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
    form6Field7: "",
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
    form6OtherCommunityDetails: "",
    form6OtherCommunityOptions: [],
    form6OtherCommunityFile: [],
    form6Field11: [],
    form6Field12: [],

    // Form 7 - Governance & Administration
    form7Field1: [],
    form7Field2: [],
    form7Field3: "",
    form7Field4: "",
    form7Field5: [],
    form7Field6: [],
    form7Field7: [],
    form7Field7OtherDetails: "",
    form7Field8: [],
    form7Field8OtherDetails: "",
    form7Field9: [],
    form7Field9OtherDetails: "",
    form7Field10: [],
    form7Field10OtherDetails: "",
    form7Field11: [],
    form7Field11Doc: [
      { purpose: "", fileId: "", optionId: "", questionId: "", previewUrl: "" },
    ],
    form7Field12: "",

    // Form 8 - Student Outcomes
    form2Student1: "",
    form2Student12: [{ year1: "", year2: "", year3: "" }],
    form2Student13: [{ year1: "", year2: "", year3: "" }],
    form2Student1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.1",
        previewUrl: "",
      },
    ],
    form2Student2: "",
    form2Student21: [
      { higherEducation: "", placed: "", entrepreneur: "" },
      { higherEducation: "", placed: "", entrepreneur: "" },
      { higherEducation: "", placed: "", entrepreneur: "" },
    ],
    form2Student23: [{ year1: "", year2: "", year3: "" }],
    form2Student2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.2",
        previewUrl: "",
      },
    ],
    form2Student3: "",
    form2Student31: "",
    form2Student3Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.3",
        previewUrl: "",
      },
    ],
    form2Student4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.4",
        previewUrl: "",
      },
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "8.5",
        previewUrl: "",
      },
    ],

    // Form 9 - Research & Innovation Outcomes
    form2External1: "",
    form2External12: [{ year1: "", year2: "", year3: "" }],
    form2External13: "",
    form2External14: [{ year1: "", year2: "", year3: "" }],
    form2External1Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.1",
        previewUrl: "",
      },
    ],
    form2External2: "",
    form2External21: "",
    form2External2Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.2",
        previewUrl: "",
      },
    ],
    form2External3: "",
    form2External31: "",
    form2External4: "",
    form2External41: "",
    form2External4Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.4",
        previewUrl: "",
      },
    ],
    form2External5: "",
    form2External51: "",
    form2External5Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.5",
        previewUrl: "",
      },
    ],
    form2External6: "",
    form2External61: [
      { year1: "", year2: "", year3: "" },
      { year1: "", year2: "", year3: "" },
    ],
    form2External63: "",
    form2External64: [{ year1: "", year2: "", year3: "" }],
    form2External6Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.6",
        previewUrl: "",
      },
    ],
    form2External7: "",
    form2External71: [{ year1: "", year2: "", year3: "" }],
    form2External72: "",
    form2External73: [{ year1: "", year2: "", year3: "" }],
    form2External74: "",
    form2External75: [{ year1: "", year2: "", year3: "" }],
    form2External76: "",
    form2External77: [{ year1: "", year2: "", year3: "" }],
    form2External7Doc: [
      {
        purpose: "",
        fileId: "",
        optionId: "",
        questionId: "9.7",
        previewUrl: "",
      },
    ],

    // Form 10 - Sustainability Outcomes
    form10Field1: "",
    form10Field2: "",
    form10Field3: [{ year1: "", year2: "", year3: "" }],
    form10Field4: "",
    form10Field5: [{ year1: "", year2: "", year3: "" }],
    form10Field6: "",
    form10Field7: [{ year1: "", year2: "", year3: "" }],
    form10Field8: "",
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
    form10Field12: [],
    form10OtherMeasureDetails: "",
    form10OtherMeasureFile: null,
    form10OtherMeasureOption: [],
    form10Field13: [],

    // Form 11 - Uniqueness & Impact - Institutional Uniqueness
    form11AttributeType: "institutional",
    // Part A
    form11IUPartA1: "",
    form11IUPartA2: "",
    form11IUPartA3: "",
    form11IUPartA4: "",
    form11IUPartA5: "",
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
  name: "isaratcform",
  initialState,
  reducers: {
    saveCollegATCStep: (state, action) => {
      state.valuesA = { ...state.valuesA, ...action.payload };
    },
    setCollegeATCStep: (state, action) => {
      state.CollegATCCurrentStep = action.payload;
    },
  },
});

export const { saveCollegATCStep, setCollegeATCStep } = formWizardSlice.actions;
export default formWizardSlice.reducer;
