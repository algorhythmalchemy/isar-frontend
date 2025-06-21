import { setThemeMode, setThemeValues } from '@/store/uiHelperSlice';
import {
  FormControlLabel,
  FormGroup,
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
} from '@mui/material';

import { IoAccessibilityOutline } from 'react-icons/io5';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/navigation';

import InputIcon from '@mui/icons-material/Input';
import darkTheme from '@/styles/darkTheme';
import lightTheme from '@/styles/lightTheme';
import ColorThemeMenu from './ColorThemeMenu';
import { DETECTED_LANG, LANGUAGE_KEY_SESSION, LANGUAGE_LOCATION_MODEL } from '@/utils/langHelper';
import i18next from 'i18next';
import { useTranslation } from 'react-i18next';
import LangMenu from '../HeaderTwooo/LangMenu';

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 55,
  height: 27,
  padding: 7,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(6px)',
    '&.Mui-checked': {
      color: '#fff',
      transform: 'translateX(22px)',
      '& .MuiSwitch-thumb:before': {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          '#fff',
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#aab4be',
        ...theme.applyStyles('dark', {
          backgroundColor: '#8796A5',
        }),
      },
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: '#001e3c',
    width: 25,
    height: 25,
    '&::before': {
      content: "''",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        '#fff',
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#003892',
    }),
  },
  '& .MuiSwitch-track': {
    opacity: 1,
    backgroundColor: '#aab4be',
    borderRadius: 20 / 2,
    ...theme.applyStyles('dark', {
      backgroundColor: '#8796A5',
    }),
  },
}));

const AccessibilityTool = () => {
  const router = useRouter();
  const [language, setLanguage] = useState('en');
  const { mode, setMode } = useColorScheme();
  const { t } = useTranslation();

  if (!mode) {
    return null;
  }

  const [themeValue, setThemeValue] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null); // State for Menu anchor
  const dispatch = useDispatch();
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.up('xs'));
  const isMobile = useMediaQuery(theme.breakpoints.down('sm')); // Check if the screen size is mobile

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget); // Open the menu when button is clicked
  };

  const handleMenuClose = () => {
    setAnchorEl(null); // Close the menu
  };

  const handleClick = () => {
    const section = document.getElementById('main-content');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const MaterialUISwitch = styled(Switch)(({ theme }) => ({
    width: 55,
    height: 27,
    padding: 7,
    '& .MuiSwitch-switchBase': {
      margin: 1,
      padding: 0,
      transform: 'translateX(6px)',
      '&.Mui-checked': {
        color: '#fff',
        transform: 'translateX(22px)',
        '& .MuiSwitch-thumb:before': {
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
            '#fff',
          )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
        },
        '& + .MuiSwitch-track': {
          opacity: 1,
          backgroundColor: '#aab4be',
          ...theme.applyStyles('dark', {
            backgroundColor: '#8796A5',
          }),
        },
      },
    },
    '& .MuiSwitch-thumb': {
      backgroundColor: '#001e3c',
      width: 25,
      height: 25,
      '&::before': {
        content: "''",
        position: 'absolute',
        width: '100%',
        height: '100%',
        left: 0,
        top: 0,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          '#fff',
        )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
      },
      ...theme.applyStyles('dark', {
        backgroundColor: '#003892',
      }),
    },
    '& .MuiSwitch-track': {
      opacity: 1,
      backgroundColor: '#aab4be',
      borderRadius: 20 / 2,
      ...theme.applyStyles('dark', {
        backgroundColor: '#8796A5',
      }),
    },
  }));

  const removeExistingScript = () => {
    const existingScript = document.getElementById('mic-init-access-tool');
    if (existingScript) existingScript.remove();
  };

  useEffect(() => {
    removeExistingScript();
    // Function to load and initialize MicAccessTool
    const loadScript = () => {
      if (typeof window.MicAccessTool !== 'undefined') {
        window.micAccessTool = new window.MicAccessTool({
          buttonPosition: 'left',
          forceLang: storedLanguage,
          bgColor: theme.palette?.primary?.main,
        });
      }
    };

    const script = document.createElement('script');
    script.id = 'mic-init-access-tool'; // Set the ID for the new script
    script.src = `/acctoolbar.min.js`;
    script.onload = loadScript;
    document.body.appendChild(script);

    return removeExistingScript;
  }, []);

  useEffect(() => {
    // Handle language
    if (typeof window !== 'undefined') {
      // Client-side only code
      const url = new URL(window.location.href);
      const queryParams = new URLSearchParams(url.search);
      const lgn = queryParams.get('lgn');
      let sessionLanguage = sessionStorage.getItem(LANGUAGE_KEY_SESSION);

      if (lgn !== undefined && lgn !== null) {
        i18next.changeLanguage(lgn);
        sessionStorage.setItem(LANGUAGE_KEY_SESSION, lgn);
        setLanguage(lgn);
        return;
      } else if (sessionLanguage) {
        i18next.changeLanguage(sessionLanguage);
        setLanguage(sessionLanguage);
      } else {
        sessionStorage.setItem(LANGUAGE_KEY_SESSION, language);
      }

      // later Imporvements
      // const lgnModal = localStorage.getItem(LANGUAGE_LOCATION_MODEL);
      // setLgnModel(lgnModal === 'true');
      let detectLgn = localStorage.getItem(DETECTED_LANG);
      // step 3
    }
  }, []);

  return (
    <Grid
      container
      spacing={2}
      justifyContent={'space-between'}
      alignItems={'center'}
      sx={{
        backgroundColor: theme.palette.primary.dark,
        color: theme.palette.primary.contrastText,
      }}
    >
      <Grid size={{ md: 8, sm: 6 }} container alignItems="center">
        <img
          title="government of india"
          src={'/logo/flag-india.png'}
          alt="india_flag"
          style={{
            width: '32px',
            height: '32px',
            marginRight: 8,
            marginLeft: isMobile ? 4 : 22,
          }}
        />
        {/* <a
          href={"https://www.cdac.in/"}
          target="_blank"
          rel="noopener noreferrer"
          title={"C-DAC"}
          style={{ textDecoration: "none", color: "white" }}
        >
          <img
            src={"/logos/logos/cdaclogoinwhite.svg"}
            alt="CDAC"
            style={{ width: 50, height: 35, marginRight: 8, marginLeft: isMobile ? 0 : 22, }}
          />
        </a> */}

        {/* <a
          // href={"https://www.india.gov.in/"}
          href="/"
          target="_self"
          rel="noopener noreferrer"
          title={"Government of India"}
          style={{ textDecoration: "none", color: "white" }}
        > */}
        <Typography title={t('Government of India')} variant="body2" sx={{ color: 'white' }}>
          {t('Government of India')}
        </Typography>
        {/* </a> */}
      </Grid>

      <Grid size={{ md: 4, sm: 6 }}>
        <Stack
          direction="row"
          justifyContent={'flex-end'}
          alignItems="center"
          spacing={2}
          sx={{ ml: { xl: 15, lg: 6, md: 13 } }} // Ensure the Stack takes up full width
        >
          {/* For Mobile View */}
          {isMobile ? (
            <Box display="flex" alignItems="center">
              <FormGroup>
                <FormControlLabel
                  control={
                    <MaterialUISwitch
                      sx={{ m: 0.5 }}
                      onChange={(e) => {
                        localStorage.setItem('themeValue', JSON.stringify(e.target.checked));
                        setThemeValue(e.target.checked);
                        dispatch(setThemeMode(e.target.checked));
                        if (e.target.checked) {
                          setMode('dark');
                        } else {
                          setMode('light');
                        }
                      }}
                      checked={themeValue}
                      title={themeValue ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                    />
                  }
                />
              </FormGroup>
              <Divider
                sx={{ bgcolor: '#F3F3F3', height: 'auto' }}
                orientation="vertical"
                flexItem
              />
              <IconButton
                title="Accessibility Icon"
                aria-label="AccessibilityIcon"
                sx={{ color: '#fff' }}
                color="primary"
                // onClick={handleMenuOpen}
                onClick={() => {
                  if (window?.micAccessTool) {
                    if (typeof window.micAccessTool.openBox === 'function') {
                      window.micAccessTool.openBox();
                    } else {
                      console.error('MicAccessTool does not have an open method.');
                    }
                  } else {
                    console.error('MicAccessTool is not initialized yet.');
                  }
                }}
              >
                <IoAccessibilityOutline sx={{ fontSize: '24px' }} />
              </IconButton>
              <Divider
                sx={{ bgcolor: '#F3F3F3', height: 'auto' }}
                orientation="vertical"
                flexItem
              />{' '}
              <LangMenu language={language} setLanguage={setLanguage} />
            </Box>
          ) : (
            <>
              {/* <Typography
                gutterBottom
                variant="body2"
                sx={{
                  cursor: "pointer",
                  // wordWrap: "break-word",
                  // overflowWrap: "break-word",
                  // maxWidth: "18ch", // Restricts width to ~25 characters before wrapping
                }}
                onClick={() => {
                  handleClick();
                }}
              >
                {translatedData?.Skip_to_Main_Content}
              </Typography> */}
              <IconButton
                title="Skip to Main Content"
                onClick={handleClick}
                sx={{
                  color: '#fff',
                  cursor: 'pointer',
                }}
                aria-label="Skip to Main Content" // for accessibility
              >
                <InputIcon sx={{ fontSize: '24px' }} />
              </IconButton>
              {!isMobile && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    bgcolor: '#F3F3F3',
                    height: '27px',
                    alignSelf: 'center',
                  }}
                />
              )}
              <ColorThemeMenu />
              {/* Divider Between 'Skip to Main Content' and Switch */}
              {!isMobile && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    bgcolor: '#F3F3F3',
                    height: '27px',
                    alignSelf: 'center',
                  }}
                />
              )}

              <FormControlLabel
                control={
                  <MaterialUISwitch
                    onChange={(e) => {
                      localStorage.setItem('themeValue', JSON.stringify(e.target.checked));
                      setThemeValue(e.target.checked);
                      dispatch(setThemeMode(e.target.checked));
                      if (e.target.checked) {
                        setMode('dark');
                      } else {
                        setMode('light');
                      }
                    }}
                    checked={themeValue}
                    title={themeValue ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                  />
                }
              />

              {/* Divider Between Switch and 'More' Button */}
              {!isMobile && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    bgcolor: '#F3F3F3',
                    height: '27px',
                    alignSelf: 'center',
                  }}
                />
              )}

              <IconButton
                title="Accessibility Icon"
                aria-label="AccessibilityIcon"
                sx={{ color: '#fff' }}
                color="primary"
                onClick={() => {
                  if (window?.micAccessTool) {
                    if (typeof window.micAccessTool.openBox === 'function') {
                      window.micAccessTool.openBox();
                    } else {
                      console.error('MicAccessTool does not have an open method.');
                    }
                  } else {
                    console.error('MicAccessTool is not initialized yet.');
                  }
                }}
              >
                <IoAccessibilityOutline sx={{ fontSize: '24px' }} />
              </IconButton>
              {!isMobile && (
                <Divider
                  orientation="vertical"
                  flexItem
                  sx={{
                    bgcolor: '#F3F3F3',
                    height: '27px',
                    alignSelf: 'center',
                  }}
                />
              )}

              <LangMenu language={language} setLanguage={setLanguage} />
            </>
          )}

          {/* Mobile Menu */}
          {/* <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleMenuClose}
            transformOrigin={{
              vertical: "top",
              horizontal: "center",
            }}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "center",
            }}
          >
            <MenuItem onClick={handleMenuClose}>
              <Typography gutterBottom variant="subtitle1">
                Skip to Main Content
              </Typography>
            </MenuItem>

            <MenuItem onClick={handleMenuClose}>
              <FormGroup>
                <FormControlLabel
                  control={
                    <MaterialUISwitch
                      sx={{ m: 1 }}
                      onChange={(e) => {
                        localStorage.setItem(
                          "themeValue",
                          JSON.stringify(e.target.checked)
                        );
                        setThemeValue(e.target.checked);
                        dispatch(setThemeValue(e.target.checked));
                      }}
                      checked={themeValue}
                      title={
                        themeValue
                          ? "Switch to Light Mode"
                          : "Switch to Dark Mode"
                      }
                    />
                  }
                />
              </FormGroup>
            </MenuItem>
          </Menu> */}
        </Stack>
      </Grid>
    </Grid>
  );
};

export default AccessibilityTool;
