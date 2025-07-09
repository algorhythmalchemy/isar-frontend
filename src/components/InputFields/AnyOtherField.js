import React, { useRef, useState } from "react";
import { useFormikContext } from "formik";
import {
  FormGroup,
  FormControlLabel,
  Checkbox,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Typography,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { uploadFile } from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

function AnyOtherField({
  optionFieldName, // e.g. "form5OtherStrategyOptions"
  detailFieldName, // e.g. "form5OtherStrategyDetails"
  fileFieldName, // e.g. "form5OtherStrategyFile"
  options, // e.g. ["Any other"]
}) {
  const { values, setFieldValue } = useFormikContext();
  const selected = values[optionFieldName] || [];

  // true if “Any other” is checked
  const isOtherSelected = selected.length > 0;

  // file input ref
  const fileInputRef = useRef();

  // local state for selected file and message
  const [fileObj, setFileObj] = useState(null);
  const [message, setMessage] = useState(true); // generic message
  const [fileUpload, setFileUpload] = useState(false);

  const handleToggle = (opt) => {
    let updated = [...selected];
    if (updated.includes(opt)) {
      updated = updated.filter((o) => o !== opt);
      if (opt === "Any other") {
        setFieldValue(detailFieldName, "");
        setFieldValue(fileFieldName, null);
        setFileObj(null);
        setMessage("");
      }
    } else {
      updated.push(opt);
    }
    setFieldValue(optionFieldName, updated);
  };

  // open file picker
  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  // when user selects file: store locally, show instruction
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type !== "application/pdf") {
        alert("Only PDF files are allowed.");
        return;
      }
      setFileObj(file);
      setMessage(false);
      // Optionally store interim file in Formik
      setFieldValue(fileFieldName, file);
    }
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation(); // prevent TextField click handler
    if (!fileObj) {
      alert("Please select a PDF first.");
      return;
    }

    const formData = new FormData();

    formData.append("file", fileObj);
    formData.append("mediaPurpose", `supporting document${values.questionId}`);

    try {
      const res = await uploadFile(formData);
      console.log(res?.data?.mediaId);
      setMessage(true);
      setFieldValue(fileFieldName, res?.data?.mediaId);
      setFileUpload(true);
    } catch (error) {
      console.error(error);
      setMessage(true);
    }
  };

  return (
    <FormGroup>
      {options.map((opt) => (
        <FormControlLabel
          key={opt}
          control={
            <Checkbox
              checked={selected.includes(opt)}
              onChange={() => handleToggle(opt)}
            />
          }
          label={opt}
          sx={{ mb: 1 }}
        />
      ))}

      {isOtherSelected && (
        <Box sx={{ pl: 3, mt: 1 }}>
          <TextField
            fullWidth
            name={detailFieldName}
            value={values[detailFieldName] || ""}
            onChange={(e) => setFieldValue(detailFieldName, e.target.value)}
            label="Describe your other strategy"
            sx={{
              "& .MuiOutlinedInput-root": {
                borderRadius: "10px",
              },
              marginBottom: "10px",
            }}
          />

          <input
            type="file"
            accept=".pdf,.doc,.docx,.jpg,.png"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleFileChange}
          />

          <TextField
            disabled={fileUpload}
            fullWidth
            readOnly
            label="Upload document for Other"
            value={fileObj?.name || values[fileFieldName]?.name || ""}
            onClick={openFileDialog}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    disabled={fileUpload}
                    onClick={handleUploadClick}
                    color="primary"
                  >
                    <CloudUploadIcon />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              cursor: "pointer",
              "& .MuiOutlinedInput-root": { borderRadius: "10px" },
            }}
          />

          {!message && (
            <Typography variant="body2" color="error">
              Please click the upload icon to finalize your upload.
            </Typography>
          )}
        </Box>
      )}
    </FormGroup>
  );
}

export default AnyOtherField;
