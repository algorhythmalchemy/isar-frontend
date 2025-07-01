// src/redux/slices/irbaClarificationSlice.js
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  institutionData: {
    instituteId: "",
    instituteType: "",
    aisheId: "",
    status: "",
    assigned_date: "",
    due_date: "",
    name: "",
  },
};

const irbaClarificationSlice = createSlice({
  name: "irbaClarification",
  initialState,
  reducers: {
    setIrbainstitutionData: (state, action) => {
      state.institutionData = {
        ...state.institutionData,
        ...action.payload,
      };
    },
    clearIrbainstitutionData: (state) => {
      state.institutionData = initialState.institutionData;
    },
  },
});

export const { setIrbainstitutionData, clearIrbainstitutionData } =
  irbaClarificationSlice.actions;

export default irbaClarificationSlice.reducer;
