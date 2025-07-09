import { configureStore } from "@reduxjs/toolkit";
import uiHelperSlice from "./uiHelperSlice";
import instituteSlice from "./instituteSlice";
import alertReducer from "./alertSlice";
import isarqualityform from "./isrQualitySlice";
import irbaClarificationReducer from "./irbaClarificationSlice";
import universityBasicSlice from "./universityBasicEligibilitySlice";

// import { loadThemeValueState } from "./preLoadUiHelperSlice";

// const persistedThemeState = loadThemeValueState();
const store = configureStore({
  reducer: {
    ui: uiHelperSlice,
    institute: instituteSlice,
    alert: alertReducer,
    unibasic: universityBasicSlice,
    isarqualityform: isarqualityform,
    irbaClarification: irbaClarificationReducer,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
