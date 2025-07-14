import TnCSignUpDialog from "@/container/Auth/TnCSignUpDialog";
import { keycloakClient } from "@/utils/keycloak";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  IconButton,
  Stack,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import React from "react";
import { useRouter } from "next/router";
import HeaderActions from "./HeaderActions";
import { useAuth } from "@/context/AuthContext";
import routes from "@/utils/routes";

const nationalEmblemUrl = "/logo/national-emblem.png";
const image2Url = "/logo/naac.png";

// Styled Nav Button
const NavButton = styled(Button)(({ theme, active }) => ({
  textTransform: "none",
  borderRadius: "10px",
  padding: theme.spacing(1.25),
  backgroundColor: active ? theme.palette.action.selected : "transparent",
  color: active ? theme.palette.primary.main : theme.palette.text.secondary,
  fontWeight: active ? 600 : 400,
  "&:hover": {
    backgroundColor: theme.palette.action.hover,
  },
}));

const Header = () => {
  const theme = useTheme();
  const router = useRouter();
  const { pathname } = router;
  const { authenticated } = useAuth();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const [openSignUp, setOpenSignUp] = React.useState(false);
  const [drawerOpen, setDrawerOpen] = React.useState(false);

  const navItems = [
    // { label: 'Home', path: '/' },
    // { label: 'About Us', path: '/about' },
    // { label: 'Contact Us', path: '/contact' },
  ];

  const renderNavItems = () => (
    <Stack
      direction={isMobile ? "column" : "row"}
      spacing={isMobile ? 2 : 6.875}
      alignItems="center"
    >
      {navItems.map((item, index) => {
        const isActive = pathname === item.path;

        return (
          <NavButton
            key={index}
            active={isActive ? 1 : 0}
            onClick={() => {
              router.push(item.path);
              if (isMobile) setDrawerOpen(false);
            }}
          >
            <Typography
              variant="body1"
              sx={{
                fontFamily: isActive
                  ? "Noto Sans-SemiBold, Helvetica"
                  : "Noto Sans-Regular, Helvetica",
              }}
            >
              {item.label}
            </Typography>
          </NavButton>
        );
      })}
    </Stack>
  );

  return (
    <Box>
      <AppBar position="static" color="transparent" elevation={3}>
        <Toolbar
          sx={{
            height: "100%",
            justifyContent: "space-between",
          }}
        >
          {/* Logos */}
          <Stack direction="row" spacing={2} alignItems="center">
            <Box
              component="img"
              src={nationalEmblemUrl}
              alt="National emblem"
              sx={{ width: 24, height: 40 }}
            />
            <Box
              component="img"
              src={image2Url}
              alt="NAAC"
              sx={{ width: 57, height: 54 }}
            />
          </Stack>

          {/* Desktop Nav */}
          {!isMobile && renderNavItems()}

          {/* Mobile Menu Icon */}
          {isMobile && (
            <IconButton
              edge="end"
              color="inherit"
              onClick={() => setDrawerOpen(true)}
            >
              <MenuIcon />
            </IconButton>
          )}

          {/* Auth Buttons */}
          {!isMobile && (
            <Stack direction="row" spacing={2}>
              {pathname !== routes.REGISTER && !authenticated ? (
                <Button
                  variant="contained"
                  sx={{
                    borderRadius: "10px",
                    textTransform: "none",
                    boxShadow: theme.shadows[2],
                    fontFamily: "Noto Sans-DisplayMedium, Helvetica",
                    fontWeight: 500,
                  }}
                  onClick={() => {
                    router.push(routes.REGISTER);
                  }}
                >
                  Institute Registration
                </Button>
              ) : (
                <>
                  {pathname !== routes.IRBAREG && authenticated && (
                    <Button
                      variant="contained"
                      sx={{
                        borderRadius: "10px",
                        textTransform: "none",
                        boxShadow: theme.shadows[2],
                        fontFamily: "Noto Sans-DisplayMedium, Helvetica",
                        fontWeight: 500,
                      }}
                      onClick={() => {
                        router.push(`${routes.IRBAREGISTERATION}`);
                      }}
                    >
                      Proceed to IRBA
                    </Button>
                  )}
                </>
              )}
              {/* <Button
                variant="outlined"
                sx={{
                  borderRadius: '10px',
                  textTransform: 'none',
                  fontFamily: 'Noto Sans-DisplayMedium, Helvetica',
                  fontWeight: 500,
                }}
                onClick={() => keycloakClient.login()}
              >
                Login
              </Button> */}
              <HeaderActions
                otherActions={() => {
                  return;
                }}
              />
            </Stack>
          )}
        </Toolbar>
      </AppBar>

      {/* Drawer for Mobile */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 250, p: 2 }}>
          {renderNavItems()}
          <Stack spacing={2} mt={3}>
            {pathname !== routes.REGISTER && !authenticated ? (
              <Button
                variant="contained"
                sx={{
                  borderRadius: "10px",
                  textTransform: "none",
                  boxShadow: theme.shadows[2],
                  fontFamily: "Noto Sans-DisplayMedium, Helvetica",
                  fontWeight: 500,
                }}
                onClick={() => {
                  router.push(routes.REGISTER);
                }}
              >
                Institute Registration
              </Button>
            ) : (
              <>
                {pathname !== routes.IRBAREG && authenticated && (
                  <Button
                    variant="contained"
                    sx={{
                      borderRadius: "10px",
                      textTransform: "none",
                      boxShadow: theme.shadows[2],
                      fontFamily: "Noto Sans-DisplayMedium, Helvetica",
                      fontWeight: 500,
                    }}
                    onClick={() => {
                      router.push(`${routes.IRBAREG}`);
                    }}
                  >
                    Proceed to IRBA
                  </Button>
                )}
              </>
            )}
            <HeaderActions
              otherActions={() => {
                setDrawerOpen(false);
              }}
            />
            {/* <Button
              variant="outlined"
              fullWidth
              onClick={() => {
                keycloakClient.login();
              }}
            >
              Login
            </Button> */}
          </Stack>
        </Box>
      </Drawer>

      {/* Sign Up Dialog */}
    </Box>
  );
};

export default Header;
