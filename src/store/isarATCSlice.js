import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  CollegAtCurrentStep: 0,
  valuesA: {
    // Form 1 - Curriculum
    form1CurriculumAcademic: "",
    form1CurriculumAcademicDoc: [],
    form1CurriculumIndian: [],
    form1CurriculumFeedback: [],
  },
};

const formWizardSlice = createSlice({
  name: "isaratcform",
  initialState,
  reducers: {
    saveCollegAtStep: (state, action) => {
      state.valuesA = { ...state.valuesA, ...action.payload };
    },
    setCollegeAtStep: (state, action) => {
      state.CollegAtCurrentStep = action.payload;
    },
  },
});

export const { saveCollegAtStep, setCollegeAtStep } = formWizardSlice.actions;
export default formWizardSlice.reducer;
