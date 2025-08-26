import React from "react";
import { getIn, useFormikContext } from "formik";
import Box from "@mui/material/Box";
import FormControl from "@mui/material/FormControl";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import Button from "@mui/material/Button";
import { UpadateIsarHeiResponse } from "@/lib/axiosApiServices";
import { useAuth } from "@/context/AuthContext";

function CommonClarificationField({
  SubmitForm,
  ClarificationMessage,
  FormName,
  FormValue,
  groupId,
  sectionId,
  questionId,
}) {
  const {
    setFieldValue,
    setFieldTouched,
    touched,
    errors,
    values,
    submitCount,
  } = useFormikContext();

  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const UpdateResponseData = async () => {
    try {
      // Wait for the SubmitForm to finish (should return a Promise)
      await SubmitForm();

      // Only call API if the related field has no validation error
      const fieldError = getIn(errors, FormName);
      if (fieldError) {
        // don't call API if there's an error for this field
        return;
      }
      const payload = {
        heiResponse: getIn(values, FormName),
      };

      const res = await UpadateIsarHeiResponse(
        InstId,
        groupId,
        sectionId,
        questionId,
        payload
      );
      // handle res if needed
    } catch (error) {
      console.error(error);
    }
  };

  // prefer Formik's value; fallback to the passed prop (if any)
  const value =
    typeof FormValue !== "undefined"
      ? FormValue
      : getIn(values, FormName) || "";

  // show error if field touched OR user already submitted the form
  const showError = Boolean(
    (getIn(touched, FormName) || submitCount > 0) && getIn(errors, FormName)
  );
  const errorMessage = showError ? getIn(errors, FormName) : "";

  return (
    <Box sx={{ mb: 2, mt: 2, display: "flex", flexDirection: "column" }}>
      <Alert
        severity="error"
        icon={<ErrorOutlineIcon fontSize="inherit" />}
        sx={{
          mb: 1,
          fontWeight: 500,
          borderRadius: 2,
          backgroundColor: "#fff8e1",
          color: "red",
        }}
      >
        Clarification Required: {ClarificationMessage}
      </Alert>

      <FormControl fullWidth>
        <TextField
          label="Clarification Message"
          variant="outlined"
          multiline
          rows={3}
          name={FormName}
          value={value}
          onChange={(e) => setFieldValue(FormName, e.target.value)}
          onBlur={() => setFieldTouched(FormName, true)}
          error={showError}
          helperText={errorMessage}
          sx={{
            "& .MuiOutlinedInput-root": {
              borderRadius: 2,
              backgroundColor: "white",
              "& fieldset": { borderColor: "#ff6b6b" },
              "&:hover fieldset": { borderColor: "#ff4d4f" },
              "&.Mui-focused fieldset": {
                borderColor: "#d9363e",
                boxShadow: "0 0 4px rgba(217, 54, 62, 0.3)",
              },
            },
          }}
        />
      </FormControl>

      <Button
        variant="contained"
        onClick={UpdateResponseData}
        disabled={
          getIn(values, FormName) === "" || getIn(values, FormName) === null
        }
        sx={{ mt: "20px", alignSelf: "flex-end" }}
      >
        Update Response
      </Button>
    </Box>
  );
}

export default CommonClarificationField;
