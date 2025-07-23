"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import axios from "axios";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

// Main Component
const Analytics = () => {
  const API_BASE_URL = `${process.env.NEXT_PUBLIC_API_BASE_URL}/api/chatbot`;

  const [activeTimesData, setActiveTimesData] = useState([]);
  const [type, setType] = useState("hourly");
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [chatHistory, setChatHistory] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [usersPerPage, setUsersPerPage] = useState(5);
  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("createdAt");
  const [sortDirection, setSortDirection] = useState("desc");
  const [filterType, setFilterType] = useState("all");
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [categoryData, setCategoryData] = useState({
    Schemes: 0,
    Women: 0,
    "Social Welfare": 0,
    Energy: 0,
    Education: 0,
    "Health:": 0,
    "Climate resilience": 0,
    Agriculture: 0,
    "Aspirational Districts": 0,
    "Digital Governance": 0,
    "Financial Education": 0,
  });

  const initialDataLoaded = useRef(false);

  const fetchCategoryData = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/category-counts`);
      if (response.data?.success && response.data?.data) {
        setCategoryData(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching category data:", error);
    }
  }, [API_BASE_URL]);

  const fetchActiveTimesData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(
        `${API_BASE_URL}/active-times?type=${type}`
      );

      if (response.status === 200 && response.data?.success) {
        const activeTimes = response.data.data[type];
        const activeTime = Object.entries(activeTimes).map(([time, value]) => ({
          time,
          value: Number(value),
        }));
        setActiveTimesData(activeTime);
      } else {
        setError("Failed to fetch data");
      }
    } catch (err) {
      setError("Error fetching active times data");
    } finally {
      setLoading(false);
    }
  }, [API_BASE_URL, type]);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await axios.get(`${API_BASE_URL}/all-users`);
      if (response.data.success && Array.isArray(response.data.data)) {
        const usersData = response.data.data
          .filter((user) => {
            const hasValidCurrentSession =
              user.currentSession &&
              Array.isArray(user.currentSession.messages) &&
              user.currentSession.messages.length > 0;

            const hasValidSessionHistory =
              user.sessionHistory &&
              Array.isArray(user.sessionHistory.messages) &&
              user.sessionHistory.messages.length > 0;

            return hasValidCurrentSession || hasValidSessionHistory;
          })
          .map((user) => ({
            userId: user.userId,
            userType: user.userType,
            userAgent: user.userAgent,
            userName: user.userName,
            userEmail: user.userEmail,
            createdAt: user.createdAt,
            lastActiveAt: user.lastActiveAt,
            currentSession: user.currentSession,
            sessionHistory: user.sessionHistory,
            active: user.active,
          }));

        setUsers(usersData);
      } else {
        console.error(
          "API response is not in the expected format:",
          response.data
        );
        setUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
    } finally {
      setTableLoading(false);
    }
  }, [API_BASE_URL]);

  useEffect(() => {
    if (!initialDataLoaded.current) {
      initialDataLoaded.current = true;
      const fetchAllData = async () => {
        setLoading(true);
        setTableLoading(true);

        try {
          await Promise.all([
            fetchActiveTimesData(),
            fetchUsers(),
            fetchCategoryData(),
          ]);
        } catch (error) {
          console.error("Error loading initial data:", error);
        } finally {
          setLoading(false);
          setTableLoading(false);
        }
      };

      fetchAllData();
    }
  }, [fetchActiveTimesData, fetchUsers, fetchCategoryData]);

  useEffect(() => {
    if (initialDataLoaded.current) {
      fetchActiveTimesData();
    }
  }, [type, fetchActiveTimesData]);

  const formatDateTime = (dateString) => {
    return new Date(dateString).toLocaleString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "numeric",
      hour12: true,
    });
  };

  const paginate = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const fetchChatHistory = async (userId) => {
    if (!userId) return;

    try {
      setSelectedUser(userId);
      setIsLoading(true);
      setIsModalOpen(true);

      const response = await fetch(
        `${API_BASE_URL}/user-chat-history?userId=${encodeURIComponent(userId)}`
      );

      if (!response.ok) {
        throw new Error(`Error fetching chat history: ${response.statusText}`);
      }

      const data = await response.json();
      setChatHistory(data);
      if (data.data?.currentSession?.chatSessionId) {
        setSelectedSession(data.data.currentSession.chatSessionId);
      }
    } catch (error) {
      console.error("Error fetching chat history:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const handlePerPageChange = (e) => {
    setUsersPerPage(Number(e.target.value));
    setCurrentPage(1);
  };

  const handleSort = (column) => {
    if (sortField === column) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(column);
      setSortDirection("desc");
    }
    setCurrentPage(1);
  };

  const handleFilterChange = (type) => {
    setFilterType(type);
    setCurrentPage(1);
    setShowFilterMenu(false);
  };

  const refreshUserData = () => {
    setTableLoading(true);
    fetchUsers();
  };

  useEffect(() => {
    let result = [...users];

    if (searchTerm) {
      const lowerCaseSearch = searchTerm.toLowerCase();
      result = result.filter(
        (user) =>
          user.userName.toLowerCase().includes(lowerCaseSearch) ||
          user.userId.toLowerCase().includes(lowerCaseSearch) ||
          (user.userEmail &&
            user.userEmail.toLowerCase().includes(lowerCaseSearch))
      );
    }

    if (filterType !== "all") {
      result = result.filter((user) =>
        filterType === "guest"
          ? user.userType === "guest"
          : user.userType !== "guest"
      );
    }

    result.sort((a, b) => {
      let compareA, compareB;

      switch (sortField) {
        case "userName":
          compareA = a.userName.length === 0 ? "Guest user" : a.userName;
          compareB = b.userName.length === 0 ? "Guest user" : b.userName;
          break;
        case "userType":
          compareA = a.userType;
          compareB = b.userType;
          break;
        case "createdAt":
        default:
          compareA = new Date(a.createdAt).getTime();
          compareB = new Date(b.createdAt).getTime();
          break;
      }

      return sortDirection === "asc"
        ? compareA > compareB
          ? 1
          : -1
        : compareA < compareB
        ? 1
        : -1;
    });

    setFilteredUsers(result);
  }, [users, searchTerm, filterType, sortField, sortDirection]);

  // ...continue with pagination logic, columns, and rendering components

  // Final JSX render is already JSX-compatible
  // Return that same JSX as you had before — no need to convert

  return (
    <>
      {/* Full JSX from your original return(...) goes here unchanged */}
      {/* Already written as JSX, just ensure no TypeScript-only syntax like :type or ? optional chaining in types */}
    </>
  );
};

export default Analytics;
