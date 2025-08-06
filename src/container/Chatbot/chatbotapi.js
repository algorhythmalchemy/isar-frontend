import { BASE_URL } from "@/lib/apiConstant";
import { getAuthToken } from "@/utils/authTokenManager";
import axios from "axios";
// const BASE_URL_CHATBOT = `https://data.vikaspedia.in/`;
const BASE_URL_CHATBOT = `http://10.244.2.211:8081/`;
const BASE_URL_LIVECHAT = `http://10.244.2.211:6001`;
// const BASE_URL_LIVECHAT = `http://10.244.2.211:5001`;

export const CONTENT_TYPE_MULTIPART_FORM_DATA = "multipart/form-data";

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

export const chatBotBaseApi = async (data) => {
  const path = `/public/chatbot`;
  const res = await axiosInstance(BASE_URL).post(path, data);
  return res && res.data ? res.data : null;
};

export const generateChatBotAudio = async (data) => {
  const path = `/generateCBAudio`;
  const res = await axiosInstance(
    BASE_URL_CHATBOT,
    null,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, data);
  return res && res.data ? res.data : null;
};

export const chatBotGenerateSummary = async (data) => {
  const path = `/generateCBSummary`;
  const res = await axiosInstance(
    BASE_URL_CHATBOT,
    null,
    CONTENT_TYPE_MULTIPART_FORM_DATA
  ).post(path, data);
  return res && res.data ? res.data : null;
};

export const getAdminTransilateKey = async (popularSearchInput, lgn) => {
  const path = `https://inputtools.google.com/request?text=${popularSearchInput}&itc=${lgn}-t-i0-und&num=13&cp=0&cs=1&ie=utf-8&oe=utf-8&app=demopage`;
  const res = await axios.get(path);
  return res && res.data ? res.data : null;
};

// ################################## EXTERNAL APIs START ################################## //

// ************************ Chat Operations ************************ //

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 120000,
});

// Chatbot Logo button
export const initiateChat = async () => {
  const token = getAuthToken();
  try {
    const response = await apiClient.post(
      "/public/chatbot/initiate-chat",
      null,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error initiating chat:", error);
    handleApiError(error);
  }
};

// Clear Button to start a new session
export const startNewChatSession = async (userId) => {
  const token = getAuthToken();

  try {
    const response = await apiClient.post(
      "/public/chatbot/start-new-chat-session",
      null,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: { userId },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error starting new chat session:", error);
    handleApiError(error);
  }
};

// Close button to close the chat and so that a new chat can be initiated
export const endUserChatSession = async (userId) => {
  const token = getAuthToken();

  try {
    const response = await apiClient.post(
      "/public/chatbot/end-user-chat-session",
      null,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        params: { userId },
      }
    );
    return response.data;
  } catch (error) {
    handleApiError(error);
    console.error("Error ending chat session:", error);
  }
};

// ************************ Error Handling ************************ //

const handleApiError = (error) => {
  if (error.response) {
    // Server responded with a status other than 2xx
    console.error("API Error:", error.response.status, error.response.data);
    throw new Error(error.response.data.message || "API request failed");
  } else if (error.request) {
    // Request was made but no response received
    console.error("No response received:", error.request);
    throw new Error("No response from server. Please try again later.");
  } else {
    // Something happened in setting up the request
    console.error("Request setup error:", error.message);
    throw new Error("Error setting up request. Please try again.");
  }
};

// ################################## EXTERNAL APIs END ################################## //

// ################################## Live Chat APIs START ################################## //
const apiClient1 = axios.create({
  baseURL: BASE_URL_LIVECHAT,
  timeout: 120000,
});

export const get_previous_chats = async (agentId, page, perPage) => {
  const path = `/previous_chats?agent_id=${agentId}&page=${page}&per_page=${perPage}`;
  const res = await apiClient1.get(path);
  return res && res.data ? res.data : null;
};

export const LiveChatQueryUpdate = async (payload) => {
  const path = `/queries`;
  const res = await apiClient1.post(path, payload);
  return res && res.data ? res.data : null;
};

export const GetLiveChatQuery = async (status, page, perPage, domain) => {
  const path = `/queries?status=${status}&page=${page}&perPage=${perPage}&domain=${domain}`;
  const res = await apiClient1.get(path);
  return res && res.data ? res.data : null;
};

export const ReslovedQuery = async (Id, resolvedBy, agentId) => {
  const path = `/queries/${Id}/resolve`;
  const res = await apiClient1.put(path, { resolvedBy, agentId });
  return res && res.data ? res.data : null;
};

// ################################## Live Chat APIs END ################################## //
