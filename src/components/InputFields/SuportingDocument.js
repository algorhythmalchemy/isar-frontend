import React, { useRef, useState } from "react";
import {
  Box,
  TextField,
  IconButton,
  InputAdornment,
  Typography,
  Button,
  LinearProgress,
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
} from "@/container/IsarPages/ISARAPIServices";
import { useTranslation } from "react-i18next";

// Allowed MIME types
const PDF_MIME = "application/pdf";
const EXCEL_MIMES = [
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
];

const SupportingDocument = ({
  disabled = false,
  QuestionId,
  namePurpose,
  namepreviewUrl,
  nameFile,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) => {
  const fileInputRef = useRef(null);
  const { t } = useTranslation();
  const [fileName, setFileName] = useState("");
  const [fileObj, setFileObj] = useState(null);
  const [fileType, setFileType] = useState("");
  const [message, setMessage] = useState(
    `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`
  );
  // messageType: "info" | "success" | "error"
  const [messageType, setMessageType] = useState("info");
  const [isUploading, setIsUploading] = useState(false);

  const { setFieldValue, values, errors, touched } = useFormikContext();

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const MAX_SIZE = 5 * 1024 * 1024; // 5 MB
    if (file.size > MAX_SIZE) {
      setMessage(t("Please upload a file below 5 MB."));
      setMessageType("error");
      clearSelection();
      return;
    }

    if (file.type !== PDF_MIME && !EXCEL_MIMES.includes(file.type)) {
      setMessage(
        t(`Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`)
      );
      setMessageType("error");
      return;
    }

    setFileObj(file);
    setFileName(file.name);
    setFileType(file.type === PDF_MIME ? "pdf" : "excel");
    setMessage(t("Click upload icon to finalize upload."));
    setMessageType("info");
    // Clear previous values
    setFieldValue(nameFile, "");
    setFieldValue(namepreviewUrl, "");
    setFieldValue(namePurpose, "");
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation();
    if (!fileObj) {
      setMessage(t("Please select a file first."));
      setMessageType("error");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileObj);
    formData.append("mediaPurpose", `supporting document ${QuestionId}`);

    setIsUploading(true);
    setMessage(t("Uploading..."));
    setMessageType("info");

    try {
      let res;
      if (fileType === "pdf") {
        res = await uploadFile(formData);
      } else {
        res = await uploadExcelFile(formData);
      }
      setMessage(t("File uploaded successfully."));
      setMessageType("success");
      setFieldValue(nameFile, res.data.mediaId);
      setFieldValue(namepreviewUrl, res.data.previewUrl);
      setFieldValue(namePurpose, fileObj.name);
      // keep fileName if you want, or clear fileObj to reset selection
      setFileObj(null);
      // optionally keep fileName or clear it:
      // setFileName("");
    } catch (error) {
      console.error(error);
      setMessage(t("Upload failed. Please try again."));
      setMessageType("error");
    } finally {
      setIsUploading(false);
    }
  };

  const handleViewFile = async (e) => {
    e.preventDefault();
    try {
      const mediaIdStr = String(getIn(values, nameFile));
      if (!mediaIdStr) {
        alert(t("Invalid file reference."));
        return;
      }
      const result = await PreviewFilePdf(mediaIdStr);
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank");
      } else {
        alert(t("File not available for preview."));
      }
    } catch (err) {
      console.error(err);
      alert(t("Failed to preview file."));
    }
  };

  const clearSelection = () => {
    setFileObj(null);
    setFileName("");
    setFileType("");
    setMessage(
      t(`Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`)
    );
    setMessageType("info");
    setFieldValue(nameFile, "");
    setFieldValue(namepreviewUrl, "");
    setFieldValue(namePurpose, "");
  };

  const openFileDialog = () => {
    if (!isUploading) fileInputRef.current?.click();
  };

  const hasPreview = Boolean(getIn(values, namepreviewUrl));

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      {/* show a thin progress bar on top when uploading */}
      {/* {isUploading && <LinearProgress />} */}

      {hasPreview ? (
        <Box display="flex" gap={2}>
          <Button
            variant="outlined"
            startIcon={<VisibilityIcon />}
            onClick={handleViewFile}
            disabled={isUploading}
          >
            {t("View_File")}
          </Button>
          <Button
            disabled={disabled || isUploading}
            variant="text"
            startIcon={<ClearIcon />}
            onClick={clearSelection}
          >
            {t("Remove")}
          </Button>
        </Box>
      ) : (
        <>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: "none" }}
            accept={acceptedFileTypes}
            onChange={handleFileChange}
          />
          <TextField
            disabled={disabled || isUploading}
            name={nameFile}
            label={t("Select File")}
            variant="outlined"
            fullWidth
            value={fileName}
            onClick={openFileDialog}
            error={Boolean(getIn(touched, nameFile) && getIn(errors, nameFile))}
            helperText={getIn(touched, nameFile) && getIn(errors, nameFile)}
            InputProps={{
              readOnly: true,
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    onClick={handleUploadClick}
                    color="primary"
                    disabled={isUploading || disabled || !fileObj}
                    aria-label="upload-file"
                  >
                    {isUploading ? (
                      <CircularProgress size={20} />
                    ) : (
                      <CloudUploadIcon />
                    )}
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              cursor: isUploading ? "default" : "pointer",
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
          />
          {message && (
            <Typography
              variant="body2"
              sx={{
                // map messageType to color
                color: messageType === "error" ? "error" : "#162F6A",
              }}
            >
              {message}
            </Typography>
          )}
        </>
      )}
    </Box>
  );
};

export default SupportingDocument;
