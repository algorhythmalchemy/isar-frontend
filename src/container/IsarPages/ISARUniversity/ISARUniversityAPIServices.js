"use client";
import axios from "axios";

import { CONTENT_TYPE_MULTIPART_FORM_DATA } from "@/lib/apiConstant";
import { getAuthToken } from "@/utils/authTokenManager";

const BASE_URL_ISAR_ANEESH = "http://10.244.2.97:8011/api/auth/isar";
export const BASE_URL_MEDIA =
  "https://naacweb-dcstaging.hyderabad.cdac.in/api/";
const BASE_URL_ISAR_SANDIP = "http://10.244.3.138:8011/api/auth/isar";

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

// UNIVERSITY - Dashboard

// UNIVERSITY - Profile Of University

// UNIVERSITY - Executive Summary
export const submitExecutiveSummary = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitExecutiveSummary/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExecutiveSummary = async (payload) => {
  const instID = "ISD789";
  const path = `university/getExecutiveSummary/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// UNIVERSITY - Extended Profile
export const submitExtendedProfile = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitExtendedProfile/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedProfile = async (payload) => {
  const instID = "ISD789";
  const path = `university/getExtendedProfile/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// UNIVERSITY - Quality Attributes Framework (OAF)
// SECTION: A
// 1. Curriculum
export const submitCurriculum = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitCurriculum/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getCurriculum = async (payload) => {
  const instID = "ISD789";
  const path = `university/getCurriculum/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).get(path, payload);
  return res && res.data ? res.data : null;
};

// 2. Faculty Resources
export const submitFacultyResources = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitFacultyResources/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFacultyResources = async (payload) => {
  const instID = "ISD789";
  const path = `university/getFacultyResources/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).get(path, payload);
  return res && res.data ? res.data : null;
};

// 3. Infrastructure
export const submitInfrastructure = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitInfrastructureDetails/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getInfrastructure = async (payload) => {
  const instID = "ISD789";
  const path = `university/getInfrastructureDetails/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).get(path, payload);
  return res && res.data ? res.data : null;
};

// 4. Financial Resources & Management
export const submitFinancialResourcesManagement = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitFinancialResources/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFinancialResourcesManagement = async () => {
  const instID = "ISD789";
  const path = `/university/getFinancialResources/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: B
// 5. Learning & Teaching
export const submitLearningTeaching = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitLearningandTeaching/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getLearningTeaching = async (payload) => {
  const instID = "ISD789";
  const path = `university/getLearningAndTeaching/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// 6. Extended Curricular Engagements
export const submitExtendedCurricularEngagements = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitExtendedCurricularAndCommunityEngagements/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedCurricularEngagements = async (payload) => {
  const instID = "ISD789";
  const path = `university/getExtendedCurricularAndCommunityEngagements/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// 7. Governance & Administration
export const submitGovernanceAdministration = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitGovernanceAndAdministration/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getGovernanceAdministration = async (payload) => {
  const instID = "ISD789";
  const path = `university/getGovernanceAndAdministration/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).get(path, payload);
  return res && res.data ? res.data : null;
};

// SECTION: C
// 8. Student Outcomes
export const submitStudentOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitStudentOutcome/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_ANEESH).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getStudentOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `university/getStudentOutcome/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// 9. Research & Innovation Outcomes
export const submitResearchInnovationOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitResearchAndInnovationOutcome/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getResearchInnovationOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `university/getResearchAndInnovationOutcome/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// 10. Sustainability Outcomes
export const submitSustainabilityOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitSustainabilityAndGreenInitiatives/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};
export const getSustainabilityOutcomes = async (payload) => {
  const instID = "ISD789";
  const path = `university/getSustainabilityAndGreenInitiatives/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// SECTION: D
// 11. Uniqueness & Impact
export const submitUniquenessImpact = async (payload) => {
  const instID = "ISD789";
  const path = `/university/submitUniqueness/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getUniquenessImpact = async (payload) => {
  const instID = "ISD789";
  const path = `university/getUniqueness/${instID}`;
  const res = await axiosInstance(BASE_URL_ISAR_SANDIP).get(path, payload);
  return res && res.data ? res.data : null;
};

// UNIVERSITY - Student Details
export const submitStudentDetails = async (payload) => {
  const instID = "ISD789";
  const path = `/university/{name}/${instID}`;
  const res = await axiosInstance().post(path, payload);
  return res && res.data ? res.data : null;
};

// EXTRA API
export const uploadFile = async (payload) => {
  const token = getAuthToken();
  const path = `/media/upload`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const PreviewFilePdf = async (mediaId) => {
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
