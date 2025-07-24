"use client";
import { useEffect, useState, useCallback } from "react";
import {
  Search,
  Person,
  AccessTime,
  CalendarToday,
  FilterList,
  SmartToy,
  Refresh,
  Download,
  Share,
  ExpandMore,
  ChevronRight,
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
  CircularProgress,
  Collapse,
  useMediaQuery,
  useTheme,
  Divider,
  Badge,
  Skeleton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  ListItemText,
  ListItemAvatar,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Pagination,
  Container,
  Stack,
  Fade,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { getChatbotAllUsers, getUserChatHistory } from "@/lib/axiosApiServices";
import dayjs from "dayjs";
import Answer from "@/components/Answer/Answer";

const AdminUserDashboard = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.down("lg"));

  // State management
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
  const [usersPerPage] = useState(12);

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

  const renderUserCard = (user) => (
    <Card
      key={user.userId}
      sx={{
        cursor: "pointer",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        borderRadius: 3,
        borderLeft: "4px solid",
        borderColor:
          selectedUser === user.userId ? "primary.main" : "transparent",
        borderRight: "1px solid",
        borderTop: "1px solid",
        borderBottom: "1px solid",
        borderRightColor: "divider",
        borderTopColor: "divider",
        borderBottomColor: "divider",
        bgcolor:
          selectedUser === user.userId ? "primary.50" : "background.paper",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow: theme.shadows[8],
          borderLeftColor: "primary.light",
          // Keep other borders the same on hover
          borderRightColor: "divider",
          borderTopColor: "divider",
          borderBottomColor: "divider",
        },
        mb: 2,
        overflow: "hidden",
      }}
      onClick={() => handleUserSelection(user.userId)}
    >
      <CardContent sx={{ p: 2 }}>
        <Stack direction="row" spacing={2} alignItems="center">
          <Badge
            overlap="circular"
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            badgeContent={
              <Box
                sx={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  bgcolor: user.active ? "success.main" : "grey.400",
                  border: "2px solid white",
                }}
              />
            }
          >
            <Avatar
              sx={{
                bgcolor: user.active ? "primary.main" : "primary.main",
                width: 48,
                height: 48,
                fontSize: "1.2rem",
                fontWeight: 600,
              }}
            >
              <Person />
            </Avatar>
          </Badge>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography
              variant="subtitle1"
              fontWeight={600}
              noWrap
              sx={{ color: "text.primary", mb: 0.5 }}
            >
              {user.userType === "guest" ? "Guest User" : user.userName}
            </Typography>
            <Stack direction="row" spacing={1} alignItems="center">
              <Chip
                label={user.userType}
                size="small"
                variant="outlined"
                sx={{
                  fontSize: "0.7rem",
                  height: 20,
                  borderRadius: 2,
                  textTransform: "capitalize",
                }}
              />
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: "0.75rem" }}
              >
                {formatRelativeTime(user.lastActiveAt)}
              </Typography>
            </Stack>
          </Box>
          {selectedUser === user.userId && <ChevronRight color="primary" />}
        </Stack>
      </CardContent>
    </Card>
  );

  const renderUserList = () => {
    if (isLoading && users.length === 0) {
      return Array.from({ length: 6 }).map((_, index) => (
        <Card key={index} sx={{ mb: 2, borderRadius: 3 }}>
          <CardContent sx={{ p: 2 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Skeleton variant="circular" width={48} height={48} />
              <Box sx={{ flexGrow: 1 }}>
                <Skeleton variant="text" width="70%" height={24} />
                <Skeleton variant="text" width="50%" height={20} />
              </Box>
            </Stack>
          </CardContent>
        </Card>
      ));
    }

    if (currentUsers.length === 0) {
      return (
        <Paper
          sx={{
            p: 6,
            textAlign: "center",
            borderRadius: 3,
            bgcolor: "background.paper",
          }}
        >
          <Avatar
            sx={{
              bgcolor: "grey.100",
              width: 80,
              height: 80,
              mx: "auto",
              mb: 3,
            }}
          >
            <Person sx={{ color: "grey.400", fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" color="text.secondary" fontWeight={500}>
            No users found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Try adjusting your search or date range
          </Typography>
        </Paper>
      );
    }

    return currentUsers.map(renderUserCard);
  };

  const renderChatMessage = (chat, index) => {
    const isUserMessage = chat.answer === undefined;

    return (
      <Fade in timeout={300} key={index}>
        <Box sx={{ display: "flex", flexDirection: "column", mb: 2 }}>
          {/* Question - Left Aligned */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "flex-start",
              mb: isUserMessage ? 0 : 1,
            }}
          >
            <Box
              sx={{
                display: "flex",
                alignItems: "flex-start",
                gap: 1,
                maxWidth: "80%",
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "primary.main",
                  width: 32,
                  height: 32,
                  mt: 0.5,
                }}
              >
                <Person fontSize="small" />
              </Avatar>
              <Paper
                elevation={0}
                sx={{
                  p: 2,
                  bgcolor: "primary.light",
                  color: "white",
                  borderRadius: 4,
                  borderTopLeftRadius: 1,
                }}
              >
                <Typography
                  variant="body2"
                  sx={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}
                >
                  {chat.question}
                </Typography>
              </Paper>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0.5,
                  color: "text.secondary",
                  minWidth: 60,
                }}
              >
                <AccessTime sx={{ fontSize: 12 }} />
                <Typography variant="caption">
                  {formatTime(chat.askedTime)}
                </Typography>
              </Box>
            </Box>
          </Box>

          {/* Answer - Right Aligned (only if not user message) */}
          {!isUserMessage && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "flex-end",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 1,
                  maxWidth: "80%",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 0.5,
                    color: "text.secondary",
                    minWidth: 60,
                    order: 1, // This moves the timestamp to the left of the message
                  }}
                >
                  <AccessTime sx={{ fontSize: 12 }} />
                  <Typography variant="caption">
                    {formatTime(chat.answeredTime)}
                  </Typography>
                </Box>
                <Paper
                  elevation={0}
                  sx={{
                    p: 2,
                    bgcolor: "background.paper",
                    border: "1px solid",
                    borderColor: "divider",
                    borderRadius: 4,
                    borderTopRightRadius: 1,
                    order: 2, // This moves the message to the right of the timestamp
                  }}
                >
                  <Answer chatMessage={chat.answer} />
                </Paper>
                <Avatar
                  sx={{
                    bgcolor: "secondary.main",
                    width: 32,
                    height: 32,
                    mt: 0.5,
                    order: 3, // This moves the avatar to the far right
                  }}
                >
                  <SmartToy fontSize="small" />
                </Avatar>
              </Box>
            </Box>
          )}
        </Box>
      </Fade>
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
            height: "100%",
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
              width: 80,
              height: 80,
              mb: 3,
            }}
          >
            <Person sx={{ fontSize: 40 }} />
          </Avatar>
          <Typography variant="h6" color="text.secondary" fontWeight={500}>
            Select a user to view chat history
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            Choose from the user list to see their conversations
          </Typography>
        </Box>
      );
    }

    const user = getSelectedUser();
    const hasCurrentChat = currentChat.length > 0;
    const hasSessionHistory = Object.keys(chatHistory).length > 0;

    return (
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* User Header */}
        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 0,
            borderBottom: "1px solid",
            borderColor: "divider",
            bgcolor: "background.paper",
          }}
        >
          <Stack
            direction="row"
            justifyContent="space-between"
            alignItems="center"
          >
            <Stack direction="row" spacing={3} alignItems="center">
              <Avatar
                sx={{
                  bgcolor: "primary.main",
                  width: 56,
                  height: 56,
                }}
              >
                <Person sx={{ fontSize: 28 }} />
              </Avatar>
              <Box>
                <Typography variant="h5" fontWeight={600} gutterBottom>
                  {getSelectedUserName()}
                </Typography>
                <Stack direction="row" spacing={2} alignItems="center">
                  {user?.userEmail && (
                    <Typography variant="body2" color="text.secondary">
                      {user.userEmail}
                    </Typography>
                  )}
                  <Typography variant="body2" color="text.secondary">
                    Last active: {formatDateTime(user?.lastActiveAt)}
                  </Typography>
                </Stack>
              </Box>
            </Stack>
            <Stack direction="row" spacing={1}>
              <Chip
                label={user?.active ? "Active" : "Inactive"}
                size="medium"
                color={user?.active ? "success" : "default"}
                variant="filled"
                onClick={() => {}}
              />
            </Stack>
          </Stack>
        </Paper>

        {/* Chat Content */}
        <Box
          sx={{
            flexGrow: 1,
            overflowY: "auto",
            p: 3,
            bgcolor: "grey.50",
          }}
        >
          {hasCurrentChat && (
            <Accordion
              defaultExpanded
              sx={{
                mb: 3,
                borderRadius: 3,
                "&:before": { display: "none" },
                boxShadow: theme.shadows[4],
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMore />}
                sx={{
                  bgcolor: "primary.main",
                  color: "success.contrastText",
                  borderRadius: "12px 12px 0 0",
                  "&.Mui-expanded": {
                    borderRadius: "12px 12px 0 0",
                  },
                }}
              >
                <Stack direction="row" alignItems="center" spacing={2}>
                  <Box
                    sx={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      bgcolor: "success.contrastText",
                    }}
                  />
                  <Typography fontWeight={600}>
                    Active Session • {currentChat.length} messages
                  </Typography>
                </Stack>
              </AccordionSummary>
              <AccordionDetails
                sx={{
                  bgcolor: "background.paper",
                  p: 3,
                }}
              >
                {currentChat.map((chat, index) =>
                  renderChatMessage(chat, index)
                )}
              </AccordionDetails>
            </Accordion>
          )}

          {hasSessionHistory && (
            <Box>
              <Typography
                variant="h6"
                fontWeight={600}
                sx={{ mb: 3, color: "text.primary" }}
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
                    borderRadius: 3,
                    "&:before": { display: "none" },
                    boxShadow: theme.shadows[2],
                  }}
                >
                  <AccordionSummary
                    expandIcon={<ExpandMore />}
                    sx={{
                      bgcolor: "background.paper",
                      borderRadius: "12px 12px 0 0",
                      "&.Mui-expanded": {
                        borderRadius: "12px 12px 0 0",
                      },
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                      sx={{ width: "100%" }}
                    >
                      <Stack direction="row" alignItems="center" spacing={2}>
                        <CalendarToday fontSize="small" color="action" />
                        <Typography variant="body1" fontWeight={500}>
                          {formatDateTime(messages[0]?.askedTime)}
                        </Typography>
                      </Stack>
                      <Chip
                        label={`${messages.length} messages`}
                        size="small"
                        variant="outlined"
                      />
                    </Stack>
                  </AccordionSummary>
                  <AccordionDetails
                    sx={{
                      bgcolor: "background.paper",
                      p: 3,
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
            <Paper
              sx={{
                p: 6,
                textAlign: "center",
                borderRadius: 3,
                bgcolor: "background.paper",
              }}
            >
              <Avatar
                sx={{
                  bgcolor: "grey.100",
                  width: 80,
                  height: 80,
                  mx: "auto",
                  mb: 3,
                }}
              >
                <Search sx={{ color: "white", fontSize: 40 }} />
              </Avatar>
              <Typography variant="h6" color="text.secondary" fontWeight={500}>
                No chat history found
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                This user hasn't started any conversations yet
              </Typography>
            </Paper>
          )}
        </Box>
      </Box>
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box
        sx={{
          bgcolor: "grey.0",
          minHeight: "100vh",
          overflow: "hidden",
        }}
      >
        <Container maxWidth={false} sx={{ height: "100vh", p: 1 }}>
          <Box
            sx={{
              display: "flex",
              height: "100%",
              gap: 2,
              position: "relative",
            }}
          >
            {/* Left Sidebar - Users List */}
            <Paper
              elevation={4}
              sx={{
                width: isMobile ? "100%" : isTablet ? 380 : 420,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                position: isMobile ? "absolute" : "relative",
                zIndex: isMobile ? 1000 : 1,
                height: "100%",
              }}
            >
              {/* Tabs */}
              <Tabs
                value={activeTab}
                onChange={handleTabChange}
                variant="fullWidth"
                sx={{
                  "& .MuiTab-root": {
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    py: 2,
                  },
                  "& .MuiTabs-indicator": {
                    height: 3,
                    borderRadius: "3px 3px 0 0",
                  },
                  borderBottom: "1px solid",
                  borderColor: "divider",
                  bgcolor: "background.paper",
                }}
              >
                <Tab label="Guest Users" />
                <Tab label="Registered Users" />
              </Tabs>

              {/* Search and Controls */}
              <Box sx={{ p: 2, bgcolor: "background.paper" }}>
                <Stack spacing={2}>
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
                        borderRadius: 3,
                        bgcolor: "grey.0",
                      },
                    }}
                  />

                  <Stack direction="row" spacing={1} alignItems="center">
                    <Button
                      size="small"
                      startIcon={<FilterList />}
                      onClick={() => setShowFilters(!showFilters)}
                      variant={showFilters ? "contained" : "outlined"}
                      sx={{ borderRadius: 2 }}
                    >
                      Filters
                    </Button>
                    <Button
                      size="small"
                      startIcon={<Refresh />}
                      onClick={handleRefresh}
                      disabled={isRefreshing}
                      variant="outlined"
                      sx={{ borderRadius: 2 }}
                    >
                      {isRefreshing ? (
                        <CircularProgress size={16} />
                      ) : (
                        "Refresh"
                      )}
                    </Button>
                  </Stack>

                  <Collapse in={showFilters}>
                    <Stack spacing={2}>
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
                      />
                      <Button
                        size="small"
                        onClick={() => {
                          setStartDate(null);
                          setEndDate(null);
                        }}
                        variant="text"
                        sx={{ alignSelf: "flex-start" }}
                      >
                        Clear Dates
                      </Button>
                    </Stack>
                  </Collapse>
                </Stack>
              </Box>

              <Divider />

              {/* Users List */}
              <Box
                sx={{
                  flexGrow: 1,
                  overflowY: "auto",
                  p: 2,
                  bgcolor: "grey.50",
                }}
              >
                {renderUserList()}
              </Box>

              {/* Pagination */}
              {filteredUsers.length > usersPerPage && (
                <Box
                  sx={{
                    p: 2,
                    bgcolor: "background.paper",
                    borderTop: "1px solid",
                    borderColor: "divider",
                  }}
                >
                  <Pagination
                    count={totalPages}
                    page={page}
                    onChange={(event, value) => setPage(value)}
                    size="small"
                    color="primary"
                    sx={{ display: "flex", justifyContent: "center" }}
                  />
                </Box>
              )}
            </Paper>

            {/* Right Content - Chat History */}
            <Paper
              elevation={4}
              sx={{
                flexGrow: 1,
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
                position: "relative",
              }}
            >
              {renderSessionHistory()}
            </Paper>
          </Box>
        </Container>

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
          maxWidth="sm"
          fullWidth
        >
          <DialogTitle>Export Conversation</DialogTitle>
          <DialogContent>
            <Typography variant="body2" sx={{ mb: 3 }}>
              Choose format to export the conversation:
            </Typography>
            <Stack direction="row" spacing={2}>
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
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setExportDialogOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      </Box>
    </LocalizationProvider>
  );
};

export default AdminUserDashboard;
