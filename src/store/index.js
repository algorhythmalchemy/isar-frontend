import { configureStore } from "@reduxjs/toolkit";
import uiHelperSlice from "./uiHelperSlice";
import instituteSlice from "./instituteSlice";
import alertReducer from "./alertSlice";
import isarqualityform from "./isarQualitySlice";
import irbaClarificationReducer from "./irbaClarificationSlice";
import universityBasicSlice from "./universityBasicEligibilitySlice";
import isarAFCSlice from "./isarAFCSlice";
import isarATCSlice from "./isarATCSlice";
import isarHSUSlice from "./isarHSUSlice";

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
    isarafcform: isarAFCSlice,
    isaratcform: isarATCSlice,
    isarhsuform: isarHSUSlice,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
