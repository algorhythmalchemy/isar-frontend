import React, { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import HelpOutline from "@mui/icons-material/HelpOutline";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

import SelectDropdown from "@/components/SelectDropdown";
import SuccessDialog from "./SuccessDialog";
import { keycloakClient } from "@/utils/keycloak";
import { useRouter } from "next/router";
import RegistrationStepper from "./RegistrationStepper";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import TextField from "@mui/material/TextField";
import ToggleButtonGroup from "@mui/material/ToggleButtonGroup";
import ToggleButton from "@mui/material/ToggleButton";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Link from "@mui/material/Link";
import InputAdornment from "@mui/material/InputAdornment";
import MobileOtpDialog from "./MobileOtpDialog";
import EmailOtpDialog from "./EmailOtpDialog";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CircularProgress from "@mui/material/CircularProgress";
import LayoutRegistration from "@/components/MainLayout/LayoutRegistration";
import {
  addAccountCreadtionForm,
  sendOtp,
  validateMobileOtp,
  verifyAisheid,
  VerifyMobileOtp,
  VerifyOtp,
} from "@/lib/axiosApiServices";
import { useSnackbarContext } from "@/context/SnackBarContext";
import AccreditationForm from "./ToggleYesNo";
import {
  buttonStyle,
  styeleTextDropdwon,
  textField,
} from "../IrbaRegistrationModelCoOrdi/TextFieldStyle";
import HelpTooltip from "../IrbaRegistrationModelCoOrdi/HelpToolTip";
import UniversityNotice from "./UniversityNotice";
import { useDispatch } from "react-redux";
import { setLoader } from "@/store/uiHelperSlice";
import axios from "axios";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import EligibiltyCriteriaDialog from "@/container/IrbaRegistrationModelCoOrdi/EligibiltyCriteriaDialog";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import ClearIcon from "@mui/icons-material/Clear";
import PopupDialog from "./PoppupDialog";

const validationSchema = Yup.object({
  aishePrefix: Yup.string().required("AISHE prefix is required"),

  aisheId: Yup.string()
    .matches(/^\d+$/, "AISHE ID must contain only numbers")
    .min(3, "AISHE ID must be at least 3 digits")
    .max(6, "AISHE ID must be at most 6 digits")
    .required("AISHE ID is required"),

  name: Yup.string()
    .matches(
      /^[A-Za-z\s.\-()/,'&]{5,250}$/,
      "Only alphabets and spaces are allowed, minimum 5 and maximum 250 characters."
    )
    .required("Institute name is required"),

  type: Yup.string().required("Institution type is required"),

  email: Yup.string()
    .matches(
      /^[_A-Za-z0-9-\\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/,
      "Enter a valid email address"
    )
    .required("Email is required"),

  mobile: Yup.string()
    .matches(
      /^[6-9]\d{9}$/,
      "Mobile number must be 10 digits and start with a digit greater than 5"
    )
    .required("Mobile number is required"),
});

const termsConditions = [
  {
    text: (
      <span>
        Visit NAAC website{" "}
        <Link
          href="http://www.naac.gov.in/index.php/en/"
          target="_blank"
          rel="noopener noreferrer"
          style={{ color: "black" }}
        >
          <strong>"www.naac.gov.in"</strong>
        </Link>{" "}
        for Eligibility criteria, Fee Structure, Grading Pattern etc.
      </span>
    ),
  },
  {
    text: "Provide official institutional email id's & contact numbers only.All future communication from NAAC shall be done with the email id’s & contact numbers.",
  },
  {
    text: "Registration does not imply institutional eligibility for assessment.",
  },
];

export default function SignUpFrom() {
  const [open, setOpen] = useState(false);
  const [acknowledgement, setAcknowledgement] = useState(false);
  const [openEmailDialog, setOpenEmailDialog] = useState(false);
  const [openMobileDialog, setOpenMobileDialog] = useState(false);
  const [otpEmailVeryfied, setOtpEmailVeryfied] = useState(false);
  const [otpMobileVeryfied, setOtpMobileVeryfied] = useState(false);
  const [asheidOtpVeryfied, setAishedIdVerified] = useState(false);
  const [respondedData, setResponsdedData] = useState({});
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [isProceedAccrediation, setIsproceedAccrediation] = useState(false);
  const { showSnackbar } = useSnackbarContext();
  const [showDialog, setShowDialog] = useState(false);
  const [tempValue, setTempValue] = useState("");
  const [aisheVerifying, setAisheVerifying] = useState(false);
  const [emailVerifyigLoader, setEmailVerifyingLoader] = useState(false);
  const [mobileVerifyigLoader, setMobileVerifyingLoader] = useState(false);
  const [finalSubmitDisable, setFinalSubmitDisable] = useState(false);
  const [openPopup, setOpenPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupTitle, setPopupTitle] = useState("Notice");
  const [openEmailPopup, setOpenEmailPopup] = useState(false);

  const dispatch = useDispatch();

  const router = useRouter();
  const handleContinue = () => {
    keycloakClient.login();
  };

  const handleExit = () => {
    setOpen(false);
    router.push("/");
  };

  const handleAccreditedChange = (event, newValue) => {
    if (newValue !== null) formik.setFieldValue("accredited", newValue);
  };

  const formik = useFormik({
    initialValues: {
      aishePrefix: "",
      aisheId: "",
      name: "",
      type: "",
      email: "",
      mobile: "",
      accredited: "false",
      proceedAccredited: true,
    },
    validationSchema,
    onSubmit: (values) => {
      let payload = {
        mhrdAisheId: `${values.aishePrefix}-${values.aisheId.trim()}`,
        nameOfInstitute: values.name.trim(),
        institutionType: values.type.trim(),
        institutionEmailId: values.email.trim(),
        mobileNo: values.mobile.trim(),
        isPreviouslyAccredited: values.accredited,
        followBasicAccrediation: values.proceedAccredited,
      };
      finalSubmit(payload);
    },
  });
  const isValidEmail =
    /^[_A-Za-z0-9-\\+]+(\.[_A-Za-z0-9-]+)*@[A-Za-z0-9-]+(\.[A-Za-z0-9]+)*(\.[A-Za-z]{2,})$/.test(
      formik.values.email
    );
  const showEmailConflictPopup = () => {
    setPopupTitle("Email Already Verified");
    setPopupMessage(
      "Entered email ID has been verified with another AISHE ID. Please enter a different email."
    );
    setOpenEmailPopup(true);
  };

  const showMobileConflictPopup = () => {
    setPopupTitle("Mobile Already Verified");
    setPopupMessage(
      "Entered Mobile has been verified with another AISHE ID. Please enter a different mobile number."
    );
    setOpenEmailPopup(true);
  };

  const finalSubmit = async (payload) => {
    dispatch(setLoader(true));
    setFinalSubmitDisable(true);
    try {
      const res = await addAccountCreadtionForm(payload);
      if (res.status === "success") {
        setOpen(true);
        setResponsdedData(res);
        dispatch(setLoader(false));
      } else if (res.status === "error") {
        showSnackbar(res.message, "error");
      } else if (res.status === 500) {
        showSnackbar(res.message, "error");
      } else if (res.status === 400) {
        showSnackbar(res.message, "error");
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (!error.response) {
          showSnackbar(
            "Network Error: Please check your internet connection.",
            "error"
          );
        } else {
          console.error("Server Error:", error.response.data);
          showSnackbar(
            error.response.data?.message ||
              "An unexpected server error occurred.",
            "error"
          );
        }
      } else {
        console.error("Unknown Error:", error);
        showSnackbar("An unexpected error occurred.", "error");
      }
    } finally {
      dispatch(setLoader(false));
      setFinalSubmitDisable(false);
    }
  };

  const GetMobileOtp = async () => {
    const payload = { sendTo: formik.values.mobile };
    dispatch(setLoader(true));
    setMobileVerifyingLoader(true);
    try {
      const res = await sendOtp(payload);
      if (res?.status === "success") {
        showSnackbar(res.message, "success");
        dispatch(setLoader(false));
        setMobileVerifyingLoader(false);
        if (res.verified === "true" || res.verified === true) {
          showMobileConflictPopup();
          setOpenMobileDialog(false);
          setOtpMobileVeryfied(true);
        } else {
          setOpenMobileDialog(true);
          setIsTimerActive(true);
        }
      } else {
        showSnackbar(res.message || "Failed to send OTP.", "error");
        setOpenMobileDialog(true);
        setMobileVerifyingLoader(false);
      }
    } catch (error) {
      if (axios.isAxiosError(error)) {
        if (!error.response) {
          showSnackbar(
            "Network Error: Please check your internet connection.",
            "error"
          );
        } else {
          console.error("Server Error:", error.response.data);
          showSnackbar(
            error.response.data?.message ||
              "An unexpected server error occurred.",
            "error"
          );
        }
      } else {
        console.error("Unknown Error:", error);
        showSnackbar("An unexpected error occurred.", "error");
      }
      setMobileVerifyingLoader(false);
    } finally {
      dispatch(setLoader(false));
      setMobileVerifyingLoader(false);
    }
  };

  const GetEmailOtp = async () => {
    const payload = { sendTo: formik.values.email };
    dispatch(setLoader(true));
    setEmailVerifyingLoader(true);

    try {
      const res = await sendOtp(payload);
      if (res?.status === "success") {
        showSnackbar(res.message, "success");
        dispatch(setLoader(false));
        setEmailVerifyingLoader(false);
        if (res.verified === "true" || res.verified === true) {
          showEmailConflictPopup();
          setOpenEmailDialog(false);
          setEmailVerifyingLoader(false);
          setOtpEmailVeryfied(true);
        } else {
          setOpenEmailDialog(true);
          setIsTimerActive(true);
        }
      } else {
        showSnackbar(res.message || "Failed to send OTP.", "error");
        setOpenEmailDialog(true);
      }
    } catch (error) {
      // catch (error) {
      //   dispatch(setLoader(false));
      //   console.error('Submission Error:', error);
      //   showSnackbar('An error occurred while sending the OTP.', 'error');
      //   setOpenEmailDialog(false);
      // }
      if (axios.isAxiosError(error)) {
        if (!error.response) {
          // Network error
          console.warn("Network Error: Please check your internet connection.");
          showSnackbar(
            "Network Error: Please check your internet connection.",
            "error"
          );
        } else {
          console.error("Server Error:", error.response.data);
          showSnackbar(
            error.response.data?.message ||
              "An unexpected server error occurred.",
            "error"
          );
        }
      } else {
        console.error("Unknown Error:", error);
        showSnackbar("An unexpected error occurred.", "error");
      }
      setEmailVerifyingLoader(false);
    } finally {
      dispatch(setLoader(false));
      setEmailVerifyingLoader(false);
    }
  };

  const handleEmailOtpSubmit = async (otp) => {
    const payload = {
      sendTo: formik.values.email,
      otpCode: otp,
    };
    try {
      const res = await VerifyOtp(payload);
      if (res?.status === "success") {
        showSnackbar(res.message, "success");
        setOpenEmailDialog(false);
        setOtpEmailVeryfied(true);
      } else if (res?.status === "error") {
        showSnackbar(res.message, "error");
      } else {
        showSnackbar(res.message, "error");
        setOpenEmailDialog(true);
        setOtpEmailVeryfied(false);
      }
    } catch (error) {
      const message = error?.response?.data?.message || "OTP failed.";
      showSnackbar(message, "error");
    }
  };

  const handleMobileOtpSubmit = async (otp) => {
    const payload = {
      sendTo: formik.values.mobile,
      otpCode: otp,
    };

    try {
      const res = await VerifyOtp(payload); // MUST use await
      if (res?.status === "success") {
        showSnackbar(res.message, "success");
        setOpenMobileDialog(false);
        setOtpMobileVeryfied(true);
        setIsTimerActive(false);
      } else if (res?.status === "error") {
        showSnackbar(res.message || "OTP verification failed", "error");
        setOpenMobileDialog(true);
        setOtpMobileVeryfied(false);
      } else {
        showSnackbar("Unexpected response from server", "error");
        setOpenMobileDialog(true);
        setOtpMobileVeryfied(false);
      }
    } catch (error) {
      const message = error?.response?.data?.message || "OTP failed.";
      showSnackbar(message, "error");
    }
  };

  const VerifyAisheId = async () => {
    const id = `${formik.values.aishePrefix}-${formik.values.aisheId}`;
    setAisheVerifying(true);

    try {
      const res = await verifyAisheid(id);
      if (res.data) {
        //showSnackbar(res.message, 'success');
        if (res.data?.instituteName) {
          setAishedIdVerified(true);
          setOpenPopup(true);
          formik.setFieldValue("name", res.data.instituteName); // ✅ FIXED
          formik.setFieldValue("type", res.data.instituteType);
        }
      } else if (res.message) {
        showSnackbar(res.message, "error");

        setAishedIdVerified(false);
        setAisheVerifying(false);
        formik.setFieldValue("name", "");
      }
    } catch (error) {
      console.error("Error verifying AISHE ID:", error);
      showSnackbar(error, "error");
      setAishedIdVerified(false);
      setAisheVerifying(false);
      formik.setFieldValue("name", "");
    }
  };

  const handleAccrediation = (event) => {
    const value = event.target.value;
    formik.setFieldValue("accredited", value);
    setIsproceedAccrediation(value === "true");
  };

  const handleProceedAccreditedChange = (event) => {
    const value = event.target.value;

    if (value === "false") {
      setTempValue(value); // store for later
      setShowDialog(true); // show confirmation dialog
    } else {
      formik.setFieldValue("proceedAccredited", value);
    }
  };

  const handleConfirm = () => {
    formik.setFieldValue("proceedAccredited", tempValue);
    setShowDialog(false);
    router.push("/");
  };

  const handleCancel = () => {
    setShowDialog(false);
  };
  return (
    <LayoutRegistration>
      <PopupDialog
        open={openEmailPopup}
        onClose={() => {
          setOpenEmailPopup(false);
          // if (otpEmailVeryfied) {
          //   setOtpMobileVeryfied(false); // Only reset mobile verification
          // } else {
          //   setOtpEmailVeryfied(false); // Reset email verification if not verified
          //   setOtpMobileVeryfied(false); // Reset mobile verification
          // }
        }}
        title={popupTitle}
        message={popupMessage}
      />
      {acknowledgement ? (
        <Box
          sx={{
            p: 2,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "100vh",
          }}
        >
          {open ? (
            <SuccessDialog
              open={open}
              onContinue={handleContinue}
              onExit={handleExit}
              registrationId={respondedData}
            />
          ) : (
            <Grid
              container
              spacing={2}
              alignItems="center"
              justifyContent="center"
              direction="column" // stacks elements vertically
              sx={{ maxWidth: 900 }}
            >
              <Grid size={12}>
                <Stack spacing={1} alignItems="center">
                  <Typography variant="h4" color="#7B6ED6" fontWeight={500}>
                    Institution Account Creation
                  </Typography>
                </Stack>
                <Divider sx={{ my: 3 }} />
              </Grid>

              {/* AISHE ID */}
              <Grid size={12}>
                <Typography variant="body1" fontWeight={500}>
                  AISHE ID{" "}
                  <HelpTooltip title="The AISHE ID is a unique number assigned to institutions by the Ministry of Education. Enter your institution’s ID if registered." />
                </Typography>
              </Grid>
              <Grid size={12} display={"flex"}>
                <SelectDropdown
                  displayEmpty
                  name="aishePrefix"
                  placeholder="ASHIE Code"
                  label="ASHIE Code"
                  value={formik.values.aishePrefix}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={asheidOtpVeryfied}
                  error={
                    formik.touched.aishePrefix && formik.errors.aishePrefix
                  }
                  IconComponent={KeyboardArrowDown}
                  options={[
                    {
                      label: "select",
                      value: "",
                      disabled: true,
                    },
                    {
                      label: "C",
                      value: "C",
                    },
                    {
                      label: "S",
                      value: "S",
                    },
                    {
                      label: "U",
                      value: "U",
                    },
                  ]}
                  sx={{
                    ...styeleTextDropdwon,
                    width: { xs: "100%", sm: "100%", md: "20%" },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                    },
                  }}
                  size="small"
                />
                <TextField
                  autoComplete="off"
                  name="aisheId"
                  fullWidth
                  value={formik.values.aisheId}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={asheidOtpVeryfied}
                  error={
                    formik.touched.aisheId && Boolean(formik.errors.aisheId)
                  }
                  helperText={formik.touched.aisheId && formik.errors.aisheId}
                  variant="outlined"
                  size="small"
                  placeholder="AISHE ID"
                  onInput={(e) => {
                    // Allow only numbers and trim after 10 digits
                    e.target.value = e.target.value
                      .replace(/[^0-9]/g, "")
                      .slice(0, 6);
                  }}
                  slotProps={{
                    input: "numeric",
                    maxLength: "6",
                    input: {
                      endAdornment: asheidOtpVeryfied && (
                        <InputAdornment position="end">
                          <ClearIcon
                            titleAccess="Clear"
                            color="error"
                            sx={{ cursor: "pointer" }}
                            onClick={() => {
                              setAishedIdVerified(false);
                              setAisheVerifying(false);
                              formik.setFieldValue("aisheId", "");
                              formik.setFieldValue("name", "");
                              formik.setFieldValue("type", "");
                              formik.setFieldValue("email", "");
                              formik.setFieldValue("mobile", "");
                              formik.setFieldValue("aishePrefix", "");

                              setOtpEmailVeryfied(false);
                              setOtpMobileVeryfied(false);
                            }}
                          />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={{
                    ...textField,
                    ml: { md: 2 },
                    width: { xs: "100%", sm: "100%", md: "78%" },
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      boxShadow: "0px 2px 6px rgba(0,0,0,0.1)",
                    },
                  }}
                />
                {asheidOtpVeryfied ? (
                  <Box mx={1} mt={1.5} gap={1}>
                    <CheckCircleIcon color="success" fontSize="large" />
                  </Box>
                ) : (
                  <Box mx={2}>
                    <Button
                      variant="contained"
                      disabled={
                        !formik.values.aisheId?.length >= 3 ||
                        !formik.values.aisheId ||
                        !formik.values.aishePrefix ||
                        Boolean(formik.errors.aisheId)
                      }
                      sx={{ ...buttonStyle, mt: 1 }}
                      onClick={VerifyAisheId}
                    >
                      {aisheVerifying ? (
                        <CircularProgress size={24} color="inherit" />
                      ) : (
                        "Validate"
                      )}
                    </Button>
                  </Box>
                )}
              </Grid>
              {/* Name */}
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={500}>
                  Name of the Institution
                  <HelpTooltip title="(This is the authorized name under which the University is recognized and functioning)" />
                </Typography>
                <TextField
                  autoComplete="off"
                  fullWidth
                  name="name"
                  placeholder="Institute Name"
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={!asheidOtpVeryfied}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}
                  variant="outlined"
                  size="medium"
                  sx={textField}
                />
              </Grid>
              {/* Type */}
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={500}>
                  Type of Institution
                </Typography>
                <TextField
                  autoComplete="off"
                  fullWidth
                  name="type"
                  fontWeight="500"
                  placeholder="Type of Institution"
                  value={formik.values.type}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled
                  error={formik.touched.type && Boolean(formik.errors.type)}
                  helperText={formik.touched.type && formik.errors.type}
                  variant="outlined"
                  size="medium"
                  sx={textField}
                />
                {/* <Typography variant="subtitle1" fontWeight={500}>
                  Type of Institution
                </Typography>
                <SelectDropdown
                  displayEmpty
                  name="type"
                  fullWidth
                  value={formik.values.type || 'Select HEI Type'}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  disabled={!asheidOtpVeryfied}
                  error={formik.touched.type && Boolean(formik.errors.type)}
                  IconComponent={KeyboardArrowDown}
                  placeholder="Select HEI Type"
                  options={[
                    {
                      label: 'University',
                      value: 'University',
                    },
                    {
                      label: 'College',
                      value: 'College',
                    },
                  ]}
                  size="small"
                  sx={styeleTextDropdwon}
                /> */}
              </Grid>
              {/* Email */}
              <Grid size={12}>
                {" "}
                <Typography variant="subtitle1" fontWeight={500}>
                  Institution Email ID{" "}
                  <HelpTooltip title="Enter your official institution email (e.g.abcd@gmail.com). Avoid personal emails (e.g.Gmail, Yahoo)." />
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box display={"flex"} justifyContent={"flex-start"}>
                  <TextField
                    autoComplete="off"
                    fullWidth
                    name="email"
                    placeholder="Enter your HEI email ID"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={!asheidOtpVeryfied}
                    error={formik.touched.email && Boolean(formik.errors.email)}
                    helperText={formik.touched.email && formik.errors.email}
                    variant="outlined"
                    size="small"
                    sx={textField}
                  />
                  {otpEmailVeryfied ? (
                    <Box mx={2} mt={1.5}>
                      <CheckCircleIcon color="success" fontSize="large" />
                    </Box>
                  ) : (
                    <Box mx={2}>
                      <Button
                        variant="contained"
                        disabled={
                          !formik.values.email ||
                          Boolean(formik.errors.email) ||
                          !isValidEmail
                        }
                        sx={{ ...buttonStyle, mt: 1 }}
                        onClick={() => {
                          if (!emailVerifyigLoader) {
                            GetEmailOtp();
                          }
                        }}
                      >
                        {emailVerifyigLoader ? (
                          <CircularProgress size={24} color="inherit" />
                        ) : (
                          "Validate"
                        )}
                      </Button>
                      <EmailOtpDialog
                        open={openEmailDialog}
                        onClose={() => {
                          setOpenEmailDialog(false);
                          setEmailVerifyingLoader(false);
                        }}
                        onSubmit={handleEmailOtpSubmit}
                        isActive={isTimerActive}
                        onExpire={() => setIsTimerActive(false)}
                        makeTime={() => setIsTimerActive(true)}
                        value={formik.values.email}
                      />
                    </Box>
                  )}
                </Box>
              </Grid>
              {/* Mobile */}
              <Grid size={12}>
                <Typography variant="subtitle1" fontWeight={500}>
                  Mobile Number{" "}
                  <HelpTooltip title="Institution mobile number may be provided." />
                </Typography>
              </Grid>
              <Grid size={12}>
                <Box display={"flex"} justifyContent={"flex-start"}>
                  <TextField
                    autoComplete="off"
                    fullWidth
                    name="mobile"
                    placeholder="Enter your mobile number"
                    value={formik.values.mobile}
                    onChange={formik.handleChange}
                    onInput={(e) => {
                      e.target.value = e.target.value
                        .replace(/[^0-9]/g, "")
                        .slice(0, 10);
                    }}
                    onBlur={formik.handleBlur}
                    disabled={!asheidOtpVeryfied}
                    error={
                      formik.touched.mobile && Boolean(formik.errors.mobile)
                    }
                    helperText={formik.touched.mobile && formik.errors.mobile}
                    variant="outlined"
                    size="small"
                    slotProps={{
                      inputMode: "numeric",
                      maxLength: 10,
                      input: {
                        startAdornment: (
                          <InputAdornment position="start">
                            <span
                              sx={{ display: "flex", alignItems: "center" }}
                            >
                              +91
                              <Divider
                                orientation="vertical"
                                flexItem
                                sx={{ mx: 1 }}
                              />
                            </span>
                          </InputAdornment>
                        ),
                      },
                    }}
                    sx={textField}
                  />
                  {otpMobileVeryfied ? (
                    <Box mx={2} mt={1.5}>
                      <CheckCircleIcon color="success" fontSize="large" />
                    </Box>
                  ) : (
                    <Box mx={2}>
                      <Button
                        sx={{ ...buttonStyle, mt: 1 }}
                        variant="contained"
                        disabled={
                          !formik.values.mobile?.length > 9 ||
                          !formik.values.mobile ||
                          Boolean(formik.errors.mobile) ||
                          otpMobileVeryfied
                        }
                        onClick={() => {
                          if (!mobileVerifyigLoader) {
                            GetMobileOtp();
                          }
                        }}
                      >
                        {mobileVerifyigLoader ? (
                          <CircularProgress size={24} color="inherit" />
                        ) : (
                          "Validate"
                        )}
                      </Button>
                      <MobileOtpDialog
                        open={openMobileDialog}
                        onClose={() => setOpenMobileDialog(false)}
                        onSubmit={handleMobileOtpSubmit}
                        isActive={isTimerActive}
                        onExpire={() => setIsTimerActive(false)}
                        makeTime={() => setIsTimerActive(true)}
                        value={formik.values.mobile}
                      />
                    </Box>
                  )}
                </Box>
              </Grid>
              {/* Accredited Toggle */}
              <Grid size={12}>
                <FormControl component="fieldset">
                  <Typography variant="subtitle1" fontWeight={500}>
                    Are you previously accredited?
                  </Typography>
                  <RadioGroup
                    row
                    name="accredited"
                    value={formik.values.accredited}
                    onChange={handleAccrediation}
                  >
                    <FormControlLabel
                      disabled={!asheidOtpVeryfied}
                      value="true"
                      control={<Radio />}
                      label="YES"
                    />
                    <FormControlLabel
                      disabled={!asheidOtpVeryfied}
                      value="false"
                      control={<Radio />}
                      label="NO"
                    />
                  </RadioGroup>
                </FormControl>
              </Grid>
              {/*Notice*/}
              {isProceedAccrediation && (
                <>
                  <Grid size={{ xs: 12 }}>
                    <UniversityNotice />
                  </Grid>
                  <Grid size={12}>
                    <FormControl component="fieldset">
                      <Typography variant="subtitle1" fontWeight={500}>
                        Would you like to proceed further to Basic Accrediation?
                      </Typography>
                      <RadioGroup
                        row
                        name="proceedAccredited"
                        value={formik.values.proceedAccredited}
                        onChange={handleProceedAccreditedChange}
                      >
                        <FormControlLabel
                          value="true"
                          control={<Radio />}
                          label="YES"
                        />
                        <FormControlLabel
                          value="false"
                          control={<Radio />}
                          label="NO"
                        />
                      </RadioGroup>
                    </FormControl>
                  </Grid>
                </>
              )}

              {/* Terms */}
              <Grid size={{ xs: 12 }}>
                <Typography variant="subtitle1" fontWeight={500}>
                  <strong>Terms & Conditions</strong>
                </Typography>
                <Paper
                  sx={{ bgcolor: "#f6f9fe", p: 3, borderRadius: 2, mt: 2 }}
                >
                  <ul style={{ paddingLeft: 20, margin: 0 }}>
                    {termsConditions.map((term, index) => (
                      <li key={index} style={{ marginBottom: 12 }}>
                        <Typography variant="body1" color="#162F6A">
                          {term.text}
                        </Typography>
                      </li>
                    ))}
                  </ul>
                </Paper>
              </Grid>
              {/* Actions */}
              <Grid
                size={{ xs: 12 }}
                display="flex"
                justifyContent="flex-end"
                gap={2}
              >
                <Button
                  variant="outlined"
                  sx={{
                    ...buttonStyle,
                    color: "#8e8e8e",
                    borderColor: "#8e8e8e",
                    textTransform: "none",
                  }}
                  onClick={() => {
                    formik.resetForm(), router.back();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  variant="contained"
                  disabled={
                    !formik.isValid ||
                    !formik.dirty ||
                    !otpEmailVeryfied ||
                    !otpMobileVeryfied ||
                    finalSubmitDisable
                  }
                  sx={{
                    ...buttonStyle,
                    bgcolor: "#162f6a",
                    textTransform: "none",
                  }}
                  onClick={formik.handleSubmit}
                >
                  Submit
                </Button>
              </Grid>
            </Grid>
          )}
          <Dialog open={openPopup} onClose={() => setOpenPopup(false)}>
            <DialogTitle>Notice</DialogTitle>
            <DialogContent>
              If the institute name contains an address, please remove the
              address.
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setOpenPopup(false)} autoFocus>
                OK
              </Button>
            </DialogActions>
          </Dialog>

          {/* Confirmation Dialog */}
          <Dialog open={showDialog} onClose={handleCancel}>
            <DialogTitle>Confirm Action</DialogTitle>
            <DialogContent>
              <Typography>
                Your account creation will be cancelled. Are you sure?
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleCancel}>Cancel</Button>
              <Button onClick={handleConfirm} color="error" variant="contained">
                OK
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      ) : (
        <RegistrationStepper
          setAcknowledgement={setAcknowledgement}
          respondedData={respondedData}
        />
      )}
    </LayoutRegistration>
  );
}
