import { createSlice } from '@reduxjs/toolkit';

const instituteSlice = createSlice({
  name: 'institute',
  initialState: {
    instituteDetails: null,
  },
  reducers: {
    setInstituteDetails: (state, action) => {
      return {
        ...state,
        instituteDetails: action.payload,
      };
    },
  },
});

export const { setInstituteDetails } = instituteSlice.actions;
export default instituteSlice.reducer;
