"use client";
import React, { useContext, useEffect, useRef, useState } from "react";
import moment from "moment";
import chatbotCustomStyles from "./chatbot.module.css";

import { MdOutlineDelete } from "react-icons/md";
import { CiMicrophoneOff } from "react-icons/ci";
import { IoMdSend } from "react-icons/io";
import TouchAppOutlinedIcon from "@mui/icons-material/TouchAppOutlined";
import VolumeOffOutlinedIcon from "@mui/icons-material/VolumeOffOutlined";
import VolumeUpOutlinedIcon from "@mui/icons-material/VolumeUpOutlined";
import CircularProgress from "@mui/material/CircularProgress";
import RadioButtonCheckedIcon from "@mui/icons-material/RadioButtonChecked";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";
import CloseIcon from "@mui/icons-material/Close";
import IndeterminateCheckBoxOutlinedIcon from "@mui/icons-material/IndeterminateCheckBoxOutlined";

import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Link,
  Box,
  Select,
  MenuItem,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Card,
  CardContent,
  Tooltip,
  Snackbar,
  Alert,
  IconButton,
  Rating,
  TextField,
  FormControl,
  FormHelperText,
  InputLabel,
} from "@mui/material";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { useMediaQuery } from "@mui/material";

import {
  chatBotBaseApi,
  getAdminTransilateKey,
  initiateChat,
  endUserChatSession,
  startNewChatSession,
} from "./chatbotapi";

// import { useCombinedAuth } from "@/customhooks/useCombinedAuth";
// import { useAlerContext } from "@/context/AlertContext";
// import DomainSwitchContext from "@/context/DomainSwitchContext";
// import { useTranslation } from "react-i18next";
// import { uploadFile } from "@/lib/axiosApiServices";
import FileUploadOutlinedIcon from "@mui/icons-material/FileUploadOutlined";
import { getAuthToken } from "@/utils/authTokenManager";

const ChatBot = () => {
  // const { domainInfo, setDomain } = useContext(DomainSwitchContext);
  // const { handleSuccess, handleError, handleInfo, handleWarning } = useAlerContext();
  const isMobile = useMediaQuery("(max-width:600px)");
  const isMobileHegit = useMediaQuery("(min-height:780px)");
  const isMobileSmallHeight = useMediaQuery(
    "(min-height:300px) and (max-height:600px)"
  );

  // const { t } = useTranslation(" ");

  const chatBotlgn = { en: "en", hi: "hi", te: "te" };
  const storedLanguage =
    typeof window !== "undefined" && sessionStorage.getItem("sessionLgn");
  let [messages, setMessages] = useState([]);
  let [input, setInput] = useState("");
  let [rating, setRating] = useState(0);
  let [Feedback, setFeedBack] = useState("");
  let [mute, setMute] = useState(false);
  let [voiceMute, setVoiceMute] = useState(true);
  let [BotResponse, setBotResponse] = useState(true);
  let [language, setLanguage] = useState("");
  let [showChatbot, setShowChatbot] = useState(false);
  const [summaries, setSummaries] = useState({});
  const [open, setOpen] = useState(false);
  let [botLoader, setBotLoader] = useState(false);
  const vipedia = "/logo/naac.png";
  const botimg = "/images/botimg.png";
  const ChatBotIcon = "/images/chatbotLogo.png";
  const [listening, setListening] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const chatContainerRef = useRef(null);
  const [botResponseCount, setBotResponseCount] = useState(0);
  const currentAudio = useRef(null);
  // const {
  //   isAuthenticated,
  //   userDetails,
  //   myRole,
  //   myLangOptions,
  //   token,
  //   logoutFromCookie,
  // } = useCombinedAuth();

  // let userName = userDetails;

  // Define your token cookie name
  const TOKEN_COOKIE_NAME = "_sdfo#k35xxcvdfs";
  // Your existing getCookie function
  // function getCookie(name) {
  //   if (typeof document !== 'undefined') {
  //     const cookies = cookie.parse(document.cookie || '');
  //     return cookies[name] || null;
  //   }
  //   return null;
  // }
  // Get the token using the function
  const token = getAuthToken();
  // console.log("Extracted TOKEN_COOKIE_NAME FROM COOKIE :", token);

  const timerRef = useRef(null); // Use useRef to persist the timer
  let [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackText, setFeedbackText] = useState("");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const recognitionActiveRef = useRef(false); // Use useRef to track recognition state
  const recognitionRef = useRef(null);
  const latestMessageRef = useRef(null);

  //Live Chat Application
  let [isUserQuery, setIsUserQuery] = useState(false);
  let [isUserName, setIsUserName] = useState("");
  let [isUserEmail, setIsUserEmail] = useState("");
  let [isUserMessage, setIsUserMessage] = useState("");
  let [isUserDomain, setIsUserDomain] = useState("");
  let [isMinmizing, setIsMinmizing] = useState(false);
  let [availableAgents, setAvailableAgents] = useState([]);
  let [allDomains, setAllDomains] = useState([
    { domain: "General" },
    { domain: "Tech Support" },
  ]);

  const dayMappings = {
    en: {
      Sunday: "Sunday",
      Monday: "Monday",
      Tuesday: "Tuesday",
      Wednesday: "Wednesday",
      Thursday: "Thursday",
      Friday: "Friday",
      Saturday: "Saturday",
    },
    ta: {
      Sunday: "ஞாயிறு",
      Monday: "செவ்வாய்",
      Tuesday: "புதன்",
      Wednesday: "வியாழன்",
      Thursday: "வெள்ளி",
      Friday: "சனிக்கிழமை",
      Saturday: "சனி",
    },
    te: {
      Sunday: "ఆదివారం",
      Monday: "సోమవారం",
      Tuesday: "మంగళవారం",
      Wednesday: "బుధవారం",
      Thursday: "గురువారం",
      Friday: "శుక్రవారం",
      Saturday: "శనివారం",
    },
    hi: {
      Sunday: "रविवार",
      Monday: "सोमवार",
      Tuesday: "मंगलवार",
      Wednesday: "बुधवार",
      Thursday: "गुरुवार",
      Friday: "शुक्रवार",
      Saturday: "शनिवार",
    },
  };

  const dayOfWeek = moment().format("dddd"); // Get day in English
  const days = dayMappings[language] || dayMappings["en"];
  const messageTime = `${days[dayOfWeek] || dayOfWeek}, ${moment().format(
    "h:mm A"
  )}`;

  const handleSnackbarClose = () => {
    setSnackbarOpen(false);
  };

  const createBotTextMessage = (text) => (
    <div className={chatbotCustomStyles.botContaint} ref={latestMessageRef}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          marginLeft: "25px",
        }}
      >
        <Typography
          sx={{
            marginTop: "10px",
            padding: "10px",
            width: "65%",
            fontSize: "15px",
            borderRadius: "20px 20px 20px 0px",
            backgroundColor: (theme) => `${theme.palette.primary.main}`,
            color: "#ffffff",
          }}
        >
          {text}
        </Typography>
        <Typography className={chatbotCustomStyles.TimeStap}>
          {`${days[dayOfWeek] || dayOfWeek}, ${moment().format("h:mm A")}`}
        </Typography>
      </Box>
      <img className={chatbotCustomStyles.botImage} src={botimg} alt="Bot" />
    </div>
  );

  useEffect(() => {
    setLanguage(chatBotlgn[storedLanguage] ? storedLanguage : "en");
    if ("webkitSpeechRecognition" in window || "SpeechRecognition" in window) {
      recognitionRef.current = new (window.SpeechRecognition ||
        window.webkitSpeechRecognition)();
      recognitionRef.current.continuous = true; // Set continuous to true for continuous recognition
      recognitionRef.current.interimResults = true; // Allow interim results (partial speech)
      recognitionRef.current.onresult = (event) => {
        const results = Array.from(event.results);
        const transcript = results
          .map((result) => result[0].transcript)
          .join("");
        setInput(transcript);
      };
      recognitionRef.current.onerror = (event) => {
        setListening(false);
        setVoiceMute(true);
        setSeconds(0);
        clearInterval(timerRef.current);
        // handleError(event.error);
        recognitionActiveRef.current = false;
      };
      recognitionRef.current.onstart = () => {
        recognitionActiveRef.current = true;
        setListening(true);
      };

      recognitionRef.current.onend = () => {
        recognitionActiveRef.current = false;
        setListening(false);
        setVoiceMute(true);
        setSeconds(0);
        clearInterval(timerRef.current);
      };
    } else {
      // handleError("Web Speech API is not supported in this browser.");
    }
  }, []);

  const checkMicrophonePermission = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
      });
      stream.getTracks().forEach((track) => track.stop());
    } catch (err) {
      setSnackbarMessage("Microphone access denied. Please enable it.");
      setSnackbarOpen(true);
    }
  };

  const startRecognition = () => {
    checkMicrophonePermission();
    if (!recognitionActiveRef.current) {
      setInput("");
      try {
        recognitionRef.current.start();
        setVoiceMute(false);
        startTimer();
      } catch (error) {
        // console.error("Error starting recognition:", error);
      }
    }
  };

  const stopRecognition = () => {
    if (recognitionActiveRef.current) {
      try {
        recognitionRef.current.stop();
        clearInterval(timerRef.current);
        setSeconds(0);
        setListening(false);
        setVoiceMute(true);
      } catch (error) {
        console.error("Error stopping recognition:", error);
      }
    }
  };

  const startTimer = () => {
    let count = 0;
    timerRef.current = setInterval(() => {
      if (count < 15) {
        count += 1;
        setSeconds((prev) => prev + 1);
      } else {
        stopRecognition();
      }
    }, 1000);
  };

  const handleClickVoice = () => {
    // Toggle recognition based on its current state
    if (!recognitionActiveRef.current) {
      startRecognition();
    } else {
      stopRecognition();
    }
  };

  const handleLanguageChange = (event) => {
    language = event.target.value;
    setLanguage(language);
    messages = [];
    input = "";
    BotResponse = false;
    setMessages(messages);
    setInput(input);
    setBotResponse(BotResponse);
    sendMessage();
  };

  const ChatBotOpen = () => {
    if (botResponseCount === 0) {
      showChatbot = true;
      setShowChatbot(showChatbot);
      messages = [];
      setMessages(messages);
      // try {
      //   const chatResponse = await initiateChat(token);
      //   // Store the user and session information
      //   const chatUser = chatResponse?.data;
      //   // Store in session storage
      //   sessionStorage.setItem("chatUserId", chatUser?.userId);
      //   sessionStorage.setItem(
      //     "chatSessionId",
      //     chatUser?.currentSession.chatSessionId
      //   );
      // } catch (error) {
      //   console.error("error");
      // }
    } else {
      showChatbot = true;
      setShowChatbot(showChatbot);
    }
  };

  const ChatBotClose = () => {
    BotResponse = false;
    setBotResponse(BotResponse);
    var data = [...messages];
    CloseTheChatBot();
    setMessages([]);
    setBotResponseCount(0);
    // feedbackOpen = true;
    // setFeedbackOpen(feedbackOpen);
  };

  const CloseTheChatBot = () => {
    showChatbot = false;
    setShowChatbot(showChatbot);
    rating = 0;
    Feedback = "";
    setRating(rating);
    setFeedBack(Feedback);
    setMessages([]);
    setBotResponseCount(0);

    // ******************* End User chat session ***************** //
    const userId = sessionStorage.getItem("chatUserId");
    // const token = sessionStorage.getItem("token");
    // try {
    //   const responseResponse = await endUserChatSession(userId, token);
    // } catch (error) {
    //   console.error(error);
    // }

    // ******************* End User chat session ***************** //
    if (currentAudio.current) {
      currentAudio.current.pause(); // Stop the current audio
      currentAudio.current.currentTime = 0; // Reset the playback time to the beginning
      currentAudio.current.src = ""; // Clear the source to ensure it's properly reset
      currentAudio.current = null; // Clear the current audio instance
    }
  };

  // ************************************ END OF ADDED METHODS ***************************************** //
  useEffect(() => {
    const container = chatContainerRef.current;
    const latestMessage = latestMessageRef.current;
    if (container && latestMessage) {
      const scrollToElement = (element, duration) => {
        const start = container.scrollTop;
        const end =
          element.offsetTop - container.clientHeight + element.clientHeight;
        const startTime = performance.now();

        const animateScroll = (currentTime) => {
          const elapsedTime = currentTime - startTime;
          const progress = Math.min(elapsedTime / duration, 1);
          const currentScroll = start + (end - start) * progress;

          container.scrollTop = currentScroll;

          if (progress < 1) {
            requestAnimationFrame(animateScroll);
          }
        };

        requestAnimationFrame(animateScroll);
      };

      scrollToElement(latestMessage, 1000); // Adjust duration if needed
    }
  }, [messages]);

  useEffect(() => {
    if (showChatbot === true && botResponseCount === 0) {
      setBotResponseCount(1);
      // sendMessage();
      sendMessage({ handleIntents: true }); // Enable intent handling
    }
  }, [showChatbot]);

  /* Delete Functionality */
  const reloadChat = () => {
    messages = [];
    input = "";
    mute = false;
    rating = 0;
    Feedback = "";
    BotResponse = false;
    voiceMute = true;
    setMessages(messages);
    setInput(input);
    setRating(rating);
    setFeedBack(Feedback);
    setMute(mute);
    setBotResponse(BotResponse);
    setVoiceMute(voiceMute);
    // sendMessage();
    // Call sendMessage with isReload flag
    sendMessage({ isReload: true });
  };

  const minimizeChatBot = () => {
    showChatbot = false;
    setShowChatbot(showChatbot);
    isMinmizing = true;
    setIsMinmizing(isMinmizing);
  };

  const handleGenerateSummary = async (title, plainTextContent, pid) => {
    setOpen(true);
    setBotLoader(true);
    setSummaries({
      title: title,
      url: plainTextContent,
    });
    const payload = {
      lang: language,
      links: plainTextContent,
      pid: pid,
      projectName: `vikaspedia`,
    };
    try {
      const formData = new FormData();
      for (const key in payload) {
        formData.append(key, payload[key]);
      }

      const response = await chatBotGenerateSummary(formData);
      setSummaries({
        title: title,
        url: plainTextContent,
        data: response.result,
      });
      setBotLoader(false);
    } catch (error) {
      setBotLoader(false);
      handleError(error);
    }
  };

  const speakResponse = async (text, intentName) => {
    // Stop the current audio if it exists
    if (currentAudio.current) {
      currentAudio.current.pause(); // Stop the current audio
      currentAudio.current.currentTime = 0; // Reset the playback time to the beginning
      currentAudio.current.src = ""; // Clear the source to ensure it's properly reset
      currentAudio.current = null; // Clear the current audio instance
    }

    if (!mute) {
      return; // If mute is true, skip playing audio
    }

    const payload = {
      lang: language,
      text: text,
      intent: intentName,
    };

    try {
      const formData = new FormData();
      for (const key in payload) {
        formData.append(key, payload[key]);
      }

      const response = await generateChatBotAudio(formData);
      const audioUrl = response.speechUrl;

      // Create a new Audio instance with the new audio URL
      currentAudio.current = new Audio(audioUrl);

      // Handle audio completion
      currentAudio.current.onended = () => {
        currentAudio.current = null; // Reset the audio once it has finished playing
      };

      // Play the new audio
      await currentAudio.current.play();
    } catch (error) {
      console.error("Error playing audio:", error); // Handle any errors
    }
  };

  async function getTranslation(inputText, lgn) {
    try {
      let res = await getAdminTransilateKey(inputText, lgn);
      return res;
    } catch (err) {
      handleError(err);
    }
  }

  const handleKeyDown = (event) => {
    if (event.key === " " && language !== "en") {
      getTranslation(input, language).then((apiResponse) => {
        const isRequestSuccessful =
          Array.isArray(apiResponse) &&
          apiResponse[0] === "SUCCESS" &&
          apiResponse[1]?.[0]?.[1]?.[0] !== "" &&
          apiResponse[1]?.[0]?.[1]?.[0] !== null;
        if (isRequestSuccessful) {
          input = apiResponse[1][0][1][0] + " ";
          setInput(apiResponse[1][0][1][0] + " ");
        } else {
          setInput(input);
        }
      });
    } else if (
      event.key === "Enter" &&
      input != " " &&
      input != "" &&
      language !== "en"
    ) {
      getTranslation(input, language).then((apiResponse) => {
        const isRequestSuccessful =
          Array.isArray(apiResponse) &&
          apiResponse[0] === "SUCCESS" &&
          apiResponse[1]?.[0]?.[1]?.[0] !== "" &&
          apiResponse[1]?.[0]?.[1]?.[0] !== null;
        if (isRequestSuccessful) {
          input = apiResponse[1][0][1][0] + " ";
          setInput(apiResponse[1][0][1][0] + " ");
          sendMessage();
        } else {
          setInput(input);
          sendMessage();
        }
      });
    } else if (input != " " && input != "" && event.key === "Enter") {
      sendMessage();
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const chatBotHeaddings = {
    en: {
      "enter the text": "enter the text",
      "Suggestion Tab": "Suggestion Tab",
      "View Summary": "View Summary",
      "Close Button": "CLOSE",
      "See More": "SEE MORE",
      Listening: "Listening.....",
    },
    te: {
      "enter the text": "వచనాన్ని నమోదు చేయండి",
      "Suggestion Tab": "సూచన ట్యాబ్",
      "View Summary": "సారాంశాన్ని వీక్షించండి",
      "Close Button": "మూసివేయి",
      "See More": "మరిన్ని చూడండి",
      Listening: "Listening.....",
    },
    hi: {
      "enter the text": "पाठ दर्ज करें",
      "Suggestion Tab": "सुझाव टैब",
      "View Summary": "सारांश देखें",
      "Close Button": "बंद करना",
      "See More": "और देखें",
      Listening: "Listening.....",
    },
    ta: {
      "enter the text": "உரையை உள்ளிடவும்",
      "Suggestion Tab": "பரிந்துரை தாவல்",
      "View Summary": "சுருக்கத்தைப் பார்க்கவும்",
      "Close Button": "மூடவும்",
      "See More": "மேலும் பார்க்கவும்",
      Listening: "Listening.....",
    },
  };

  const handleToConnectLiveChat = () => {
    var data = [...messages];
    var BotInput = (
      <div className={chatbotCustomStyles.botContaint} ref={latestMessageRef}>
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            marginLeft: "25px",
          }}
        >
          <Typography
            sx={{
              marginTop: "10px",
              padding: "10px",
              width: "65%",
              fontSize: "15px",
              borderRadius: "20px 20px 20px 0px",
              backgroundColor: (theme) => `${theme.palette.primary.main}`,
              color: "#ffffff",
            }}
          >
            Please choose a domain from the list below to submit your questions.
          </Typography>
          <Typography className={chatbotCustomStyles.TimeStap}>
            {`${days[dayOfWeek] || dayOfWeek}, ${moment().format("h:mm A")}`}
          </Typography>
        </Box>
        <img className={chatbotCustomStyles.botImage} src={botimg} alt="Bot" />
      </div>
    );
    data.push(BotInput);
    messages = [...data];
    setMessages(messages);

    var BotInput = (
      <div
        className={chatbotCustomStyles.botContaint}
        ref={latestMessageRef}
        key="domain_buttons"
      >
        <Box
          sx={{
            display: "flex",
            marginLeft: "25px",
          }}
        >
          {allDomains.map(({ domain }) => {
            const free = getFreeSlots(domain);
            const isDisabled = free === 0;
            return (
              <Tooltip
                key={domain}
                title={isDisabled ? "Not available" : ""}
                disableHoverListener={!isDisabled}
              >
                <span>
                  {" "}
                  {/* span is needed to allow disabled tooltip */}
                  <Button
                    sx={{ border: "1px solid black", marginRight: "5px" }}
                    onClick={() => requestLiveChat(domain)}
                    disabled={isDisabled}
                  >
                    {domain} {!isDisabled}
                  </Button>
                </span>
              </Tooltip>
            );
          })}
        </Box>
        <img className={chatbotCustomStyles.botImage} src={botimg} alt="Bot" />
      </div>
    );

    data.push(BotInput);
    messages = [...data];
    setMessages(messages);
  };

  const handleSetFormValue = (field, e) => {
    const val = e.target.value;
    if (field === "name") {
      isUserName = val;
      setIsUserName(isUserName);
    } else if (field === "email") {
      isUserEmail = val;
      setIsUserEmail(isUserEmail);
    } else if (field === "question") {
      isUserMessage = val;
      setIsUserMessage(isUserMessage);
    } else if (field === "domain") {
      isUserDomain = val;
      setIsUserDomain(isUserDomain);
    }
  };

  const getFreeSlots = (domain) => {
    console.log(availableAgents);
    const agent = availableAgents.find((a) => a.domain === domain);
    return agent ? agent.total_free_slots : 0;
  };

  /* Send Meassage to Dailogflow Api Functionality */
  var sendMessage = async (
    options = { handleIntents: false, isReload: false }
  ) => {
    let intentName = "";
    let inputvarible = input;
    input = "";
    setInput(input);
    var data = [...messages];
    if (inputvarible !== "") {
      if (inputvarible.trim() === "") return;
      var userInput = (
        <Box
          ref={latestMessageRef}
          name="User"
          style={{ alignSelf: "flex-end" }}
        >
          <Box className={chatbotCustomStyles.userContaint}>
            <Box style={{ display: "flex", flexDirection: "column" }}>
              <Typography
                sx={{
                  padding: "15px 25px",
                  display: "inline",
                  borderRadius: "20px 0px 20px 20px",
                  fontSize: "15px",
                  backgroundColor: (theme) => `${theme.palette.primary.main}`,
                  color: "#ffffff",
                }}
              >
                {inputvarible}
              </Typography>
              <Typography className={chatbotCustomStyles.TimeStap}>
                {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                  "h:mm A"
                )}`}
              </Typography>
            </Box>
            <Typography className={chatbotCustomStyles.userImage}>
              You
            </Typography>
          </Box>
        </Box>
      );

      data.push(userInput);
      messages = [...data];
      setMessages([messages]);
    }
    BotResponse = true;
    setBotResponse(BotResponse);
    try {
      const response = await chatBotBaseApi({
        query: `${
          inputvarible.trim("") === "" ? `hi` : `${inputvarible.trim("")}`
        }`,
        sessionId: "4567891",
        languageCode: language,
        userName: "",
        userId: sessionStorage.getItem("chatUserId"),
        chatSessionId: sessionStorage.getItem("chatSessionId"),
      });
      data = [...messages];

      intentName = response.fulfillmentMessages[0].text[0];
      const fulfillmentMessages = response.fulfillmentMessages.slice(1); // Skip the first element
      if (fulfillmentMessages.length > 0) {
        for (let i of fulfillmentMessages) {
          // alert("Type : >> " + i.type)
          if (i.type === "text") {
            var BotInput = (
              <div className={chatbotCustomStyles.botContaint}>
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "25px",
                  }}
                >
                  <Typography
                    sx={{
                      marginTop: "10px",
                      padding: "10px",
                      width: "65%",
                      fontSize: "15px",
                      borderRadius: "20px 20px 20px 0px",
                      backgroundColor: (theme) =>
                        `${theme.palette.primary.main}`,
                      color: "#ffffff",
                    }}
                  >
                    {i.text[0]}
                  </Typography>
                  <Typography className={chatbotCustomStyles.TimeStap}>
                    {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                      "h:mm A"
                    )}`}
                  </Typography>
                </Box>
                <img
                  className={chatbotCustomStyles.botImage}
                  src={botimg}
                  alt="Bot"
                />
              </div>
            );
            data.push(BotInput);
            messages = [...data];
            setMessages(messages);
            BotResponse = false;
            setBotResponse(BotResponse);
            speakResponse(i.text[0], intentName);
          } else if (i.type === "buttons") {
            const buttonel = (
              <div className={chatbotCustomStyles.botContaint}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "25px",
                  }}
                >
                  <div className={chatbotCustomStyles.card}>
                    {i?.buttons.map((item, index) => {
                      return (
                        <div
                          className={chatbotCustomStyles.hoverableButton}
                          key={`${index + 1}-buttonclick-${item}`}
                          onClick={() => {
                            input = item;
                            setInput(input);
                            sendMessage();
                          }}
                        >
                          <TouchAppOutlinedIcon />
                          <Typography
                            className={chatbotCustomStyles.buttonText}
                          >
                            {item}
                          </Typography>
                        </div>
                      );
                    })}
                  </div>

                  <Typography className={chatbotCustomStyles.TimeStap}>
                    {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                      "h:mm A"
                    )}`}
                  </Typography>
                </div>
                <img
                  className={chatbotCustomStyles.botImage}
                  src={botimg}
                  alt="Bot"
                />
              </div>
            );
            data.push(buttonel);
            messages = [...data];
            setMessages(messages);
            BotResponse = false;
            setBotResponse(BotResponse);
          } else if (i.type === "list") {
            const ListCard = (
              <div className={chatbotCustomStyles.botContaint}>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    marginLeft: "25px",
                  }}
                >
                  <Card
                    style={{
                      maxWidth: 345,
                      cursor: "pointer",
                      transition: "transform 0.3s, box-shadow 0.3s",
                      boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.16)",
                      borderRadius: "12px", // Border radius for the card
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "scale(1.05)";
                      e.currentTarget.style.boxShadow =
                        "0px 6px 12px rgba(0, 0, 0, 0.2)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "scale(1)";
                      e.currentTarget.style.boxShadow =
                        "0px 3px 6px rgba(0, 0, 0, 0.16)";
                    }}
                  >
                    {/* Header section with background color */}
                    <Box
                      sx={{
                        backgroundColor: (theme) =>
                          `${theme.palette.primary.main}`,
                        color: "#fff", // Text color for the header
                        padding: "16px",
                        fontWeight: "bold",
                        borderTopLeftRadius: "12px",
                        borderTopRightRadius: "12px",
                        textAlign: "center",
                      }}
                    >
                      {i.title}
                    </Box>

                    {/* Divider */}
                    <div style={{ height: "1px", backgroundColor: "#ccc" }} />

                    {/* Card content */}
                    <CardContent>
                      {i.list.map((item, index) => (
                        <Box
                          key={`${index + 1}-card-content-${item}`}
                          style={{
                            display: "flex",
                            marginBottom: "5px", // Adjust spacing between items
                          }}
                        >
                          <Typography style={{ marginRight: "5px" }}>
                            {index + 1}.
                          </Typography>
                          <Typography>{item}</Typography>
                        </Box>
                      ))}
                    </CardContent>
                  </Card>
                  <Typography className={chatbotCustomStyles.TimeStap}>
                    {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                      "h:mm A"
                    )}`}
                  </Typography>
                </div>
                <img
                  className={chatbotCustomStyles.botImage}
                  src={botimg}
                  alt="Bot"
                />
              </div>
            );
            data.push(ListCard);
            messages = [...data];
            setMessages(messages);
            BotResponse = false;
            setBotResponse(BotResponse);
          } else if (i.type == "listItems") {
            const ListOfElement = (
              <div className={chatbotCustomStyles.botContaint}>
                <Box style={{ marginLeft: "25px", padding: "10px" }}>
                  {i.listItems.map((item, index) => (
                    <Accordion key={`${index + 1}-accordion-list-${item}`}>
                      <AccordionSummary
                        expandIcon={<ExpandMoreIcon />}
                        aria-controls={`panel${index}-content`}
                        id={`panel${index}-header`}
                      >
                        <Typography
                          variant="h6"
                          style={{ fontSize: "0.99rem" }}
                        >
                          {item.title.split("—")[0]}
                        </Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Typography style={{ fontSize: "0.8rem" }}>
                          {item.description}
                          <br />
                          <Button
                            variant="outlined"
                            onClick={() =>
                              handleGenerateSummary(
                                item?.title.split("—")[0],
                                item?.contextPath,
                                item?.content_id
                              )
                            }
                          >
                            <Typography
                              sx={{
                                color: (theme) =>
                                  `${theme.palette.common.black}`,

                                fontWeight: "400",
                              }}
                            >
                              {chatBotHeaddings[language]["View Summary"]}
                            </Typography>
                          </Button>
                        </Typography>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                  <Typography className={chatbotCustomStyles.TimeStap}>
                    {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                      "h:mm A"
                    )}`}
                  </Typography>
                </Box>

                <img
                  className={chatbotCustomStyles.botImage}
                  src={botimg}
                  alt="Bot"
                />
              </div>
            );
            data.push(ListOfElement);
            messages = [...data];
            setMessages(messages);
            BotResponse = false;
            setBotResponse(BotResponse);
          } else if (i.type === "listOfText") {
            i.listOfText.map((item, index) => {
              const ListCard = (
                <div
                  className={chatbotCustomStyles.botContaint}
                  key={`${index + 1}-list-of-test-${item}`}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginLeft: "25px",
                    }}
                  >
                    <Card
                      style={{
                        maxWidth: 345,
                        cursor: "pointer",
                        transition: "transform 0.3s, box-shadow 0.3s",
                        boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.16)",
                        borderRadius: "12px", // Border radius for the card
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                        e.currentTarget.style.boxShadow =
                          "0px 6px 12px rgba(0, 0, 0, 0.2)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                        e.currentTarget.style.boxShadow =
                          "0px 3px 6px rgba(0, 0, 0, 0.16)";
                      }}
                    >
                      {/* Header section with background color */}
                      <Box
                        sx={{
                          backgroundColor: (theme) =>
                            `${theme.palette.primary.main}`,
                          color: "#fff", // Text color for the header
                          padding: "16px",
                          fontWeight: "bold",
                          borderTopLeftRadius: "12px",
                          borderTopRightRadius: "12px",
                          textAlign: "center",
                        }}
                      >
                        {item.title}
                      </Box>

                      {/* Divider */}
                      <div
                        style={{
                          height: "1px",
                          backgroundColor: "#ccc",
                        }}
                      />

                      {/* Card content */}
                      <CardContent>
                        {item.list.map((item, index) => (
                          <Box
                            key={`${index + 1}-card2-item-${item}`}
                            style={{
                              display: "flex",
                              marginBottom: "5px", // Adjust spacing between items
                            }}
                          >
                            <Typography style={{ marginRight: "5px" }}>
                              {index + 1}.
                            </Typography>
                            <Typography>{item}</Typography>
                          </Box>
                        ))}
                      </CardContent>
                    </Card>

                    <Typography className={chatbotCustomStyles.TimeStap}>
                      {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                        "h:mm A"
                      )}`}
                    </Typography>
                  </div>
                  <img
                    className={chatbotCustomStyles.botImage}
                    src={botimg}
                    alt="Bot"
                  />
                </div>
              );
              data.push(ListCard);
              messages = [...data];
              setMessages(messages);
              BotResponse = false;
              setBotResponse(BotResponse);
            });
          } else if (i.type === "listOfFaq") {
            i?.listOfFaq.map((item, index) => {
              const ListCard = (
                <Box
                  className={chatbotCustomStyles.botContaint}
                  key={`${index + 1}-list-of-test-${item}`}
                >
                  <Box
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      marginLeft: "25px",
                    }}
                  >
                    {!item?.link ? (
                      <Card
                        style={{
                          maxWidth: 345,
                          cursor: "pointer",
                          transition: "transform 0.3s, box-shadow 0.3s",
                          boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.16)",
                          borderRadius: "12px", // Border radius for the card
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.05)";
                          e.currentTarget.style.boxShadow =
                            "0px 6px 12px rgba(0, 0, 0, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                          e.currentTarget.style.boxShadow =
                            "0px 3px 6px rgba(0, 0, 0, 0.16)";
                        }}
                      >
                        {/* Header section with background color */}
                        <Box
                          sx={{
                            backgroundColor: (theme) =>
                              `${theme.palette.primary.main}`,
                            color: "#fff", // Text color for the header
                            padding: "16px",
                            fontWeight: "bold",
                            borderTopLeftRadius: "12px",
                            borderTopRightRadius: "12px",
                            textAlign: "center",
                          }}
                        >
                          {item.title}
                        </Box>

                        {/* Divider */}
                        <Box
                          style={{
                            height: "1px",
                            backgroundColor: "#ccc",
                          }}
                        />

                        {/* Card content */}
                        <CardContent>
                          {item.list.map((item, index) => (
                            <Box
                              key={`${index + 1}-card2-item-${item}`}
                              style={{
                                display: "flex",
                                marginBottom: "5px", // Adjust spacing between items
                              }}
                            >
                              <Typography style={{ marginRight: "5px" }}>
                                {index + 1}.
                              </Typography>
                              <Typography>{item}</Typography>
                            </Box>
                          ))}
                        </CardContent>
                      </Card>
                    ) : (
                      <Card
                        style={{
                          maxWidth: 345,
                          cursor: "pointer",
                          transition: "transform 0.3s, box-shadow 0.3s",
                          boxShadow: "0px 3px 6px rgba(0, 0, 0, 0.16)",
                          borderRadius: "12px",
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = "scale(1.05)";
                          e.currentTarget.style.boxShadow =
                            "0px 6px 12px rgba(0, 0, 0, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = "scale(1)";
                          e.currentTarget.style.boxShadow =
                            "0px 3px 6px rgba(0, 0, 0, 0.16)";
                        }}
                      >
                        {/* Header section */}
                        <Box
                          sx={{
                            backgroundColor: (theme) =>
                              `${theme.palette.primary.main}`,
                            color: "#fff",
                            padding: "16px",
                            fontWeight: "bold",
                            borderTopLeftRadius: "12px",
                            borderTopRightRadius: "12px",
                            textAlign: "center",
                          }}
                        >
                          {item.title}
                        </Box>

                        {/* Divider */}
                        <Box
                          style={{
                            height: "1px",
                            backgroundColor: "#ccc",
                          }}
                        />

                        <CardContent>
                          {/* Embedded YouTube video */}
                          <Box style={{ marginBottom: "12px" }}>
                            <iframe
                              width="100%"
                              height="200"
                              style={{ borderRadius: "8px" }}
                              src={getYouTubeEmbedUrl(item?.videoLink)}
                              title="YouTube video"
                              frameBorder="0"
                              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                              allowFullScreen
                            ></iframe>
                          </Box>

                          {/* Custom description */}
                          <Typography variant="body1" gutterBottom>
                            {item?.videoText}
                          </Typography>

                          {/* List */}
                          {item.list.map((item, index) => (
                            <Box
                              key={`${index + 1}-card2-item-${item}`}
                              style={{ display: "flex", marginBottom: "5px" }}
                            >
                              <Typography style={{ marginRight: "5px" }}>
                                {index + 1}.
                              </Typography>
                              <Typography>{item}</Typography>
                            </Box>
                          ))}
                        </CardContent>
                      </Card>
                    )}

                    <Typography className={chatbotCustomStyles.TimeStap}>
                      {`${days[dayOfWeek] || dayOfWeek}, ${moment().format(
                        "h:mm A"
                      )}`}
                    </Typography>
                  </Box>
                  <img
                    className={chatbotCustomStyles.botImage}
                    src={botimg}
                    alt="Bot"
                  />
                </Box>
              );
              data.push(ListCard);
              messages = [...data];
              setMessages(messages);
              BotResponse = false;
              setBotResponse(BotResponse);
            });
          }
        }
      } else {
        var BotInput = createBotTextMessage(
          " Sorry, I could not fetch the data. Please try again later."
        );
        data.push(BotInput);
        messages = [...data];
        setMessages(messages);
        BotResponse = false;
        setBotResponse(BotResponse);
        speakResponse(
          "Sorry, I could not fetch the data. Please try again later.",
          intentName
        );
      }

      // ****************************** Handle new chat session for reload ****************************** //

      // if (options.isReload) {
      //   try {
      //     const userId = sessionStorage.getItem("chatUserId");
      //     // const token = sessionStorage.getItem("token");
      //     const chatResponse = await startNewChatSession(userId, token);

      //     // Store the user and session information
      //     const chatUser = chatResponse.data;
      //     sessionStorage.setItem(
      //       "chatSessionId",
      //       chatUser.currentSession.chatSessionId
      //     );
      //     // console.log(
      //     //   "New chat session started after reload : ",
      //     //   userId,
      //     //   token
      //     // );
      //   } catch (error) {
      //     console.error("Error starting new chat session:", error);
      //   }
      // }
    } catch (error) {
      console.error("Error communicating with Dialogflow", error);
    }
  };
  // Function to handle rating changes
  const handleRatingChange = (event, newRating) => {
    setRating(newRating); // Update rating state with new rating value
  };

  // Function to handle text field changes
  const handleFeedbackChange = (event) => {
    setFeedbackText(event.target.value); // Update feedback text state with user input
  };
  // // Function to handle form submission
  const handleFeedbackSubmit = () => {
    BotResponse = false;
    setBotResponse(BotResponse);
    var data = [...messages];
    CloseTheChatBot();
    setMessages([]);
    setBotResponseCount(0);
    feedbackOpen = false;
    setFeedbackOpen(feedbackOpen);
  };

  const CloseFeedBackForm = () => {
    feedbackOpen = false;
    setFeedbackOpen(feedbackOpen);
  };

  return (
    <>
      <div className={chatbotCustomStyles.appContainer}>
        {showChatbot && (
          <Box
            className={chatbotCustomStyles.ChatbotContainer}
            sx={{
              width: isMobile ? "100%" : "400px",
              right: isMobile ? "0" : "70px",
              bottom: isMobile ? "104px" : "70px",
              height: isMobileSmallHeight
                ? "300px"
                : isMobileHegit
                ? "80%"
                : "450px",
            }}
          >
            <Box
              className={chatbotCustomStyles.chatbotNavbar}
              sx={{
                backgroundColor: (theme) => `${theme.palette.primary.main}`,
              }}
            >
              <img
                src={vipedia}
                alt="Logo"
                height={50}
                width={50}
                className={chatbotCustomStyles.logoStyle}
                style={{
                  background: "#fff",
                  padding: "2px",
                }}
              />

              <div className={chatbotCustomStyles.menuItems}>
                {/*    <div>
                  <Select
                    value={language}
                    onChange={handleLanguageChange}
                    displayEmpty
                    inputProps={{ 'aria-label': 'Language Selector' }}
                    style={{
                      color: 'white',
                      border: 0,
                    }}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          backgroundColor: '#333',
                          color: 'white',
                        },
                      },
                    }}
                  >
                    <MenuItem value="en">
                      <span style={{ color: 'white' }}>English</span>
                    </MenuItem>
                    <MenuItem value="te">
                      <span style={{ color: 'white' }}>తెలుగు</span>
                    </MenuItem>
                    <MenuItem value="hi">
                      <span style={{ color: 'white' }}>हिन्दी</span>
                    </MenuItem>
                  </Select>
                </div> */}
                {/* {mute === true ? (
                  <VolumeUpOutlinedIcon
                    className={chatbotCustomStyles.chatBotIcons}
                    onClick={() => {
                      mute = false;
                      setMute(mute);
                      if (currentAudio.current) {
                        currentAudio.current.pause(); // Stop the current audio
                        currentAudio.current.currentTime = 0; // Reset the playback time to the beginning
                        currentAudio.current.src = ""; // Clear the source to ensure it's properly reset
                        currentAudio.current = null; // Clear the current audio instance
                      }
                    }}
                  />
                ) : (
                  <VolumeOffOutlinedIcon
                    className={chatbotCustomStyles.chatBotIcons}
                    onClick={() => {
                      mute = true;
                      setMute(mute);
                    }}
                  />
                )} */}

                <Tooltip title="Reload Chat">
                  <MdOutlineDelete
                    onClick={() => {
                      reloadChat();
                    }}
                    className={chatbotCustomStyles.chatBotIcons}
                  />
                </Tooltip>
                <Tooltip title={"Minimize"}>
                  <IndeterminateCheckBoxOutlinedIcon
                    className={chatbotCustomStyles.chatBotIcons}
                    onClick={() => {
                      minimizeChatBot();
                    }}
                  />
                </Tooltip>
                <Tooltip title={"Close"}>
                  <CloseOutlinedIcon
                    className={chatbotCustomStyles.chatBotIcons}
                    sx={{
                      color: "red",
                    }}
                    onClick={() => {
                      ChatBotClose();
                    }}
                  />
                </Tooltip>
              </div>
            </Box>
            <Box
              ref={chatContainerRef}
              className={chatbotCustomStyles.chatbotBody}
              sx={{
                height: isMobileSmallHeight
                  ? "55%"
                  : isMobileHegit
                  ? "80%"
                  : "70%",
              }}
            >
              {messages?.map((item, index) => {
                return (
                  <React.Fragment key={`${item}-body-${index}`}>
                    {item}
                  </React.Fragment>
                );
              })}

              {BotResponse && (
                <div className={chatbotCustomStyles.loderContainer}>
                  <div className={chatbotCustomStyles.loader}></div>
                </div>
              )}
            </Box>
            <Box className={chatbotCustomStyles.suggestionInptContainer}>
              <Box className={chatbotCustomStyles.inputContainer}>
                <Box className={chatbotCustomStyles.inputMic}>
                  <input
                    variant="filled"
                    className={chatbotCustomStyles.chatInput}
                    placeholder={
                      listening == true
                        ? chatBotHeaddings[language]["Listening"]
                        : chatBotHeaddings[language]["enter the text"]
                    }
                    onKeyDown={handleKeyDown}
                    value={input}
                    onChange={(e) => {
                      setInput(e.target.value);
                    }}
                  />

                  <Box>
                    {voiceMute === true ? (
                      <CiMicrophoneOff
                        className={chatbotCustomStyles.chatBotIcons}
                        onClick={handleClickVoice}
                        color="#121212"
                      />
                    ) : (
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          color: "red",
                        }}
                      >
                        <Typography
                          sx={{ marginRight: "5px", marginTop: "6px" }}
                        >
                          {String(seconds).padStart(2, "0")}
                        </Typography>

                        <RadioButtonCheckedIcon
                          onClick={handleClickVoice}
                          sx={{
                            cursor: "pointer",
                            marginRight: "10px",
                          }}
                        />
                      </Box>
                    )}
                  </Box>
                </Box>

                <IoMdSend
                  onClick={(e) => {
                    if (input !== "" && language !== "en" && input !== " ") {
                      getTranslation(input, language).then((apiResponse) => {
                        const isRequestSuccessful =
                          Array.isArray(apiResponse) &&
                          apiResponse[0] === "SUCCESS" &&
                          apiResponse[1]?.[0]?.[1]?.[0] !== "" &&
                          apiResponse[1]?.[0]?.[1]?.[0] !== null;
                        if (isRequestSuccessful) {
                          input = apiResponse[1][0][1][0] + " ";
                          setInput(apiResponse[1][0][1][0] + " ");
                          sendMessage();
                        } else {
                          setInput(input);
                          sendMessage();
                        }
                      });
                    } else if (input !== " " && input !== "") {
                      sendMessage();
                    }
                  }}
                  className={chatbotCustomStyles.Button}
                />
              </Box>
            </Box>
          </Box>
        )}

        <Tooltip title={"Hello! I'm Pragati. How can I help you?"}>
          <Box
            onClick={ChatBotOpen}
            sx={{
              position: "fixed",
              bottom: "0px",
              right: "5px",
              cursor: "pointer",
              zIndex: "999",
            }}
            size="small"
            variant="contained"
          >
            <img alt="vikasAi" src={ChatBotIcon} />
          </Box>
        </Tooltip>
      </div>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="responsive-dialog-title"
      >
        <DialogTitle id="responsive-dialog-title">
          {summaries.title}
        </DialogTitle>
        <DialogContent
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {botLoader && <CircularProgress />}
          <DialogContentText
            style={{
              marginTop: "16px",
              maxHeight: "200px",
              overflow: "auto",
            }}
          >
            {!botLoader && (
              <Typography
                dangerouslySetInnerHTML={{ __html: summaries.data }}
              />
            )}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} autoFocus color="secondary">
            {"Close"}
          </Button>
          <Button autoFocus>
            <Link
              href={summaries.url}
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              {"See more"}
            </Link>
          </Button>
        </DialogActions>
      </Dialog>
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
      >
        <Alert
          onClose={handleSnackbarClose}
          severity="error"
          sx={{ width: "100%" }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

      {/* feedback code  */}
      <Dialog open={feedbackOpen} maxWidth="sm" fullWidth>
        <DialogTitle>
          Feedback
          <IconButton
            aria-label="close"
            onClick={CloseFeedBackForm}
            sx={{
              position: "absolute",
              right: 8,
              top: 8,
              color: (theme) => theme.palette.grey[500],
            }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography>Rate Your Experience.</Typography>
          <Rating
            name="feedback-rating"
            value={rating}
            onChange={handleRatingChange}
            size="large"
          />
          <TextField
            autoComplete="off"
            label="Write your feedback"
            multiline
            fullWidth
            rows={4}
            margin="normal"
            variant="outlined"
            value={feedbackText}
            onChange={handleFeedbackChange}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={CloseFeedBackForm} color="primary">
            Cancel
          </Button>
          <Button
            onClick={handleFeedbackSubmit}
            color="primary"
            variant="contained"
          >
            Submit
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default ChatBot;
