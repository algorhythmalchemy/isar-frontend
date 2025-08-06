"use client";
import { useEffect, useState, useCallback } from "react";
import {
  Search,
  Person,
  FilterList,
  SmartToy,
  Refresh,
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
  Avatar,
  Chip,
  useMediaQuery,
  useTheme,
  Divider,
  Badge,
  Collapse,
  Skeleton,
  Pagination,
  Container,
  Stack,
  Fade,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { getChatbotAllUsers, getUserChatHistory } from "@/lib/axiosApiServices";
import dayjs from "dayjs";
import Answer from "@/components/Answer/Answer";
import { useTranslation } from "react-i18next";

const AdminUserDashboard = () => {
  const theme = useTheme();
  const { t } = useTranslation();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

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
  const [page, setPage] = useState(1);
  const [usersPerPage] = useState(10);

  // Fetch users
  const fetchUsers = useCallback(async () => {
    try {
      setIsLoading(true);
      const response = await getChatbotAllUsers();
      if (response?.success && Array.isArray(response.data)) {
        const filteredUsers = response.data
          .filter((user) => {
            const hasValidCurrentSession =
              user.currentSession?.messages?.length > 0;
            const hasValidSessionHistory = user.sessionHistory?.some(
              (session) => session.messages?.length > 0
            );
            return hasValidCurrentSession || hasValidSessionHistory;
          })
          .map((user) => ({
            ...user,
            lastActiveAt: user.lastActiveAt || user.createdAt,
          }));
        setUsers(filteredUsers);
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

  const fetchChatHistory = async (userId) => {
    if (selectedUser === userId) {
      setSelectedUser(null);
      return;
    }

    try {
      setIsLoading(true);
      setSelectedUser(userId);
      const data = await getUserChatHistory(userId);

      if (data) {
        setCurrentChat(data.currentSession?.messages || []);

        const groupedMessages = (data.sessionHistory || []).reduce(
          (acc, session) => {
            if (session.messages?.length) {
              acc[session.chatSessionId] = session.messages;
            }
            return acc;
          },
          {}
        );

        setChatHistory(groupedMessages);
      }
    } catch (error) {
      console.error("Error fetching chat history:", error);
    } finally {
      setIsLoading(false);
    }
  };

  // Utility functions
  const formatTime = (dateString) => dayjs(dateString).format("h:mm A");
  const formatDateTime = (dateString) =>
    dayjs(dateString).format("MMM D, YYYY h:mm A");
  const formatRelativeTime = (dateString) => {
    const diffMinutes = dayjs().diff(dayjs(dateString), "minute");
    if (diffMinutes < 1) return "Just now";
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    if (diffMinutes < 1440) return `${Math.floor(diffMinutes / 60)}h ago`;
    return `${Math.floor(diffMinutes / 1440)}d ago`;
  };

  const filteredUsers = users.filter((user) => {
    const matchesTab =
      activeTab === 0 ? user.userType === "guest" : user.userType !== "guest";
    const matchesSearch =
      searchTerm === "" ||
      user.userName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.userId?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDateRange =
      (!startDate || dayjs(user.createdAt).isAfter(startDate)) &&
      (!endDate || dayjs(user.createdAt).isBefore(endDate));

    return matchesTab && matchesSearch && matchesDateRange;
  });

  // Pagination
  const currentUsers = filteredUsers.slice(
    (page - 1) * usersPerPage,
    page * usersPerPage
  );
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);

  // Render functions
  const renderUserItem = (user) => (
    <ListItem
      key={user.userId}
      button
      selected={selectedUser === user.userId}
      onClick={() => fetchChatHistory(user.userId)}
      sx={{
        borderRadius: 2,
        mb: 1,
        bgcolor:
          selectedUser === user.userId ? "primary.50" : "background.paper",
        "&:hover": {
          bgcolor: "action.hover",
        },
      }}
    >
      <ListItemAvatar>
        <Badge
          overlap="circular"
          anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
          badgeContent={
            <Box
              sx={{
                width: 10,
                height: 10,
                borderRadius: "50%",
                bgcolor: user.active ? "success.main" : "grey.400",
                border: "2px solid white",
              }}
            />
          }
        >
          <Avatar sx={{ bgcolor: "primary.main" }}>
            <Person />
          </Avatar>
        </Badge>
      </ListItemAvatar>
      <ListItemText
        primary={user.userType === "guest" ? "Guest User" : user.userName}
        secondary={
          <Stack direction="row" spacing={1} alignItems="center">
            <Chip
              label={user.userType}
              size="small"
              variant="outlined"
              sx={{ textTransform: "capitalize" }}
            />
            <Typography variant="caption">
              {formatRelativeTime(user.lastActiveAt)}
            </Typography>
          </Stack>
        }
      />
    </ListItem>
  );

  const renderChatMessage = (chat, index) => (
    <Fade in timeout={300} key={index}>
      <Box sx={{ mb: 2 }}>
        {/* Question */}
        <ListItem alignItems="flex-start" sx={{ px: 0 }}>
          <ListItemAvatar>
            <Avatar sx={{ bgcolor: "primary.main", width: 32, height: 32 }}>
              <Person fontSize="small" />
            </Avatar>
          </ListItemAvatar>
          <Box sx={{ flexGrow: 1 }}>
            <Paper
              elevation={0}
              sx={{
                p: 1.5,
                bgcolor: "primary.light",
                color: "white",
                borderRadius: 2,
                display: "inline-block",
                maxWidth: "90%",
              }}
            >
              <Typography variant="body2" sx={{ whiteSpace: "pre-wrap" }}>
                {chat.question}
              </Typography>
            </Paper>
            <Typography variant="caption" color="text.secondary" sx={{ ml: 1 }}>
              {formatTime(chat.askedTime)}
            </Typography>
          </Box>
        </ListItem>

        {/* Answer */}
        {chat.answer && (
          <ListItem
            alignItems="flex-start"
            sx={{ px: 0, justifyContent: "flex-end" }}
          >
            <Box sx={{ maxWidth: "90%", textAlign: "right" }}>
              <Paper
                elevation={0}
                sx={{
                  p: 1.5,
                  bgcolor: "background.paper",
                  border: "1px solid",
                  borderColor: "divider",
                  borderRadius: 2,
                  display: "inline-block",
                }}
              >
                <Answer chatMessage={chat.answer} />
              </Paper>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "flex-end",
                }}
              >
                <Typography
                  variant="caption"
                  color="text.secondary"
                  sx={{ mr: 0.5 }}
                >
                  {formatTime(chat.answeredTime)}
                </Typography>
                <Avatar
                  sx={{
                    bgcolor: "secondary.main",
                    width: 24,
                    height: 24,
                    ml: 0.5,
                  }}
                >
                  <SmartToy fontSize="small" />
                </Avatar>
              </Box>
            </Box>
          </ListItem>
        )}
      </Box>
    </Fade>
  );

  const renderSessionSection = (title, messages, isCurrent = false) => (
    <Box sx={{ mb: 3 }}>
      <Divider textAlign="left" sx={{ mb: 2 }}>
        <Chip
          label={title}
          color={isCurrent ? "primary" : "default"}
          size="small"
          sx={{ fontWeight: 600 }}
        />
      </Divider>
      <List sx={{ py: 0 }}>{messages.map(renderChatMessage)}</List>
    </Box>
  );

  const renderPastSession = (sessionId, messages) => (
    <Accordion key={sessionId} elevation={0} sx={{ mb: 1 }}>
      <AccordionSummary expandIcon={<ExpandMore />}>
        <Stack
          direction="row"
          alignItems="center"
          spacing={1}
          sx={{ flexGrow: 1 }}
        >
          <Box
            sx={{
              width: 6,
              height: 6,
              bgcolor: "primary.main",
              borderRadius: "50%",
            }}
          />
          <Typography variant="body2">
            {formatDateTime(messages[0]?.askedTime)}
          </Typography>
          <Chip
            label={`${messages.length} messages`}
            size="small"
            variant="outlined"
          />
        </Stack>
      </AccordionSummary>
      <AccordionDetails sx={{ pt: 0 }}>
        <List sx={{ py: 0 }}>{messages.map(renderChatMessage)}</List>
      </AccordionDetails>
    </Accordion>
  );

  const renderUserList = () => {
    if (isLoading && users.length === 0) {
      return Array.from({ length: 5 }).map((_, index) => (
        <Skeleton key={index} variant="rounded" height={72} sx={{ mb: 1 }} />
      ));
    }

    if (currentUsers.length === 0) {
      return (
        <Box sx={{ textAlign: "center", p: 4 }}>
          <Avatar
            sx={{
              bgcolor: "grey.100",
              width: 56,
              height: 56,
              mb: 2,
              mx: "auto",
            }}
          >
            <Person sx={{ color: "grey.400" }} />
          </Avatar>
          <Typography variant="body1" color="text.secondary">
            {t("No users found")}
          </Typography>
        </Box>
      );
    }

    return currentUsers.map(renderUserItem);
  };

  const renderSessionHistory = () => {
    if (!selectedUser) {
      return (
        <Box
          sx={{
            textAlign: "center",
            p: 4,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          <Avatar
            sx={{
              bgcolor: "primary.50",
              width: 64,
              height: 64,
              mb: 3,
              mx: "auto",
            }}
          >
            <Person sx={{ color: "primary.main", fontSize: 32 }} />
          </Avatar>
          <Typography variant="h6" color="text.secondary" gutterBottom>
            {t("Select a user to view chat history")}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {t("Choose from the list to see conversation details")}
          </Typography>
        </Box>
      );
    }

    const user = users.find((u) => u.userId === selectedUser);
    const hasCurrentChat = currentChat.length > 0;
    const hasSessionHistory = Object.keys(chatHistory).length > 0;

    return (
      <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
        {/* User Header */}
        <Paper
          elevation={0}
          sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}
        >
          <Stack direction="row" alignItems="center" spacing={2}>
            <Avatar sx={{ bgcolor: "primary.main", width: 48, height: 48 }}>
              <Person />
            </Avatar>
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                {user?.userType === "guest" ? "Guest User" : user?.userName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Last active: {formatDateTime(user?.lastActiveAt)}
              </Typography>
            </Box>
          </Stack>
        </Paper>

        {/* Chat Content */}
        <Box sx={{ flexGrow: 1, overflowY: "auto", p: 2 }}>
          {hasCurrentChat &&
            renderSessionSection("Active Session", currentChat, true)}

          {hasSessionHistory && (
            <Box sx={{ mt: 3 }}>
              <Divider textAlign="left" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" color="text.secondary">
                  Past Conversations
                </Typography>
              </Divider>
              {Object.entries(chatHistory).map(([sessionId, messages]) =>
                renderPastSession(sessionId, messages)
              )}
            </Box>
          )}

          {!hasCurrentChat && !hasSessionHistory && (
            <Box sx={{ textAlign: "center", p: 4 }}>
              <Avatar
                sx={{
                  bgcolor: "grey.100",
                  width: 56,
                  height: 56,
                  mb: 2,
                  mx: "auto",
                }}
              >
                <Search sx={{ color: "grey.400" }} />
              </Avatar>
              <Typography variant="body1" color="text.secondary">
                No chat history found
              </Typography>
            </Box>
          )}
        </Box>
      </Box>
    );
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Container maxWidth={false} sx={{ height: "100vh", p: 1 }}>
        <Box sx={{ display: "flex", height: "100%", gap: 2 }}>
          {/* Left Sidebar - Users List */}
          <Paper
            elevation={2}
            sx={{
              width: isMobile ? "100%" : 380,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Tabs
              value={activeTab}
              onChange={(e, newValue) => setActiveTab(newValue)}
              variant="fullWidth"
              sx={{ borderBottom: "1px solid", borderColor: "divider" }}
            >
              <Tab label={t("Guest Users")} sx={{ fontWeight: 900 }} />
              <Tab label={t("Login Users")} sx={{ fontWeight: 900 }} />
            </Tabs>

            <Box
              sx={{ p: 2, borderBottom: "1px solid", borderColor: "divider" }}
            >
              <Stack spacing={2}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder={t("Search users")}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <Search sx={{ color: "grey.400", mr: 1 }} />
                      ),
                      sx: { borderRadius: 2 },
                    },
                  }}
                />

                <Stack direction="row" spacing={1}>
                  <Button
                    size="small"
                    startIcon={<FilterList />}
                    onClick={() => setShowFilters(!showFilters)}
                    variant={showFilters ? "contained" : "outlined"}
                    sx={{ borderRadius: 2 }}
                  >
                    {t("Filter")}
                  </Button>
                  <Button
                    size="small"
                    startIcon={<Refresh />}
                    onClick={() => {
                      setIsRefreshing(true);
                      fetchUsers();
                    }}
                    disabled={isRefreshing}
                    variant="outlined"
                    sx={{ borderRadius: 2 }}
                  >
                    {t("Refresh")}
                  </Button>
                </Stack>

                <Collapse in={showFilters}>
                  <Stack spacing={2}>
                    <DatePicker
                      label={t("Start Date")}
                      value={startDate}
                      onChange={setStartDate}
                      slotProps={{ textField: { size: "small" } }}
                    />
                    <DatePicker
                      label={t("End Date")}
                      value={endDate}
                      onChange={setEndDate}
                      minDate={startDate}
                      slotProps={{ textField: { size: "small" } }}
                    />
                    <Button
                      size="small"
                      onClick={() => {
                        setStartDate(null);
                        setEndDate(null);
                      }}
                      variant="text"
                    >
                      {t("Clear Dates")}
                    </Button>
                  </Stack>
                </Collapse>
              </Stack>
            </Box>

            <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
              <List sx={{ p: 1 }}>{renderUserList()}</List>
            </Box>

            {filteredUsers.length > usersPerPage && (
              <Box
                sx={{ p: 1, borderTop: "1px solid", borderColor: "divider" }}
              >
                <Pagination
                  count={totalPages}
                  page={page}
                  color="primary"
                  variant="outlined"
                  onChange={(e, value) => setPage(value)}
                  size="small"
                  sx={{ justifyContent: "center", display: "flex" }}
                />
              </Box>
            )}
          </Paper>

          {/* Right Content - Chat History */}
          <Paper
            elevation={2}
            sx={{
              flexGrow: 1,
              borderRadius: 2,
              display: "flex",
              flexDirection: "column",
            }}
          >
            {renderSessionHistory()}
          </Paper>
        </Box>
      </Container>
    </LocalizationProvider>
  );
};

export default AdminUserDashboard;
