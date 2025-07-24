"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { Line, Bar } from "react-chartjs-2";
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
// import {
//   Card,
//   CardContent,
//   CardHeader,
//   CardTitle,
// } from "@/components/Basic/Card";
import axios from "axios";
// import { saveAs } from "file-saver";
// import DataTable from "react-data-table-component";
// import Answer from "@/components/Basic/Answer";
// import {
//   Filter,
//   RefreshCw,
//   Download,
//   Search,
//   X,
//   MessageSquare,
//   Clock,
//   User,
//   Inbox,
//   Bot,
// } from "lucide-react";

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

  const fetchCategoryData = async () => {
    setLoading(true);
    try {
      const data = await getChatbotCategoryCount();
      if (response.data?.success && response.data?.data) {
        setCategoryData(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching category data:", error);
    } finally {
      setLoading(false);
    }
  };

  // const fetchCategoryData = useCallback(async () => {
  //   try {
  //     getChatbotCategoryCount;
  //     const response = await axios.get(`${API_BASE_URL}/category-counts`);
  //     if (response.data?.success && response.data?.data) {
  //       setCategoryData(response.data.data);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching category data:", error);
  //   }
  // }, [API_BASE_URL]);

  const fetchActiveTimesData = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getActiveTimeByType();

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
  };

  const fetchUsers = async () => {
    try {
      const response = await getChatbotAllUsers();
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
  };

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

      const response = await getUserChatHistory(encodeURIComponent(userId));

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

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const exportToCSV = () => {
    const headers = ["Name", "Chat Start on", "Type", "User ID"];
    const data = filteredUsers.map((user) => [
      user.userName.length === 0 ? "Guest user" : user.userName,
      formatDateTime(user.createdAt),
      user.userType === "guest" ? "Anonymous" : "Login",
      user.userId,
    ]);

    const csvContent = [
      headers.join(","),
      ...data.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, `users-export-${new Date().toISOString().slice(0, 10)}.csv`);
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

      if (sortDirection === "asc") {
        return compareA > compareB ? 1 : -1;
      } else {
        return compareA < compareB ? 1 : -1;
      }
    });

    setFilteredUsers(result);
  }, [users, searchTerm, filterType, sortField, sortDirection]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);

  const columns = [
    {
      name: (
        <div
          className="cursor-pointer flex items-center"
          onClick={() => handleSort("userName")}
        >
          Name
          {sortField === "userName" && (
            <span className="ml-1">{sortDirection === "asc" ? "▲" : "▼"}</span>
          )}
        </div>
      ),
      selector: (row) =>
        row.userName.length === 0 ? "Guest user" : row.userName,
      sortable: false,
      cell: (row) => (
        <div className="py-2">
          {row.userName.length === 0 ? (
            <span className="text-gray-600">Guest user</span>
          ) : (
            <span className="font-medium">{row.userName}</span>
          )}
          {row.userEmail && (
            <div className="text-xs text-gray-500">{row.userEmail}</div>
          )}
        </div>
      ),
    },
    {
      name: (
        <div
          className="cursor-pointer flex items-center"
          onClick={() => handleSort("createdAt")}
        >
          Chat Start on
          {sortField === "createdAt" && (
            <span className="ml-1">{sortDirection === "asc" ? "▲" : "▼"}</span>
          )}
        </div>
      ),
      selector: (row) => formatDateTime(row.createdAt),
      sortable: false,
    },
    {
      name: (
        <div
          className="cursor-pointer flex items-center"
          onClick={() => handleSort("userType")}
        >
          Type
          {sortField === "userType" && (
            <span className="ml-1">{sortDirection === "asc" ? "▲" : "▼"}</span>
          )}
        </div>
      ),
      selector: (row) => (row.userType === "guest" ? "Anonymous" : "Login"),
      sortable: false,
      cell: (row) => (
        <span
          className={`px-2 py-1 rounded-full text-xs ${
            row.userType === "guest"
              ? "bg-gray-200 text-gray-700"
              : "bg-teal-200 text-teal-700"
          }`}
        >
          {row.userType === "guest" ? "Anonymous" : "Login"}
        </span>
      ),
    },
    {
      name: "Actions",
      cell: (row) => (
        <button
          onClick={() => fetchChatHistory(row.userId)}
          className="px-3 py-1 bg-teal-500 text-white hover:bg-teal-600 rounded-lg text-sm transition-colors"
        >
          View History
        </button>
      ),
    },
  ];

  const ChatHistoryModal = () => {
    const dialogRef = useRef(null);
    const modalContentRef = useRef(null);
    const [isDragging, setIsDragging] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const [scale, setScale] = useState(0.95);

    useEffect(() => {
      if (isModalOpen) {
        dialogRef.current?.showModal();
        centerDialog();
        setTimeout(() => {
          setOpacity(1);
          setScale(1);
        }, 10);
      } else {
        setOpacity(0);
        setScale(0.95);
        const timer = setTimeout(() => {
          dialogRef.current?.close();
        }, 200);
        return () => clearTimeout(timer);
      }
    }, [isModalOpen]);

    const centerDialog = () => {
      if (dialogRef.current) {
        const viewportWidth = window.innerWidth;
        const viewportHeight = window.innerHeight;
        const dialogWidth = Math.min(viewportWidth - 40, 1200);
        const dialogHeight = Math.min(viewportHeight - 40, 800);

        setPosition({
          x: (viewportWidth - dialogWidth) / 2,
          y: Math.max(20, (viewportHeight - dialogHeight) / 2),
        });
      }
    };

    const handleMouseDown = (e) => {
      if (e.target === e.currentTarget || e.target.closest(".draggable-area")) {
        setIsDragging(true);
        setDragStart({
          x: e.clientX - position.x,
          y: e.clientY - position.y,
        });
      }
    };

    const handleMouseMove = (e) => {
      if (isDragging) {
        const newX = e.clientX - dragStart.x;
        const newY = e.clientY - dragStart.y;
        setPosition({ x: newX, y: newY });
      }
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    const sessions = chatHistory?.data?.sessionHistory || [];
    const sortedSessions = [...sessions].sort((a, b) => {
      if (a.chatSessionId === chatHistory?.data?.currentSession?.chatSessionId)
        return -1;
      if (b.chatSessionId === chatHistory?.data?.currentSession?.chatSessionId)
        return 1;
      return (
        new Date(b.startTime || 0).getTime() -
        new Date(a.startTime || 0).getTime()
      );
    });

    const formatSessionDate = (dateString) => {
      if (!dateString) return "";
      return new Date(dateString).toLocaleString("en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    };

    return (
      <dialog
        ref={dialogRef}
        className="fixed bg-transparent rounded-lg backdrop:bg-black/50 backdrop:backdrop-blur-sm outline-none"
        style={{
          margin: 0,
          transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
          opacity,
          transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
          width: "calc(100% - 40px)",
          maxWidth: "1200px",
          maxHeight: "calc(100vh - 40px)",
        }}
        onClose={closeModal}
      >
        <div
          ref={modalContentRef}
          className={`bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-2xl flex flex-col h-full overflow-hidden ${
            isDragging ? "cursor-grabbing" : "cursor-default"
          }`}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {/* Header */}
          <div className="draggable-area relative bg-gradient-to-r from-teal-400 to-emerald-600 p-4 rounded-t-xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="p-2 rounded-full bg-white/20 backdrop-blur-sm">
                  <MessageSquare className="h-5 w-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-white">Chat History</h2>
              </div>

              <button
                onClick={closeModal}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors duration-200 group"
                aria-label="Close dialog"
              >
                <X className="h-5 w-5 text-white group-hover:scale-110 transition-transform" />
              </button>
            </div>

            {selectedUser && (
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                  User ID: {selectedUser.slice(0, 8)}...
                </span>
                <span className="px-2.5 py-1 bg-white/10 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                  {sessions.length} session{sessions.length !== 1 ? "s" : ""}
                </span>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
            {/* Session sidebar */}
            <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-gray-200 bg-gray-50 overflow-y-auto">
              <div className="p-4">
                <h3 className="font-medium text-gray-700 mb-3 flex items-center">
                  <Clock className="h-4 w-4 mr-2 text-teal-600" />
                  Session History
                </h3>

                {isLoading ? (
                  <div className="space-y-2">
                    {[...Array(3)].map((_, i) => (
                      <div key={i} className="animate-pulse">
                        <div className="h-16 bg-gray-200 rounded-lg"></div>
                      </div>
                    ))}
                  </div>
                ) : sortedSessions.length > 0 ? (
                  <div className="space-y-2">
                    {sortedSessions.map((session) => (
                      <div
                        key={session.chatSessionId}
                        onClick={() =>
                          setSelectedSession(session.chatSessionId)
                        }
                        className={`p-3 rounded-lg cursor-pointer transition-all duration-200 ${
                          session.chatSessionId === selectedSession
                            ? "bg-teal-100 border border-teal-200 shadow-sm"
                            : "bg-white hover:bg-gray-100 border border-gray-100"
                        }`}
                      >
                        <div className="flex items-start justify-between">
                          <span
                            className={`text-xs font-medium ${
                              session.chatSessionId === selectedSession
                                ? "text-teal-800"
                                : "text-gray-600"
                            }`}
                          >
                            {session.chatSessionId ===
                            chatHistory?.data?.currentSession?.chatSessionId
                              ? "Active Session"
                              : "Past Session"}
                          </span>
                          {session.chatSessionId ===
                            chatHistory?.data?.currentSession
                              ?.chatSessionId && (
                            <span className="inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                              Live
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-500 mt-1">
                          {formatSessionDate(session.startTime)}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {session.messages?.length || 0} messages
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-6 text-gray-400 text-sm">
                    No sessions found
                  </div>
                )}
              </div>
            </div>

            {/* Chat content */}
            <div className="flex-1 overflow-y-auto bg-white">
              {isLoading ? (
                <div className="flex justify-center items-center h-full">
                  <div className="animate-spin rounded-full h-10 w-10 border-4 border-teal-500 border-t-transparent"></div>
                </div>
              ) : selectedUser ? (
                sortedSessions.length > 0 ? (
                  <div className="divide-y divide-gray-100">
                    {sortedSessions
                      .filter((s) => s.chatSessionId === selectedSession)
                      .flatMap((session) =>
                        session.messages?.map((message, index) => (
                          <div
                            key={index}
                            className="p-4 hover:bg-gray-50/50 transition-colors"
                          >
                            {/* Question */}
                            <div className="flex items-start space-x-3 mb-3">
                              <div className="flex-shrink-0 mt-1">
                                <div className="h-8 w-8 rounded-full bg-teal-100 flex items-center justify-center">
                                  <User className="h-4 w-4 text-teal-600" />
                                </div>
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="shadow-lg rounded-2xl p-4 rounded-tl-none">
                                  <p className="text-gray-800">
                                    {message.question}
                                  </p>
                                </div>
                                <p className="text-xs text-gray-400 p-4 mt-1 ml-1">
                                  {message.askedTime &&
                                    formatSessionDate(message.askedTime)}
                                </p>
                              </div>
                            </div>

                            {/* Answer */}
                            {message.answer && (
                              <div className="flex items-start space-x-3">
                                <div className="flex-shrink-0 mt-1">
                                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                                    <Bot className="h-4 w-4 text-emerald-600" />
                                  </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="shadow-lg rounded-2xl rounded-tl-none">
                                    <Answer
                                      className="text-gray-800"
                                      chatMessage={message.answer}
                                    />
                                  </div>
                                  <p className="text-xs text-gray-400 p-4 mt-1 ml-1">
                                    {message.answeredTime &&
                                      formatSessionDate(message.answeredTime)}
                                  </p>
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                    <Inbox className="h-12 w-12 text-gray-300 mb-4" />
                    <h3 className="text-lg font-medium text-gray-700">
                      No chat history
                    </h3>
                    <p className="text-gray-500 mt-1 max-w-md">
                      This user hasn't started any conversations yet.
                    </p>
                  </div>
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full p-6 text-center">
                  <Search className="h-12 w-12 text-gray-300 mb-4" />
                  <h3 className="text-lg font-medium text-gray-700">
                    Select a user
                  </h3>
                  <p className="text-gray-500 mt-1 max-w-md">
                    Choose a user from the table to view their chat history.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 border-t border-gray-200 p-3 flex justify-between items-center">
            <div className="text-xs text-gray-500">
              {selectedUser && sortedSessions.length > 0 && (
                <>
                  Showing{" "}
                  {sortedSessions.find(
                    (s) => s.chatSessionId === selectedSession
                  )?.messages?.length || 0}{" "}
                  messages
                </>
              )}
            </div>
            <button
              onClick={closeModal}
              className="px-4 py-2 bg-teal-600 text-white shadow-md rounded-lg text-sm font-medium font-semibold hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </dialog>
    );
  };

  const CustomPagination = () => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex flex-col sm:flex-row items-center justify-between mt-4 gap-3">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-gray-600">
            Showing {indexOfFirstUser + 1}-
            {Math.min(indexOfLastUser, filteredUsers.length)} of{" "}
            {filteredUsers.length} users
          </span>
          <select
            value={usersPerPage}
            onChange={handlePerPageChange}
            className="border rounded-md px-4 py-1 text-sm"
          >
            <option value={5}>5 per page</option>
            <option value={10}>10 per page</option>
            <option value={20}>20 per page</option>
            <option value={50}>50 per page</option>
          </select>
        </div>

        <div className="flex flex-wrap justify-center gap-1">
          <button
            onClick={() => paginate(1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded ${
              currentPage === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-100 text-teal-700 hover:bg-teal-200"
            }`}
          >
            First
          </button>
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            className={`px-3 py-1 rounded ${
              currentPage === 1
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-100 text-teal-700 hover:bg-teal-200"
            }`}
          >
            &lt;
          </button>

          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }

            return (
              <button
                key={i}
                onClick={() => paginate(pageNum)}
                className={`px-3 py-1 rounded ${
                  currentPage === pageNum
                    ? "bg-teal-500 text-white"
                    : "bg-teal-100 text-teal-700 hover:bg-teal-200"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-100 text-teal-700 hover:bg-teal-200"
            }`}
          >
            &gt;
          </button>
          <button
            onClick={() => paginate(totalPages)}
            disabled={currentPage === totalPages}
            className={`px-3 py-1 rounded ${
              currentPage === totalPages
                ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                : "bg-teal-100 text-teal-700 hover:bg-teal-200"
            }`}
          >
            Last
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="p-6 space-y-8 bg-gray-50">
      {/* Sector Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sector Cards */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-center text-teal-700">
              Sector Categories
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 p-4">
              {Object.entries(categoryData).map(([sector, count]) => (
                <div
                  key={sector}
                  className="relative group rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
                  style={{
                    background:
                      count > 0
                        ? "linear-gradient(145deg, #c2f0f7 0%, #a0e2f5 30%, #c6f4e3 100%)"
                        : "linear-gradient(145deg, #f2f2f2 0%, #e5e5e5 100%)",
                  }}
                >
                  <div className="relative p-5 h-full flex flex-col">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-sm font-semibold text-gray-800 truncate pr-2">
                        {sector}
                      </h3>
                      {count > 0 && (
                        <span className="ml-auto inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/70 text-teal-700 text-xs font-bold shadow-sm">
                          {count}
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      <p
                        className={`text-3xl font-bold ${
                          count > 0 ? "text-teal-700" : "text-gray-400"
                        }`}
                      >
                        {count}
                      </p>

                      {count > 0 && (
                        <div className="mt-3">
                          <div className="w-full bg-white/40 rounded-full h-1.5 overflow-hidden">
                            <div
                              className="bg-gradient-to-r from-teal-400 to-teal-600 h-1.5 rounded-full transition-all duration-300"
                              style={{ width: `${Math.min(count * 7, 100)}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Sector Chart */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl text-center font-semibold text-teal-700">
              Sector Distribution
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6">
            <div className="h-[450px]">
              <Bar
                data={{
                  labels: Object.keys(categoryData),
                  datasets: [
                    {
                      label: "Sector Counts",
                      data: Object.values(categoryData),
                      backgroundColor: [
                        "rgba(20, 184, 166, 0.7)",
                        "rgba(6, 148, 162, 0.7)",
                        "rgba(14, 165, 233, 0.7)",
                        "rgba(56, 189, 248, 0.7)",
                        "rgba(2, 132, 199, 0.7)",
                        "rgba(79, 70, 229, 0.7)",
                        "rgba(124, 58, 237, 0.7)",
                        "rgba(139, 92, 246, 0.7)",
                        "rgba(168, 85, 247, 0.7)",
                        "rgba(217, 70, 239, 0.7)",
                        "rgba(236, 72, 153, 0.7)",
                      ],
                      borderRadius: 6,
                    },
                  ],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: {
                      display: false,
                    },
                    tooltip: {
                      backgroundColor: "rgba(255, 255, 255, 0.9)",
                      titleColor: "#0f766e",
                      bodyColor: "#334155",
                      borderColor: "#e2e8f0",
                      borderWidth: 1,
                      padding: 12,
                      boxPadding: 6,
                      usePointStyle: true,
                      callbacks: {
                        labelPointStyle: () => ({
                          pointStyle: "rectRounded",
                          rotation: 0,
                        }),
                      },
                    },
                  },
                  scales: {
                    x: {
                      ticks: {
                        maxRotation: 45,
                        minRotation: 45,
                        font: {
                          size: 10,
                        },
                      },
                      grid: {
                        display: false,
                      },
                    },
                    y: {
                      beginAtZero: true,
                      grid: {
                        color: "rgba(0, 0, 0, 0.05)",
                      },
                    },
                  },
                }}
              />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Activity and Users Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Active Times Card */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl text-center font-semibold text-teal-700">
              Active Times
            </CardTitle>
            <div className="flex justify-end items-center">
              <div className="flex space-x-2">
                <button
                  className={`px-3 py-1 rounded-md text-sm ${
                    type === "hourly"
                      ? "bg-teal-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => setType("hourly")}
                >
                  Hours
                </button>
                <button
                  className={`px-3 py-1 rounded-md text-sm ${
                    type === "daily"
                      ? "bg-teal-500 text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                  onClick={() => setType("daily")}
                >
                  Days
                </button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="pt-6">
            {loading ? (
              <div className="flex justify-center items-center h-[300px]">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
              </div>
            ) : error ? (
              <div className="flex justify-center items-center h-[300px]">
                <p className="text-red-500">{error}</p>
              </div>
            ) : activeTimesData.length > 0 ? (
              <div className="h-[300px]">
                <Line
                  data={{
                    labels: activeTimesData.map((item) => item.time),
                    datasets: [
                      {
                        label: "Active Users",
                        data: activeTimesData.map((item) => item.value),
                        borderColor: "rgba(20, 184, 166, 1)",
                        backgroundColor: "rgba(20, 184, 166, 0.1)",
                        tension: 0.3,
                        fill: true,
                      },
                    ],
                  }}
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                      tooltip: {
                        mode: "index",
                        intersect: false,
                      },
                      legend: {
                        display: false,
                      },
                    },
                    scales: {
                      x: {
                        title: {
                          display: true,
                          text:
                            type === "hourly" ? "Hour of Day" : "Day of Week",
                        },
                        grid: {
                          display: false,
                        },
                      },
                      y: {
                        title: {
                          display: true,
                          text: "Active Users",
                        },
                        beginAtZero: true,
                        grid: {
                          color: "rgba(0, 0, 0, 0.05)",
                        },
                      },
                    },
                  }}
                />
              </div>
            ) : (
              <div className="flex justify-center items-center h-[300px]">
                <p className="text-center text-gray-500">No data available</p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Users List Card */}
        <Card className="shadow-md">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-center text-teal-700">
              Chatbot Users
            </CardTitle>
            <div className="flex flex-col sm:flex-row gap-3 items-right justify-between mt-2">
              <div className="relative w-full sm:w-48">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchTerm}
                  onChange={handleSearch}
                  className="w-full text-sm pl-8 pr-3 py-1.5 border rounded-md focus:outline-none focus:ring-1 focus:ring-teal-500"
                />
                <Search
                  className="absolute left-2 top-2 text-gray-400"
                  size={14}
                />
              </div>

              <div className="flex gap-2">
                <button
                  onClick={refreshUserData}
                  className="p-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                  title="Refresh user data"
                >
                  <RefreshCw size={16} />
                </button>
                <button
                  onClick={exportToCSV}
                  className="p-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                  title="Export to CSV"
                >
                  <Download size={16} />
                </button>
                <div className="relative">
                  <button
                    onClick={() => setShowFilterMenu(!showFilterMenu)}
                    className="p-2 bg-teal-500 text-white rounded-lg hover:bg-teal-600 transition-colors"
                    title="Filter users"
                  >
                    <Filter size={16} />
                  </button>
                  {showFilterMenu && (
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                      <button
                        onClick={() => handleFilterChange("all")}
                        className={`block px-4 py-2 text-sm text-left w-full hover:bg-gray-100 ${
                          filterType === "all" ? "bg-teal-50 text-teal-700" : ""
                        }`}
                      >
                        All Users
                      </button>
                      <button
                        onClick={() => handleFilterChange("guest")}
                        className={`block px-4 py-2 text-sm text-left w-full hover:bg-gray-100 ${
                          filterType === "guest"
                            ? "bg-teal-50 text-teal-700"
                            : ""
                        }`}
                      >
                        Anonymous Only
                      </button>
                      <button
                        onClick={() => handleFilterChange("login")}
                        className={`block px-4 py-2 text-sm text-left w-full hover:bg-gray-100 ${
                          filterType === "login"
                            ? "bg-teal-50 text-teal-700"
                            : ""
                        }`}
                      >
                        Logged In Only
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="rounded-lg overflow-hidden">
              <DataTable
                columns={columns}
                data={currentUsers}
                progressPending={tableLoading}
                progressComponent={
                  <div className="flex justify-center items-center h-32">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-500"></div>
                  </div>
                }
                noDataComponent={
                  <div className="text-center py-8 text-gray-500">
                    {searchTerm
                      ? "No matching users found"
                      : "No users available"}
                  </div>
                }
                customStyles={{
                  headRow: {
                    style: {
                      backgroundColor: "#f8fafc",
                      borderBottom: "1px solid #e2e8f0",
                    },
                  },
                  headCells: {
                    style: {
                      paddingLeft: "1rem",
                      paddingRight: "1rem",
                      paddingTop: "0.75rem",
                      paddingBottom: "0.75rem",
                      fontWeight: "600",
                      color: "#334155",
                    },
                  },
                  cells: {
                    style: {
                      paddingLeft: "1rem",
                      paddingRight: "1rem",
                      borderBottom: "1px solid #f1f5f9",
                    },
                  },
                }}
              />
              <div className="p-4 border-t">
                <CustomPagination />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <ChatHistoryModal />
    </div>
  );
};

export default Analytics;
