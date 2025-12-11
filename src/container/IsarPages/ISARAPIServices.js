"use client";

import {
  // BASE_URL_ISAR,
  BASE_URL_MEDIA,
  BASE_URL_PAYMENT_ISAR,
  CONTENT_TYPE_MULTIPART_FORM_DATA,
} from "@/lib/apiConstant";

import { axiosInstance } from "@/lib/axiosApiServices";

import { getAuthToken } from "@/utils/authTokenManager";

const BASE_URL_ISAR = "http://10.244.2.97:8011/api/auth/isar/";
// const BASE_URL_ISAR_ANEESH = "http://10.244.2.97:8011/api/auth/isar/";
// const BASE_URL_ISAR_SANDIP = "http://10.244.3.138:8011/api/auth/isar/";

// ISAR MODULE - Dashboard

// ISAR MODULE - Profile Of University

// ISAR MODULE - Executive Summary
export const submitExecutiveSummary = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitExecutiveSummary/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExecutiveSummary = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getExecutiveSummary/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// ISAR MODULE - Extended Profile
export const submitExtendedProfile = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitExtendedProfile/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedProfile = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getExtendedProfile/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// ISAR MODULE - Quality Attributes Framework (OAF)
// SECTION: A
// 1. Curriculum
export const submitCurriculum = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitCurriculum/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getCurriculum = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getCurriculum/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 2. Faculty Resources
export const submitFacultyResources = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitFacultyResources/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFacultyResources = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getFacultyResources/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 3. Infrastructure
export const submitInfrastructure = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitInfrastructureDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getInfrastructure = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getInfrastructureDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 4. Financial Resources & Management
export const submitFinancialResourcesManagement = async (
  payload,
  id,
  variantType
) => {
  const token = getAuthToken();
  const path = `${variantType}/submitFinancialResources/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFinancialResourcesManagement = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getFinancialResources/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: B
// 5. Learning & Teaching
export const submitLearningTeaching = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitLearningandTeaching/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getLearningTeaching = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getLearningAndTeaching/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 6. Extended Curricular Engagements
export const submitExtendedCurricularEngagements = async (
  payload,
  id,
  variantType
) => {
  const token = getAuthToken();
  const path = `${variantType}/submitExtendedCurricularAndCommunityEngagements/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedCurricularEngagements = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getExtendedCurricularAndCommunityEngagements/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 7. Governance & Administration
export const submitGovernanceAdministration = async (
  payload,
  id,
  variantType
) => {
  const token = getAuthToken();
  const path = `${variantType}/submitGovernanceAndAdministration/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getGovernanceAdministration = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getGovernanceAndAdministration/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: C
// 8. Student Outcomes
export const submitStudentOutcomes = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitStudentOutcome/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getStudentOutcomes = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getStudentOutcome/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 9. Research & Innovation Outcomes
export const submitResearchInnovationOutcomes = async (
  payload,
  id,
  variantType
) => {
  const token = getAuthToken();
  const path = `${variantType}/submitResearchAndInnovationOutcome/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getResearchInnovationOutcomes = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getResearchAndInnovationOutcome/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 10. Sustainability Outcomes
export const submitSustainabilityOutcomes = async (
  payload,
  id,
  variantType
) => {
  const token = getAuthToken();
  const path = `${variantType}/submitSustainabilityAndGreenInitiatives/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getSustainabilityOutcomes = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getSustainabilityAndGreenInitiatives/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: D
// 11. Uniqueness & Impact
export const submitUniquenessImpact = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitUniqueness/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getUniquenessImpact = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getUniqueness/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// ISAR MODULE - Student Details
export const submitStudentDetails = async (payload, id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/submitSurveyDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getStudentDetails = async (id, variantType) => {
  const token = getAuthToken();
  const path = `${variantType}/getSurveyDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// EXTRA API
export const uploadFile = async (payload) => {
  const token = getAuthToken();
  const path = `media/upload`;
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

export const uploadExcelFile = async (payload) => {
  const token = getAuthToken();
  const path = `media/upload-excel`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const uploadSurveyFile = async (payload) => {
  const token = getAuthToken();
  const path = `/media/upload-survey`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const submitPaymentForISAR = async () => {
  const token = getAuthToken();
  const path = `/saveNewDetailsISAR`;
  const res = await axiosInstance(BASE_URL_PAYMENT_ISAR, token).post(path);
  return res && res.data ? res.data : null;
};

export const isarFormStatusChecked = async (varient, instituteId) => {
  const token = getAuthToken();
  const path = `/${varient}/getCompletionStatus/${instituteId}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};
