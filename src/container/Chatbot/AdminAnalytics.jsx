"use client";
import { useState, useRef, useEffect, useCallback } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  Typography,
  Button,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Grid,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Chip,
  Menu,
  MenuItem,
  Pagination,
  Select,
  FormControl,
  InputAdornment,
  Avatar,
  Stack,
  Fade,
  Slide,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Badge,
} from "@mui/material";
import {
  FilterList,
  Refresh,
  Download,
  Search,
  Close,
  MessageRounded,
  AccessTime,
  Person,
  Inbox,
  SmartToy,
  ArrowUpward,
  ArrowDownward,
  Equalizer,
  PieChart as PieChartIcon,
  Timeline,
  Group,
  Category,
  BarChart as BarChartIcon,
  CalendarToday,
} from "@mui/icons-material";
import {
  getChatbotVisitorCounts,
  getChatbotChatCounts,
  getChatbotAllUsers,
  getUserChatHistory,
  getActiveTimeByType,
} from "@/lib/axiosApiServices";
import Answer from "@/components/Answer/Answer";

const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884D8",
  "#82CA9D",
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#A05195",
];

const Analytics = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // State management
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
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [activeTab, setActiveTab] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [totalMessages, setTotalMessages] = useState(0);
  const [activeNow, setActiveNow] = useState(0);
  const [categoryData, setCategoryData] = useState({
    Schemes: 0,
    Women: 0,
    "Social Welfare": 0,
    Energy: 0,
    Education: 0,
    Health: 0,
    "Climate resilience": 0,
    Agriculture: 0,
    "Aspirational Districts": 0,
    "Digital Governance": 0,
    "Financial Education": 0,
  });

  const initialDataLoaded = useRef(false);

  const fetchStats = useCallback(async () => {
    try {
      const [visitorsRes, messagesRes] = await Promise.all([
        getChatbotVisitorCounts(),
        getChatbotChatCounts(),
      ]);

      if (visitorsRes?.success) setTotalUsers(visitorsRes.count);
      if (messagesRes?.success) setTotalMessages(messagesRes.count);
      // Active now would need a separate endpoint or could be derived from users data
      const activeUsers = users.filter((user) => user.active).length;
      setActiveNow(activeUsers);
    } catch (error) {
      console.error("Error fetching stats:", error);
    }
  }, [users]);

  const fetchActiveTimesData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await getActiveTimeByType(type);
      if (response?.success) {
        const activeTimes = response.data[type];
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
  }, [type]);

  const fetchUsers = useCallback(async () => {
    try {
      const response = await getChatbotAllUsers();
      if (response?.success && Array.isArray(response.data)) {
        const usersData = response.data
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
        console.error("API response is not in the expected format:", response);
        setUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
    } finally {
      setTableLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialDataLoaded.current) {
      initialDataLoaded.current = true;
      const fetchAllData = async () => {
        setLoading(true);
        setTableLoading(true);
        try {
          await Promise.all([fetchActiveTimesData(), fetchUsers()]);
          await fetchStats();
        } catch (error) {
          console.error("Error loading initial data:", error);
        } finally {
          setLoading(false);
          setTableLoading(false);
        }
      };
      fetchAllData();
    }
  }, [fetchActiveTimesData, fetchUsers, fetchStats]);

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

  const fetchChatHistory = async (userId) => {
    if (!userId) return;
    try {
      setSelectedUser(userId);
      setIsLoading(true);
      setIsModalOpen(true);
      const response = await getUserChatHistory(userId);
      if (response) {
        setChatHistory({ data: response });
        if (response?.currentSession?.chatSessionId) {
          setSelectedSession(response.currentSession.chatSessionId);
        }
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
      formatDateTime(user.createdAt.toString()),
      user.userType === "guest" ? "Anonymous" : "Login",
      user.userId,
    ]);
    const csvContent = [
      headers.join(","),
      ...data.map((row) => row.join(",")),
    ].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `users-export-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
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
    setFilterAnchorEl(null);
  };

  const refreshUserData = () => {
    setTableLoading(true);
    fetchUsers();
    fetchStats();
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

  const ChatHistoryModal = () => {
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
      <Dialog
        open={isModalOpen}
        onClose={closeModal}
        maxWidth="lg"
        fullWidth
        fullScreen={isMobile}
        TransitionComponent={Slide}
        TransitionProps={{ direction: "up" }}
        PaperProps={{
          sx: {
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
          },
        }}
      >
        <DialogTitle
          sx={{
            background: "linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            p: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Avatar
              sx={{
                bgcolor: "rgba(255,255,255,0.2)",
                width: 48,
                height: 48,
              }}
            >
              <MessageRounded fontSize="medium" />
            </Avatar>
            <Box>
              <Typography variant="h5" fontWeight={600}>
                Chat History
              </Typography>
              {selectedUser && (
                <Typography variant="body2" sx={{ opacity: 0.9, mt: 0.5 }}>
                  User ID: {selectedUser.slice(0, 8)}... • {sessions.length}{" "}
                  session{sessions.length !== 1 ? "s" : ""}
                </Typography>
              )}
            </Box>
          </Box>
          <IconButton
            onClick={closeModal}
            sx={{
              color: "white",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.2)",
              },
            }}
          >
            <Close />
          </IconButton>
        </DialogTitle>

        <DialogContent
          sx={{
            p: 0,
            display: "flex",
            height: isMobile ? "100%" : 600,
            bgcolor: "background.default",
          }}
        >
          {/* Session Sidebar */}
          <Box
            sx={{
              width: isMobile ? "100%" : 300,
              borderRight: "1px solid",
              borderColor: "divider",
              bgcolor: "background.paper",
              display: "flex",
              flexDirection: "column",
              position: "relative",
              zIndex: 1,
              boxShadow: "2px 0 10px rgba(0,0,0,0.05)",
            }}
          >
            <Box
              sx={{
                p: 2,
                borderBottom: "1px solid",
                borderColor: "divider",
                bgcolor: "background.paper",
                position: "sticky",
                top: 0,
                zIndex: 2,
              }}
            >
              <Typography
                variant="subtitle1"
                fontWeight={600}
                sx={{ display: "flex", alignItems: "center", gap: 1 }}
              >
                <AccessTime fontSize="small" color="primary" />
                Session History
              </Typography>
            </Box>
            <Box
              sx={{
                flexGrow: 1,
                overflowY: "auto",
                p: 2,
                "&::-webkit-scrollbar": {
                  width: "6px",
                },
                "&::-webkit-scrollbar-thumb": {
                  bgcolor: "grey.300",
                  borderRadius: "3px",
                },
              }}
            >
              {isLoading ? (
                <Box sx={{ p: 2 }}>
                  {[...Array(3)].map((_, i) => (
                    <Box key={i} sx={{ mb: 2 }}>
                      <Box
                        sx={{
                          height: 80,
                          bgcolor: "grey.200",
                          borderRadius: 2,
                          animation: "pulse 1.5s infinite",
                        }}
                      />
                    </Box>
                  ))}
                </Box>
              ) : sortedSessions.length > 0 ? (
                sortedSessions.map((session) => (
                  <Card
                    key={session.chatSessionId}
                    onClick={() => setSelectedSession(session.chatSessionId)}
                    sx={{
                      mb: 2,
                      cursor: "pointer",
                      border: "2px solid",
                      borderColor:
                        session.chatSessionId === selectedSession
                          ? "primary.main"
                          : "transparent",
                      bgcolor:
                        session.chatSessionId === selectedSession
                          ? "primary.50"
                          : "background.paper",
                      "&:hover": {
                        borderColor: "primary.light",
                        transform: "translateY(-2px)",
                        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                      },
                      transition: "all 0.2s ease-out",
                    }}
                  >
                    <CardContent sx={{ p: 2, "&:last-child": { pb: 2 } }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "flex-start",
                          mb: 1,
                        }}
                      >
                        <Typography
                          variant="caption"
                          fontWeight={600}
                          color="primary.main"
                        >
                          {session.chatSessionId ===
                          chatHistory?.data?.currentSession?.chatSessionId
                            ? "Active Session"
                            : "Past Session"}
                        </Typography>
                        {session.chatSessionId ===
                          chatHistory?.data?.currentSession?.chatSessionId && (
                          <Chip
                            label="Live"
                            size="small"
                            color="success"
                            sx={{
                              fontWeight: 600,
                              fontSize: "0.65rem",
                              height: 20,
                            }}
                          />
                        )}
                      </Box>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        display="block"
                        sx={{ mb: 0.5 }}
                      >
                        {formatSessionDate(session.startTime)}
                      </Typography>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                        }}
                      >
                        <Typography variant="caption" color="text.secondary">
                          {session.messages?.length || 0} messages
                        </Typography>
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            bgcolor:
                              session.chatSessionId === selectedSession
                                ? "primary.main"
                                : "grey.400",
                          }}
                        />
                      </Box>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Box
                  sx={{
                    textAlign: "center",
                    py: 4,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                  }}
                >
                  <Inbox
                    sx={{
                      fontSize: 48,
                      color: "grey.400",
                      mb: 2,
                    }}
                  />
                  <Typography variant="body2" color="text.secondary">
                    No sessions found
                  </Typography>
                </Box>
              )}
            </Box>
          </Box>

          {/* Chat Content */}
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              flexDirection: "column",
              bgcolor: "background.default",
              position: "relative",
            }}
          >
            {isLoading ? (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  height: "100%",
                }}
              >
                <CircularProgress size={48} />
              </Box>
            ) : selectedUser ? (
              sortedSessions.length > 0 ? (
                <Box
                  sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    p: 3,
                    "&::-webkit-scrollbar": {
                      width: "6px",
                    },
                    "&::-webkit-scrollbar-thumb": {
                      bgcolor: "grey.300",
                      borderRadius: "3px",
                    },
                  }}
                >
                  {sortedSessions
                    .filter((s) => s.chatSessionId === selectedSession)
                    .flatMap((session) =>
                      session.messages?.map((message, index) => (
                        <Fade in timeout={300} key={index}>
                          <Box sx={{ mb: 4 }}>
                            {/* Question */}
                            <Box
                              sx={{
                                display: "flex",
                                alignItems: "flex-start",
                                gap: 2,
                                mb: 2,
                              }}
                            >
                              <Avatar
                                sx={{
                                  bgcolor: "primary.main",
                                  width: 40,
                                  height: 40,
                                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                }}
                              >
                                <Person fontSize="small" />
                              </Avatar>
                              <Box sx={{ flexGrow: 1 }}>
                                <Paper
                                  elevation={0}
                                  sx={{
                                    p: 2.5,
                                    bgcolor: "primary.main",
                                    color: "primary.contrastText",
                                    borderRadius: 3,
                                    borderTopLeftRadius: 0,
                                    position: "relative",
                                    "&:before": {
                                      content: '""',
                                      position: "absolute",
                                      left: -8,
                                      top: 0,
                                      width: 0,
                                      height: 0,
                                      borderTop: "8px solid transparent",
                                      borderRight: "8px solid",
                                      borderRightColor: "primary.main",
                                      borderBottom: "8px solid transparent",
                                    },
                                  }}
                                >
                                  <Typography variant="body2">
                                    {message.question}
                                  </Typography>
                                </Paper>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                  sx={{ mt: 0.5, ml: 1.5 }}
                                >
                                  {message.askedTime &&
                                    formatSessionDate(message.askedTime)}
                                </Typography>
                              </Box>
                            </Box>
                            {/* Answer */}
                            {message.answer && (
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "flex-start",
                                  gap: 2,
                                  ml: 8,
                                }}
                              >
                                <Avatar
                                  sx={{
                                    bgcolor: "secondary.main",
                                    width: 40,
                                    height: 40,
                                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                  }}
                                >
                                  <SmartToy fontSize="small" />
                                </Avatar>
                                <Box sx={{ flexGrow: 1 }}>
                                  <Paper
                                    elevation={0}
                                    sx={{
                                      borderRadius: 3,
                                      borderTopLeftRadius: 0,
                                      overflow: "hidden",
                                      position: "relative",
                                      "&:before": {
                                        content: '""',
                                        position: "absolute",
                                        left: -8,
                                        top: 0,
                                        width: 0,
                                        height: 0,
                                        borderTop: "8px solid transparent",
                                        borderRight: "8px solid",
                                        borderRightColor: "background.paper",
                                        borderBottom: "8px solid transparent",
                                      },
                                    }}
                                  >
                                    <Answer chatMessage={message.answer} />
                                  </Paper>
                                  <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ mt: 0.5, ml: 1.5 }}
                                  >
                                    {message.answeredTime &&
                                      formatSessionDate(message.answeredTime)}
                                  </Typography>
                                </Box>
                              </Box>
                            )}
                          </Box>
                        </Fade>
                      ))
                    )}
                </Box>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    p: 4,
                  }}
                >
                  <Avatar
                    sx={{
                      bgcolor: "grey.100",
                      width: 80,
                      height: 80,
                      mb: 2,
                      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                    }}
                  >
                    <Inbox sx={{ color: "grey.400", fontSize: 40 }} />
                  </Avatar>
                  <Typography variant="h6" color="text.secondary" gutterBottom>
                    No chat history
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    textAlign="center"
                    sx={{ maxWidth: 300 }}
                  >
                    This user hasn't started any conversations yet.
                  </Typography>
                </Box>
              )
            ) : (
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  height: "100%",
                  p: 4,
                }}
              >
                <Avatar
                  sx={{
                    bgcolor: "primary.main",
                    width: 80,
                    height: 80,
                    mb: 2,
                    boxShadow: "0 4px 12px rgba(0,107,255,0.3)",
                  }}
                >
                  <Search sx={{ fontSize: 40 }} />
                </Avatar>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  Select a user
                </Typography>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  textAlign="center"
                  sx={{ maxWidth: 300 }}
                >
                  Choose a user from the table to view their chat history.
                </Typography>
              </Box>
            )}
          </Box>
        </DialogContent>

        <DialogActions
          sx={{
            p: 2,
            bgcolor: "background.paper",
            borderTop: "1px solid",
            borderColor: "divider",
          }}
        >
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ flexGrow: 1 }}
          >
            {selectedUser &&
              sortedSessions.length > 0 &&
              `Showing ${
                sortedSessions.find((s) => s.chatSessionId === selectedSession)
                  ?.messages?.length || 0
              } messages`}
          </Typography>
          <Button
            onClick={closeModal}
            variant="contained"
            color="primary"
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1,
              textTransform: "none",
              fontWeight: 600,
              boxShadow: "none",
              "&:hover": {
                boxShadow: "0 4px 12px rgba(0,107,255,0.3)",
              },
            }}
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    );
  };

  return (
    <Box
      sx={{
        p: isMobile ? 2 : 3,
        bgcolor: "grey.50",
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #e4e8f0 100%)",
      }}
    >
      {/* Header with Stats */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h4"
          fontWeight={700}
          color="primary.main"
          gutterBottom
        >
          Chatbot Analytics Dashboard
        </Typography>
        {/* <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
          Insights and metrics about your chatbot's performance and user
          interactions
        </Typography> */}

        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                background: "linear-gradient(135deg, #6B73FF 0%, #000DFF 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: -50,
                  right: -50,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
                      Total Users
                    </Typography>
                    <Typography variant="h3" fontWeight={700}>
                      {totalUsers}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: "rgba(255,255,255,0.2)",
                      width: 56,
                      height: 56,
                    }}
                  >
                    <Group fontSize="large" />
                  </Avatar>
                </Box>
                <Box sx={{ mt: 2, display: "flex", alignItems: "center" }}>
                  <ArrowUpward sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    +12% from last week
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                background: "linear-gradient(135deg, #00D2FF 0%, #3A7BD5 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: -50,
                  right: -50,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
                      Total Messages
                    </Typography>
                    <Typography variant="h3" fontWeight={700}>
                      {totalMessages}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: "rgba(255,255,255,0.2)",
                      width: 56,
                      height: 56,
                    }}
                  >
                    <MessageRounded fontSize="large" />
                  </Avatar>
                </Box>
                <Box sx={{ mt: 2, display: "flex", alignItems: "center" }}>
                  <ArrowUpward sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    +24% from last week
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} sm={4}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
                background: "linear-gradient(135deg, #FF6B6B 0%, #FF8E53 100%)",
                color: "white",
                position: "relative",
                overflow: "hidden",
                "&:before": {
                  content: '""',
                  position: "absolute",
                  top: -50,
                  right: -50,
                  width: 120,
                  height: 120,
                  borderRadius: "50%",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              <CardContent sx={{ position: "relative", zIndex: 1 }}>
                <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ opacity: 0.8 }}>
                      Active Now
                    </Typography>
                    <Typography variant="h3" fontWeight={700}>
                      {activeNow}
                    </Typography>
                  </Box>
                  <Avatar
                    sx={{
                      bgcolor: "rgba(255,255,255,0.2)",
                      width: 56,
                      height: 56,
                    }}
                  >
                    <AccessTime fontSize="large" />
                  </Avatar>
                </Box>
                <Box sx={{ mt: 2, display: "flex", alignItems: "center" }}>
                  <ArrowDownward sx={{ fontSize: 16, mr: 0.5 }} />
                  <Typography variant="caption" sx={{ opacity: 0.8 }}>
                    -3% from yesterday
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>

      {/* Tabs for Main Content */}
      <Tabs
        value={activeTab}
        onChange={(e, newValue) => setActiveTab(newValue)}
        sx={{
          mb: 3,
          "& .MuiTabs-indicator": {
            height: 4,
            borderRadius: 2,
          },
        }}
      >
        <Tab
          label="Category Analysis"
          icon={<Category sx={{ mb: 0, mr: 1 }} />}
          iconPosition="start"
          sx={{
            minHeight: 48,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        />
        <Tab
          label="Activity Trends"
          icon={<Timeline sx={{ mb: 0, mr: 1 }} />}
          iconPosition="start"
          sx={{
            minHeight: 48,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        />
        <Tab
          label="User Insights"
          icon={<Group sx={{ mb: 0, mr: 1 }} />}
          iconPosition="start"
          sx={{
            minHeight: 48,
            textTransform: "none",
            fontWeight: 600,
            fontSize: "0.95rem",
          }}
        />
      </Tabs>

      {activeTab === 0 && (
        <Grid container spacing={3} sx={{ mb: 4 }}>
          {/* Categories Cards */}
          <Grid item xs={12} lg={6}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                height: "100%",
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <Category color="primary" />
                    Categories
                  </Typography>
                }
              />
              <CardContent>
                <Grid container spacing={2}>
                  {Object.entries(categoryData).map(([sector, count]) => (
                    <Grid item xs={6} sm={4} md={3} key={sector}>
                      <Card
                        sx={{
                          background:
                            count > 0
                              ? "linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)"
                              : "linear-gradient(145deg, #f8fafc 0%, #f1f5f9 100%)",
                          borderRadius: 3,
                          transition: "all 0.3s",
                          height: "100%",
                          "&:hover": {
                            transform: "translateY(-4px)",
                            boxShadow: theme.shadows[8],
                          },
                          border: "1px solid",
                          borderColor: count > 0 ? "primary.100" : "grey.200",
                        }}
                      >
                        <CardContent sx={{ p: 2 }}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "flex-start",
                              mb: 1,
                            }}
                          >
                            <Typography
                              variant="caption"
                              fontWeight={600}
                              color={
                                count > 0 ? "primary.dark" : "text.secondary"
                              }
                              noWrap
                            >
                              {sector}
                            </Typography>
                            {count > 0 && (
                              <Chip
                                label={count}
                                size="small"
                                sx={{
                                  bgcolor: "rgba(255,255,255,0.9)",
                                  color: "primary.main",
                                  fontWeight: 600,
                                  minWidth: 24,
                                  height: 24,
                                  fontSize: "0.7rem",
                                }}
                              />
                            )}
                          </Box>
                          <Typography
                            variant="h4"
                            fontWeight={700}
                            color={count > 0 ? "primary.main" : "grey.400"}
                          >
                            {count}
                          </Typography>
                          {count > 0 && (
                            <Box sx={{ mt: 1.5 }}>
                              <Box
                                sx={{
                                  width: "100%",
                                  height: 4,
                                  bgcolor: "rgba(0,107,255,0.1)",
                                  borderRadius: 2,
                                  overflow: "hidden",
                                }}
                              >
                                <Box
                                  sx={{
                                    width: `${Math.min(count * 7, 100)}%`,
                                    height: "100%",
                                    background:
                                      "linear-gradient(90deg, #14b8a6, #0891b2)",
                                    borderRadius: 2,
                                    transition: "width 0.3s",
                                  }}
                                />
                              </Box>
                            </Box>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              </CardContent>
            </Card>
          </Grid>

          {/* CategoriesChart */}
          <Grid item xs={12} lg={6}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                height: "100%",
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <BarChartIcon color="primary" />
                    Categories Distribution
                  </Typography>
                }
                action={
                  <IconButton size="small" sx={{ color: "primary.main" }}>
                    <Download />
                  </IconButton>
                }
              />
              <CardContent>
                <Box sx={{ height: 400 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={Object.entries(categoryData).map(
                        ([name, value]) => ({
                          name,
                          value,
                        })
                      )}
                      margin={{ top: 5, right: 30, left: 20, bottom: 60 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis
                        dataKey="name"
                        angle={-45}
                        textAnchor="end"
                        height={70}
                        fontSize={10}
                        stroke="#666"
                      />
                      <YAxis stroke="#666" />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.98)",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          padding: "12px",
                        }}
                      />
                      <Bar
                        dataKey="value"
                        fill="#3B82F6"
                        radius={[4, 4, 0, 0]}
                        animationDuration={1500}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>

          {/* Pie Chart */}
          <Grid item xs={12}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <PieChartIcon color="primary" />
                    Categories Breakdown
                  </Typography>
                }
              />
              <CardContent>
                <Box sx={{ height: 400 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={Object.entries(categoryData)
                          .filter(([_, value]) => value > 0)
                          .map(([name, value]) => ({ name, value }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name}: ${(percent * 100).toFixed(0)}%`
                        }
                        animationBegin={0}
                        animationDuration={1000}
                        animationEasing="ease-out"
                      >
                        {Object.entries(categoryData)
                          .filter(([_, value]) => value > 0)
                          .map((_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "rgba(255, 255, 255, 0.98)",
                          border: "1px solid #e2e8f0",
                          borderRadius: "8px",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                          padding: "12px",
                        }}
                        formatter={(value, name, props) => [
                          value,
                          props.payload.name,
                        ]}
                      />
                      <Legend
                        layout="horizontal"
                        verticalAlign="bottom"
                        wrapperStyle={{ paddingTop: 20 }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 1 && (
        <Grid container spacing={3}>
          {/* Active Times Card */}
          <Grid item xs={12}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <Timeline color="primary" />
                    Activity Trends
                  </Typography>
                }
                action={
                  <Box sx={{ display: "flex", gap: 1 }}>
                    <Button
                      variant={type === "hourly" ? "contained" : "outlined"}
                      size="small"
                      onClick={() => setType("hourly")}
                      startIcon={<AccessTime />}
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      Hourly
                    </Button>
                    <Button
                      variant={type === "daily" ? "contained" : "outlined"}
                      size="small"
                      onClick={() => setType("daily")}
                      startIcon={<CalendarToday />}
                      sx={{
                        borderRadius: 2,
                        textTransform: "none",
                        fontWeight: 600,
                      }}
                    >
                      Daily
                    </Button>
                  </Box>
                }
              />
              <CardContent>
                {loading ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 400,
                    }}
                  >
                    <CircularProgress />
                  </Box>
                ) : error ? (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 400,
                    }}
                  >
                    <Typography color="error">{error}</Typography>
                  </Box>
                ) : activeTimesData.length > 0 ? (
                  <Box sx={{ height: 400 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={activeTimesData}
                        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                        <XAxis
                          dataKey="time"
                          stroke="#666"
                          tick={{ fontSize: 12 }}
                        />
                        <YAxis stroke="#666" tick={{ fontSize: 12 }} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: "rgba(255, 255, 255, 0.98)",
                            border: "1px solid #e2e8f0",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
                            padding: "12px",
                          }}
                        />
                        <Line
                          type="monotone"
                          dataKey="value"
                          stroke="#3B82F6"
                          strokeWidth={3}
                          dot={{
                            fill: "#3B82F6",
                            strokeWidth: 2,
                            r: 4,
                            stroke: "#fff",
                          }}
                          activeDot={{
                            r: 6,
                            stroke: "#3B82F6",
                            strokeWidth: 2,
                            fill: "#fff",
                          }}
                          animationDuration={1500}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                ) : (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      height: 400,
                    }}
                  >
                    <Typography color="text.secondary">
                      No data available
                    </Typography>
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {activeTab === 2 && (
        <Grid container spacing={3}>
          {/* Users List Card */}
          <Grid item xs={12}>
            <Card
              sx={{
                borderRadius: 3,
                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
              }}
            >
              <CardHeader
                title={
                  <Typography
                    variant="h5"
                    fontWeight={600}
                    color="primary.main"
                    sx={{ display: "flex", alignItems: "center", gap: 1 }}
                  >
                    <Group color="primary" />
                    User Interactions
                  </Typography>
                }
                action={
                  <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                  >
                    <TextField
                      size="small"
                      placeholder="Search users..."
                      value={searchTerm}
                      onChange={handleSearch}
                      InputProps={{
                        startAdornment: (
                          <InputAdornment position="start">
                            <Search fontSize="small" />
                          </InputAdornment>
                        ),
                        sx: {
                          borderRadius: 2,
                          bgcolor: "background.paper",
                          width: 220,
                        },
                      }}
                      variant="outlined"
                    />
                    <IconButton
                      onClick={refreshUserData}
                      color="primary"
                      title="Refresh"
                      sx={{
                        bgcolor: "primary.50",
                        "&:hover": {
                          bgcolor: "primary.100",
                        },
                      }}
                    >
                      <Refresh />
                    </IconButton>
                    <IconButton
                      onClick={exportToCSV}
                      color="primary"
                      title="Export CSV"
                      sx={{
                        bgcolor: "primary.50",
                        "&:hover": {
                          bgcolor: "primary.100",
                        },
                      }}
                    >
                      <Download />
                    </IconButton>
                    <IconButton
                      onClick={(e) => setFilterAnchorEl(e.currentTarget)}
                      color="primary"
                      title="Filter"
                      sx={{
                        bgcolor: "primary.50",
                        "&:hover": {
                          bgcolor: "primary.100",
                        },
                      }}
                    >
                      <FilterList />
                    </IconButton>
                  </Stack>
                }
              />
              <CardContent>
                <TableContainer
                  component={Paper}
                  elevation={0}
                  sx={{
                    borderRadius: 2,
                    border: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Table>
                    <TableHead>
                      <TableRow
                        sx={{
                          bgcolor: "grey.50",
                          "& th": {
                            fontWeight: 600,
                            color: "text.primary",
                          },
                        }}
                      >
                        <TableCell sx={{ width: "30%" }}>
                          <Button
                            onClick={() => handleSort("userName")}
                            sx={{
                              textTransform: "none",
                              fontWeight: 600,
                              color:
                                sortField === "userName"
                                  ? "primary.main"
                                  : "inherit",
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            }}
                            endIcon={
                              sortField === "userName" ? (
                                sortDirection === "asc" ? (
                                  <ArrowUpward fontSize="small" />
                                ) : (
                                  <ArrowDownward fontSize="small" />
                                )
                              ) : null
                            }
                          >
                            User
                          </Button>
                        </TableCell>
                        <TableCell sx={{ width: "30%" }}>
                          <Button
                            onClick={() => handleSort("createdAt")}
                            sx={{
                              textTransform: "none",
                              fontWeight: 600,
                              color:
                                sortField === "createdAt"
                                  ? "primary.main"
                                  : "inherit",
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            }}
                            endIcon={
                              sortField === "createdAt" ? (
                                sortDirection === "asc" ? (
                                  <ArrowUpward fontSize="small" />
                                ) : (
                                  <ArrowDownward fontSize="small" />
                                )
                              ) : null
                            }
                          >
                            First Interaction
                          </Button>
                        </TableCell>
                        <TableCell sx={{ width: "20%" }}>
                          <Button
                            onClick={() => handleSort("userType")}
                            sx={{
                              textTransform: "none",
                              fontWeight: 600,
                              color:
                                sortField === "userType"
                                  ? "primary.main"
                                  : "inherit",
                              "&:hover": {
                                bgcolor: "transparent",
                              },
                            }}
                            endIcon={
                              sortField === "userType" ? (
                                sortDirection === "asc" ? (
                                  <ArrowUpward fontSize="small" />
                                ) : (
                                  <ArrowDownward fontSize="small" />
                                )
                              ) : null
                            }
                          >
                            Type
                          </Button>
                        </TableCell>
                        <TableCell sx={{ width: "20%", textAlign: "right" }}>
                          Actions
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {tableLoading ? (
                        [...Array(5)].map((_, index) => (
                          <TableRow key={index}>
                            <TableCell>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 1,
                                }}
                              >
                                <Box
                                  sx={{
                                    width: 40,
                                    height: 40,
                                    bgcolor: "grey.200",
                                    borderRadius: "50%",
                                    animation: "pulse 1.5s infinite",
                                  }}
                                />
                                <Box>
                                  <Box
                                    sx={{
                                      width: 120,
                                      height: 16,
                                      bgcolor: "grey.200",
                                      borderRadius: 1,
                                      animation: "pulse 1.5s infinite",
                                    }}
                                  />
                                  <Box
                                    sx={{
                                      width: 80,
                                      height: 12,
                                      bgcolor: "grey.200",
                                      borderRadius: 1,
                                      mt: 0.5,
                                      animation: "pulse 1.5s infinite",
                                    }}
                                  />
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Box
                                sx={{
                                  width: 100,
                                  height: 16,
                                  bgcolor: "grey.200",
                                  borderRadius: 1,
                                  animation: "pulse 1.5s infinite",
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Box
                                sx={{
                                  width: 60,
                                  height: 24,
                                  bgcolor: "grey.200",
                                  borderRadius: 3,
                                  animation: "pulse 1.5s infinite",
                                }}
                              />
                            </TableCell>
                            <TableCell>
                              <Box
                                sx={{
                                  width: 80,
                                  height: 32,
                                  bgcolor: "grey.200",
                                  borderRadius: 1,
                                  animation: "pulse 1.5s infinite",
                                }}
                              />
                            </TableCell>
                          </TableRow>
                        ))
                      ) : currentUsers.length > 0 ? (
                        currentUsers.map((user) => (
                          <TableRow
                            key={user.userId}
                            hover
                            sx={{
                              "&:last-child td": {
                                borderBottom: 0,
                              },
                            }}
                          >
                            <TableCell>
                              <Box
                                sx={{
                                  display: "flex",
                                  alignItems: "center",
                                  gap: 2,
                                }}
                              >
                                <Badge
                                  overlap="circular"
                                  anchorOrigin={{
                                    vertical: "bottom",
                                    horizontal: "right",
                                  }}
                                  variant="dot"
                                  color={user.active ? "success" : "default"}
                                  sx={{
                                    "& .MuiBadge-badge": {
                                      boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
                                      "&::after": {
                                        position: "absolute",
                                        top: 0,
                                        left: 0,
                                        width: "100%",
                                        height: "100%",
                                        borderRadius: "50%",
                                        animation:
                                          "ripple 1.2s infinite ease-in-out",
                                        border: "1px solid currentColor",
                                        content: '""',
                                      },
                                    },
                                    "@keyframes ripple": {
                                      "0%": {
                                        transform: "scale(.8)",
                                        opacity: 1,
                                      },
                                      "100%": {
                                        transform: "scale(2.4)",
                                        opacity: 0,
                                      },
                                    },
                                  }}
                                >
                                  <Avatar
                                    sx={{
                                      bgcolor:
                                        user.userType === "guest"
                                          ? "grey.400"
                                          : "primary.main",
                                      width: 40,
                                      height: 40,
                                      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                                    }}
                                  >
                                    <Person />
                                  </Avatar>
                                </Badge>
                                <Box>
                                  <Typography variant="body2" fontWeight={500}>
                                    {user.userName.length === 0
                                      ? "Guest user"
                                      : user.userName}
                                  </Typography>
                                  {user.userEmail && (
                                    <Typography
                                      variant="caption"
                                      color="text.secondary"
                                      sx={{
                                        display: "block",
                                        textOverflow: "ellipsis",
                                        overflow: "hidden",
                                        whiteSpace: "nowrap",
                                        maxWidth: 200,
                                      }}
                                    >
                                      {user.userEmail}
                                    </Typography>
                                  )}
                                </Box>
                              </Box>
                            </TableCell>
                            <TableCell>
                              <Typography variant="body2">
                                {formatDateTime(user.createdAt.toString())}
                              </Typography>
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                {new Date(user.createdAt).toLocaleDateString(
                                  "en-US",
                                  { weekday: "short" }
                                )}
                              </Typography>
                            </TableCell>
                            <TableCell>
                              <Chip
                                label={
                                  user.userType === "guest"
                                    ? "Anonymous"
                                    : "Registered"
                                }
                                size="small"
                                color={
                                  user.userType === "guest"
                                    ? "default"
                                    : "primary"
                                }
                                variant="outlined"
                                sx={{
                                  fontWeight: 500,
                                  fontSize: "0.75rem",
                                }}
                              />
                            </TableCell>
                            <TableCell sx={{ textAlign: "right" }}>
                              <Button
                                variant="outlined"
                                size="small"
                                onClick={() => fetchChatHistory(user.userId)}
                                sx={{
                                  borderRadius: 2,
                                  textTransform: "none",
                                  fontWeight: 600,
                                  "&:hover": {
                                    bgcolor: "primary.50",
                                    borderColor: "primary.main",
                                  },
                                }}
                                startIcon={<MessageRounded fontSize="small" />}
                              >
                                View Chats
                              </Button>
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} align="center" sx={{ py: 6 }}>
                            <Box
                              sx={{
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                gap: 1,
                              }}
                            >
                              <Search
                                sx={{
                                  fontSize: 48,
                                  color: "grey.400",
                                }}
                              />
                              <Typography color="text.secondary">
                                {searchTerm
                                  ? "No matching users found"
                                  : "No users available"}
                              </Typography>
                              {searchTerm && (
                                <Button
                                  onClick={() => setSearchTerm("")}
                                  size="small"
                                  sx={{ mt: 1 }}
                                >
                                  Clear search
                                </Button>
                              )}
                            </Box>
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Pagination */}
                {totalPages > 1 && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      mt: 3,
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Typography variant="body2" color="text.secondary">
                        Showing {indexOfFirstUser + 1}-
                        {Math.min(indexOfLastUser, filteredUsers.length)} of{" "}
                        {filteredUsers.length} users
                      </Typography>
                      <FormControl size="small" sx={{ minWidth: 120 }}>
                        <Select
                          value={usersPerPage}
                          onChange={(e) => handlePerPageChange(e)}
                          sx={{
                            borderRadius: 2,
                            bgcolor: "background.paper",
                          }}
                        >
                          <MenuItem value={5}>5 per page</MenuItem>
                          <MenuItem value={10}>10 per page</MenuItem>
                          <MenuItem value={20}>20 per page</MenuItem>
                          <MenuItem value={50}>50 per page</MenuItem>
                        </Select>
                      </FormControl>
                    </Box>
                    <Pagination
                      count={totalPages}
                      page={currentPage}
                      onChange={(event, value) => setCurrentPage(value)}
                      color="primary"
                      shape="rounded"
                      sx={{
                        "& .MuiPaginationItem-root": {
                          borderRadius: 1.5,
                          fontWeight: 600,
                        },
                        "& .Mui-selected": {
                          boxShadow: "0 2px 6px rgba(0,107,255,0.3)",
                        },
                      }}
                    />
                  </Box>
                )}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {/* Filter Menu */}
      <Menu
        anchorEl={filterAnchorEl}
        open={Boolean(filterAnchorEl)}
        onClose={() => setFilterAnchorEl(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        PaperProps={{
          sx: {
            borderRadius: 2,
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
            mt: 1,
            minWidth: 180,
          },
        }}
      >
        <MenuItem
          onClick={() => handleFilterChange("all")}
          selected={filterType === "all"}
          sx={{
            fontWeight: filterType === "all" ? 600 : "normal",
            color: filterType === "all" ? "primary.main" : "text.primary",
          }}
        >
          All Users
        </MenuItem>
        <MenuItem
          onClick={() => handleFilterChange("guest")}
          selected={filterType === "guest"}
          sx={{
            fontWeight: filterType === "guest" ? 600 : "normal",
            color: filterType === "guest" ? "primary.main" : "text.primary",
          }}
        >
          Anonymous Only
        </MenuItem>
        <MenuItem
          onClick={() => handleFilterChange("login")}
          selected={filterType === "login"}
          sx={{
            fontWeight: filterType === "login" ? 600 : "normal",
            color: filterType === "login" ? "primary.main" : "text.primary",
          }}
        >
          Registered Only
        </MenuItem>
      </Menu>

      <ChatHistoryModal />
    </Box>
  );
};

export default Analytics;
