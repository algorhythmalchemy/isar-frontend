// /redux/slices/formWizardSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentStep: 0,
  values: {
    curriculum1: "",
    curriculum2: [],
    curriculum2Doc: [{ discription: "", fileItem: "" }],
    curriculum3: [],
    curriculum3Doc: { discription: "", fileItem: "" },
    curriculum41: "",
    curriculum42: "",
    curriculum43: "",
    curriculum44: "",
    curriculum4Doc: [{ discription: "", fileItem: "" }],
    curriculum5: [],
    curriculum5Doc: [{ discription: "", fileItem: "" }],
    curriculum6: [],
    curriculum6Doc: [{ discription: "", fileItem: "" }],
    curriculum7: "",
    curriculum71: "",
    curriculum7Doc: [{ discription: "", fileItem: "" }],
    curriculum8: "",
    curriculum81: "",
    curriculum82: "",
    curriculum83: "",
    curriculum84: [],
  },
};

const formWizardSlice = createSlice({
  name: "isarqualityform",
  initialState,
  reducers: {
    saveStep: (state, action) => {
      state.values = { ...state.values, ...action.payload };
    },
    setStep: (state, action) => {
      state.currentStep = action.payload;
    },
    // Generic action to add an empty doc object to any document array
    addDocument: (state, action) => {
      const { field } = action.payload;
      if (state.values[field] && Array.isArray(state.values[field])) {
        state.values[field].push({ discription: "", fileItem: "" });
      }
    },
    removeDocument: (state, action) => {
      const { field, index } = action.payload;
      const arr = state.values[field];
      if (Array.isArray(arr) && index >= 0 && index < arr.length) {
        arr.splice(index, 1);
      }
    },
  },
});

export const { saveStep, setStep, addDocument, removeDocument } =
  formWizardSlice.actions;
export default formWizardSlice.reducer;
