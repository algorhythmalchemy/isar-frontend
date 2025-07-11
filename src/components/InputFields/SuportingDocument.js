import React, { useRef, useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  InputAdornment,
  Typography,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import { getIn, useFormikContext } from "formik";
import {
  PreviewFilePdf,
  uploadFile,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

const SupportingDocument = ({
  QuestionId,
  namePurpose,
  namepreviewUrl,
  nameFile,
}) => {
  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [fileObj, setFileObj] = useState(null);
  const [message, setMessage] = useState("");
  const { setFieldValue, values, errors, touched } = useFormikContext();
  const [fileUpload, setFileUpload] = useState(false);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const MAX_SIZE = 2 * 1024 * 1024; // 2 MB in bytes
      console.log(file.size > MAX_SIZE);

      // Check file size
      if (file.size > MAX_SIZE) {
        setMessage("Please upload a file below 2 MB.");

        setFileObj(null);
        setFileName("");

        setFieldValue(nameFile, "");
        return;
      }

      // All good—set state
      setFileObj(file);
      setFileName(file.name);
      setMessage("Please click the upload icon to finalize your upload.");
      setFieldValue(nameFile, file);
    }
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation(); // prevent TextField click handler
    if (!fileObj) {
      setMessage("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileObj);
    formData.append("mediaPurpose", `supporting document${QuestionId}`);

    try {
      const res = await uploadFile(formData);
      setMessage("File uploaded successfully.");
      setFieldValue(nameFile, res?.data?.mediaId);
      setFieldValue(namepreviewUrl, res?.data?.previewUrl);
      setFieldValue(namePurpose, fileObj?.name);
      setFileUpload(true);
    } catch (error) {
      console.error(error);
      setMessage("Upload failed. Please try again.");
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  const handleViewFile = async (e) => {
    e.preventDefault();
    try {
      const mediaIdStr = String(getIn(values, nameFile));
      if (!mediaIdStr) {
        alert("Invalid file reference.");
        return;
      }
      const result = await PreviewFilePdf(mediaIdStr);
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        alert("File not available for preview.");
      }
    } catch (err) {
      console.error("Error previewing file:", err);
      alert("Failed to preview file.");
    }
  };

  const handleClear = () => {
    setFileObj(null);
    setFileName("");
    setFileUpload(false);
    setMessage("");
    setFieldValue(nameFile, "");
    setFieldValue(namepreviewUrl, "");
    setFieldValue(namePurpose, "");
  };

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      {/* View and Clear Buttons */}
      {getIn(values, namepreviewUrl) ? (
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<VisibilityIcon />}
            onClick={handleViewFile}
          >
            View File
          </Button>
          <Button
            variant="text"
            startIcon={<ClearIcon />}
            onClick={handleClear}
          >
            Clear
          </Button>
        </Box>
      ) : (
        <>
          <Box display="flex" gap={2} alignItems="flex-start">
            <Box width="100%">
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: "none" }}
                accept="application/pdf"
                onChange={handleFileChange}
                disabled={fileUpload}
              />
              <TextField
                disabled={fileUpload}
                name={nameFile}
                label="Select File"
                variant="outlined"
                fullWidth
                value={fileName}
                onClick={openFileDialog}
                error={Boolean(
                  getIn(touched, nameFile) && getIn(errors, nameFile)
                )}
                helperText={getIn(touched, nameFile) && getIn(errors, nameFile)}
                InputProps={{
                  readOnly: true,
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleUploadClick}
                        color="primary"
                        disabled={fileUpload}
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
            </Box>
          </Box>

          {/* Message below inputs */}
          {message && (
            <Typography variant="body2" color="error">
              {message}
            </Typography>
          )}
        </>
      )}
    </Box>
  );
};

export default SupportingDocument;
