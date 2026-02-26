import { configureStore } from "@reduxjs/toolkit";

import alertReducer from "./alertSlice";
import instituteSlice from "./instituteSlice";
import isarAFCSlice from "./isarAFCSlice";
import isarATCSlice from "./isarATCSlice";
import isarqualityform from "./isarQualitySlice";
import irbaClarificationReducer from "./irbaClarificationSlice";
import universityBasicSlice from "./universityBasicEligibilitySlice";
import uiHelperSlice from "./uiHelperSlice";
import HSUSlice from "./ISARSlices/University/healthScience";
import SKUSlice from "./ISARSlices/University/skillIntensive";
import LEUSlice from "./ISARSlices/University/legalEducation";
import RSUSlice from "./ISARSlices/University/researchIntensive";
import CEUSlice from "./ISARSlices/University/communityEngagement";
import TEIUSlice from "./ISARSlices/University/teachingIntensive";
import MLTUSlice from "./ISARSlices/University/multidiscplinary";
import RARUSlice from "./ISARSlices/University/ruralAndRemote";
import TEIAFCSlice from "./ISARSlices/AffiliateCollege/teachingIntensive";
import CEAFCSlice from "./ISARSlices/AffiliateCollege/communityEngagement";
import TEIATCSlice from "./ISARSlices/AutonomousCollege/teachingintensive";
import CEATCSlice from "./ISARSlices/AutonomousCollege/communityengagement";
import RARATCSlice from "./ISARSlices/AutonomousCollege/ruralandremote";
import MLTATCSlice from "./ISARSlices/AutonomousCollege/multidisciplinaryeducation";
import RSATCSlice from "./ISARSlices/AutonomousCollege/researchintensive";
import mentor from "./mentor/mentorSlice";
// import { loadThemeValueState } from "./preLoadUiHelperSlice";

// const persistedThemeState = loadThemeValueState();
const store = configureStore({
  reducer: {
    mentor: mentor,
    ui: uiHelperSlice,
    institute: instituteSlice,
    alert: alertReducer,
    unibasic: universityBasicSlice,
    isarqualityform: isarqualityform,
    irbaClarification: irbaClarificationReducer,
    isarafcform: isarAFCSlice,
    isaratcform: isarATCSlice,

    // ISAR - University Slices
    hs_university: HSUSlice,
    sk_university: SKUSlice,
    le_university: LEUSlice,
    rs_university: RSUSlice,
    ce_university: CEUSlice,
    tei_university: TEIUSlice,
    mlt_university: MLTUSlice,
    rar_university: RARUSlice,

    // ISAR - Affiliate College Slices
    // hs_college: HSAFCSlice,
    // le_college: LEAFCSlice,
    // te_college: TEIAFCSlice,
    tei_college: TEIAFCSlice,
    ce_college: CEAFCSlice,
    // rar_college: RARAFCSlice,
    // mlt_college: MLTAFCSlice,
    // rs_college: RSAFCSlice,

    // ISAR - Autonomous College Slices
    tei_auto_college: TEIATCSlice,
    ce_auto_college: CEATCSlice,
    rar_auto_college: RARATCSlice,
    mlt_auto_college: MLTATCSlice,
    rs_auto_college: RSATCSlice,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
