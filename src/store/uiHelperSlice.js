import darkTheme from '@/styles/darkTheme';
import lightTheme from '@/styles/lightTheme';
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  loader: Boolean(false),
  session: Boolean(false),
  themeValues: lightTheme,
  themeMode: Boolean(false),
};

const uiHelperSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setLoader(state, action) {
      return {
        ...state,
        loader: Boolean(action.payload),
      };
    },
    setThemeMode(state, action) {
      if (Boolean(action.payload)) {
        return {
          ...state,
          themeMode: Boolean(action.payload),
          themeValues: darkTheme,
        };
      }
      return {
        ...state,
        themeMode: Boolean(action.payload),
        themeValues: lightTheme,
      };
    },
    setSession(state, action) {
      return {
        ...state,
        session: Boolean(action.payload),
      };
    },
    setThemeValues: (state, action) => {
      return {
        ...state,
        themeValues: action.payload,
        themeMode: false,
      };
    },
  },
});

export const { setLoader, setSession, setThemeValues, setThemeMode } = uiHelperSlice.actions;
export default uiHelperSlice.reducer;
