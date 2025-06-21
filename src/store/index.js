import { configureStore } from '@reduxjs/toolkit';
import uiHelperSlice from './uiHelperSlice';
import instituteSlice from './instituteSlice';
import alertReducer from './alertSlice';
// import { loadThemeValueState } from "./preLoadUiHelperSlice";

// const persistedThemeState = loadThemeValueState();
const store = configureStore({
  reducer: {
    ui: uiHelperSlice,
    institute: instituteSlice,
    alert: alertReducer,
  },
  // preloadedState: {
  //   ui: persistedThemeState,
  // },
});

store.subscribe(() => {});

export default store;
