import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  //Admin Mentor
  records: [],
  totalItems: 0,
  loading: false,
  laodingMentorList: false,
  error: null,
  viewMoreRecords: null,
  isDialogOpen: false,
  rejection: "",
  acceptance: "",
  acceptingRequested: "",
  viewMentorApproved: [],
  viewMentorList: [],

  //User mentor
  ViewInstituteListRequested: [],
  ViewInstituteListAccepted: [],
  viewInstituteListApproved: "",
  viewInstituteMentorDashbaordData: [],
  viewRejectingMentorInstitute: "",
};

const mentorSlice = createSlice({
  name: "mentor",
  initialState,
  reducers: {
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setLoadingMentorList: (state, action) => {
      state.laodingMentorList = action.payload;
    },
    setMentors: (state, action) => {
      state.records = action.payload.records;
      state.totalItems = action.payload.totalItems;
    },

    setViewMore: (state, action) => {
      state.viewMoreRecords = action.payload;
      state.isDialogOpen = true;
    },

    closeViewMoreDialog: (state) => {
      state.isDialogOpen = false;
      state.viewMoreRecords = null;
    },

    setError: (state, action) => {
      state.error = action.payload;
    },

    setAcceptance: (state, action) => {
      state.acceptance = action.payload;
    },

    setRejection: (state, action) => {
      state.rejection = action.payload;
    },
    setAcceptigRequested: (state, action) => {
      state.loading = true;
      state.acceptingRequested = action.payload;
    },
    setViewApprovedMentor: (state, action) => {
      state.loading = true;
      state.viewMentorApproved = action.payload;
      state.totalItems = action.payload.totalItems;
    },
    setMentorList: (state, action) => {
      state.laodingMentorList = true;
      state.viewMentorList = action.payload;
    },

    //user Mentor
    setMentorViewInstituteRequested: (state, action) => {
      state.loading = true;
      state.ViewInstituteListRequested = action.payload;
    },
    setMentorViewInstituteAccepted: (state, action) => {
      state.loading = true;
      state.ViewInstituteListAccepted = action.payload;
    },
    setMentorViewInstituteApproved: (state, action) => {
      state.loading = true;
      state.viewInstituteListApproved = action.payload;
    },

    setViewMentorDashaboardData: (state, action) => {
      state.loading = true;
      state.viewInstituteMentorDashbaordData = action.payload;
    },
    setRejectingMentorInstitute: (state, action) => {
      state.loading = true;
      state.viewRejectingMentorInstitute = action.payload;
    },
  },
});

export const {
  setLoading,
  setMentors,
  setViewMore,
  closeViewMoreDialog,
  setError,
  setAcceptance,
  setRejection,
  setAcceptigRequested,
  setViewApprovedMentor,
  setMentorList,
  setLoadingMentorList,
  //User Mentor
  setMentorViewInstituteRequested,
  setMentorViewInstituteAccepted,
  setMentorViewInstituteApproved,
  setViewMentorDashaboardData,
  setRejectingMentorInstitute,
} = mentorSlice.actions;

export default mentorSlice.reducer;
