"use client";
import React, { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  Button,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";

// MUI Icons
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import InfoIcon from "@mui/icons-material/Info";
import ContactMailIcon from "@mui/icons-material/ContactMail";

import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import LogoutIcon from "@mui/icons-material/Logout";
import { useAuth } from "@/context/AuthContext";
import { sidebarItems } from "@/container/Dashboard/data";
import Sidebar from "@/container/Dashboard/Sidebar";
import { getInstitutestatusByType, getUserInfo } from "@/lib/axiosApiServices";
import i18next from "i18next";
import LangMenu from "./LangMenu";
import { LANGUAGE_KEY_SESSION } from "@/utils/langHelper";
import { useTranslation } from "react-i18next";

// Image URLs from the provided crops
const redLogoUrl = "/logos/naac.png";
const emblemUrl = "/logos/nationalemblem.png";
const collegeLogoUrl = "/logos/college.png";
const universityLogoUrl = "/logos/university.png";

const drawerWidth = 240;

const Header = () => {
  const { t } = useTranslation();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [user, setUser] = useState(null);
  const {
    keycloak,
    authenticated,
    loading,
    profile,
    roles,
    userInfo,
    login,
    logout,
  } = useAuth();
  const [anchorEl, setAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);
  const [isProfileDialogOpen, setProfileDialogOpen] = useState(false);
  const sidebarItemsData = sidebarItems;
  const [dashboardInstitutionDetails, setDashboardInstitutionDetails] =
    useState({});
  const InstId = userInfo?.instituteId;

  const [language, setLanguage] = useState("en");
  useEffect(() => {
    const storedLanguage = sessionStorage.getItem(LANGUAGE_KEY_SESSION);
    if (storedLanguage) {
      setLanguage(storedLanguage);
      i18next.changeLanguage(storedLanguage);
    }
  }, []);

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);
      setDashboardInstitutionDetails(res);
    } catch (error) {
      console.log(error);
    }
  };

  const getCordinatedetails = () => {
    getUserInfo()
      .then((res) => {
        if (res?.data) {
          setUser(res?.data);
        }
      })
      .catch((err) => {
        console.error("Error fetching user info:", err);
      });
  };

  useEffect(() => {
    if (InstId !== undefined) {
      if (userInfo?.instRole == "hei") {
        getInstitutestatusType();
      } else {
        getCordinatedetails();
      }
    }
  }, [InstId]);

  const institutionLogo =
    dashboardInstitutionDetails?.institutionType === "College"
      ? collegeLogoUrl
      : universityLogoUrl;

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setDrawerOpen(open);
  };

  const handleProfileMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleOpenProfileDialog = () => {
    setProfileDialogOpen(true);
  };

  const handleCloseProfileDialog = () => {
    setProfileDialogOpen(false);
  };

  const handleProfileClick = () => {
    handleProfileMenuClose(); // First, close the dropdown menu
    handleOpenProfileDialog(); // Then, open the dialog
  };

  const handleLogout = () => {
    logout();
  };

  const handleLogin = () => {
    login(); // Simulate login
  };

  const drawerItems = [
    { text: "Home", icon: <HomeIcon /> },
    { text: "About", icon: <InfoIcon /> },
    { text: "Contact", icon: <ContactMailIcon /> },
  ];

  const drawerList = (
    <Box
      sx={{ width: drawerWidth }}
      role="presentation"
      onClick={toggleDrawer(false)}
      onKeyDown={toggleDrawer(false)}
    >
      <Toolbar />
      <List>
        {drawerItems.map(({ text, icon }) => (
          <ListItem button key={text}>
            <ListItemIcon>{icon}</ListItemIcon>
            <ListItemText primary={text} />
          </ListItem>
        ))}
      </List>
    </Box>
  );

  const renderMobileDrawer = (
    <Box sx={{ width: drawerWidth }} role="presentation">
      <Toolbar />
      {/* <Sidebar items={sidebarItemsData} /> */}
      <Box sx={{ p: 2, borderTop: "1px solid #e0e0e0" }}>
        <Button
          variant="contained"
          color="error"
          fullWidth
          onClick={handleLogout}
        >
          {t("Logout")}
        </Button>
      </Box>
    </Box>
  );

  const renderProfileMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: "bottom",
        horizontal: "right",
      }}
      keepMounted
      transformOrigin={{
        vertical: "top",
        horizontal: "right",
      }}
      open={isMenuOpen}
      onClose={handleProfileMenuClose}
    >
      {/* <MenuItem onClick={handleProfileClick}>
        <ListItemIcon>
          <AccountCircleIcon fontSize="small" />
        </ListItemIcon>
        {t("View Profile")}
      </MenuItem> */}
      <MenuItem onClick={handleLogout}>
        <ListItemIcon>
          <LogoutIcon fontSize="small" />
        </ListItemIcon>
        {t("Logout")}
      </MenuItem>
    </Menu>
  );

  const renderProfileDialog = (
    <Dialog open={isProfileDialogOpen} onClose={handleCloseProfileDialog}>
      <DialogTitle>{t("User_Profile")}</DialogTitle>
      <DialogContent>
        {(user || userInfo?.instRole === "hei") && (
          <Box sx={{ minWidth: 400 }}>
            {userInfo?.instRole === "hei" && dashboardInstitutionDetails && (
              <>
                <Typography variant="h6" gutterBottom>
                  {dashboardInstitutionDetails.nameOfInstitute}
                </Typography>
                <DialogContentText>
                  <strong>{t("Institution_Type")}:</strong>{" "}
                  {dashboardInstitutionDetails?.institutionType}
                </DialogContentText>{" "}
                <DialogContentText>
                  <strong>{t("Mobile")}:</strong>{" "}
                  {dashboardInstitutionDetails?.mobileNo}
                </DialogContentText>{" "}
                <DialogContentText>
                  <strong>{t("Sub_Category")}:</strong>{" "}
                  {dashboardInstitutionDetails?.subCategory}
                </DialogContentText>
              </>
            )}

            {userInfo?.instRole !== "hei" && user && (
              <>
                <Typography variant="h6" gutterBottom>
                  {user.firstName} {user.lastName}
                </Typography>
                <DialogContentText>
                  <strong>{t("Email")}:</strong> {user.email}
                </DialogContentText>
                <DialogContentText>
                  <strong>{t("Mobile")}:</strong> {user.mobile}
                </DialogContentText>
              </>
            )}
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCloseProfileDialog}>{t("Close")}</Button>
      </DialogActions>
    </Dialog>
  );

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar - Common for both mobile and desktop */}
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "white",
          color: "black",
          boxShadow: "0 1px 2px 0 rgba(0,0,0,0.05)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {/* --- MOBILE/TABLET VIEW --- */}
          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              justifyContent: "space-between",
              width: "100%",
            }}
          >
            {/* Left side - Logo and text */}
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <img
                src={institutionLogo}
                alt="Institution Logo"
                style={{ height: "25px" }}
              />
              <Typography
                variant="subtitle1"
                sx={{ ml: 1, fontWeight: "bold" }}
              >
                {userInfo?.instRole !== "hei"
                  ? user?.firstName
                  : dashboardInstitutionDetails?.nameOfInstitute}
              </Typography>
            </Box>

            {/* Right side - Menu Icon */}
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="end"
              // onClick={toggleDrawer(true)}
              onClick={() => setDrawerOpen(!drawerOpen)}
            >
              <MenuIcon />
            </IconButton>
          </Box>

          {/* --- DESKTOP VIEW --- */}

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              width: "100%",
              alignItems: "center",
            }}
          >
            {/* Left Section */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              <img src={redLogoUrl} alt="Red Logo" style={{ height: "50px" }} />
              {/* <img
                src={emblemUrl}
                alt="National Emblem"
                style={{ height: "50px" }}
              /> */}
            </Box>

            {/* Center Section */}
            <Box
              sx={{
                flexGrow: 1,
                display: "flex",
                justifyContent: "center",
                px: 2,
              }}
            >
              {/* <TextField
                variant="outlined"
                placeholder="search here"
                size="small"
                sx={{
                  width: "100%",
                  maxWidth: "400px",
                  "& .MuiOutlinedInput-root": {
                    borderRadius: "20px",
                    backgroundColor: "#f5f5f5",
                    "& fieldset": { borderColor: "#e0e0e0" },
                  },
                }}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: "grey.500" }} />
                    </InputAdornment>
                  ),
                }}
              /> */}
            </Box>

            {/* Right Section */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <img
                src={institutionLogo}
                alt="Institution Logo"
                style={{ height: "30px" }}
              />
              {(authenticated && userInfo) || user ? (
                <>
                  <Button
                    onClick={handleProfileMenuOpen} // Open menu on click
                    endIcon={<KeyboardArrowDownIcon />}
                    sx={{
                      color: "black",
                      textTransform: "none",
                      fontWeight: "bold",
                    }}
                  >
                    {userInfo?.instRole !== "hei"
                      ? user?.firstName
                      : dashboardInstitutionDetails?.nameOfInstitute}
                  </Button>
                </>
              ) : (
                // If user is not logged in, show a Login button
                <Button
                  variant="contained"
                  onClick={handleLogin} // Simulate login on click
                  sx={{ textTransform: "none" }}
                >
                  Login
                </Button>
              )}

              {/* <IconButton size="small" sx={{ color: "grey.700" }}>
                <NotificationsNoneIcon />
              </IconButton> */}
              {/* <LangMenu language={language} setLanguage={setLanguage} /> */}
            </Box>
          </Box>
        </Toolbar>
      </AppBar>
      {renderProfileMenu}
      {renderProfileDialog}
      {/* --- DRAWER (for Mobile) --- */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          display: { xs: "block", md: "none" }, // Only show drawer logic on mobile
          "& .MuiDrawer-paper": { boxSizing: "border-box", width: drawerWidth },
        }}
      >
        {renderMobileDrawer}
      </Drawer>

      <Box sx={{ flexGrow: 1, p: 0.5 }}>
        <Toolbar />
      </Box>
    </Box>
  );
};

export default Header;
