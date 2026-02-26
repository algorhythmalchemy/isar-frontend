"use client";
import axios from "axios";
import {
  AUTH_URL,
  BASE_URL,
  BASE_URL_FEATURES,
  BASE_URL_INSTITUTE,
  BASE_URL_MASTER,
  BASE_URL_MEDIA,
  CONTENT_TYPE_MULTIPART_FORM_DATA,
  PAYMENT_URL,
  REGESTRATION,
  BASE_URL_UM,
  DASHBOARD_BASE_URL,
  REPORT_URL,
  CHATBOT_BASE_URL,
  CHATBOT_BASE_URL_LIVECHAT,
  BASE_URL_STG,
  BASE_URL_ASSESSOR,
  BASE_URL_COMMITTEE,
  FILTER_URL,
  BASE_URL_FEEDBACK,
} from "./apiConstant";

import { getAuthToken } from "@/utils/authTokenManager";

// ==================== IMPORTS & SETUP ==================== //

export const axiosInstance = (
  baseURL,
  token,
  contentType = "application/json;charset=utf-8",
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
    (error) => Promise.reject(error),
  );

  return instance;
};

// ==================== IMPORTS & SETUP ==================== //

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
  const token = getAuthToken();
  const path = `establish/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// special-status
export const getSpecialStatus = async () => {
  const token = getAuthToken();
  const path = `special-status/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// university-management
export const getUniversityManagementTypes = async () => {
  const token = getAuthToken();
  const path = `university-management/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// genderwise-university
export const getUniversityGenderType = async () => {
  const token = getAuthToken();
  const path = `genderwise-university/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

// discipline-university
export const getDisciplineUniversity = async (state) => {
  const token = getAuthToken();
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
  const token = getAuthToken();
  const path = `getinstitutedetails?registrationId=${registrationId}`;
  const res = await axiosInstance(AUTH_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const fetchAllStates = async () => {
  const path = `state/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER).get(path);
  return res && res.data ? res.data : null;
};

export const fetchStateById = async (stateId) => {
  const path = `state/fetchById/${stateId}`;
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
    CONTENT_TYPE_MULTIPART_FORM_DATA,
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
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).get(path, {
    responseType: "blob", // ← This is key!
  });
  return res?.data ?? null;
};
//Gender by college
export const getCollegeByGender = async () => {
  const token = getAuthToken();
  const path = `college-by-gender/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCollegeByManagement = async () => {
  const token = getAuthToken();
  const path = `/college-management-type/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCollegeByDisciplines = async () => {
  const token = getAuthToken();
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
  const token = getAuthToken();
  const path = `central-ministry/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getStateMinistry = async () => {
  const token = getAuthToken();
  const path = `state-ministry/fetchAll`;
  const res = await axiosInstance(BASE_URL_MASTER, token).get(path);
  return res && res.data ? res.data : null;
};

export const getInstituteDetails = async (instituteId) => {
  const token = getAuthToken();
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
  const path = `media/update-versioned`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const deleteUploadeFile = async (mediaId) => {
  const token = getAuthToken();
  const path = `media/delete/${mediaId}`;
  const res = await axiosInstance(BASE_URL_MEDIA, token).post(path);
  return res?.data ?? null;
};

/* Co-ordinator Clarification Start Here */
export const clarificationStep1 = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/common/update-step-1?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep4 = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/common/update-step-4?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep2College = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/college/update-step-2?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep3College = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/college/update-step-3?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep2University = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/university/update-step-2?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const clarificationStep3University = async (
  payload,
  clarificationId,
  institutionId,
  role = "coordinator",
) => {
  const token = getAuthToken();
  const path = `clarification/university/update-step-3?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getClarificationStepAll = async (
  clarificationId,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `clarification/common/get-all-steps?clarificationId=${clarificationId}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const createClarification = async (tempId, institution_type) => {
  const token = getAuthToken();
  const path = `clarification/common/create-clarification?institutionId=${tempId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path);
  return res && res.data ? res.data : null;
};

export const getAllClarification = async (tempId) => {
  const token = getAuthToken();
  const path = `clarification/common/get-all-clarifications-minified?institutionId=${tempId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const statusClarification = async (
  clarificationId,
  institutionId,
  status,
) => {
  const token = getAuthToken();
  const path = `clarification/common/update-clarification-status?clarificationId=${clarificationId}&institutionId=${institutionId}&status=${status}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path);
  return res && res.data ? res.data : null;
};

export const statusForAssignedInstitutes = async (id, status, payload) => {
  const token = getAuthToken();
  const path = `clarification/common/update-institution-status?institutionId=${id}&status=${status}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getClarificationStep1 = async (clarificationId, institutionId) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-1?clarificationId=${clarificationId}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getClarificationStep4 = async (clarificationId, institutionId) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-4?clarificationId=${clarificationId}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep2College = async (
  clarificationId,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-2?clarificationId=${clarificationId}&institutionType=College&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep2University = async (
  clarificationId,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-2?clarificationId=${clarificationId}&institutionType=University&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep3College = async (
  clarificationId,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-3?clarificationId=${clarificationId}&institutionType=College&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};
export const getClarificationStep3University = async (
  clarificationId,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `clarification/common/get-step-3?clarificationId=${clarificationId}&institutionType=University&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getAssignedInstitutes = async (username) => {
  const token = getAuthToken();
  const path = `irba/getAssignedInstitutes?username=${username}`;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res && res.data ? res.data : null;
};

export const getISARAssignedInstitutes = async (username) => {
  const token = getAuthToken();
  const path = `isar/getAssignedInstitutes?username=${username}`;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCompletedInstitutes = async (username) => {
  const token = getAuthToken();
  const path = `irba/getCompletedInstitutes?username=${username}`;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res && res.data ? res.data : null;
};

export const getSummaryData = async (clarificationId, institutionId) => {
  const token = getAuthToken();
  const path = `clarification/common/get-all-steps-summary?clarificationId=${clarificationId}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res?.data?.data ?? [];
};

export const getInstituteDataByVersion = async (institutionId, version) => {
  const token = getAuthToken();
  const path = `versioning/get-version-data?institutionId=${institutionId}&version=${version}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res?.data?.data ?? [];
};

/* Co-ordinator Clarification Ends */

// ==================== ROLE GROUP APIs ==================== //

// Integrated addRoleGroup
export const addRoleGroup = async (payload) => {
  const token = getAuthToken();
  const path = "role/group/create";
  const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
  return res?.data ?? null;
};

// Integrated getAllRoleGroups
export const getAllRoleGroups = async () => {
  const token = getAuthToken();
  const path = "role/group/get-all";
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res?.data?.data ?? [];
};

// Integrated updateRoleGroup
export const updateRoleGroup = async (payload) => {
  const token = getAuthToken();
  const path = "role/group/update";
  const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
  return res?.data ?? null;
};

// Integrated fetch Roles By RoleGroupId
export const getRolesByRoleGroupId = async (rolegGroupId) => {
  const token = getAuthToken();
  const path = `role/group/get-all-roles?groupId=${rolegGroupId}`;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res?.data?.data ?? [];
};

// Integrated
export const deleteRoleGroup = async (roleGroupId) => {
  const token = getAuthToken();
  const path = `role/group/delete?roleGroupId=${roleGroupId}`;
  const res = await axiosInstance(BASE_URL_UM, token).post(path);
  return res?.data ?? null;
};

// ==================== ROLE APIs ==================== //

// Integrated addRole
export const addRole = async (payload) => {
  const token = getAuthToken();
  const path = "role/create-new";
  const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
  return res?.data ?? null;
};

// Integrated getAllRoles
export const getAllRoles = async () => {
  const token = getAuthToken();
  const path = "role/get-all";
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res?.data?.data ?? [];
};

// Integrated deleteRole
export const deleteRole = async (roleId) => {
  const token = getAuthToken();
  const path = `role/delete?roleId=${roleId}`;
  const res = await axiosInstance(BASE_URL_UM, token).post(path);
  return res?.data ?? null;
};

// ==================== ORGANISATION APIs ==================== //

// Integrated createOrganisation
export const createOrganisation = async (orgData) => {
  try {
    const token = getAuthToken();
    const path = "organisation/create";
    const res = await axiosInstance(BASE_URL_UM, token).post(path, orgData);
    return res?.data ?? null;
  } catch (error) {
    // console.error("Error creating organisation:", error);
    throw error;
  }
};

// Integrated getAllOrganisations
export const getAllOrganisations = async () => {
  try {
    const token = getAuthToken();
    const path = "organisation/get-all-list";
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    return res?.data ?? [];
  } catch (error) {
    // console.error("Error fetching organisations:", error);
    throw error;
  }
};

// Integrated getOrganisationById
export const getOrganisationById = async (orgId) => {
  try {
    if (!orgId) throw new Error("Organisation ID is required");

    const token = getAuthToken();
    const path = `organisation/get-by-id?orgId=${orgId}`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    // console.error(`Error fetching organisation ${orgId}:`, error);
    throw error;
  }
};

// Integrated updateOrganisation
export const updateOrganisation = async (orgDetails) => {
  try {
    const token = getAuthToken();
    const path = "organisation/update";
    const res = await axiosInstance(BASE_URL_UM, token).post(path, orgDetails);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error updating organisation:", error);
    throw error;
  }
};

// Integrated deleteOrganisation
export const deleteOrganisation = async (orgId) => {
  try {
    if (!orgId) throw new Error("Organisation ID is required");
    const token = getAuthToken();
    const path = `organisation/delete?orgId=${orgId}`;
    const res = await axiosInstance(BASE_URL_UM, token).post(path);
    return res?.data ?? null;
  } catch (error) {
    console.error(`Error deleting organisation ${orgId}:`, error);
    // throw error;
  }
};

// ==================== USER APIs ==================== //

export const createUser = async (payload) => {
  const token = getAuthToken();
  const path = "user/create";
  const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
  return res?.data ?? null;
};

export const getAllUsers = async () => {
  try {
    const token = getAuthToken();
    const path = "user/getall";
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    return res?.data?.data ?? [];
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

export const getUsersByRole = async (roleId) => {
  try {
    if (!roleId) throw new Error("Role ID is required");

    const token = getAuthToken();
    const path = `user/get-by-role?roleId=${roleId}`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    return res?.data?.data ?? [];
  } catch (error) {
    console.error(`Error fetching users by role ${roleId}:`, error);
    throw error;
  }
};

export const getUsersByOrganisation = async (orgId) => {
  try {
    if (!orgId) throw new Error("Organization ID is required");

    const token = getAuthToken();
    const path = `user/get-by-org?orgId=${orgId}`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    return res?.data?.data ?? [];
  } catch (error) {
    console.error(`Error fetching users by organization ${orgId}:`, error);
    throw error;
  }
};

export const updateUser = async (payload) => {
  try {
    const token = getAuthToken();
    const path = "user/update";
    const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error updating user:", error);
    throw error;
  }
};

// ************ DEAN AND TEAMLEAD USERS LISTING *************************//

export const getListOfAllUsers = async (orgId, userId) => {
  const token = getAuthToken();
  const path = "/user/" + orgId + "/list/" + userId;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res?.data ?? null;
};

// ************ TEAMLEAD *********************//

// TEAMLEAD : um/institute-to-be-reviewer
export const getListOfInstituteToBeReviewed = async (orgId, userId) => {
  const token = getAuthToken();
  const path = "/institute-reviewer/" + orgId + "/get/" + userId;
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res?.data ?? null;
};

// Assigned Reviewer of Institute : um/institute-reviewer/save
export const assignReviewer = async (payload) => {
  const token = getAuthToken();
  const path = "institute-reviewer/save";
  const res = await axiosInstance(BASE_URL_UM, token).post(path, payload);
  return res?.data ?? null;
};

// ***************** START ADMIN DASHBOARD ***************** //
// Admin Dashboard
export const getDashboardStatistics = async () => {
  try {
    const token = getAuthToken();
    const path = `/statistic`;
    // dashboard(role:"${role}", userId:"${userId}"){
    const graphqlQuery = `query {
      dashboard {
        success
        message
        status
        timestamp
        data {
          cards {
            title
            value
            college
            university
          }
          registrationData {
            all {
              labels
              newRegistration
              total
            }
            today {
              labels
              newRegistration
              total
            }
            lastWeek {
              labels
              newRegistration
              total
            }
            lastMonth {
              labels
              newRegistration
              total
            }
          }
          recentActivities {
            id
            title
            time
            type
            unread
          }
          institutionDistribution {
            name
            value
          }
        }
      }
    }`;

    const res = await axiosInstance(DASHBOARD_BASE_URL, token).post(
      path,
      graphqlQuery,
      {
        headers: {
          "Content-Type": "text/plain",
          Authorization: `Bearer ${token}`,
        },
      },
    );

    if (res.data.errors) {
      console.error("GraphQL Errors:", res.data.errors);
      return null;
    }

    return res.data;
  } catch (error) {
    console.error("Error fetching dashboard statistics:", error);
    throw error;
  }
};

// ***************** END ADMIN DASHBOARD ***************** //

// ADMIN : Performance All Coordinator
export const getPerformanceAllCoordinator = async () => {
  try {
    const token = getAuthToken();
    const path = `irba/performance/all`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    // console.error("Error fetching Coordinators:", error);
    throw error;
  }
};

// ADMIN : Performance All ORT
export const getPerformanceAllORT = async () => {
  try {
    const token = getAuthToken();
    const path = `isar/ort/performance/all`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    // console.error("Error fetching ORT:", error);
    throw error;
  }
};

// ADMIN : Performance All Dean
export const getPerformanceAllDean = async () => {
  try {
    const token = getAuthToken();
    const path = `dean/get/stat`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);
    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    // console.error("Error fetching TeaMlead:", error);
    throw error;
  }
};

export const getPerformanceAllTeamlead = async (deanId) => {
  try {
    if (!deanId) {
      throw new Error("Dean ID is required");
    }
    const token = getAuthToken();
    const path = `teamlead/get/stat/${deanId}`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);

    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    console.error(`Error fetching dean performance for ID ${deanId}:`, error);
    throw error;
  }
};

export const getPerformanceAllReviewer = async (teamleadId) => {
  try {
    if (!teamleadId) {
      throw new Error("Teamlead ID is required");
    }
    const token = getAuthToken();
    const path = `reviewer/get/stat/${teamleadId}`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);

    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    console.error(`Error fetching TL performance for ID ${teamleadId}:`, error);
    throw error;
  }
};

// Coordinator Dashboard
export const getReviewerPerformance = async (reviewerId) => {
  try {
    if (!reviewerId) {
      throw new Error("Reviewer ID is required");
    }
    const token = getAuthToken();
    const path = `irba/reviewer/${reviewerId}/performance`;
    const res = await axiosInstance(BASE_URL_UM, token).get(path);

    if (!res?.data) {
      throw new Error("No data received from API");
    }
    return res.data;
  } catch (error) {
    console.error(
      `Error fetching reviewer performance for ID ${reviewerId}:`,
      error,
    );
    throw error;
  }
};

// Fetch all Institute in dashboard
export const getAllInstitutes = async () => {
  try {
    const token = getAuthToken();
    const path = "user/institute";
    const res = await axiosInstance(BASE_URL_UM, token).get(path);

    return (
      res?.data?.data?.map((user) => ({
        email: user.email,
        firstName: user.firstName,
        mobileno: user.mobile,
        aisheId: user.aisheId,
        orgType: user.orgType,
      })) ?? []
    );
  } catch (error) {
    console.error("Error fetching users:", error);
    throw error;
  }
};

// ***************** END ADMIN DASHBOARD ***************** //

// ***************** SURVEY FEEBBACK START *********************** //
// getSurveySummary
export const getSurveySummary = async (instituteId) => {
  try {
    const token = getAuthToken();
    const path = `forms/survey-status/${instituteId}`;
    const res = await axiosInstance(BASE_URL_FEEDBACK, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching Survey Summary", error);
    throw error;
  }
};

// getFormByUserType
export const getFormByUserType = async (userType) => {
  try {
    const token = getAuthToken();
    const path = `forms/fetch-by-user-type?userType=${userType}`;
    const res = await axiosInstance(BASE_URL_FEEDBACK, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching Form By User Type", error);
    throw error;
  }
};

// getFormSummary
export const getFormSummary = async (data) => {
  try {
    const token = getAuthToken();
    const path = `/forms/form-summary?instituteId=${data.instituteId}&formId=${data.formId}&userType=${data.userType}`;
    const res = await axiosInstance(BASE_URL_FEEDBACK, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching Form Summary", error);
    throw error;
  }
};

// getTextResponses
export const getTextResponses = async (endpoint) => {
  try {
    const token = getAuthToken();
    const path = `..${endpoint}`;
    const res = await axiosInstance(BASE_URL_FEEDBACK, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching Text Responses", error);
    throw error;
  }
};

// ***************** FEEBBACK END *********************** //

// ***************** REPORTS START *********************** //

// All Institute Status List
export const getInstituteStatusList = async () => {
  try {
    const token = getAuthToken();
    const path = `getinstitutestatuslist`;
    const res = await axiosInstance(AUTH_URL, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching user institute list:", error);
    throw error;
  }
};

// All Institute IRBA Report
export const getInstituteIRBAReport = async (instituteId) => {
  try {
    const token = getAuthToken();
    const path = `getInstituteIRBAReport/${instituteId}`;
    const res = await axiosInstance(REPORT_URL, token).get(path);
    return res?.data ?? null;
  } catch (error) {
    console.error("Error fetching All Institute IRBA :", error);
    throw error;
  }
};

// Preview Media
export const PreviewFilePdf = async (mediaId) => {
  const token = getAuthToken();
  const path = `media/preview-file/${mediaId}`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).get(path, {
    responseType: "blob",
  });
  return res?.data ?? null;
};

// Download Media
export const DownloadMedia = async (mediaId) => {
  const token = getAuthToken();
  const path = `media/download/${mediaId}`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).get(path, {
    responseType: "blob",
  });
  return res?.data ?? null;
};

// PaymentDetailsMediaId;
export const getPaymentDetailsMediaId = async (InstituteId) => {
  const token = getAuthToken();
  const path = `payment/getPaymentDetailsMediaId/${InstituteId}/IRBA001`;
  const res = await axiosInstance(REPORT_URL, token).get(path);
  return res?.data ?? null;
};

// Transaction/Payment List
export const getAllPaymentDetails = async () => {
  const token = getAuthToken();
  const path = `getallpaymentDetails`;
  const res = await axiosInstance(PAYMENT_URL, token).get(path);
  return res?.data ?? null;
};

// DownloadPaymentDetails
// /generateExtPaymentPdf/{orderId}/{InstituteId}
export const generateExtPaymentPdf = async (orderId, InstituteId) => {
  const token = getAuthToken();
  const path = `generateExtPaymentPdf/${orderId}/${InstituteId}`;
  const res = await axiosInstance(PAYMENT_URL, token).get(path);
  return res?.data ?? null;
};

// ***************** REPORTS END *********************** //

// ***************** START ADMIN CHATBOT ***************** //

export const getChatbotVisitorCounts = async () => {
  const token = getAuthToken();
  const path = `visitors-count`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
  return res?.data ?? null;
};
export const getChatbotChatCounts = async () => {
  const token = getAuthToken();
  const path = `chat-counts`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
  return res?.data ?? null;
};

export const getChatbotUserGrowth = async () => {
  const token = getAuthToken();
  const path = `user-growth`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
  return res?.data ?? null;
};

export const getChatbotVisitorByDevice = async () => {
  const token = getAuthToken();
  const path = `visitors-by-device`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
  return res?.data ?? null;
};

// start and end date param need to be added
export const getChatbotVisitorTypewise = async (params = {}) => {
  const token = getAuthToken();
  const path = `user-counts-typewise`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path, {
    params,
  });
  return res?.data ?? null;
};

export const getChatbotAllUsers = async () => {
  const token = getAuthToken();
  const path = `all-users`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
  return res?.data ?? null;
};

export const getUserChatHistory = async (userId) => {
  try {
    const token = getAuthToken();
    const path = `user-chat-history?userId=${userId}`;
    const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
    return res?.data?.data ?? [];
  } catch (error) {
    console.error(`Error fetching active time by type ${userId}:`, error);
    throw error;
  }
};

export const getChatbotCategoryCount = async () => {
  const token = getAuthToken();
  const path = `category-counts`;
  const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path, {
    params,
  });
  return res?.data ?? null;
};

export const getActiveTimeByType = async (type) => {
  try {
    const token = getAuthToken();
    const path = `active-times?type=${type}`;
    const res = await axiosInstance(CHATBOT_BASE_URL, token).get(path);
    return res?.data?.data ?? [];
  } catch (error) {
    console.error(`Error fetching active time by type ${type}:`, error);
    throw error;
  }
};

export const GetLiveChatQuery = async (status, page, perPage, domain) => {
  const token = getAuthToken();
  const path = `queries?status=${status}&page=${page}&perPage=${perPage}&domain=${domain}`;
  const res = await axiosInstance(CHATBOT_BASE_URL_LIVECHAT, token).get(path);
  return res && res.data ? res.data : null;
};

export const ReslovedQuery = async (Id, resolvedBy, agentId) => {
  const token = getAuthToken();
  const path = `queries/${Id}/resolve`;
  const res = await axiosInstance(CHATBOT_BASE_URL_LIVECHAT, token).post(path, {
    resolvedBy,
    agentId,
  });
  return res && res.data ? res.data : null;
};

export const getPreviousChats = async (agentId, page, perPage) => {
  const token = getAuthToken();
  const path = `previous_chats?agent_id=${agentId}&page=${page}&per_page=${perPage}`;
  const res = await axiosInstance(CHATBOT_BASE_URL_LIVECHAT, token).get(path);
  return res && res.data ? res.data : null;
};

// ***************** END ADMIN CHATBOT ***************** //

export const submitCollegeStep1 = async (id, payload) => {
  const token = getAuthToken();
  const path = `common/update-step-1?institutionId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const submitCollegeStep4 = async (id, payload) => {
  const token = getAuthToken();
  const path = `common/update-step-4?institutionId=${id}`;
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

export const submitCollegeStep2 = async (id, payload) => {
  const token = getAuthToken();
  const path = `college/update-step-2?institutionId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const submitCollegeStep3 = async (id, payload) => {
  const token = getAuthToken();
  const path = `college/update-step-3?institutionId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const updateUniversityStep2 = async (id, payload) => {
  const token = getAuthToken();
  const path = `university/update-step-2?institutionId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const updateUniversityStep3 = async (id, payload) => {
  const token = getAuthToken();
  const path = `university/update-step-3?institutionId=${id}`;
  const res = await axiosInstance(AUTH_URL, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep1Status = async (clarificationId, payload, role, id) => {
  const token = getAuthToken();
  const path = `/clarification/common/update-step-1?clarificationId=${clarificationId}&role=${role}&institutionId=${id}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep2UniversityStatus = async (
  clarificationId,
  payload,
  role,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `/clarification/university/update-step-2?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep3UniversityStatus = async (
  clarificationId,
  payload,
  role,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `/clarification/university/update-step-3?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep4Status = async (
  clarificationId,
  payload,
  role,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `/clarification/common/update-step-4?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep2CollegeStatus = async (
  clarificationId,
  payload,
  role,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `/clarification/college/update-step-2?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const submitStep3CollegeStatus = async (
  clarificationId,
  payload,
  role,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `/clarification/college/update-step-3?clarificationId=${clarificationId}&role=${role}&institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res?.data ?? null;
};

export const versionDataIRBAClarification = async (
  dataQuery,
  clarificationQuery,
  institutionId,
) => {
  const token = getAuthToken();
  const path = `versioning/get-version-data/v2?institutionId=${institutionId}&dataQuery=${dataQuery}&clarificationQuery=${clarificationQuery}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getInstitutestatusByType = async (instituteId) => {
  const token = getAuthToken();
  const path = `getinstitutestatusbyinstid?instituteId=${instituteId}`;
  const res = await axiosInstance(AUTH_URL, token).get(path);
  return res?.data ?? null;
};

export const getUserInfo = async () => {
  const token = getAuthToken();
  // const path = `um/user/get-by-id`;
  const path = `api/um/user/get-by-id`;
  const res = await axiosInstance(BASE_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const CreateTicket = async (payload) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/create`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getUserTickets = async (categoryId) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/fetch/creator/${categoryId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getReslovedData = async (ticketId) => {
  const token = getAuthToken();
  const path = `/ticketing/comments/fetch/${ticketId}/user/`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getAdminTicketes = async (userId) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/fetch/assignee/${userId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const ReplayMeassageTicket = async (payload) => {
  const token = getAuthToken();
  const path = `/ticketing/comments/create`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const ReslovedDataAdmin = async (ticketId) => {
  const token = getAuthToken();
  const path = `/ticketing/comments/fetch/${ticketId}/admin/`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const GetReplayDataUser = async (ticketId) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/fetch/${ticketId}/user`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const GetReplayDataAdmin = async (ticketId) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/fetch/${ticketId}/admin`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const ClosingIssue = async (ticketId) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/close/${ticketId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path);
  return res && res.data ? res.data : null;
};

export const UploadImges = async (payload) => {
  const token = getAuthToken();

  const path = `/media/upload-image`;
  const res = await axiosInstance(
    BASE_URL_MEDIA,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getSupportData = async (pageno, size) => {
  const token = getAuthToken();
  const path = `/auth/isar/university/getHelpRequests?pageno=${pageno}&size=${size}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const UpadateSupportAnswer = async (payload) => {
  const token = getAuthToken();
  const path = `/auth/isar/university/answerHelpQuestion`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const UpadateIsarHeiResponse = async (
  institutionId = "db9c6f63-f346-446a-b6f8-1027e6f6be1d",
  groupId,
  sectionId,
  questionId,
  payload,
) => {
  const token = getAuthToken();
  const path = `/clarification/v4.1.7/update-question/hei/v1?institutionId=${institutionId}&groupId=${groupId}&sectionId=${sectionId}&questionId=${questionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getIsarHeiResponse = async (institutionId) => {
  const token = getAuthToken();
  const path = `/clarification/v4.1.7/get-hei-data/v1?institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const getIsarHeiSummary = async (institutionId) => {
  const token = getAuthToken();
  const path = `/clarification/v4.1.7/get-summary/hei/v1?institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

export const UpdateIsarHeiStatus = async (institutionId, payload, role) => {
  const token = getAuthToken();
  const path = `/clarification/v4.1.7/update-global-status/v1?institutionId=${institutionId}&role=${role}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getIsarHeiStatus = async (institutionId) => {
  const token = getAuthToken();
  const path = `/clarification/v4.1.7/get-global-status/v1?institutionId=${institutionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

// ==================== Ticket Category APIs ==================== //

export const createTicketCategory = async (payload) => {
  const token = getAuthToken();
  const path = "/ticketing/categories/create";
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const getTicketCategory = async (categoryId = "all") => {
  const token = getAuthToken();
  const path = `/ticketing/categories/fetch/${categoryId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const updateTicketCategory = async (categoryId, payload) => {
  const token = getAuthToken();
  const path = `/ticketing/categories/update/${categoryId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const deleteTicketCategory = async (categoryId) => {
  const token = getAuthToken();
  const path = `/ticketing/categories/delete/${categoryId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path);
  return res?.data ?? null;
};

// ==================== Ticket Category Settings APIs ==================== //

export const createTicketCategorySettings = async (categoryId, payload) => {
  const token = getAuthToken();
  const path = "/ticketing/category-settings/create";

  // Make sure categoryId is inside payload, or add it here if missing
  const fullPayload = {
    categoryId,
    ...payload,
  };

  const res = await axiosInstance(BASE_URL_STG, token).post(path, fullPayload);
  return res?.data ?? null;
};

export const getTicketCategorySettings = async (settingId = "all") => {
  const token = getAuthToken();
  const path = `/ticketing/category-settings/fetch/${settingId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getTicketCategorySettingsByCategoryId = async (categoryId) => {
  const token = getAuthToken();
  const path = `/ticketing/category-settings/fetch/category/${categoryId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const updateTicketCategorySettings = async (settingId, payload) => {
  const token = getAuthToken();
  const path = `/ticketing/category-settings/update/${settingId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const deleteTicketCategorySettings = async (settingId) => {
  const token = getAuthToken();
  const path = `ticketing/category-settings/delete/${settingId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path);
  return res?.data ?? null;
};

// ==================== Ticket Roles APIs ==================== //

export const createTicketRoles = async (payload) => {
  const token = getAuthToken();
  const path = "/ticketing/roles/create";
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const getTicketRoles = async (roleId = "all") => {
  const token = getAuthToken();
  const path = `/ticketing/roles/fetch/${roleId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const updateTicketRoles = async (roleId, payload) => {
  const token = getAuthToken();
  const path = `/ticketing/roles/update/${roleId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const deleteTicketRoles = async (roleId) => {
  const token = getAuthToken();
  const path = `/ticketing/roles/delete/${roleId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path);
  return res?.data ?? null;
};

// ==================== Ticket Staff APIs ==================== //

export const staffCategory = async (payload) => {
  const token = getAuthToken();
  const path = "/ticketing/staff-category/assign";
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const getUser = async () => {
  const token = getAuthToken();
  const path = "/user/getall";
  const res = await axiosInstance(BASE_URL_UM, token).get(path);
  return res && res.data ? res.data : null;
};

export const getCategoriesWithUserId = async (userId) => {
  const token = getAuthToken();
  const path = `/ticketing/staff-category/fetch/categories/${userId}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const escalateTicket = async (ticketId, payload) => {
  const token = getAuthToken();
  const path = `/ticketing/tickets/escalate/${ticketId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

/* Manage Assessor */
export const UpdateNewAssessorDetails = async (payload) => {
  const token = getAuthToken();
  const path = `/bulkupload/excel/assessor-details`;
  const res = await axiosInstance(
    BASE_URL_ASSESSOR,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const updateAssessorDetails = async (payload) => {
  const token = getAuthToken();
  const path = `/assessor/registered-detail/update`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).post(path, payload);
  return res?.data ?? null;
};

export const fetchAssessorDetails = async (pageNo, size) => {
  const token = getAuthToken();
  const path = `/assessor/get-details/registered?pageNo=${pageNo}&size=${size}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).get(path);
  return res?.data ?? null;
};

export const getAssessorDetails = async (pageNo, size) => {
  const token = getAuthToken();
  const path = `/assessor/get-details?pageNo=${pageNo}&size=${size}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).get(path);
  return res?.data ?? null;
};

export const getAssessorDetailsById = async (uid) => {
  const token = getAuthToken();
  const path = `/assessor/get-details/${uid}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).get(path);
  return res?.data ?? null;
};

export const acceptAssessor = async (uid) => {
  const token = getAuthToken();
  const path = `/assessor/${uid}/accepted`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).post(path);
  return res?.data ?? null;
};

export const rejectedAssessor = async (uid) => {
  const token = getAuthToken();
  const path = `/assessor/${uid}/rejected`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).post(path);
  return res?.data ?? null;
};

export const deleteAssessorById = async (uid) => {
  const token = getAuthToken();
  const path = `/assessor/remove/${uid}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).post(path);
  return res?.data ?? null;
};

export const searchAssessorRegistered = async (query) => {
  const token = getAuthToken();
  const path = `/assessor/search-details/registered?search=${query}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).get(path);
  return res?.data ?? null;
};

export const searchAssessorDetails = async (query) => {
  const token = getAuthToken();
  const path = `/assessor/search-details?search=${query}`;
  const res = await axiosInstance(BASE_URL_ASSESSOR, token).get(path);
  return res?.data ?? null;
};

export const getTicketForAdmin = async () => {
  const token = getAuthToken();
  const path = "ticketing/tickets/fetch/all/admin";
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getFilterDropdown = async () => {
  const token = getAuthToken();
  const path = "question/getInstitiuteOptions";
  const res = await axiosInstance(FILTER_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const getQuestion = async (variantId, sectionId) => {
  const token = getAuthToken();
  const path = `question?instituteId=1&variantId=${variantId}&sectionId=${sectionId}`;
  const res = await axiosInstance(FILTER_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const getSearchQuestion = async (text) => {
  const token = getAuthToken();
  const path = `question/search?text=${text}`;
  const res = await axiosInstance(FILTER_URL, token).get(path);
  return res && res.data ? res.data : null;
};
export const getSearchOptions = async (text) => {
  const token = getAuthToken();
  const path = `question/searchOptions?text=${text}`;
  const res = await axiosInstance(FILTER_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const toMappedTheQuestions = async (payload) => {
  const path = `question/mapOptionsToQuestion`;
  const res = await axiosInstance(FILTER_URL).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getHeiMeetingDates = async (instituteId) => {
  const token = getAuthToken();
  const path = `api/meeting/meetinggroup/fetch-byinstitute/${instituteId}`;
  const res = await axiosInstance(BASE_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const submitHeiMeetingDates = async (payload) => {
  const token = getAuthToken();
  const path = `api/meeting/meetinggroup/saveFinalMeetingDate?finalDate=${payload}`;
  const res = await axiosInstance(BASE_URL, token).post(path);
  return res && res.data ? res.data : null;
};

export const extendDateForClarification = async (
  payload,
  institutionId,
  extensionId,
) => {
  const token = getAuthToken();
  const path = `due-date/req3/db2.0.0/take-action/v1?institutionId=${institutionId}&extensionId=${extensionId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const requestextendDateForClarification = async (
  institutionId,
  clarificationId,
  payload,
) => {
  const token = getAuthToken();
  const path = `due-date/req3/db2.0.0/extend/v1?institutionId=${institutionId}&clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).post(path, payload);
  return res && res.data ? res.data : null;
};

export const getListOfAllExtensions = async (
  institutionId,
  clarificationId,
) => {
  const token = getAuthToken();
  const path = `due-date/req3/db2.0.0/get-list-of-all-extensions/v1?institutionId=${institutionId}&clarificationId=${clarificationId}`;
  const res = await axiosInstance(BASE_URL_FEATURES, token).get(path);
  return res && res.data ? res.data : null;
};

//Fetch Files for the admin
export const getFilesViewDashaboard = async (page, pageSize) => {
  const token = getAuthToken();
  const path = `api/media/admin/allfiles?pageNumber=${page}&pageSize=${pageSize}`;
  const res = await axiosInstance(BASE_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const getFilesByuserIDDashaboard = async (userId, page, pageSize) => {
  const token = getAuthToken();
  const path = `api/media/admin/user/${userId}?pageNumber=${page}&pageSize=${pageSize}`;
  const res = await axiosInstance(BASE_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const getFilesByuserIdAndSize = async (userId) => {
  const token = getAuthToken();
  const path = `api/media/admin/user/${userId}`;
  const res = await axiosInstance(BASE_URL, token).get(path);
  return res && res.data ? res.data : null;
};

export const previewFileById = async (mediaId) => {
  const token = getAuthToken();
  const path = `/api/media/preview-file/${mediaId}`;
  const res = await axiosInstance(
    BASE_URL,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).get(path, {
    responseType: "blob",
  });
  return res?.data ?? null;
};

// Download Media
export const downloadPreviewFileById = async (mediaId) => {
  const token = getAuthToken();
  const path = `/api/media/download/${mediaId}`;
  const res = await axiosInstance(
    BASE_URL,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).get(path, {
    responseType: "blob",
  });
  return res?.data ?? null;
};

//get Isar Reports

export const getIsarReportsById = async (instituteId) => {
  const token = getAuthToken();
  const path = `/getInstituteISARReport/${instituteId}`;
  const res = await axiosInstance(REPORT_URL, token).get(path);
  return res?.data ?? null;
};

// PaymentDetailsMediaId;
export const getPaymentDetailsMediaIdIsar = async (InstituteId) => {
  const token = getAuthToken();
  const path = `payment/getPaymentDetailsMediaId/${InstituteId}/ISAR001`;
  const res = await axiosInstance(REPORT_URL, token).get(path);
  return res?.data ?? null;
};
export const getCertificateMediaId = async (InstituteId) => {
  const token = getAuthToken();
  const path = `certificate/gencert/${InstituteId}/accreditation`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res?.data ?? null;
};

/* Manage Committee */
export const UpdateNewCommitteeDetails = async (payload) => {
  const token = getAuthToken();
  const path = `/bulkupload/excel/sc-committee-details`;
  const res = await axiosInstance(
    BASE_URL_COMMITTEE,
    token,
    CONTENT_TYPE_MULTIPART_FORM_DATA,
  ).post(path, payload);
  return res && res.data ? res.data : null;
};

export const updateCommitteeDetails = async (payload) => {
  const token = getAuthToken();
  const path = `/user/registered-detail/update`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).post(
    path,
    payload,
  );
  return res?.data ?? null;
};

export const fetchCommitteeDetails = async (pageNo, size) => {
  const token = getAuthToken();
  const path = `/user/get-details/registered?pageNo=${pageNo}&size=${size}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).get(path);
  return res?.data ?? null;
};

export const deleteCommitteeById = async (uid) => {
  const token = getAuthToken();
  const path = `/user/delete/${uid}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).post(path);
  return res?.data ?? null;
};

export const getCommitteeDetails = async (pageNo, size) => {
  const token = getAuthToken();
  const path = `/user/get-details?pageNo=${pageNo}&size=${size}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).get(path);
  return res?.data ?? null;
};

export const searchCommitteeRegistered = async (query) => {
  const token = getAuthToken();
  const path = `/user/search-details/registered?search=${query}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).get(path);
  return res?.data ?? null;
};

export const searchCommitteeDetails = async (query) => {
  const token = getAuthToken();
  const path = `/user/search-details?search=${query}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).get(path);
  return res?.data ?? null;
};

export const getCommitteeDetailsById = async (uid) => {
  const token = getAuthToken();
  const path = `/user/get-details/${uid}`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).get(path);
  return res?.data ?? null;
};

export const acceptCommittee = async (uid) => {
  const token = getAuthToken();
  const path = `/user/${uid}/accepted`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).post(path);
  return res?.data ?? null;
};

export const rejectedCommittee = async (uid) => {
  const token = getAuthToken();
  const path = `/user/${uid}/rejected`;
  const res = await axiosInstance(BASE_URL_COMMITTEE, token).post(path);
  return res?.data ?? null;
};

export const CreateMeetingProcessOwner = async (payload) => {
  const token = getAuthToken();
  const path = "/meeting/meetings/create";
  const res = await axiosInstance(BASE_URL_STG, token).post(path, payload);
  return res?.data ?? null;
};

export const getHelpRequestsCount = async () => {
  const token = getAuthToken();
  const path = `auth/isar/university/getHelpRequestsCount`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getSupportDataStatus = async (pageno, size, status) => {
  const token = getAuthToken();
  // Ensure status is passed correctly in the URL
  const path = `auth/isar/university/getHelpRequests?pageno=${pageno}&size=${size}&status=${status}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

//Mentor support
export const getApprovedMentorList = async (instituteId, pageno, size) => {
  const token = getAuthToken();
  const path = `/mentor/approved/get-all/institute/${instituteId}?pageNo=${pageno}&size=${size}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const getMentorDetails = async (id) => {
  const token = getAuthToken();
  const path = `mentor/profile-details/${id}`;
  const res = await axiosInstance(BASE_URL_STG, token).get(path);
  return res && res.data ? res.data : null;
};

export const requestMentorShip = async (mentorId, instituteId) => {
  const token = getAuthToken();
  const path = `/mentor/uuid/${mentorId}/institute/request/${instituteId}`;
  const res = await axiosInstance(BASE_URL_STG, token).post(path);
  return res && res.data ? res.data : null;
};
