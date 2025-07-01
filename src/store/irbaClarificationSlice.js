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
    instituteType: "",
    aisheId: "",
    status: "",
    assigned_date: "",
    due_date: "",
    name: "",
  }),
  clarificationData: getLocalData("clarificationData", {
    clarificationId: "685fdf9278417eabdba1086b",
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
        instituteType: "",
        aisheId: "",
        status: "",
        assigned_date: "",
        due_date: "",
        name: "",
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
        clarificationId: "685fdf9278417eabdba1086b",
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
