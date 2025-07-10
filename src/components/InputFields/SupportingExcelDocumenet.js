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
import ClearIcon from "@mui/icons-material/Clear";
import { getIn, useFormikContext } from "formik";
import {
  PreviewFilePdf,
  uploadExcelFile,
  uploadFile,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";
import FileDownloadOutlinedIcon from "@mui/icons-material/FileDownloadOutlined";
import * as XLSX from "xlsx";

const DEFAULT_ACCEPT = ".xls,.xlsx";
const EXCEL_MIME_TYPES = [
  "application/vnd.ms-excel", // .xls
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
];

function SupportingExcelDocument(props) {
  const {
    QuestionId,
    namePurpose,
    namepreviewUrl,
    nameFile,
    acceptedFileTypes = DEFAULT_ACCEPT,
  } = props;

  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");
  const [fileObj, setFileObj] = useState(null);
  const [needsUpload, setNeedsUpload] = useState(false);
  const [uploaded, setUploaded] = useState(false);
  const [message, setMessage] = useState("");

  const { setFieldValue, values, errors, touched } = useFormikContext();

  const handleViewFile = async (e) => {
    e.preventDefault();
    try {
      const mediaIdStr = String(getIn(values, nameFile));
      if (!mediaIdStr) {
        alert("Invalid file reference.");
        return;
      }

      // 1) fetch the file blob
      const result = await PreviewFilePdf(mediaIdStr);
      if (!(result instanceof Blob)) {
        alert("File not available for download.");
        return;
      }

      // 2) ensure correct MIME (optional, but recommended)
      const blob = result.type
        ? result
        : new Blob([result], { type: "application/vnd.ms-excel" });

      // 3) create a blob URL
      const blobUrl = URL.createObjectURL(blob);

      // 4) create a temporary link with the download attribute
      const link = document.createElement("a");
      link.href = blobUrl;

      // You can derive a filename however you like; here’s a simple fallback:
      const defaultName = `${getIn(values, namePurpose)}`;
      link.download = defaultName;

      // 5) append, click to trigger download, then clean up
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      // 6) free memory
      URL.revokeObjectURL(blobUrl);
    } catch (err) {
      console.error("Error downloading file:", err);
      alert("Failed to download file.");
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0] || null;

    if (!file) return;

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

    if (!EXCEL_MIME_TYPES.includes(file.type)) {
      alert("Only Excel files (.xls, .xlsx) are allowed.");
      return;
    }

    setFileObj(file);
    setFileName(file.name);
    setNeedsUpload(true);
    setMessage("Please click the upload icon to finalize your upload.");
    // clear any previous upload values so Formik notices
    setFieldValue(nameFile, "");
    setFieldValue(namepreviewUrl, "");
    setFieldValue(namePurpose, "");
  };

  const handleUploadClick = async (e) => {
    e.stopPropagation();
    if (!fileObj) {
      setMessage("Please select a file first.");
      return;
    }

    const formData = new FormData();
    formData.append("file", fileObj);
    formData.append("mediaPurpose", `supporting document ${QuestionId}`);

    try {
      const res = await uploadExcelFile(formData);
      setMessage("File uploaded successfully.");
      setFieldValue(nameFile, res.data.mediaId);
      setFieldValue(namepreviewUrl, res.data.previewUrl);
      setFieldValue(namePurpose, fileObj.name);
      setUploaded(true);
      setNeedsUpload(false);
    } catch (err) {
      console.error(err);
      setMessage("Upload failed. Please try again.");
    }
  };

  const handleClear = () => {
    setFileObj(null);
    setFileName("");
    setUploaded(false);
    setNeedsUpload(false);
    setFieldValue(nameFile, "");
    setFieldValue(namepreviewUrl, "");
    setFieldValue(namePurpose, "");
  };

  const openFileDialog = () => {
    if (fileInputRef.current) fileInputRef.current.click();
  };

  return (
    <Box display="flex" flexDirection="column" gap={1}>
      {getIn(values, namepreviewUrl) ? (
        <Box display="flex" gap={2}>
          <Box display="flex" gap={2}>
            <Button
              variant="outlined"
              startIcon={<FileDownloadOutlinedIcon />}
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
            disabled={uploaded}
            label="Select Excel File"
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
                    disabled={!needsUpload || uploaded}
                  >
                    <CloudUploadIcon
                      sx={{
                        color: "#162F6A",
                      }}
                    />
                  </IconButton>
                </InputAdornment>
              ),
            }}
            sx={{
              cursor: "pointer",
              "& .MuiOutlinedInput-root": { borderRadius: 2 },
            }}
          />
          {message && (
            <Typography variant="body2" color="error">
              {message}
            </Typography>
          )}
        </>
      )}
    </Box>
  );
}

export default SupportingExcelDocument;
