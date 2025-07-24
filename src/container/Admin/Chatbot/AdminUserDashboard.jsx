"use client";
import { useEffect, useState, useCallback } from "react";
import {
  Search,
  Person,
  AccessTime,
  CalendarToday,
  MoreHoriz,
  FilterList,
  Close,
  SmartToy,
  Refresh,
  Download,
  Share,
  ExpandMore,
} from "@mui/icons-material";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Tab,
  Tabs,
  Card,
  CardContent,
  Avatar,
  Chip,
  IconButton,
  Grid,
  CircularProgress,
  Collapse,
  useMediaQuery,
  useTheme,
  Divider,
  Tooltip,
  Badge,
  Skeleton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { getChatbotAllUsers, getUserChatHistory } from "@/lib/axiosApiServices";
import dayjs from "dayjs";
import Answer from "@/components/Answer/Answer";

const AdminUserDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [activeTab, setActiveTab] = useState(0);
  const [users, setUsers] = useState([]);
  const [chatHistory, setChatHistory] = useState({});
  const [currentChat, setCurrentChat] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [showFilters, setShowFilters] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const [exportDialogOpen, setExportDialogOpen] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);
  const [page, setPage] = useState(1);
  const [usersPerPage] = useState(10);

  // Fetch users with error handling and loading states
  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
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
            ...user,
            lastActiveAt: user.lastActiveAt || user.createdAt,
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
      setIsLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setPage(1);
    fetchUsers();
  };

  const fetchChatHistory = async (userId) => {
    if (selectedUser === userId) {
      setSelectedUser(null);
      setSelectedSession(null);
      return;
    }

    try {
      setIsLoading(true);
      setSelectedUser(userId);
      setSelectedSession(null);
      const data = await getUserChatHistory(userId);

      if (data) {
        const currentSessionMessages = data.currentSession?.messages || [];
        const sessionHistoryMessages =
          data.sessionHistory?.flatMap((session) => session.messages) || [];

        setCurrentChat(
          currentSessionMessages.map((message) => ({
            ...message,
            isCurrentSession: true,
          }))
        );

        const groupedMessages = sessionHistoryMessages.reduce(
          (acc, message) => {
            const sessionId = message.chatSessionId;
            if (!acc[sessionId]) {
              acc[sessionId] = [];
            }
            acc[sessionId].push({
              ...message,
              isCurrentSession: false,
            });
            return acc;
          },
          {}
        );

        setChatHistory(groupedMessages);
      } else {
        console.error("No data received from API");
        setChatHistory({});
        setCurrentChat([]);
      }
    } catch (error) {
      console.error("Error fetching chat history:", error);
      setChatHistory({});
      setCurrentChat([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleUserSelection = (userId) => {
    fetchChatHistory(userId);
  };

  const handleTabChange = (event, newValue) => {
    setActiveTab(newValue);
    setSelectedUser(null);
    setSelectedSession(null);
    setChatHistory({});
    setCurrentChat([]);
    setPage(1);
  };

  const handleMenuClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleExportClick = () => {
    setExportDialogOpen(true);
    handleMenuClose();
  };

  const handleShareClick = () => {
    // Implement share functionality
    handleMenuClose();
  };

  const filteredUsers = Array.isArray(users)
    ? users.filter((user) => {
        const matchesTab =
          (activeTab === 0 && user.userType === "guest") ||
          (activeTab === 1 && user.userType !== "guest");

        const matchesSearch =
          user.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.userId?.toLowerCase().includes(searchTerm.toLowerCase());

        const userCreatedAt = dayjs(user.createdAt);
        const matchesDateRange =
          (!startDate ||
            userCreatedAt.isAfter(dayjs(startDate).subtract(1, "day"))) &&
          (!endDate || userCreatedAt.isBefore(dayjs(endDate).add(1, "day")));

        return (
          matchesTab && (searchTerm === "" || matchesSearch) && matchesDateRange
        );
      })
    : [];

  // Pagination logic
  const indexOfLastUser = page * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  const formatTime = (dateString) => {
    return dayjs(dateString).format("h:mm A");
  };

  const formatDateTime = (dateString) => {
    return dayjs(dateString).format("MMM D, YYYY h:mm A");
  };

  const formatRelativeTime = (dateString) => {
    const now = dayjs();
    const date = dayjs(dateString);
    const diffMinutes = now.diff(date, "minute");

    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return `${Math.floor(diffMinutes / 1440)}d ago`;
  };

  const getSelectedUserName = () => {
    const user = users.find((u) => u.userId === selectedUser);
    return user?.userType === "guest" ? "Guest User" : user?.userName;
  };

  const getSelectedUser = () => {
    return users.find((u) => u.userId === selectedUser);
  };

  const handleSessionSelect = (sessionId) => {
    setSelectedSession(selectedSession === sessionId ? null : sessionId);
  };

  const renderUserList = () => {
    if (isLoading && users.length === 0) {
      return Array.from({ length: 5 }).map((_, index) => (
        <Card key={index} sx={{ mb: 1, bgcolor: "background.paper" }}>
          <CardContent sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Skeleton variant="circular" width={40} height={40} />
            <Box sx={{ flexGrow: 1 }}>
              <Skeleton variant="text" width="60%" />
              <Skeleton variant="text" width="40%" />
            </Box>
          </CardContent>
        </Card>
      ));
    }

    if (currentUsers.length === 0) {
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            p: 4,
            textAlign: "center",
            bgcolor: "background.paper",
            borderRadius: 1,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "grey.100",
              width: 64,
              height: 64,
              mb: 2,
            }}
          >
            <Person sx={{ color: "grey.400", fontSize: 32 }} />
          </Avatar>
          <Typography
            variant="body2"
            color="text.secondary"
            fontWeight="medium"
          >
            No users found
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
            Try adjusting your search or date range
          </Typography>
        </Box>
      );
    }

    return currentUsers.map((user) => (
      <Card
        key={user.userId}
        sx={{
          cursor: "pointer",
          transition: "all 0.2s",
          borderLeft: "4px solid",
          borderLeftColor:
            selectedUser === user.userId ? "primary.main" : "transparent",
          bgcolor:
            selectedUser === user.userId ? "action.hover" : "background.paper",
          "&:hover": { bgcolor: "action.hover" },
          mb: 1,
        }}
        onClick={() => handleUserSelection(user.userId)}
      >
        <CardContent sx={{ p: 1.5, "&:last-child": { pb: 1.5 } }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Badge
              overlap="circular"
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              variant="dot"
              color={user.active ? "success" : "default"}
            >
              <Avatar
                sx={{
                  bgcolor: "primary.main",
                  width: 36,
                  height: 36,
                }}
              >
                <Person fontSize="small" />
              </Avatar>
            </Badge>
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <Typography
                  variant="subtitle2"
                  fontWeight="medium"
                  noWrap
                  sx={{ color: "text.primary" }}
                >
                  {user.userType === "guest" ? "Guest User" : user.userName}
                </Typography>
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ fontSize: "0.65rem" }}
                >
                  {formatRelativeTime(user.lastActiveAt)}
                </Typography>
              </Box>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  mt: 0.25,
                  fontSize: "0.65rem",
                }}
              >
                <Box
                  component="span"
                  sx={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    bgcolor: user.active ? "success.main" : "grey.500",
                  }}
                />
                {user.active ? "Active" : "Inactive"} • {user.userType}
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>
    ));
  };
  const renderChatMessage = (chat, index) => {
    const isUserMessage = chat.answer === undefined;

    return (
      <Box
        key={index}
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: isUserMessage ? "flex-start" : "flex-end",
          mb: 3,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "flex-start",
            gap: 1,
            maxWidth: "90%",
            flexDirection: isUserMessage ? "row" : "row-reverse",
          }}
        >
          <Avatar
            sx={{
              bgcolor: isUserMessage ? "primary.main" : "secondary.main",
              width: 32,
              height: 32,
              mt: 0.5,
            }}
          >
            {isUserMessage ? (
              <Person fontSize="small" />
            ) : (
              <SmartToy fontSize="small" />
            )}
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Paper
              sx={{
                p: 2,
                bgcolor: isUserMessage ? "primary.light" : "secondary.light",
                borderRadius: 2,
                borderTopLeftRadius: isUserMessage ? 0 : 8,
                borderTopRightRadius: isUserMessage ? 8 : 0,
                boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              }}
            >
              {isUserMessage ? (
                <Typography
                  variant="body2"
                  sx={{ whiteSpace: "pre-wrap", color: "primary.contrastText" }}
                >
                  {chat.question}
                </Typography>
              ) : (
                <Answer chatMessage={chat.answer} />
              )}
            </Paper>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 0.5,
                mt: 0.5,
                ml: isUserMessage ? 0.5 : 0,
                justifyContent: isUserMessage ? "flex-start" : "flex-end",
              }}
            >
              <AccessTime
                sx={{
                  fontSize: 12,
                  color: "text.secondary",
                }}
              />
              <Typography variant="caption" color="text.secondary">
                {formatTime(isUserMessage ? chat.askedTime : chat.answeredTime)}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
    );
  };

  const renderSessionHistory = () => {
    if (isLoading) {
      return (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: 400,
          }}
        >
          <CircularProgress size={48} color="primary" />
        </Box>
      );
    }

    if (!selectedUser) {
      return (
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            height: "100%",
            textAlign: "center",
            p: 4,
          }}
        >
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 64,
              height: 64,
              mb: 2,
            }}
          >
            <Person />
          </Avatar>
          <Typography
            variant="body2"
            color="text.secondary"
            fontWeight="medium"
          >
            No user selected
          </Typography>
          <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
            Select a user from the list to view their chat history
          </Typography>
        </Box>
      );
    }

    const user = getSelectedUser();
    const hasCurrentChat = currentChat.length > 0;
    const hasSessionHistory = Object.keys(chatHistory).length > 0;

    return (
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        <Box
          sx={{
            p: 2,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <Avatar sx={{ bgcolor: "primary.main", width: 48, height: 48 }}>
                <Person />
              </Avatar>
              <Box>
                <Typography variant="h6" fontWeight="600">
                  {getSelectedUserName()}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {user?.userEmail && `${user.userEmail} • `}
                  Last active: {formatDateTime(user?.lastActiveAt)}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Chip
                label={user?.active ? "Active" : "Inactive"}
                size="small"
                color={user?.active ? "success" : "default"}
                variant="outlined"
                onClick={() => {}}
              />
              <Tooltip title="More options">
                <IconButton size="small" onClick={handleMenuClick}>
                  <MoreHoriz />
                </IconButton>
              </Tooltip>
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            p: 2,
            bgcolor: "background.default",
          }}
        >
          {hasCurrentChat && (
            <Accordion
              defaultExpanded
              sx={{
                mb: 2,
                boxShadow: "none",
                border: "1px solid",
                borderColor: "divider",
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                sx={{
                  bgcolor: "primary.light",
                  borderRadius: 1,
                  "&.Mui-expanded": {
                    borderBottomLeftRadius: 0,
                    borderBottomRightRadius: 0,
                  },
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Box
                    sx={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      bgcolor: "success.main",
                    }}
                  />
                  <Typography fontWeight="medium">
                    Active Session • {currentChat.length} messages
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  bgcolor: "background.paper",
                  borderTop: "1px solid",
                  borderColor: "divider",
                }}
              >
                {currentChat.map((chat, index) =>
                  renderChatMessage(chat, index)
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {hasSessionHistory && (
            <Box sx={{ mb: 2 }}>
              <Typography
                variant="subtitle1"
                fontWeight="medium"
                sx={{ mb: 2 }}
              >
                Past Conversations
              </Typography>
              {Object.entries(chatHistory).map(([sessionId, messages]) => (
                <Accordion
                  key={sessionId}
                  expanded={selectedSession === sessionId}
                  onChange={() => handleSessionSelect(sessionId)}
                  sx={{
                    mb: 2,
                    boxShadow: "none",
                    border: "1px solid",
                    borderColor: "divider",
                    "&:before": { display: "none" },
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore />}
                    sx={{
                      bgcolor: "background.paper",
                      borderRadius: 1,
                      "&.Mui-expanded": {
                        borderBottomLeftRadius: 0,
                        borderBottomRightRadius: 0,
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        width: "100%",
                      }}
                    >
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <CalendarToday
                          fontSize="small"
                          color="action"
                          sx={{ opacity: 0.6 }}
                        />
                        <Typography variant="body2">
                          {formatDateTime(messages[0]?.askedTime)}
                        </Typography>
                      </Box>
                      <Chip
                        label={`${messages.length} messages`}
                        size="small"
                        variant="outlined"
                      />
                    </Box>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      bgcolor: "background.paper",
                      borderTop: "1px solid",
                      borderColor: "divider",
                    }}
                  >
                    {messages.map((chat, index) =>
                      renderChatMessage(chat, index)
                    )}
                  </AccordionDetails>
                </Accordion>
              ))}
            </Box>
          )}

          {!hasCurrentChat && !hasSessionHistory && (
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                height: 300,
                textAlign: "center",
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "grey.100",
                  width: 64,
                  height: 64,
                  mb: 2,
                }}
              >
                <Search sx={{ color: "grey.400", fontSize: 32 }} />
              </Avatar>
              <Typography
                variant="body2"
                color="text.secondary"
                fontWeight="medium"
              >
                No chat history found
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ mt: 0.5 }}
              >
                This user hasn't started any conversations yet
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          bgcolor: "background.default",
          minHeight: "100vh",
        }}
      >
        <Grid container spacing={1}>
          {/* Users List Column */}
          <Grid item xs={12} md={4} lg={3}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                height: "calc(100vh - 180px)",
                display: "flex",
                flexDirection: "column",
                bgcolor: "background.paper",
              }}
            >
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{
                  "& .MuiTab-root": {
                    textTransform: "none",
                    fontWeight: 500,
                  },
                  borderBottom: "1px solid",
                  borderColor: "divider",
                }}
              >
                <Tab label="Guest Users" />
                <Tab label="Registered Users" />
              </Tabs>

              <Box
                sx={{
                  p: 1,
                  flexGrow: 1,
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                {/* Search and Filters */}
                <Box sx={{ mb: 1 }}>
                  <TextField
                    fullWidth
                    size="small"
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    InputProps={{
                      startAdornment: (
                        <Search sx={{ color: "grey.400", mr: 1 }} />
                      ),
                      sx: {
                        bgcolor: "background.paper",
                        borderRadius: 5,
                      },
                    }}
                  />

                  {/* Mobile Filters */}
                  <Collapse in={showFilters && isMobile}>
                    <Paper
                      sx={{
                        p: 1,
                        mt: 1,
                        bgcolor: "background.paper",
                        borderRadius: 1,
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          gap: 1,
                          alignItems: "center",
                        }}
                      >
                        <DatePicker
                          label="Start Date"
                          value={startDate}
                          onChange={setStartDate}
                          slotProps={{
                            textField: {
                              size: "small",
                              fullWidth: true,
                            },
                          }}
                          sx={{ flex: 1 }}
                        />
                        <DatePicker
                          label="End Date"
                          value={endDate}
                          onChange={setEndDate}
                          minDate={startDate}
                          slotProps={{
                            textField: {
                              size: "small",
                              fullWidth: true,
                            },
                          }}
                          sx={{ flex: 1 }}
                        />
                        <Button
                          size="small"
                          onClick={() => {
                            setStartDate(null);
                            setEndDate(null);
                          }}
                          sx={{ height: "40px" }}
                        >
                          Clear
                        </Button>
                      </Box>
                    </Paper>
                  </Collapse>

                  {/* Desktop Filters */}
                  <Box sx={{ display: { xs: "none", lg: "block" } }}>
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1,
                        alignItems: "center",
                        mt: 2,
                      }}
                    >
                      <DatePicker
                        label="Start Date"
                        value={startDate}
                        onChange={setStartDate}
                        slotProps={{
                          textField: {
                            size: "small",
                            fullWidth: true,
                          },
                        }}
                        sx={{ flex: 1 }}
                      />
                      <DatePicker
                        label="End Date"
                        value={endDate}
                        onChange={setEndDate}
                        minDate={startDate}
                        slotProps={{
                          textField: {
                            size: "small",
                            fullWidth: true,
                          },
                        }}
                        sx={{ flex: 1 }}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => {
                          setStartDate(null);
                          setEndDate(null);
                        }}
                        sx={{ height: "40px", borderRadius: 3 }}
                      >
                        Clear
                      </Button>
                    </Box>
                  </Box>
                </Box>

                {/* Users List */}
                <Box
                  sx={{
                    flexGrow: 1,
                    overflowY: "auto",
                    borderRadius: 1,
                    mb: 2,
                  }}
                >
                  {renderUserList()}
                </Box>

                {/* Pagination */}
                {filteredUsers.length > usersPerPage && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      mt: "auto",
                    }}
                  >
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(event, value) => setPage(value)}
                      size="small"
                      color="primary"
                    />
                  </Box>
                )}
              </Box>
            </Paper>
          </Grid>

          {/* Chat Display Column */}
          <Grid item xs={12} md={8} lg={9}>
            <Paper
              elevation={0}
              sx={{
                borderRadius: 2,
                border: "1px solid",
                borderColor: "divider",
                display: "flex",
                flexDirection: "column",
                height: "calc(100vh - 180px)",
                overflow: "hidden",
                bgcolor: "background.paper",
              }}
            >
              {renderSessionHistory()}
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
      >
        <MenuItem onClick={handleExportClick}>
          <ListItemAvatar>
            <Download fontSize="small" />
          </ListItemAvatar>
          <ListItemText primary="Export Conversation" />
        </MenuItem>
        <MenuItem onClick={handleShareClick}>
          <ListItemAvatar>
            <Share fontSize="small" />
          </ListItemAvatar>
          <ListItemText primary="Share" />
        </MenuItem>
      </Menu>

      {/* Export Dialog */}
      <Dialog
        open={exportDialogOpen}
        onClose={() => setExportDialogOpen(false)}
      >
        <DialogTitle>Export Conversation</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 2 }}>
            Choose format to export the conversation:
          </Typography>
          <Box sx={{ display: "flex", gap: 2 }}>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => setExportDialogOpen(false)}
            >
              CSV
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => setExportDialogOpen(false)}
            >
              JSON
            </Button>
            <Button
              variant="outlined"
              fullWidth
              onClick={() => setExportDialogOpen(false)}
            >
              PDF
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExportDialogOpen(false)}>Cancel</Button>
        </DialogActions>
      </Dialog>
    </LocalizationProvider>
  );
};

export default AdminUserDashboard;
