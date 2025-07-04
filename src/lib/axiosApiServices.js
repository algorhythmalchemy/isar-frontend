"use client";
import axios from "axios";
import {
  AUTH_URL,
  BASE_URL,
  BASE_URL_FEATURES,
  BASE_URL_INSTITUTE,
  BASE_URL_MASTER,
  BASE_URL_MEDIA,
  BASE_URL_STG,
  CONTENT_TYPE_MULTIPART_FORM_DATA,
  KeyCloakBase,
  PAYMENT_URL,
  REGESTRATION,
} from "./apiConstant";

import { getAuthToken } from "@/utils/authTokenManager";

const token = getAuthToken();
console.log("token fron api services", token);

const axiosInstance = (
  baseURL,
  token,
  contentType = "application/json;charset=utf-8"
) => {
  const instance = axios.create({
    baseURL,
    timeout: 120000,
    headers: {
      "Content-Type": contentType,
      "Access-Control-Allow-Origin": "*",
      "X-REALM": "naac2",
    },
  });

  instance.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error) => Promise.reject(error)
  );

  return instance;
};

export const addAccountCreadtionForm = async (payload) => {
  const path = `create`;
  const res = await axiosInstance(REGESTRATION).post(path, payload);
  return res && res.data ? res.data : null;
};

export const sendOtp = async (payload) => {
  const path = `sendotp`;
  const res = await axiosInstance(REGESTRATION).post(path, payload);
  return res && res.data ? res.data : null;
};

export const VerifyOtp = async (payload) => {
  const path = `validateotp`;
  const res = await axiosInstance(REGESTRATION).post(path, payload);
  return res && res.data ? res.data : null;
};

// establish
export const getEstablishUniFetchAll = async (state) => {
  const path = `establish/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// special-status
export const getSpecialStatus = async () => {
  const path = `special-status/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// university-management
export const getUniversityManagementTypes = async () => {
  const path = `university-management/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// genderwise-university
export const getUniversityGenderType = async () => {
  const path = `genderwise-university/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// discipline-university
export const getDisciplineUniversity = async (state) => {
  const path = `university-discipline/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getsraRecognizationFirstDropdown = async () => {
  const path = `sras/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const getacadamicProgrammeLevel = async () => {
  const path = `program-level/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const getAcdamicDegree = async (level) => {
  const path = `/programs/fetchProgramByLevel/${level}`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const getsraRecognizationLevels = async () => {
  const path = `sras/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

/* payment getway URL */
export const makePaymentForIRBA = async (payload) => {
  const path = `saveNewDetails`;
  const res = await axiosInstance(PAYMENT_URL).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getinstitutedetails = async (registrationId) => {
  const path = `getinstitutedetails?registrationId=${registrationId}`;
  const res = await axiosInstance(AUTH_URL).get(path);
  return res && res.data ? res.data : null;
};

export const fetchAllStates = async () => {
  const path = `state/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};
export const fetchDistrictByStateId = async (stateId) => {
  const path = `district/fetchDistrictByStateId/${stateId}`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const UploadFile = async (payload) => {
  const token = getAuthToken();

  const path = `/media/upload`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const verifyAisheid = async (id) => {
  const path = `/get-institute-details-from-aisheid?aisheId=${id}`;
  const res = await axiosInstance(REGESTRATION).get(path);
  return res && res.data ? res.data : null;
};

export const downloadTemplate = async (id) => {
  const path = `/get-institute-details-from-aisheid?aisheId=${id}`;
  const res = await axiosInstance(REGESTRATION).get(path);
  return res && res.data ? res.data : null;
};

//SRA Recognazation
export const sraRecognazationFetchAll = async (id) => {
  const path = `/sras/fetchAll`;
  const res = await axiosInstance(AUTH_URL).get(path);
  return res && res.data ? res.data : null;
};

//University
export const universityFetchAll = async (state) => {
  const path = `/university/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const PreviewFile = async (mediaId) => {
  const token = getAuthToken();

  const path = `media/preview-file/${mediaId}`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).get(path, {
    responseType: "blob", // ← This is key!
  });
  return res?.data ?? null;
};
//Gender by college
export const getCollegeByGender = async () => {
  const path = `college-by-gender/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCollegeByManagement = async () => {
  const path = `/college-management-type/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCollegeByDisciplines = async () => {
  const path = `/college-discipline/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getUniversityByStateId = async (stateId) => {
  const path = `/university/fetchUniversitiesByState/${stateId}`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const getStatusOfAllitation = async () => {
  const path = `/affiliation-status/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const getCentralMinistry = async () => {
  const path = `central-ministry/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getStateMinistry = async () => {
  const path = `state-ministry/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getInstituteDetails = async (instituteId) => {
  const path = `im/getinstitutedetailsbyid?instituteId=${instituteId}`;
  const header = "X-REALM";
  const headerValue = "naac2";
  const res = await axiosInstance(BASE_URL_INSTITUTE, token).get(path);
  return res && res.data ? res.data : null;
};

// export const fetchAccountDetails= async()=>{
//    const path = `/realms/naac2/account`;
//   const res = await axiosInstance(KeyCloakBase, token).get(path);
//   return res && res.data ? res.data : null;
// }

export const UpdateNewFile = async (payload) => {
  const token = getAuthToken();
  const path = `/update`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const deleteUploadeFile = async (mediaId) => {
  const token = getAuthToken();
  const path = `/delete/${mediaId}`;
  const res = await axiosInstance(BASE_URL_MEDIA, token).post(path);
  return res?.data ?? null;
};

export const clarificationStep1 = async (payload, clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/update-step-1?clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep4 = async (payload, clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/update-step-4?clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep2College = async (payload, clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/update-step-2?clarificationId=${clarificationId}&institutionType=College`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep3College = async (payload, clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/update-step-3?clarificationId=${clarificationId}&institutionType=College`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep2University = async (
  payload,
  clarificationId
) => {
  const token = getAuthToken();
  const path = `clarification/update-step-2?clarificationId=${clarificationId}&institutionType=University`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep3University = async (
  payload,
  clarificationId
) => {
  const token = getAuthToken();
  const path = `clarification/update-step-3?clarificationId=${clarificationId}&institutionType=University`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getClarificationStepAll = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-all-steps?clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getClarificationStep1 = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-1?clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getClarificationStep4 = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-4?clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep2College = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-2?clarificationId=${clarificationId}&institutionType=College`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep2University = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-2?clarificationId=${clarificationId}&institutionType=University`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep3College = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-3?clarificationId=${clarificationId}&institutionType=College`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep3University = async (clarificationId) => {
  const token = getAuthToken();
  const path = `clarification/get-step-3?clarificationId=${clarificationId}&institutionType=University`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getAssignedInstitutes = async (username) => {
  const token = getAuthToken();
  const path = `/um/irba/getAssignedInstitutes?username=${username}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const createClarification = async (tempId, institution_type) => {
  const token = getAuthToken();
  const path = `clarification/create-clarification?institutionId=${tempId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path);
  return res && res.data ? res.data : null;
};

export const getAllClarification = async (tempId) => {
  const token = getAuthToken();
  const path = `clarification/get-all-clarifications-minified?institutionId=${tempId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const statusClarification = async (clarificationId, status) => {
  const token = getAuthToken();
  const path = `clarification/update-status?clarificationId=${clarificationId}&status=${status}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path);
  return res && res.data ? res.data : null;
};

export const statusForAssignedInstitutes = async (id, status) => {
  // const token = getAuthToken();
  // const path = `clarification/update-status?clarificationId=${clarificationId}&status=${status}`;
  // const res = await axiosInstance(BASE_URL_FEATURES, token).post(path);
  // return res && res.data ? res.data : null;
  return true;
};

export const submitCollegeStep1 = async (id, payload) => {
  const token = getAuthToken();
  const path = `common/update-step-1?instituteId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const submitCollegeStep4 = async (id, payload) => {
  const token = getAuthToken();
  const path = `common/update-step-4?instituteId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const getInstituteDetailsForID = async (instituteId) => {
  const token = getAuthToken();
  const path = `getinstitutedetailsbyid?instituteId=${instituteId}`;
  const header = "X-REALM";
  const headerValue = "naac2";
  const res = await axiosInstance(AUTH_URL, token).get(path);
  return res && res.data ? res.data : null;
};
