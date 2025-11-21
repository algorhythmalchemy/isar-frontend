import React, { useEffect, useRef, useState } from "react";
import { useFormikContext } from "formik";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import {
  uploadFile,
  uploadExcelFile,
  PreviewFilePdf,
} from "@/container/IsarPages/ISARAPIServices";
import { useTranslation } from "react-i18next";

export default function FacilitiesTable({
  name,
  QuestionId,
  FACILITIES,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) {
  const { t } = useTranslation();

  const { values, setFieldValue, errors, touched } = useFormikContext();
  const fileInputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({});
  const [fileTypes, setFileTypes] = useState({});
  const [messages, setMessages] = useState({});

  useEffect(() => {
    FACILITIES.map((fac, idx) => {
      setMessages((m) => ({
        ...m,
        [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
      }));
    });
  }, [FACILITIES]);

  // Ensure we always have an array in formik
  const existing = Array.isArray(values[name]) ? values[name] : [];

  // Build rows for display
  const facilitiesArr = FACILITIES.map((fac, idx) => {
    const row = existing[idx] || {};
    const support = row.supportingDocuments || {
      purpose: fac.label,
      questionId: QuestionId,
      fileId: null,
      fileName: "",
      previewUrl: null,
      optionId: fac.id,
    };
    return {
      number: row.number,
      details: row.details || "",
      fileName: support.fileName || "",
      supportingDocuments: support,
    };
  });

  const handleChange = (idx, field) => (e) => {
    const arr = Array.isArray(values[name]) ? [...values[name]] : [];
    const item = { ...facilitiesArr[idx] };
    item[field] = e.target.value;
    arr[idx] = { ...item, supportingDocuments: item.supportingDocuments };
    setFieldValue(name, arr);
  };

  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // size validation (max 2MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessages((m) => ({ ...m, [idx]: "File should be less than 5 MB." }));
      return;
    }

    // Determine type
    const type =
      file.type === "application/pdf"
        ? "pdf"
        : [
            "application/vnd.ms-excel",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          ].includes(file.type)
        ? "excel"
        : null;
    if (!type) {
      setMessages((m) => ({
        ...m,
        [idx]: "Only PDF or Excel files are allowed.",
      }));
      return;
    }

    setFileObjs((f) => ({ ...f, [idx]: file }));
    setFileTypes((f) => ({ ...f, [idx]: type }));
    setMessages((m) => ({
      ...m,
      [idx]: "Click upload icon to finalize upload.",
    }));

    // interim Formik update for filename
    const arr = Array.isArray(values[name]) ? [...values[name]] : [];
    const item = { ...facilitiesArr[idx] };
    item.fileName = file.name;
    item.supportingDocuments = {
      ...item.supportingDocuments,
      fileName: file.name,
    };
    arr[idx] = item;
    setFieldValue(name, arr);
  };

  const handleUploadClick = (idx) => async (e) => {
    e.stopPropagation();
    const file = fileObjs[idx];
    if (!file) {
      setMessages((m) => ({ ...m, [idx]: "Select a file first." }));
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", `supporting document${QuestionId}-${idx}`);

    try {
      let res;
      if (fileTypes[idx] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "Uploaded successfully." }));

      const arr = Array.isArray(values[name]) ? [...values[name]] : [];
      const item = { ...facilitiesArr[idx] };
      item.supportingDocuments = {
        ...item.supportingDocuments,
        fileId: mediaId,
        previewUrl,
        fileName: file.name,
      };
      arr[idx] = item;
      setFieldValue(name, arr);
    } catch (err) {
      console.error(err);
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Try again." }));
    }
  };

  const handleViewFile = (idx) => async () => {
    const mediaId = facilitiesArr[idx].supportingDocuments.fileId;
    if (!mediaId) {
      alert("Invalid file reference.");
      return;
    }
    try {
      const result = await PreviewFilePdf(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else {
        alert("File not available.");
      }
    } catch (err) {
      console.error(err);
      alert("Preview failed.");
    }
  };

  const handleClear = (idx) => {
    setFileObjs((f) => ({ ...f, [idx]: null }));
    setFileTypes((f) => ({ ...f, [idx]: null }));
    const arr = Array.isArray(values[name]) ? [...values[name]] : [];
    const item = { ...facilitiesArr[idx] };
    item.fileName = "";
    item.supportingDocuments = {
      ...item.supportingDocuments,
      fileId: null,
      previewUrl: null,
      fileName: "",
    };
    arr[idx] = item;
    setFieldValue(name, arr);
    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{t("Sr. No")}</TableCell>
            <TableCell>{t("Facilities")}</TableCell>
            <TableCell>
              <Typography>
                {t("Number (Max. 2 digits)")}{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  {/* (Max. 2 digits) */}
                </Box>
              </Typography>
            </TableCell>
            <TableCell>
              <Typography>
                {t("Details (Max. 250 characters)")}{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  {/* (Max. 250 characters) */}
                </Box>
              </Typography>
            </TableCell>
            <TableCell>{t("Supporting Document")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {FACILITIES.map((fac, idx) => {
            const doc = facilitiesArr[idx].supportingDocuments;
            const hasPreview = Boolean(doc.previewUrl);

            return (
              <TableRow key={fac.id}>
                <TableCell>{String.fromCharCode(97 + idx)}</TableCell>
                <TableCell>{fac.label}</TableCell>
                <TableCell>
                  {fac.type === "radio" ? (
                    <RadioGroup
                      row
                      name={`${name}[${idx}].number`}
                      value={String(facilitiesArr[idx].number)}
                      onChange={handleChange(idx, "number")}
                    >
                      <FormControlLabel
                        disabled={disabled}
                        value="true"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        disabled={disabled}
                        value="false"
                        control={<Radio />}
                        label="No"
                      />
                    </RadioGroup>
                  ) : (
                    <TextField
                      disabled={disabled}
                      size="small"
                      fullWidth
                      required
                      type="number"
                      inputProps={{ maxLength: 2 }}
                      name={`${name}[${idx}].number`}
                      value={facilitiesArr[idx].number}
                      onChange={handleChange(idx, "number")}
                      error={Boolean(
                        touched[name]?.[idx]?.number &&
                          errors[name]?.[idx]?.number
                      )}
                      helperText={
                        touched[name]?.[idx]?.number &&
                        errors[name]?.[idx]?.number
                          ? errors[name][idx].number
                          : ""
                      }
                    />
                  )}
                </TableCell>
                <TableCell>
                  <TextField
                    disabled={disabled}
                    size="small"
                    required
                    fullWidth
                    multiline
                    rows={2}
                    inputProps={{ maxLength: 250 }}
                    placeholder={fac.detailsHint || ""}
                    name={`${name}[${idx}].details`}
                    value={facilitiesArr[idx].details}
                    onChange={handleChange(idx, "details")}
                    error={Boolean(
                      touched[name]?.[idx]?.details &&
                        errors[name]?.[idx]?.details
                    )}
                    helperText={
                      touched[name]?.[idx]?.details &&
                      errors[name]?.[idx]?.details
                        ? errors[name][idx].details
                        : ""
                    }
                  />
                </TableCell>
                <TableCell>
                  {hasPreview ? (
                    <Box display="flex" gap={1} alignItems="center">
                      <Button
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={handleViewFile(idx)}
                      >
                        {t("View")}
                      </Button>
                      <Button
                        disabled={disabled}
                        variant="text"
                        startIcon={<ClearIcon />}
                        onClick={() => handleClear(idx)}
                      >
                        {t("Remove")}
                      </Button>
                    </Box>
                  ) : (
                    <>
                      <input
                        disabled={disabled}
                        type="file"
                        accept=".pdf,.xls,.xlsx"
                        style={{ display: "none" }}
                        ref={(el) => (fileInputRefs.current[idx] = el)}
                        onChange={handleFileChange(idx)}
                      />
                      <TextField
                        disabled={disabled}
                        size="small"
                        fullWidth
                        variant={"outlined"}
                        label="Upload File"
                        value={facilitiesArr[idx].fileName}
                        onClick={() => fileInputRefs.current[idx]?.click()}
                        InputProps={{
                          readOnly: true,
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => handleUploadClick(idx)(e)}
                                color="primary"
                              >
                                <CloudUploadIcon />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                      {messages[idx] && (
                        <Typography
                          variant="body2"
                          color="error"
                          sx={{ mt: 0.5 }}
                        >
                          {messages[idx]}
                        </Typography>
                      )}
                    </>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
