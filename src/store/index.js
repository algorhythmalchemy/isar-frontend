import { configureStore } from "@reduxjs/toolkit";

import alertReducer from "./alertSlice";
import instituteSlice from "./instituteSlice";
import isarAFCSlice from "./isarAFCSlice";
import isarATCSlice from "./isarATCSlice";
import isarLEUSlice from "./ISARSlices/University/legalEducation";
import isarSKUSlice from "./ISARSlices/University/skillIntensive";
import isarqualityform from "./isarQualitySlice";
import irbaClarificationReducer from "./irbaClarificationSlice";
import universityBasicSlice from "./universityBasicEligibilitySlice";
import uiHelperSlice from "./uiHelperSlice";
import RARATCSLICE from "./ISARSlices/AutonomousCollege/ruralandremote";
import TEIAFCSLICE from "./ISARSlices/AffiliateCollege/teachingIntensive";
import RSATCSLICE from "./ISARSlices/AutonomousCollege/researchintensive";
import MLTATCSLICE from "./ISARSlices/AutonomousCollege/multidisciplinaryeducation";
import RSUSlice from "./ISARSlices/University/researchIntensive";
import TEIUSlice from "./ISARSlices/University/teachingIntensive";
import MLTUSlice from "./ISARSlices/University/multidiscplinary";
import RARUSlice from "./ISARSlices/University/ruralAndRemote";
import TEIATCSlice from "./ISARSlices/AutonomousCollege/teachingintensive";
import CEATC from "./ISARSlices/AutonomousCollege/communityengagement";
import CEAFC from "./ISARSlices/AffiliateCollege/communityEngagement";
import CEUSlice from "./ISARSlices/University/communityEngagement";
import HSUSlice from "./ISARSlices/University/healthScience";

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
    isarleuform: isarLEUSlice,
    isarraratcform: RARATCSLICE,
    isarteiafcform: TEIAFCSLICE,
    isarskuform: isarSKUSlice,
    isarrsatcform: RSATCSLICE,
    isarmltatcform: MLTATCSLICE,
    rs_university: RSUSlice,
    tei_university: TEIUSlice,
    mlt_university: MLTUSlice,
    rar_university: RARUSlice,
    isarteiatcform: TEIATCSlice,
    isarceatcform: CEATC,
    ce_afc_college: CEAFC,
    ce_university: CEUSlice,
    hs_university: HSUSlice,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
