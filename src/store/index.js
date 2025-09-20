import { configureStore } from "@reduxjs/toolkit";

import alertReducer from "./alertSlice";
import instituteSlice from "./instituteSlice";
import isarAFCSlice from "./isarAFCSlice";
import isarATCSlice from "./isarATCSlice";
import isarHSUSlice from "./isarHSUSlice";
import isarLEUSlice from "./isarLEUSlice";
import isarSKUSlice from "./isarSKUSlice";
import isarqualityform from "./isarQualitySlice";
import irbaClarificationReducer from "./irbaClarificationSlice";
import universityBasicSlice from "./universityBasicEligibilitySlice";
import uiHelperSlice from "./uiHelperSlice";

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
    isarleuform: isarLEUSlice,
    isarskuform: isarSKUSlice,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
