import { setThemeMode } from "@/store/uiHelperSlice";
import {
  FormControlLabel,
  // FormGroup,
  Grid,
  Stack,
  styled,
  Switch,
  Typography,
  useMediaQuery,
  useTheme,
  Divider,
  IconButton,
  Box,
  Tooltip,
  useColorScheme,
} from "@mui/material";
import { IoAccessibilityOutline } from "react-icons/io5";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import InputIcon from "@mui/icons-material/Input";
import ColorThemeMenu from "./ColorThemeMenu";
import { LANGUAGE_KEY_SESSION } from "@/utils/langHelper";
import i18next from "i18next";
import { useTranslation } from "react-i18next";
import LangMenu from "../HeaderTwooo/LangMenu";

// Define MaterialUISwitch ONCE, outside the component.
const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 55,
  height: 27,
  padding: 7,
  "& .MuiSwitch-switchBase": {
    margin: 1,
    padding: 0,
    transform: "translateX(6px)",
    "&.Mui-checked": {
      color: "#fff",
      transform: "translateX(22px)",
      "& .MuiSwitch-thumb:before": {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          "#fff"
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      "& + .MuiSwitch-track": {
        opacity: 1,
        backgroundColor: theme.palette.mode === "dark" ? "#8796A5" : "#aab4be",
      },
    },
  },
  "& .MuiSwitch-thumb": {
    backgroundColor: theme.palette.mode === "dark" ? "#003892" : "#001e3c",
    width: 25,
    height: 25,
    "&::before": {
      content: "''",
      position: "absolute",
      width: "100%",
      height: "100%",
      left: 0,
      top: 0,
      backgroundRepeat: "no-repeat",
      backgroundPosition: "center",
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        "#fff"
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
  },
  "& .MuiSwitch-track": {
    opacity: 1,
    backgroundColor: theme.palette.mode === "dark" ? "#8796A5" : "#aab4be",
    borderRadius: 20 / 2,
  },
}));

const AccessibilityTool = () => {
  // === RULE OF HOOKS: All hooks must be at the top level ===
  const router = useRouter();
  const { mode, setMode } = useColorScheme();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const theme = useTheme();

  const [language, setLanguage] = useState("en");
  const [themeValue, setThemeValue] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  // useEffect for language initialization
  useEffect(() => {
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      const lgn = url.searchParams.get("lgn");
      const sessionLanguage = sessionStorage.getItem(LANGUAGE_KEY_SESSION);
      const initialLang = lgn || sessionLanguage || "en";

      i18next.changeLanguage(initialLang);
      sessionStorage.setItem(LANGUAGE_KEY_SESSION, initialLang);
      setLanguage(initialLang);
    }
  }, []); // Runs once on mount

  // useEffect for the accessibility tool script
  useEffect(() => {
    const removeExistingScript = () => {
      const existingScript = document.getElementById("mic-init-access-tool");
      if (existingScript) existingScript.remove();
    };

    const loadScript = () => {
      if (window.MicAccessTool) {
        window.micAccessTool = new window.MicAccessTool({
          buttonPosition: "left",
          forceLang: language,
          bgColor: theme.palette?.primary?.main,
        });
      }
    };

    removeExistingScript();
    const script = document.createElement("script");
    script.id = "mic-init-access-tool";
    script.src = `/acctoolbar.min.js`;
    script.async = true;
    script.onload = loadScript;
    document.body.appendChild(script);

    return () => removeExistingScript();
  }, [language, theme.palette.primary.main]); // Re-run if language or theme changes

  // === Conditional return AFTER all hooks are called ===
  if (!mode) {
    return null;
  }

  // Event Handlers
  const handleThemeChange = (event) => {
    const isChecked = event.target.checked;
    localStorage.setItem("themeValue", JSON.stringify(isChecked));
    setThemeValue(isChecked);
    dispatch(setThemeMode(isChecked));
    setMode(isChecked ? "dark" : "light");
  };

  const handleSkipToContent = () => {
    const section = document.getElementById("main-content");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openAccessibilityTool = () => {
    if (
      window.micAccessTool &&
      typeof window.micAccessTool.openBox === "function"
    ) {
      window.micAccessTool.openBox();
    } else {
      console.error(
        "MicAccessTool is not initialized or is missing the openBox method."
      );
    }
  };

  return (
    <Grid
      container
      spacing={2}
      justifyContent={"space-between"}
      alignItems={"center"}
      sx={{
        backgroundColor: theme.palette.primary.dark,
        color: theme.palette.primary.contrastText,
      }}
    >
      <Grid item xs={6} md={8} container alignItems="center">
        <img
          title="Government of India"
          src={"/logo/flag-india.png"}
          alt="Indian Flag"
          style={{
            width: "32px",
            height: "32px",
            marginRight: 8,
            marginLeft: isMobile ? 4 : 22,
          }}
        />
        <Typography
          title={t("Government of India")}
          variant="body2"
          sx={{ color: "white" }}
        >
          {t("Government of India")}
        </Typography>
      </Grid>

      <Grid item xs={6} md={4}>
        <Stack
          direction="row"
          justifyContent={"flex-end"}
          alignItems="center"
          spacing={isMobile ? 0 : 1}
          sx={{ pr: isMobile ? 0 : 2 }}
        >
          {isMobile ? (
            <Box display="flex" alignItems="center">
              <FormControlLabel
                sx={{ mr: 0 }}
                control={
                  <MaterialUISwitch
                    onChange={handleThemeChange}
                    checked={mode === "dark"}
                    title={
                      mode === "dark"
                        ? t("Switch to Light Mode")
                        : t("Switch to Dark Mode")
                    }
                  />
                }
              />
              <Divider
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
                orientation="vertical"
                flexItem
              />
              <IconButton
                title={t("Accessibility Options")}
                sx={{ color: "#fff" }}
                onClick={openAccessibilityTool}
              >
                <IoAccessibilityOutline size={22} />
              </IconButton>
              <Divider
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
                orientation="vertical"
                flexItem
              />
              <LangMenu language={language} setLanguage={setLanguage} />
            </Box>
          ) : (
            <>
              <Tooltip title={t("Skip to Main Content")}>
                <IconButton
                  onClick={handleSkipToContent}
                  sx={{ color: "#fff" }}
                >
                  <InputIcon />
                </IconButton>
              </Tooltip>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
              />
              <ColorThemeMenu />
              <Divider
                orientation="vertical"
                flexItem
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
              />
              <Tooltip
                title={
                  mode === "dark"
                    ? t("Switch to Light Mode")
                    : t("Switch to Dark Mode")
                }
              >
                <FormControlLabel
                  control={
                    <MaterialUISwitch
                      onChange={handleThemeChange}
                      checked={mode === "dark"}
                    />
                  }
                  sx={{ mr: 1, ml: 1 }}
                />
              </Tooltip>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
              />
              <Tooltip title={t("Accessibility Options")}>
                <IconButton
                  sx={{ color: "#fff" }}
                  onClick={openAccessibilityTool}
                >
                  <IoAccessibilityOutline size={24} />
                </IconButton>
              </Tooltip>
              <Divider
                orientation="vertical"
                flexItem
                sx={{ bgcolor: "#F3F3F3", height: "27px" }}
              />
              <LangMenu language={language} setLanguage={setLanguage} />
            </>
          )}
        </Stack>
      </Grid>
    </Grid>
  );
};

export default AccessibilityTool;
