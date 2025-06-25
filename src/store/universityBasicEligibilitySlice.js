import { createSlice } from '@reduxjs/toolkit';
const initialState = {
  isUpload: false,
  isMinirity: false,
  isAishe: false,
};

const universityBasicSlice = createSlice({
  name: 'unibasic',
  initialState,
  reducers: {
    setUploadFileTitle(state, action) {
      return {
        ...state,
        isUpload: action.payload,
      };
    },
    setIsMinirity(state, action) {
      return {
        ...state,
        isMinirity: action.payload,
      };
    },
    setIsAishe(state, action) {
      return {
        ...state,
        isAishe: action.payload,
      };
    },
  },
});

export const { setUploadFileTitle, setIsMinirity, setIsAishe } = universityBasicSlice.actions;
export default universityBasicSlice.reducer;
