"use client";
import { useEffect, useState, useRef } from "react";
import { io } from "socket.io-client";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Select,
  MenuItem,
  FormControl,
  Paper,
  Avatar,
  Badge,
  IconButton,
  TextField,
  Chip,
  CircularProgress,
  Grid,
  Stack,
  useTheme,
  useMediaQuery,
  Fade,
} from "@mui/material";
import {
  Upload,
  Close,
  CallEnd,
  Chat,
  Schedule,
  Wifi,
  WifiOff,
  Person,
  PersonOutline,
  ChevronLeft,
  ChevronRight,
  Mic,
  Send,
  Delete,
} from "@mui/icons-material";
import { get_previous_chats } from "@/container/Chatbot/chatbotapi";

// Constants
const SOCKET_URL = "http://10.244.2.211:4001";
const SOCKET_OPTIONS = {
  transports: ["websocket", "polling"],
  timeout: 10000,
  reconnectionAttempts: 5,
};

const AgentScreen = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // State management
  const [activeChats, setActiveChats] = useState({});
  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");
  const [domain, setDomain] = useState("");
  const [isAgent, setIsAgent] = useState(false);
  const [image, setImage] = useState(null);
  const [notificationCounts, setNotificationCounts] = useState({});
  const [previousChats, setPreviousChats] = useState({});
  const [prevPage, setPrevPage] = useState(1);
  const [perPage] = useState(5);
  const [hasMorePrev, setHasMorePrev] = useState(false);
  const [totalPrev, setTotalPrev] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("disconnected");

  const messagesEndRef = useRef(null);
  const socketRef = useRef(null);

  const currentConversation = selectedChat
    ? activeChats[selectedChat] || previousChats[selectedChat]
    : null;
  const isLiveChat = selectedChat
    ? activeChats.hasOwnProperty(selectedChat)
    : false;

  const loadPreviousChats = async (page = 1) => {
    const agentId = localStorage.getItem("agentId");
    if (!agentId) return;

    setIsLoading(true);
    try {
      const res = await get_previous_chats(agentId, page, perPage);
      const { chats, page: respPage, per_page, total, has_more } = res;

      const history = {};
      Object.keys(chats).forEach((chatId) => {
        history[chatId] = {
          userName: chats[chatId].userName,
          messages: chats[chatId].messages.map((msg) => ({
            ...msg,
            from: msg.sender === "agent" ? "You" : "User",
            timestamp: new Date(msg.timestamp).toLocaleTimeString(),
          })),
        };
      });

      setPreviousChats((prev) => ({ ...prev, ...history }));
      setPrevPage(respPage);
      setHasMorePrev(has_more);
      setTotalPrev(total);
    } catch (err) {
      console.error("Failed to load previous chats", err);
    } finally {
      setIsLoading(false);
    }
  };

  const registerAgent = () => {
    if (!domain) return;
    const agent_id = "1234";
    const agent_name = "agent_1";
    socketRef.current?.emit(
      "register_agent",
      {
        domain,
        old_agent_id: agent_id,
        agent_name,
      },
      (response) => {
        if (response?.agent_connection_id) {
          localStorage.setItem("agentId", response.agent_connection_id);
          localStorage.setItem("agentDomain", domain);
          localStorage.setItem("agentName", agent_name);
          setIsAgent(true);
        } else {
          console.error("Failed to register agent");
        }
      }
    );
  };

  const goOffline = () => {
    const agentId = localStorage.getItem("agentId");
    if (!agentId) return;

    socketRef.current?.emit("agent_offline", {
      agent_connection_id: agentId,
    });

    Object.keys(activeChats).forEach((userConnId) => {
      socketRef.current?.emit("send_message", {
        recipient_id: userConnId,
        persistent_id: agentId,
        message:
          "The agent has gone offline. Please leave a message or try again later.",
        image: null,
      });
      socketRef.current?.emit("end_chat", {
        user_connection_id: userConnId,
        agent_connection_id: agentId,
      });
    });

    localStorage.removeItem("agentId");
    localStorage.removeItem("agentDomain");
    localStorage.removeItem("agentName");
    setIsAgent(false);
    setDomain("");
    setActiveChats({});
    setPreviousChats({});
    setSelectedChat(null);
    setNotificationCounts({});
  };

  const handleImageSelect = (e) => {
    if (e.target.files && e.target.files[0]) {
      if (e.target.files[0].size / 1048576 > 20) {
        alert("Image size should be less than 20MB");
        return;
      }
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target?.result);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleTyping = (isTyping) => {
    if (!selectedChat || !isLiveChat) return;
    socketRef.current?.emit("typing", {
      recipient_id: selectedChat,
      isTyping,
    });
  };

  const sendMessage = () => {
    if (!selectedChat || !isLiveChat) return;
    const persistentId = localStorage.getItem("agentId");
    if (!persistentId) return;

    if (message.trim() || image) {
      const payload = {
        recipient_id: selectedChat,
        persistent_id: persistentId,
        message: message.trim() || "",
        image: image || null,
      };

      socketRef.current?.emit("send_message", payload);

      setActiveChats((prev) => ({
        ...prev,
        [selectedChat]: {
          ...prev[selectedChat],
          messages: [
            ...(prev[selectedChat]?.messages || []),
            {
              from: "You",
              message: message.trim() || "",
              image: image || undefined,
              timestamp: new Date().toLocaleTimeString(),
            },
          ],
        },
      }));

      setMessage("");
      setImage(null);
      handleTyping(false);
    }
  };

  const disconnectChat = () => {
    if (!selectedChat || !isLiveChat) return;
    const agentId = localStorage.getItem("agentId");
    if (!agentId) return;

    socketRef.current?.emit("end_chat", {
      user_connection_id: selectedChat,
      agent_connection_id: agentId,
    });

    setActiveChats((prev) => {
      const updated = { ...prev };
      delete updated[selectedChat];
      return updated;
    });

    setSelectedChat(null);
    loadPreviousChats();
  };

  useEffect(() => {
    // Auto-scroll to bottom of messages
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });

    // Load previous chats when agent status changes
    if (isAgent) loadPreviousChats(1);

    // Initialize socket connection and event listeners
    Notification.requestPermission();

    const storedAgentId = localStorage.getItem("agentId");
    const storedAgentDomain = localStorage.getItem("agentDomain");

    socketRef.current = io(SOCKET_URL, SOCKET_OPTIONS);
    setConnectionStatus("connecting");

    const socket = socketRef.current;

    // Socket event handlers
    const handleConnect = () => {
      setConnectionStatus("connected");
      if (storedAgentId && storedAgentDomain) {
        setIsAgent(true);
        setDomain(storedAgentDomain);
        socket.emit(
          "register_agent",
          {
            domain: storedAgentDomain,
            old_agent_id: storedAgentId,
            agent_id: 1,
            agent_name: localStorage.getItem("agentName") || "Agent",
          },
          (response) => {
            if (response?.agent_connection_id) {
              console.info(
                "agent_connection_id ",
                response?.agent_connection_id
              );
              socket.emit("restore_chats", {
                agent_connection_id: response.agent_connection_id,
              });
              console.info("register agent and restore chats");
            } else {
              console.error("Failed to re-register agent");
            }
          }
        );
      }
    };

    const handleDisconnect = () => {
      setConnectionStatus("disconnected");
    };

    const handleConnectError = () => {
      setConnectionStatus("disconnected");
    };

    const handleRestoreActiveChats = (restoredChats) => {
      const liveChats = {};
      Object.keys(restoredChats).forEach((userId) => {
        liveChats[userId] = {
          messages: restoredChats[userId].messages.map((msg) => ({
            ...msg,
            from: msg.sender === "agent" ? "You" : "User",
            timestamp: new Date(msg.timestamp).toLocaleTimeString(),
          })),
          userName: restoredChats[userId].userName,
        };
      });

      setActiveChats(liveChats);
      if (!selectedChat && Object.keys(liveChats).length > 0) {
        setSelectedChat(Object.keys(liveChats)[0]);
      }
    };

    const handleReceiveMessage = (data) => {
      setActiveChats((prev) => {
        if (!prev[data.from]) return prev;
        return {
          ...prev,
          [data.from]: {
            ...prev[data.from],
            messages: [
              ...(prev[data.from]?.messages || []),
              {
                from:
                  data.from === localStorage.getItem("agentId")
                    ? "You"
                    : "User",
                message: data.message,
                image: data.image,
                timestamp: new Date().toLocaleTimeString(),
              },
            ],
          },
        };
      });

      if (data.from !== selectedChat) {
        setNotificationCounts((prev) => ({
          ...prev,
          [data.from]: (prev[data.from] || 0) + 1,
        }));
      }
    };

    const handleTypingEvent = (data) => {
      if (data.from === selectedChat) {
        setIsTyping(data.isTyping);
      }
    };

    const handleNewLiveChat = (data) => {
      if (Notification.permission === "granted") {
        new Notification("New Live Chat", {
          body: `Chat request from ${data.user_name}`,
          icon: "/user-icon.png",
        });
      }

      setActiveChats((prev) => ({
        ...prev,
        [data.user_connection_id]: { messages: [], userName: data.user_name },
      }));

      setSelectedChat((prev) => prev || data.user_connection_id);
    };

    const handleUserReconnected = (data) => {
      setActiveChats((prev) => {
        if (prev[data.user_connection_id]) return prev;
        return {
          ...prev,
          [data.user_connection_id]: {
            messages: [],
            userName: data.user_name || `User ${data.user_connection_id}`,
          },
        };
      });
    };

    const handleChatEnded = (data) => {
      setActiveChats((prev) => {
        const updated = { ...prev };
        delete updated[data.partner_id];
        return updated;
      });
      setSelectedChat((prev) => (prev === data.partner_id ? null : prev));
    };

    // Keyboard shortcuts handler
    const handleKeyDown = (e) => {
      if (e.key === "Enter" && e.ctrlKey && isLiveChat) {
        sendMessage();
      }
    };

    // Add event listeners
    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);
    socket.on("restore_active_chats", handleRestoreActiveChats);
    socket.on("receive_message", handleReceiveMessage);
    socket.on("typing", handleTypingEvent);
    socket.on("new_live_chat", handleNewLiveChat);
    socket.on("user_reconnected", handleUserReconnected);
    socket.on("chat_ended", handleChatEnded);
    window.addEventListener("keydown", handleKeyDown);

    // Cleanup function
    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);
      socket.off("restore_active_chats", handleRestoreActiveChats);
      socket.off("receive_message", handleReceiveMessage);
      socket.off("typing", handleTypingEvent);
      socket.off("new_live_chat", handleNewLiveChat);
      socket.off("user_reconnected", handleUserReconnected);
      socket.off("chat_ended", handleChatEnded);
      window.removeEventListener("keydown", handleKeyDown);
      socket.disconnect();
    };
  }, [isAgent, selectedChat, isLiveChat]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)",
        p: 2,
      }}
    >
      <Box sx={{ maxWidth: "1400px", mx: "auto" }}>
        {/* Top Cards */}
        <Grid container spacing={3} sx={{ mb: 3 }}>
          {/* Agent Registration Card */}
          <Grid item xs={12} lg={6}>
            <Card
              elevation={8}
              sx={{
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.2)",
                height: "100%", // Make height 100% to match
                display: "flex",
                flexDirection: "column",
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1 }}>
                <Stack
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ mb: 3 }}
                >
                  <Avatar
                    sx={{
                      background:
                        "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      width: 56,
                      height: 56,
                    }}
                  >
                    <PersonOutline />
                  </Avatar>
                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={600}
                      color="text.primary"
                    >
                      Agent Registration
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Choose your support domain
                    </Typography>
                  </Box>
                </Stack>

                <Stack direction={isMobile ? "column" : "row"} spacing={2}>
                  <FormControl fullWidth>
                    <Select
                      value={domain}
                      onChange={(e) => setDomain(e.target.value)}
                      disabled={isAgent}
                      displayEmpty
                      sx={{
                        borderRadius: 3,
                        bgcolor: "rgba(255, 255, 255, 0.7)",
                        backdropFilter: "blur(5px)",
                      }}
                    >
                      <MenuItem value="">Select your domain</MenuItem>
                      <MenuItem value="General">General Support</MenuItem>
                      <MenuItem value="Tech Support">Tech Support</MenuItem>
                    </Select>
                  </FormControl>
                  <Button
                    variant="contained"
                    onClick={registerAgent}
                    disabled={!domain || isAgent}
                    sx={{
                      borderRadius: 3,
                      px: 4,
                      py: 1.5,
                      background:
                        !domain || isAgent
                          ? undefined
                          : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                      boxShadow: theme.shadows[4],
                      "&:hover": {
                        boxShadow: theme.shadows[8],
                      },
                      minWidth: isMobile ? "100%" : "140px",
                    }}
                  >
                    {isAgent ? "Registered" : "Go Online"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* Agent Status Card */}
          <Grid item xs={12} lg={6}>
            <Card
              elevation={8}
              sx={{
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.2)",
                height: "100%", // Make height 100% to match
                display: "flex",
                flexDirection: "column",
              }}
            >
              <CardContent sx={{ p: 3, flexGrow: 1 }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 3 }}
                >
                  <Stack direction="row" spacing={2} alignItems="center">
                    <Avatar
                      sx={{
                        background:
                          "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                        width: 56,
                        height: 56,
                      }}
                    >
                      <Mic />
                    </Avatar>
                    <Box>
                      <Typography
                        variant="h6"
                        fontWeight={600}
                        color="text.primary"
                      >
                        Agent Status
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {isAgent
                          ? "Ready to assist users"
                          : "Currently offline"}
                      </Typography>
                    </Box>
                  </Stack>

                  <Stack direction="row" alignItems="center" spacing={1}>
                    {connectionStatus === "connecting" ? (
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CircularProgress size={20} color="warning" />
                        <Typography
                          variant="body2"
                          color="warning.main"
                          fontWeight={500}
                        >
                          Connecting...
                        </Typography>
                      </Stack>
                    ) : isAgent ? (
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <Wifi color="success" />
                        <Typography
                          variant="body2"
                          color="success.main"
                          fontWeight={500}
                        >
                          Online
                        </Typography>
                      </Stack>
                    ) : (
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <WifiOff color="error" />
                        <Typography
                          variant="body2"
                          color="error.main"
                          fontWeight={500}
                        >
                          Offline
                        </Typography>
                      </Stack>
                    )}
                  </Stack>
                </Stack>

                {/* Status Content */}
                <Box sx={{ mt: "auto" }}>
                  {isAgent ? (
                    <Paper
                      elevation={2}
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        background:
                          "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                      }}
                    >
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                      >
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              bgcolor: "white",
                              color: "primary.main",
                              width: 40,
                              height: 40,
                            }}
                          >
                            <Person />
                          </Avatar>
                          <Box>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              fontWeight={500}
                            >
                              Specialization
                            </Typography>
                            <Typography
                              variant="body1"
                              fontWeight={600}
                              color="text.primary"
                            >
                              {domain}
                            </Typography>
                          </Box>
                        </Stack>
                        <Button
                          variant="contained"
                          color="error"
                          onClick={goOffline}
                          sx={{
                            borderRadius: 3,
                            px: 3,
                            py: 1,
                            boxShadow: theme.shadows[4],
                          }}
                        >
                          Go Offline
                        </Button>
                      </Stack>
                    </Paper>
                  ) : (
                    <Paper
                      elevation={2}
                      sx={{
                        p: 3,
                        borderRadius: 3,
                        bgcolor: "grey.50",
                        textAlign: "center",
                      }}
                    >
                      <Stack alignItems="center" spacing={2}>
                        <Avatar
                          sx={{
                            bgcolor: "white",
                            color: "error.main",
                            width: 48,
                            height: 48,
                          }}
                        >
                          <WifiOff />
                        </Avatar>
                        <Typography variant="body2" color="text.secondary">
                          Select your domain to go online
                        </Typography>
                      </Stack>
                    </Paper>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Main Chat Interface */}
        <Grid container spacing={3} sx={{ height: "calc(100vh - 320px)" }}>
          {/* Chat List Sidebar */}
          <Grid item xs={12} lg={4}>
            <Card
              elevation={8}
              sx={{
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.2)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {/* Previous Chats Header */}
              <Box
                sx={{
                  p: 2,
                  background:
                    "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  color: "white",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Schedule />
                    <Typography variant="h6" fontWeight={600}>
                      Chat History
                    </Typography>
                  </Stack>
                  <Chip
                    label={`${totalPrev} total`}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255, 255, 255, 0.2)",
                      color: "white",
                      fontWeight: 500,
                    }}
                  />
                </Stack>
              </Box>

              {/* Previous Chats List */}
              <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
                {isLoading ? (
                  <Box sx={{ p: 4, display: "flex", justifyContent: "center" }}>
                    <CircularProgress />
                  </Box>
                ) : Object.keys(previousChats).length === 0 ? (
                  <Box sx={{ p: 3, textAlign: "center" }}>
                    <Schedule sx={{ fontSize: 48, color: "grey.300", mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      No previous chats
                    </Typography>
                  </Box>
                ) : (
                  <Box>
                    {Object.entries(previousChats).map(([chatId, chat]) => (
                      <Paper
                        key={chatId}
                        elevation={0}
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          borderBottom: "1px solid",
                          borderColor: "divider",
                          bgcolor:
                            selectedChat === chatId
                              ? "primary.50"
                              : "transparent",
                          "&:hover": {
                            bgcolor: "grey.50",
                          },
                          transition: "all 0.2s",
                        }}
                        onClick={() => {
                          setSelectedChat(chatId);
                          setNotificationCounts((prev) => ({
                            ...prev,
                            [chatId]: 0,
                          }));
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="flex-start"
                        >
                          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Typography
                              variant="subtitle2"
                              fontWeight={600}
                              noWrap
                            >
                              {chat.userName || `User ${chatId}`}
                            </Typography>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                              sx={{ mt: 0.5 }}
                            >
                              {chat.messages[chat.messages.length - 1]
                                ?.message || "No messages"}
                            </Typography>
                          </Box>
                          {notificationCounts[chatId] > 0 && (
                            <Badge
                              badgeContent={notificationCounts[chatId]}
                              color="error"
                              sx={{ ml: 1, flexShrink: 0 }}
                            />
                          )}
                        </Stack>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mt: 1 }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            {chat.messages[0]?.timestamp}
                          </Typography>
                          <Chip
                            label={`${chat.messages.length} messages`}
                            size="small"
                            variant="outlined"
                            sx={{ fontSize: "0.7rem", height: 20 }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Box>
                )}
              </Box>

              {/* Pagination */}
              <Box
                sx={{ p: 2, borderTop: "1px solid", borderColor: "divider" }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Button
                    startIcon={<ChevronLeft />}
                    onClick={() => loadPreviousChats(prevPage - 1)}
                    disabled={prevPage === 1}
                    size="small"
                    variant="outlined"
                    sx={{ borderRadius: 2 }}
                  >
                    Previous
                  </Button>
                  <Typography variant="body2" fontWeight={500}>
                    Page {prevPage}
                  </Typography>
                  <Button
                    endIcon={<ChevronRight />}
                    onClick={() => loadPreviousChats(prevPage + 1)}
                    disabled={!hasMorePrev}
                    size="small"
                    variant="outlined"
                    sx={{ borderRadius: 2 }}
                  >
                    Next
                  </Button>
                </Stack>
              </Box>

              {/* Live Chats Header */}
              <Box
                sx={{
                  p: 2,
                  borderTop: "1px solid",
                  borderColor: "divider",
                  background:
                    "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                  color: "white",
                }}
              >
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                >
                  <Stack direction="row" spacing={1} alignItems="center">
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        bgcolor: "white",
                        animation: "pulse 2s infinite",
                      }}
                    />
                    <Typography variant="h6" fontWeight={600}>
                      Live Chats
                    </Typography>
                  </Stack>
                  <Chip
                    label={`${Object.keys(activeChats).length} active`}
                    size="small"
                    sx={{
                      bgcolor: "rgba(255, 255, 255, 0.2)",
                      color: "white",
                      fontWeight: 500,
                    }}
                  />
                </Stack>
              </Box>

              {/* Live Chats List */}
              <Box sx={{ flexGrow: 1, overflowY: "auto" }}>
                {Object.keys(activeChats).length === 0 ? (
                  <Box sx={{ p: 3, textAlign: "center" }}>
                    <Chat sx={{ fontSize: 48, color: "grey.300", mb: 1 }} />
                    <Typography variant="body2" color="text.secondary">
                      No active chats
                    </Typography>
                  </Box>
                ) : (
                  <Box>
                    {Object.entries(activeChats).map(([chatId, chat]) => (
                      <Paper
                        key={chatId}
                        elevation={0}
                        sx={{
                          p: 2,
                          cursor: "pointer",
                          borderBottom: "1px solid",
                          borderColor: "divider",
                          bgcolor:
                            selectedChat === chatId
                              ? "success.50"
                              : "transparent",
                          "&:hover": {
                            bgcolor: "grey.50",
                          },
                          transition: "all 0.2s",
                        }}
                        onClick={() => {
                          setSelectedChat(chatId);
                          setNotificationCounts((prev) => ({
                            ...prev,
                            [chatId]: 0,
                          }));
                        }}
                      >
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="flex-start"
                        >
                          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                            <Stack
                              direction="row"
                              spacing={1}
                              alignItems="center"
                            >
                              <Box
                                sx={{
                                  width: 8,
                                  height: 8,
                                  borderRadius: "50%",
                                  bgcolor: "success.main",
                                }}
                              />
                              <Typography
                                variant="subtitle2"
                                fontWeight={600}
                                noWrap
                              >
                                {chat.userName || `User ${chatId}`}
                              </Typography>
                            </Stack>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                              noWrap
                              sx={{ mt: 0.5 }}
                            >
                              {chat.messages[chat.messages.length - 1]
                                ?.message || "Waiting for response..."}
                            </Typography>
                          </Box>
                          {notificationCounts[chatId] > 0 && (
                            <Badge
                              badgeContent={notificationCounts[chatId]}
                              color="error"
                              sx={{ ml: 1, flexShrink: 0 }}
                            />
                          )}
                        </Stack>
                        <Stack
                          direction="row"
                          justifyContent="space-between"
                          alignItems="center"
                          sx={{ mt: 1 }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            {chat.messages[0]?.timestamp}
                          </Typography>
                          <Chip
                            label="Live"
                            size="small"
                            color="success"
                            variant="filled"
                            sx={{ fontSize: "0.7rem", height: 20 }}
                          />
                        </Stack>
                      </Paper>
                    ))}
                  </Box>
                )}
              </Box>
            </Card>
          </Grid>

          {/* Chat Area */}
          <Grid item xs={12} lg={8}>
            <Card
              elevation={8}
              sx={{
                background: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(10px)",
                borderRadius: 4,
                border: "1px solid rgba(255, 255, 255, 0.2)",
                height: "100%",
                display: "flex",
                flexDirection: "column",
                overflow: "hidden",
              }}
            >
              {selectedChat ? (
                <>
                  {/* Chat Header */}
                  <Box
                    sx={{
                      p: 2,
                      borderBottom: "1px solid",
                      borderColor: "divider",
                      background:
                        "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)",
                    }}
                  >
                    <Stack
                      direction="row"
                      justifyContent="space-between"
                      alignItems="center"
                    >
                      <Stack direction="row" spacing={2} alignItems="center">
                        <Avatar
                          sx={{
                            background:
                              "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                            width: 48,
                            height: 48,
                            fontSize: "1.2rem",
                            fontWeight: 600,
                          }}
                        >
                          {(currentConversation?.userName || selectedChat)
                            .charAt(0)
                            .toUpperCase()}
                        </Avatar>
                        <Box>
                          <Typography
                            variant="h6"
                            fontWeight={600}
                            color="text.primary"
                          >
                            {currentConversation?.userName || selectedChat}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {isLiveChat ? (
                              isTyping ? (
                                <span
                                  style={{ color: theme.palette.success.main }}
                                >
                                  Typing...
                                </span>
                              ) : (
                                "Online now"
                              )
                            ) : (
                              "Previous conversation"
                            )}
                          </Typography>
                        </Box>
                      </Stack>
                      {isLiveChat && (
                        <Button
                          variant="contained"
                          color="error"
                          startIcon={<CallEnd />}
                          onClick={disconnectChat}
                          sx={{ borderRadius: 3 }}
                        >
                          {isMobile ? "" : "End Chat"}
                        </Button>
                      )}
                    </Stack>
                    {!isLiveChat && (
                      <Paper
                        elevation={2}
                        sx={{
                          mt: 2,
                          p: 2,
                          bgcolor: "warning.50",
                          border: "1px solid",
                          borderColor: "warning.200",
                          borderRadius: 2,
                        }}
                      >
                        <Typography variant="body2" color="warning.800">
                          This is a read-only conversation from your chat
                          history.
                        </Typography>
                      </Paper>
                    )}
                  </Box>

                  {/* Messages Area */}
                  <Box
                    sx={{
                      flexGrow: 1,
                      overflowY: "auto",
                      p: 2,
                      background:
                        "linear-gradient(180deg, rgba(248, 250, 252, 0.5) 0%, rgba(255, 255, 255, 0.5) 100%)",
                    }}
                  >
                    {currentConversation?.messages.length ? (
                      currentConversation.messages.map((msg, i) => (
                        <Fade in timeout={300} key={i}>
                          <Box
                            sx={{
                              display: "flex",
                              justifyContent:
                                msg.from === "You" ? "flex-end" : "flex-start",
                              mb: 2,
                            }}
                          >
                            <Paper
                              elevation={4}
                              sx={{
                                maxWidth: { xs: "85%", md: "70%" },
                                p: 2,
                                borderRadius: 3,
                                background:
                                  msg.from === "You"
                                    ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
                                    : "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                                color: "white",
                                borderTopLeftRadius:
                                  msg.from === "You" ? 3 : 0.5,
                                borderTopRightRadius:
                                  msg.from === "You" ? 0.5 : 3,
                              }}
                            >
                              <Typography
                                variant="caption"
                                sx={{ opacity: 0.8, fontWeight: 500 }}
                              >
                                {msg.from}
                              </Typography>
                              {msg.message && (
                                <Typography
                                  variant="body2"
                                  sx={{ mt: 0.5, lineHeight: 1.5 }}
                                >
                                  {msg.message}
                                </Typography>
                              )}
                              {msg.image && (
                                <Box
                                  component="img"
                                  src={msg.image}
                                  alt="Attachment"
                                  sx={{
                                    mt: 1,
                                    borderRadius: 2,
                                    maxWidth: "100%",
                                    height: "auto",
                                    maxHeight: 200,
                                    objectFit: "cover",
                                  }}
                                />
                              )}
                              <Typography
                                variant="caption"
                                sx={{ opacity: 0.7, mt: 1, display: "block" }}
                              >
                                {msg.timestamp}
                              </Typography>
                            </Paper>
                          </Box>
                        </Fade>
                      ))
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "100%",
                          textAlign: "center",
                          p: 4,
                        }}
                      >
                        <Box>
                          <Chat
                            sx={{ fontSize: 64, color: "grey.300", mb: 2 }}
                          />
                          <Typography variant="h6" color="text.secondary">
                            No messages yet. Start the conversation!
                          </Typography>
                        </Box>
                      </Box>
                    )}
                    <div ref={messagesEndRef} />
                  </Box>

                  {/* Message Input */}
                  {isLiveChat && (
                    <Box
                      sx={{
                        p: 2,
                        borderTop: "1px solid",
                        borderColor: "divider",
                      }}
                    >
                      {image && (
                        <Box
                          sx={{
                            mb: 2,
                            position: "relative",
                            display: "inline-block",
                          }}
                        >
                          <Box
                            component="img"
                            src={image}
                            alt="Preview"
                            sx={{
                              width: 80,
                              height: 80,
                              objectFit: "cover",
                              borderRadius: 2,
                              border: "2px solid",
                              borderColor: "divider",
                            }}
                          />
                          <IconButton
                            onClick={() => setImage(null)}
                            sx={{
                              position: "absolute",
                              top: -8,
                              right: -8,
                              bgcolor: "error.main",
                              color: "white",
                              width: 24,
                              height: 24,
                              "&:hover": {
                                bgcolor: "error.dark",
                              },
                            }}
                          >
                            <Close fontSize="small" />
                          </IconButton>
                        </Box>
                      )}

                      <Stack direction="row" spacing={1} alignItems="flex-end">
                        <TextField
                          fullWidth
                          multiline
                          maxRows={3}
                          value={message}
                          onChange={(e) => {
                            setMessage(e.target.value);
                            handleTyping(e.target.value.length > 0);
                          }}
                          placeholder="Type your message..."
                          variant="outlined"
                          sx={{
                            "& .MuiOutlinedInput-root": {
                              borderRadius: 3,
                              bgcolor: "rgba(255, 255, 255, 0.7)",
                              backdropFilter: "blur(5px)",
                            },
                          }}
                          onKeyPress={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                              e.preventDefault();
                              sendMessage();
                            }
                          }}
                        />

                        {/* Action Buttons */}
                        <Stack direction="row" spacing={1}>
                          <input
                            type="file"
                            id="file-upload"
                            accept="image/*"
                            onChange={handleImageSelect}
                            style={{ display: "none" }}
                          />
                          <label htmlFor="file-upload">
                            <IconButton
                              component="span"
                              sx={{
                                bgcolor: "primary.main",
                                color: "white",
                                "&:hover": {
                                  bgcolor: "primary.dark",
                                },
                                width: 48,
                                height: 48,
                              }}
                            >
                              <Upload />
                            </IconButton>
                          </label>

                          <IconButton
                            onClick={sendMessage}
                            disabled={!message.trim() && !image}
                            sx={{
                              background:
                                "linear-gradient(135deg, #11998e 0%, #38ef7d 100%)",
                              color: "white",
                              "&:hover": {
                                background:
                                  "linear-gradient(135deg, #0d7377 0%, #2dd4bf 100%)",
                              },
                              "&:disabled": {
                                bgcolor: "grey.300",
                                color: "grey.500",
                              },
                              width: 48,
                              height: 48,
                            }}
                          >
                            <Send />
                          </IconButton>

                          <IconButton
                            onClick={disconnectChat}
                            sx={{
                              bgcolor: "error.main",
                              color: "white",
                              "&:hover": {
                                bgcolor: "error.dark",
                              },
                              width: 48,
                              height: 48,
                            }}
                          >
                            <Delete />
                          </IconButton>
                        </Stack>
                      </Stack>
                    </Box>
                  )}
                </>
              ) : (
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: "100%",
                    textAlign: "center",
                    p: 4, // Add padding here
                  }}
                >
                  <Box sx={{ maxWidth: 500 }}>
                    {" "}
                    {/* Add maxWidth for better text flow */}
                    <Chat
                      sx={{ fontSize: 80, color: "grey.300", mb: 3 }}
                    />{" "}
                    {/* Increase mb */}
                    <Typography
                      variant="h5"
                      fontWeight={500}
                      color="text.secondary"
                      gutterBottom
                      sx={{ mb: 2 }} // Add margin bottom
                    >
                      Select a conversation
                    </Typography>
                    <Typography
                      variant="body1"
                      color="text.secondary"
                      sx={{ px: 2 }} // Add horizontal padding
                    >
                      Choose from your active chats or chat history to get
                      started
                    </Typography>
                  </Box>
                </Box>
              )}
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default AgentScreen;
