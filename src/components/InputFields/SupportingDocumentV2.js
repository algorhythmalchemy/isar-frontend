import React, { useRef, useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  InputAdornment,
  Typography,
  Button,
  CircularProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import { getIn, useFormikContext } from "formik";
import {
  PreviewFilePdf,
  uploadFile,
  uploadExcelFile,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices"; // Ensure this path is correct
import { useTranslation } from "react-i18next";

// Allowed MIME types
const PDF_MIME = "application/pdf";
const EXCEL_MIMES = [
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];
const MAX_FILE_SIZE_MB = 5;

const SupportingDocumentV2 = ({
  disabled = false,
  QuestionId,
  namePurpose,
  namepreviewUrl,
  nameFile,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef(null);
  const { setFieldValue, values, errors, touched } = useFormikContext();

  const [fileName, setFileName] = useState("");
  const [fileObj, setFileObj] = useState(null);
  const [fileType, setFileType] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [message, setMessage] = useState("");

  const handleFileChange = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Reset previous state and errors
    clearSelection(false);
    setMessage("");

    // Validate file size
    const MAX_SIZE_BYTES = MAX_FILE_SIZE_MB * 1024 * 1024;
    if (file.size > MAX_SIZE_BYTES) {
      setMessage(
        t("File is too large. Max size is {{size}} MB.", {
          size: MAX_FILE_SIZE_MB,
        })
      );
      return;
    }

    // Validate file type
    const isValidPdf =
      acceptedFileTypes.includes(".pdf") && file.type === PDF_MIME;
    const isValidExcel =
      (acceptedFileTypes.includes(".xls") ||
        acceptedFileTypes.includes(".xlsx")) &&
      EXCEL_MIMES.includes(file.type);

    if (!isValidPdf && !isValidExcel) {
      setMessage(
        t("Invalid file type. Please upload: {{types}}", {
          types: acceptedFileTypes,
        })
      );
      return;
    }

    setFileObj(file);
    setFileName(file.name);
    setFileType(file.type === PDF_MIME ? "pdf" : "excel");
    setMessage(
      t("File '{{fileName}}' is ready. Click the cloud icon to upload.", {
        fileName: file.name,
      })
    );
  };

  const handleUploadClick = async () => {
    if (!fileObj) {
      setMessage(t("Please select a file first."));
      return;
    }

    setIsUploading(true);
    setMessage(t("Uploading..."));

    const formData = new FormData();
    formData.append("file", fileObj);
    formData.append("mediaPurpose", `supporting_document_q_${QuestionId}`);

    try {
      const apiCall = fileType === "pdf" ? uploadFile : uploadExcelFile;
      const response = await apiCall(formData);

      if (response && response.data) {
        setFieldValue(nameFile, response.data.mediaId);
        setFieldValue(namepreviewUrl, response.data.previewUrl);
        setFieldValue(namePurpose, fileObj.name); // You can use response data if API provides a name
        setMessage(t("Upload successful!"));
        setFileObj(null); // Clear the file object after successful upload
      } else {
        throw new Error("Invalid response from server.");
      }
    } catch (error) {
      console.error("Upload failed:", error);
      setMessage(t("Upload failed. Please try again."));
      // Clear the Formik fields on failure to prevent submitting bad data
      setFieldValue(nameFile, "");
      setFieldValue(namepreviewUrl, "");
      setFieldValue(namePurpose, "");
    } finally {
      setIsUploading(false);
    }
  };

  const handleViewFile = async () => {
    try {
      const mediaId = getIn(values, nameFile);
      if (!mediaId) {
        alert(t("No file reference found to preview."));
        return;
      }
      const result = await PreviewFilePdf(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank");
      } else {
        alert(t("File not available for preview."));
      }
    } catch (err) {
      console.error("Preview failed:", err);
      alert(t("Failed to preview file."));
    }
  };

  const clearSelection = (resetFormikFields = true) => {
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setFileObj(null);
    setFileName("");
    setFileType("");
    setMessage("");
    if (resetFormikFields) {
      setFieldValue(nameFile, "");
      setFieldValue(namepreviewUrl, "");
      setFieldValue(namePurpose, "");
    }
  };

  const hasUploadedFile = getIn(values, namepreviewUrl);
  const purposeValue = getIn(values, namePurpose);

  if (hasUploadedFile) {
    return (
      <Box display="flex" alignItems="center" gap={1} width="100%">
        <Typography variant="body2" sx={{ flexGrow: 1, fontStyle: "italic" }}>
          {purposeValue || t("File Uploaded")}
        </Typography>
        <Button
          size="small"
          variant="outlined"
          startIcon={<VisibilityIcon />}
          onClick={handleViewFile}
        >
          {t("View")}
        </Button>
        <Button
          size="small"
          disabled={disabled}
          color="error"
          startIcon={<ClearIcon />}
          onClick={() => clearSelection(true)}
        >
          {t("Remove")}
        </Button>
      </Box>
    );
  }

  return (
    <Box display="flex" flexDirection="column" gap={1} width="100%">
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: "none" }}
        accept={acceptedFileTypes}
        onChange={handleFileChange}
      />
      <TextField
        disabled={isUploading || disabled}
        label={t("Select File")}
        variant="outlined"
        fullWidth
        value={fileName}
        onClick={() => fileInputRef.current?.click()}
        // Display Formik error if there's one
        error={Boolean(getIn(touched, nameFile) && getIn(errors, nameFile))}
        helperText={getIn(touched, nameFile) && getIn(errors, nameFile)}
        InputProps={{
          readOnly: true,
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                onClick={handleUploadClick}
                color="primary"
                disabled={!fileObj || isUploading}
              >
                {isUploading ? (
                  <CircularProgress size={24} />
                ) : (
                  <CloudUploadIcon />
                )}
              </IconButton>
            </InputAdornment>
          ),
        }}
        sx={{ cursor: "pointer" }}
      />
      {message && (
        <Typography
          variant="caption"
          color={
            message.includes("failed") ||
            message.includes("Invalid") ||
            message.includes("large")
              ? "error"
              : "text.secondary"
          }
        >
          {message}
        </Typography>
      )}
    </Box>
  );
};

export default SupportingDocumentV2;
