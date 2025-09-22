"use client";

import {
  BASE_URL_ISAR,
  BASE_URL_MEDIA,
  BASE_URL_PAYMENT_ISAR,
  CONTENT_TYPE_MULTIPART_FORM_DATA,
} from "@/lib/apiConstant";

import { axiosInstance } from "@/lib/axiosApiServices";

import { getAuthToken } from "@/utils/authTokenManager";

// const BASE_URL_ISAR = "http://10.244.2.97:8011/api/auth/isar";
// const BASE_URL_ISAR_ANEESH = "http://10.244.2.97:8011/api/auth/isar/";
// const BASE_URL_ISAR_SANDIP = "http://10.244.3.138:8011/api/auth/isar/";

// LEGAL EDUCATION UNIVERSITY - Dashboard

// LEGAL EDUCATION UNIVERSITY - Profile Of Health Science University

// LEGAL EDUCATION UNIVERSITY - Executive Summary
export const submitExecutiveSummary = async (payload, id) => {
  const token = getAuthToken();
  const path = `legal-education-university/submitExecutiveSummary/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExecutiveSummary = async (id) => {
  const token = getAuthToken();
  const path = `legal-education-university/getExecutiveSummary/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// LEGAL EDUCATION UNIVERSITY - Extended Profile
export const submitExtendedProfile = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitExtendedProfile/${id}`;
  const path = `/form/${id}/sections/0`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedProfile = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getExtendedProfile/${id}`;
  const path = `/form/${id}/sections/0`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// LEGAL EDUCATION UNIVERSITY - Quality Attributes Framework (OAF)
// SECTION: A
// 1. Curriculum
export const submitCurriculum = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitCurriculum/${id}`;
  const path = `/form/${id}/sections/1`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getCurriculum = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getCurriculum/${id}`;
  const path = `/form/${id}/sections/1`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 2. Faculty Resources
export const submitFacultyResources = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitFacultyResources/${id}`;
  const path = `/form/${id}/sections/2`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFacultyResources = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getFacultyResources/${id}`;
  const path = `/form/${id}/sections/2`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 3. Infrastructure
export const submitInfrastructure = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitInfrastructureDetails/${id}`;
  const path = `/form/${id}/sections/3`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getInfrastructure = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getInfrastructureDetails/${id}`;
  const path = `/form/${id}/sections/3`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 4. Financial Resources & Management
export const submitFinancialResourcesManagement = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitFinancialResources/${id}`;
  const path = `/form/${id}/sections/4`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getFinancialResourcesManagement = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getFinancialResources/${id}`;
  const path = `/form/${id}/sections/4`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: B
// 5. Learning & Teaching
export const submitLearningTeaching = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitLearningandTeaching/${id}`;
  const path = `/form/${id}/sections/5`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getLearningTeaching = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getLearningAndTeaching/${id}`;
  const path = `/form/${id}/sections/5`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 6. Extended Curricular Engagements
export const submitExtendedCurricularEngagements = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitExtendedCurricularAndCommunityEngagements/${id}`;
  const path = `/form/${id}/sections/6`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getExtendedCurricularEngagements = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getExtendedCurricularAndCommunityEngagements/${id}`;
  const path = `/form/${id}/sections/6`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 7. Governance & Administration
export const submitGovernanceAdministration = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitGovernanceAndAdministration/${id}`;
  const path = `/form/${id}/sections/7`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getGovernanceAdministration = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getGovernanceAndAdministration/${id}`;
  const path = `/form/${id}/sections/7`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: C
// 8. Student Outcomes
export const submitStudentOutcomes = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitStudentOutcome/${id}`;
  const path = `/form/${id}/sections/8`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getStudentOutcomes = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getStudentOutcome/${id}`;
  const path = `/form/${id}/sections/8`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 9. Research & Innovation Outcomes
export const submitResearchInnovationOutcomes = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitResearchAndInnovationOutcome/${id}`;
  const path = `/form/${id}/sections/9`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getResearchInnovationOutcomes = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getResearchAndInnovationOutcome/${id}`;
  const path = `/form/${id}/sections/9`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// 10. Sustainability Outcomes
export const submitSustainabilityOutcomes = async (payload, id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/submitSustainabilityAndGreenInitiatives/${id}`;
  const path = `/form/${id}/sections/10`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getSustainabilityOutcomes = async (id) => {
  const token = getAuthToken();
  // const path = `legal-education-university/getSustainabilityAndGreenInitiatives/${id}`;
  const path = `/form/${id}/sections/10`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// SECTION: D
// 11. Uniqueness & Impact
export const submitUniquenessImpact = async (payload, id) => {
  const token = getAuthToken();
  const path = `legal-education-university/submitUniqueness/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getUniquenessImpact = async (id) => {
  const token = getAuthToken();
  const path = `legal-education-university/getUniqueness/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
  return res && res.data ? res.data : null;
};

// LEGAL EDUCATION UNIVERSITY - Student Details
export const submitStudentDetails = async (payload, id) => {
  const token = getAuthToken();
  const path = `legal-education-university/submitSurveyDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getStudentDetails = async (id) => {
  const token = getAuthToken();
  const path = `legal-education-university/getSurveyDetails/${id}`;
  const res = await axiosInstance(BASE_URL_ISAR, token).get(path);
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

export const uploadExcelFile = async (payload) => {
  const token = getAuthToken();
  const path = `/media/survey-upload`;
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

export const submitPaymentForISARLEU = async () => {
  const token = getAuthToken();
  const path = `/saveNewDetailsISAR`;
  const res = await axiosInstance(BASE_URL_PAYMENT_ISAR, token).post(path);
  return res && res.data ? res.data : null;
};
