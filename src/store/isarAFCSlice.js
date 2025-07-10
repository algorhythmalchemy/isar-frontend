import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  CollegAfCurrentStep: 0,
  valuesA: {
    // Form 1 - Curriculum
    form1CurriculumAcademic: "",
    form1CurriculumAcademicDoc: [],
    form1CurriculumIndian: [],
    form1CurriculumFeedback: [],
  },
};

const formWizardSlice = createSlice({
  name: "isarafcform",
  initialState,
  reducers: {
    saveCollegAfStep: (state, action) => {
      state.valuesA = { ...state.valuesA, ...action.payload };
    },
    setCollegeAfStep: (state, action) => {
      state.CollegAfCurrentStep = action.payload;
    },
  },
});

export const { saveCollegAfStep, setCollegeAfStep } = formWizardSlice.actions;
export default formWizardSlice.reducer;
