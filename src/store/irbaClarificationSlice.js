// src/redux/slices/irbaClarificationSlice.js
import { createSlice } from "@reduxjs/toolkit";

// Helper to load from localStorage safely
const getLocalData = (key, fallback) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

const initialState = {
  institutionData: getLocalData("institutionData", {
    instituteId: "",
    orgType: "",
    aisheId: "",
    status: "",
    assigned_date: "",
    due_date: "",
    name: "",
    firstName: "",
  }),
  clarificationData: getLocalData("clarificationData", {
    clarificationId: null,
  }),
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
      localStorage.setItem(
        "institutionData",
        JSON.stringify(state.institutionData)
      );
    },

    clearIrbainstitutionData: (state) => {
      state.institutionData = {
        instituteId: "",
        orgType: "",
        aisheId: "",
        status: "",
        assigned_date: "",
        due_date: "",
        name: "",
        firstName: "",
      };
      localStorage.removeItem("institutionData");
    },

    setClarificationData: (state, action) => {
      state.clarificationData = {
        ...state.clarificationData,
        ...action.payload,
      };
      localStorage.setItem(
        "clarificationData",
        JSON.stringify(state.clarificationData)
      );
    },

    clearClarificationData: (state) => {
      state.clarificationData = {
        clarificationId: null,
      };
      localStorage.removeItem("clarificationData");
    },
  },
});

export const {
  setIrbainstitutionData,
  clearIrbainstitutionData,
  setClarificationData,
  clearClarificationData,
} = irbaClarificationSlice.actions;

export default irbaClarificationSlice.reducer;
