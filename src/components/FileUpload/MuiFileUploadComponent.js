import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Divider,
  CircularProgress,
  Button,
  Grid,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ClearIcon from "@mui/icons-material/Clear";
import { useTheme } from "@mui/material/styles";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import { deleteUploadeFile, PreviewFile } from "@/lib/axiosApiServices";
import { useSnackbarContext } from "@/context/SnackBarContext";
import useNotifier from "../NotifierProvider/useNotifier";
import { useSelector } from "react-redux";
import axios from "axios";
import HelpTooltip from "@/container/IrbaRegistrationModel/HelpToolTip";
import NaaCLoader from "../NaaCLoader";
import { useTranslation } from "react-i18next";

const MuiFileUploadComponent = ({
  id = "mui-file-upload",
  placeholder = "Choose file for upload",
  name,
  acceptedFileTypes = ".pdf",
  maxFileSizeMB = 2,
  onFileSelect,
  onUpload,
  initialFileName = "",
  disabled = false,
  fullWidth = false,
  fError,
  onBlur,
  value,
  onClear,
  mediaId,
  formik,
  scrollRef,
}) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const fileInputRef = useRef(null);
  const containerRef = useRef(null);
  const { notify } = useNotifier();
  const [fileNameDisplay, setFileNameDisplay] = useState(placeholder);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [uploadStatus, setUploadStatus] = useState({
    success: false,
    message: "",
  });
  const { showSnackbar } = useSnackbarContext();
  const isAishe = useSelector((state) => state.unibasic.isAishe);
  const [isPreviewing, setIsPreviewing] = useState(false);
  useEffect(() => {
    if (fError) setError(fError);
  }, [fError]);

  useEffect(() => {
    if (value && typeof value === "object" && value.name) {
      setFileNameDisplay(value.name);
    } else if (initialFileName) {
      setFileNameDisplay(initialFileName);
    } else {
      setFileNameDisplay(placeholder);
    }
  }, [value, initialFileName, placeholder]);

  const validateFile = (file) => {
    if (!file) return "No file selected.";
    const maxSizeBytes = maxFileSizeMB * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return `File is too large. Max size:${maxFileSizeMB}MB.`;
    }

    const allowedTypes = acceptedFileTypes
      .split(",")
      .map((t) => t.trim().toLowerCase());
    const fileExt = `.${file.name.split(".").pop().toLowerCase()}`;
    const isValidType = allowedTypes.some((type) =>
      type.startsWith(".")
        ? fileExt === type
        : type.endsWith("/*")
        ? file.type.startsWith(type.slice(0, -2))
        : file.type === type
    );

    if (!isValidType) {
      return `Invalid file type. Allowed: ${acceptedFileTypes}`;
    }

    return null;
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    setError("");
    setUploadStatus({ success: false, message: "" });

    if (!file) {
      onFileSelect?.(null, null, name);
      return;
    }

    const validationError = validateFile(file);
    if (validationError) {
      setError(validationError);
      fileInputRef.current.value = "";
      onFileSelect?.(null, validationError, name);
      return;
    }

    onFileSelect?.(file, null, name);
    setFileNameDisplay(file.name);
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation();
    if (!value || !onUpload || disabled || uploading) return;
    if (value.size === 0) {
      showSnackbar(
        "Cannot upload an empty file. Please select a valid PDF.",
        "error"
      );
      setError(
        "Cannot upload an empty file. Please select a valid PDF.",
        "error"
      );
      return;
    }
    setUploading(true);
    setError("");
    setUploadStatus({ success: false, message: "" });

    try {
      const result = await onUpload(value);
      if (result?.error) {
        setUploadStatus({ success: false, message: result.error });
      } else {
        setUploadStatus({
          success: true,
          message: result?.message,
        });
      }
    } catch (err) {
      setUploadStatus({
        success: false,
        message: err.message || "Upload failed.",
      });
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          showSnackbar(
            "Network Error: Please check your internet connection.",
            "error"
          );
        } else {
          console.error("Server Error:", err.response.data);
          showSnackbar(
            err.response.data?.message ||
              "An unexpected server error occurred.",
            "error"
          );
        }
      } else {
        console.error("Unknown Error:", err);
        showSnackbar("An unexpected error occurred.", "error");
      }
    } finally {
      setUploading(false);
    }
  };

  const handleClearFile = (e) => {
    e.stopPropagation();
    setFileNameDisplay(placeholder);
    setError("");
    setUploadStatus({ success: false, message: "" });
    onClear();
    if (fileInputRef.current) {
      // Clear file input element completely
      const input = fileInputRef.current;
      input.type = "text";
      input.type = "file";
    }
    // Inform parent (Formik) to clear
    onFileSelect?.(null, null, name);
  };

  const isPlaceholder =
    fileNameDisplay === placeholder && !value && !initialFileName;
  const handlePreview = async (e) => {
    e.preventDefault();
    setIsPreviewing(true);
    try {
      const mediaIdStr = String(mediaId);
      if (!mediaIdStr) {
        alert("Invalid file reference.");
        return;
      }
      const result = await PreviewFile(mediaIdStr);
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        alert("File not available for preview.");
      }
    } catch (err) {
      console.error("Error previewing file:", err);
      alert("Failed to preview file.");
    } finally {
      setIsPreviewing(false); // Re-enable button
    }
  };

  const handleDeleteFile = async (e) => {
    try {
      const res = await deleteUploadeFile(mediaId); // Assuming deleteUploadeFile is defined
      notify({
        message: res?.message || "File deleted successfully",
        variant: "success",
        anchorOrigin: {
          vertical: "top",
          horizontal: "center",
        },
      });
      await formik.setFieldValue(`${name}Id`, "");
      await formik.setFieldValue(`${name}FileId`, ""); // Clear mediaId
      await formik.setFieldValue(name, null); // Clear the file value
      setFileNameDisplay(""); // Clear the display name
      setUploadStatus({ success: "", message: "" });
      formik.setFieldValue(`${name}FileUrl`, null);
      if (fileInputRef.current) {
        // Clear file input element completely
        const input = fileInputRef.current;
        input.type = "text";
        input.type = "file";
      }
    } catch (err) {
      await formik.setFieldValue(`${name}Id`, "");
      await formik.setFieldValue(`${name}FileId`, ""); // Clear mediaId
      notify({
        message: ` ${
          err.response.data?.message ||
          err?.message ||
          "An unexpected server error occurred."
        }`,
        variant: "error",
        anchorOrigin: {
          vertical: "bottom",
          horizontal: "center",
        },
      });
    }
  };

  return (
    <Box
      ref={scrollRef || containerRef}
      sx={{ width: fullWidth ? "100%" : "auto", maxWidth: 600, mb: 2 }}
      data-name={`${name}FileId`}
    >
      <Box
        display={"flex"}
        justifyContent={"space-between"}
        alignItems="center"
        gap={1}
        mt={1}
      >
        {isPreviewing && <NaaCLoader />}
        {mediaId ? (
          <Grid container spacing={1} alignItems="center">
            {mediaId && (
              <Button
                sx={{ width: "250px", padding: "6px 12px" }}
                variant="outlined"
                endIcon={<OpenInNewIcon />}
                onClick={handlePreview}
                disabled={isPreviewing}
                size="medium"
              >
                {isPreviewing ? "Loading..." : t("View_File")}
              </Button>
            )}
            {mediaId && !disabled && (
              <IconButton
                size="small"
                title="Delete Uploaded File"
                onClick={handleDeleteFile}
                disabled={disabled}
              >
                <DeleteOutlinedIcon color="error" />
              </IconButton>
            )}
          </Grid>
        ) : (
          <Box
            onClick={() =>
              !disabled && !uploading && fileInputRef.current?.click()
            }
            tabIndex={disabled || uploading ? -1 : 0}
            role="button"
            aria-disabled={disabled || uploading}
            sx={{
              height: "45px",
              display: "flex",
              width: fullWidth,
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: { xs: "wrap", sm: "nowrap" },
              border: 1,
              borderColor: error
                ? theme.palette.error.main
                : theme.palette.grey[400],
              borderRadius: 2,
              p: { xs: 1, sm: "6px 12px" },
              bgcolor: disabled
                ? theme.palette.action.disabledBackground
                : theme.palette.background.paper,
              cursor: disabled || uploading ? "not-allowed" : "pointer",
              "&:hover": {
                borderColor:
                  !disabled && !error ? theme.palette.primary.main : undefined,
              },
              transition: theme.transitions.create(["border-color"]),
            }}
          >
            <Typography
              variant="body2"
              noWrap
              sx={{
                flexGrow: 1,
                color: isPlaceholder
                  ? theme.palette.text.secondary
                  : theme.palette.text.primary,
                mr: 1,
                minWidth: 0,
              }}
            >
              {uploading && value?.name
                ? `Uploading ${value.name}...`
                : fileNameDisplay}
            </Typography>

            <input
              id={id}
              name={name}
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              onBlur={onBlur}
              accept={acceptedFileTypes}
              style={{ display: "none" }}
              disabled={disabled || uploading}
            />

            <Box sx={{ display: "flex", alignItems: "center" }}>
              {/* {value && !uploading && (
              <IconButton
                size="small"
                onClick={handleClearFile}
                aria-label="Clear selected file"
                disabled={disabled}
                sx={{ mr: 0.5 }}
              >
                <ClearIcon fontSize="small" />
              </IconButton>
            )} */}

              <Divider
                orientation="vertical"
                flexItem
                sx={{
                  my: 1,
                  mx: 0.3,
                  height: "24px",
                  display: { xs: "none", sm: "block" },
                }}
              />

              <IconButton
                onClick={handleUploadClick}
                disabled={uploading || !value}
                aria-label="Upload file"
                color="primary"
                sx={{ p: "8px" }}
                title="Upload File "
              >
                {uploading ? (
                  <CircularProgress size={24} color="inherit" />
                ) : (
                  <CloudUploadIcon />
                )}
              </IconButton>
            </Box>
          </Box>
        )}
        {/* <HelpTooltip title="Files more than 1 MB can not be uploaded " /> */}
      </Box>
      {error && (
        <Typography color="error" variant="caption" sx={{ mt: 0.5, pl: 1 }}>
          {error}
        </Typography>
      )}

      {uploadStatus.message && (
        <Typography
          color={uploadStatus.success ? "success.main" : "error.main"}
          variant="caption"
          sx={{ mt: 0.5, pl: 1 }}
        >
          {uploadStatus.message}
        </Typography>
      )}

      {!value && !mediaId && !uploading && (
        <Typography
          variant="body2"
          sx={{ mt: 0.5, pl: 1, fontWeight: "10", color: "#D52A5A" }}
        >
          {`Only PDF files are allowed, and the maximum file size is ${maxFileSizeMB}MB.`}
        </Typography>
      )}
    </Box>
  );
};

export default MuiFileUploadComponent;
