import axios from "axios";
import {
  setLoading,
  setMentors,
  setViewMore,
  setError,
  setAcceptance,
  setRejection,
  closeViewMoreDialog,
  setViewApprovedMentor,
  setMentorList,
  setLoadingMentorList,
  //User Mentor
  setMentorViewInstituteApproved,
  setMentorViewInstituteRequested,
  setMentorViewInstituteAccepted,
  setViewMentorDashaboardData,
  setRejectingMentorInstitute,
} from "./mentorSlice";
import { BASE_URL_STG } from "@/lib/apiConstant";

//Mentor Admin Api
export const fetchMentors =
  ({ page, size }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const res = await axios.get(
        `${BASE_URL_STG}mentor/registered/get-all?pageNo=${page}&size=${size}`,
      );

      dispatch(
        setMentors({
          records: res.data.data.records,
          totalItems: res.data.data.totalItems,
        }),
      );
    } catch (err) {
      dispatch(setError(err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const fetchViewMore = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await axios.get(`${BASE_URL_STG}mentor/profile-details/${id}`);

    dispatch(setViewMore(res.data.data[0]));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const acceptMentor = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await axios.post(`${BASE_URL_STG}mentor/details/${id}/accept`);
    dispatch(setAcceptance(res.data.data));
    dispatch(closeViewMoreDialog());
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const rejectMentor = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await axios.post(`${BASE_URL_STG}mentor/details/${id}/reject`);
    dispatch(setRejection(res.data.data));
    dispatch(closeViewMoreDialog());
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const ViewApprovedMentors =
  ({ page, size }) =>
  async (dispatch) => {
    dispatch(setLoading(true));
    try {
      const res = await axios.get(
        `${BASE_URL_STG}mentor/approved/get-all?pageNo=${page}&size=${size}`,
      );
      dispatch(setViewApprovedMentor(res.data.data));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const fetchMentoList = (id) => async (dispatch) => {
  dispatch(setLoadingMentorList(true));
  try {
    const res = await axios.get(
      `${BASE_URL_STG}mentor/uuid/${id}/admin/institute/list`,
    );
    console.log("res", res);
    dispatch(setMentorList(res?.data?.data));
  } catch (error) {
    dispatch(setError(error.message));
  } finally {
    dispatch(setLoadingMentorList(false));
  }
};

//Users mentor Api Calling
export const mentorViewInstituteListRequested = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const payload = {
      params: {
        status: "REQUEST",
      },
    };
    const res = await axios.get(
      `${BASE_URL_STG}mentor/uuid/${id}/institute/list`,
      payload,
    );
    dispatch(setMentorViewInstituteRequested(res.data.data));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const mentorViewInstituteListAccepted = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const payload = {
      params: {
        status: "ACCEPT",
      },
    };
    const res = await axios.get(
      `${BASE_URL_STG}mentor/uuid/${id}/institute/list`,
      payload,
    );
    dispatch(setMentorViewInstituteAccepted(res.data.data));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const acceptingMentorbyInstituteRequested =
  (mentorId, InstituteId) => async (dispatch) => {
    console.log("mentorId", mentorId, InstituteId);
    dispatch(setLoading(true));
    try {
      const res = await axios.post(
        `${BASE_URL_STG}mentor/uuid/${mentorId}/institute/approve/${InstituteId}`,
      );
      dispatch(setMentorViewInstituteRequested(res.data.data));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const rejectingMentorbyInstituteRequested =
  (mentorId, InstituteId) => async (dispatch) => {
    console.log("mentorId", mentorId, InstituteId);
    dispatch(setLoading(true));
    try {
      const res = await axios.post(
        `${BASE_URL_STG}mentor/uuid/${mentorId}/institute/reject/${InstituteId}`,
      );
      dispatch(setRejectingMentorInstitute(res.data.data));
    } catch (error) {
      dispatch(setError(error.message));
    } finally {
      dispatch(setLoading(false));
    }
  };

export const ViewMentorApprovedInstituteList = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await axios.get(
      `${BASE_URL_STG}mentor/uuid/${id}/institute/list`,
    );
    dispatch(setMentorViewInstituteRequested(res.data.data));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};

export const ViewMentorDashboard = (id) => async (dispatch) => {
  dispatch(setLoading(true));
  try {
    const res = await axios.get(
      `${BASE_URL_STG}mentor/uuid/${id}/institute-summary`,
    );
    dispatch(setViewMentorDashaboardData(res.data.data));
  } catch (err) {
    dispatch(setError(err.message));
  } finally {
    dispatch(setLoading(false));
  }
};
