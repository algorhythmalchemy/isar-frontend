import React, { useState } from "react";
import { useRouter } from "next/router";
import {
  Box,
  Button,
  Container,
  Typography,
  useTheme,
  Paper,
} from "@mui/material";
import { alpha } from "@mui/material/styles";
import routes from "@/utils/routes";
import { useAuth } from "@/context/AuthContext";
import { buttonStyle } from "../IrbaRegistrationModelCoOrdi/TextFieldStyle";

const stepsData = [
  {
    id: "createAccount",
    label: "Create Account",
    title: "Instructions",
    instructions: [
      "Account Creation is to verify the Institutional Basic details only",
      "Enter a valid email ID and mobile number of the Head of Institution or authorized representative. These will be used for all official communication.",
      "Review all the details carefully before submitting the Account Creation form. Once submitted, you will receive a temporary registration ID for proceeding to the IRBA (Institutional Registration for Basic Accreditation).",
      "This temporary registration ID can be used till the submission of IRBA form.",
    ],
  },
  {
    id: "proceedToIRBA",
    label: "Proceed to IRBA",
    title:
      "Instructions for Institutional Registration for Basic Accreditation (IRBA) submission:",
    instructions: [
      "You can use the temporary registration ID & mobile number for submitting the IRBA form.",
      "Provide the valid details as per the official records.",
      "Ensure scanned documents (in PDF format) are ready for upload",
      "Double-check all entries before proceeding for the payment.",
      "You will receive an email with login instructions only after the successful payment.",
    ],
  },
];

export default function RegistrationStepper({
  setAcknowledgement,
  respondedData,
}) {
  const [activeStep, setActiveStep] = useState(0);
  const { authenticated, loading, keycloak, roles, login } = useAuth();
  const theme = useTheme();
  const router = useRouter();

  const handleStepChange = (stepIndex) => {
    setActiveStep(stepIndex);
  };

  const handleContinue = () => {
    if (activeStep === 0) {
      setAcknowledgement(true);
    } else {
      if (authenticated) {
        router.push(`${routes.IRBAREG}`);
      } else {
        login();
      }
    }
  };

  const currentStepData = stepsData[activeStep];

  // --- Theme Color Derivations ---
  // This will be the shared background for the active tab and the instructions area
  const connectedAreaBg = alpha(theme.palette.primary.main, 0.08); // A light tint of primary

  const instructionsTextColor = theme.palette.primary.dark; // Text within the instructions/active tab label

  // Active Step Elements
  const activeStepCircleBg = theme.palette.primary.main;
  const activeStepCircleText = theme.palette.primary.contrastText;
  // Active step label text will use instructionsTextColor or a similar prominent color

  // Inactive Step Elements
  const inactiveStepCircleBg = theme.palette.grey[200]; // Lighter grey for inactive circle
  const inactiveStepCircleText = theme.palette.text.secondary;
  const inactiveStepLabelText = theme.palette.text.secondary;

  const dividerColor = theme.palette.divider;
  const tabTopBorderRadius = "10px"; // Consistent top rounding for active tab and instruction box
  const instructionBoxBorderRadius = "10px";

  return (
    <Container maxWidth="lg" py={4}>
      {/* <Typography variant="h5" align="center" fontSize={32}>
        <strong> Start your accreditation journey in just a few steps.</strong>
      </Typography> */}
      <Box
        sx={{
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          overflow: "hidden", // Prevents overflow on small screens
        }}
        mb={4}
      >
        <img
          src="images/registartion_stepper.png"
          alt="registration steps"
          style={{
            maxWidth: "100%",
            height: "auto",
            display: "block",
          }}
        />
      </Box>
      {/* Stepper Header Section */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="flex-end" // Align bottom edges of tab items
        sx={
          {
            // This container ensures the tabs are in a row.
            // The background of the page will show through for inactive areas.
          }
        }
      >
        {stepsData.map((step, index) => {
          const isActive = index === activeStep;
          return (
            <React.Fragment key={step.id}>
              {/* Clickable Tab Area for each step */}
              <Box
                onClick={() => handleStepChange(index)}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  cursor: "pointer",
                  backgroundColor: isActive ? connectedAreaBg : "transparent",
                  borderTopLeftRadius: isActive ? tabTopBorderRadius : "0px",
                  borderTopRightRadius: isActive ? tabTopBorderRadius : "0px",
                  px: { xs: 0, sm: 2.5 },
                  py: { xs: 1.2, sm: 1.5 }, // Vertical padding defines tab height
                  // The bottom edge of this active tab will be flat and meet the instruction box
                  position: "relative", // For z-index if ever needed for overlap
                  zIndex: isActive ? 1 : 0, // Active tab slightly above to ensure clean edge
                }}
              >
                {/* Step Circle */}
                <Box
                  sx={{
                    borderRadius: "50%",
                    border: `solid 4px ${
                      isActive ? activeStepCircleBg : inactiveStepCircleBg
                    }`,
                    p: 0.5,
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 25, md: 36 },
                      height: { xs: 25, md: 36 },
                      minWidth: { xs: 25, md: 36 },
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      backgroundColor: isActive
                        ? activeStepCircleBg
                        : inactiveStepCircleBg,
                      color: isActive
                        ? activeStepCircleText
                        : inactiveStepCircleText,
                    }}
                  >
                    <Typography variant="body1" fontWeight="bold">
                      {String(index + 1).padStart(2, "0")}
                    </Typography>
                  </Box>
                </Box>
                {/* Step Label */}
                <Typography
                  variant="h3"
                  sx={{
                    fontWeight: isActive ? 600 : 500,
                    color: isActive
                      ? instructionsTextColor
                      : inactiveStepLabelText,
                    whiteSpace: "nowrap",
                    ml: 1,
                  }}
                >
                  {step.label}
                </Typography>
              </Box>

              {/* Divider */}
              {index < stepsData.length - 1 && (
                <Box
                  sx={{
                    width: "1px",
                    alignSelf: "stretch", // Makes divider as tall as the content of the tabs
                    backgroundColor: dividerColor,
                    mx: 1, // Divider directly between tabs if no extra space desired
                  }}
                />
              )}
            </React.Fragment>
          );
        })}
      </Box>

      {/* Instructions Content Area */}
      <Paper
        elevation={0}
        sx={{
          backgroundColor: connectedAreaBg,
          p: { xs: 2.5, sm: 3, md: 3.5 },
          borderTopLeftRadius:
            activeStep === 0 ? "0px" : instructionBoxBorderRadius,
          borderTopRightRadius:
            activeStep === stepsData.length - 1
              ? "0px"
              : instructionBoxBorderRadius,
          borderRadius: instructionBoxBorderRadius,
          mt: "-1px",
          position: "relative",
          zIndex: 0,
        }}
      >
        <Typography
          variant="body1"
          component="h2"
          sx={{
            color: instructionsTextColor,
            fontWeight: "bold",
            fontSize: { xs: "1rem", sm: "1.1rem" },
            mb: 2.5,
          }}
        >
          {currentStepData.title}
        </Typography>
        <Box
          component="ul"
          sx={{ m: 0, pl: 2.5, listStylePosition: "outside" }}
        >
          {currentStepData.instructions.map((item, idx) => (
            <Typography
              component="li"
              key={idx}
              variant="body1" // Consistent text size
              sx={{
                display: "list-item",
                listStyleType: "disc",
                mb: 1.5,
                lineHeight: 1.65,
                color: instructionsTextColor, // Ensure list item text also uses this color
                "&::marker": {
                  color: instructionsTextColor, // And the bullet point
                  fontSize: "0.8em",
                },
              }}
            >
              {item}
            </Typography>
          ))}
        </Box>
      </Paper>

      {/* Footer Button (Positioned relative to the whole container) */}
      <Box display="flex" justifyContent="flex-end" mt={3}>
        <Button
          variant="contained"
          onClick={handleContinue}
          sx={buttonStyle}
          // sx={{
          //   textTransform: 'none',
          //   fontWeight: '600',
          //   fontSize: { xs: '0.875rem', sm: '0.9375rem' },
          //   px: { xs: 3, sm: 3.5 },
          //   py: { xs: 1, sm: 1.15 },
          //   borderRadius: '8px',
          //   backgroundColor: theme.palette.primary.dark,
          //   '&:hover': {
          //     backgroundColor: theme.palette.primary.dark,
          //   },
          // }}
        >
          Continue
        </Button>
      </Box>
    </Container>
  );
}
