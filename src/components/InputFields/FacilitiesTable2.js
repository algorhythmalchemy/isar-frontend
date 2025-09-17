import React, { useEffect, useRef, useState } from "react";
import { useFormikContext, getIn } from "formik";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Typography,
  Box,
  InputAdornment,
  IconButton,
  FormHelperText,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import {
  uploadFile,
  uploadExcelFile,
  PreviewFilePdf,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";
import { useTranslation } from "react-i18next";

// Your facilities metadata with per-row rules

export default function FacilitiesTable2({
  name,
  QuestionId,
  FACILITIES,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) {
  const { t } = useTranslation();

  const { values, setFieldValue, touched, errors } = useFormikContext();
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

  const existing = Array.isArray(values[name]) ? values[name] : [];

  const facilitiesArr = FACILITIES.map((meta, idx) => {
    const row = existing[idx] || {};
    return {
      number: row.number ?? "",
      details: row.details ?? "",
      fileName: row.fileName ?? row.supportingDocuments?.fileName ?? "",
      supportingDocuments: {
        purpose: row.supportingDocuments?.purpose ?? meta.label,
        questionId: row.supportingDocuments?.questionId ?? QuestionId,
        fileId: row.supportingDocuments?.fileId ?? "",
        document: row.supportingDocuments?.document ?? null,
        previewUrl: row.supportingDocuments?.previewUrl ?? "",
        optionId: meta?.id,
      },
    };
  });

  const handleChange = (idx, field) => (e) => {
    const next = [...facilitiesArr];
    next[idx][field] = e.target.value;
    setFieldValue(name, next);
  };

  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // size validation (max 2MB)
    if (file.size > 5 * 1024 * 1024) {
      setMessages((m) => ({ ...m, [idx]: "File must be less than 5 MB." }));
      return;
    }

    // determine type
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
    setMessages((m) => ({ ...m, [idx]: "Click the upload icon to finalize." }));

    const next = [...facilitiesArr];
    next[idx].fileName = file.name;
    next[idx].supportingDocuments.fileName = file.name;
    setFieldValue(name, next);
  };

  const handleUploadClick = (idx) => async (e) => {
    e.stopPropagation();
    const file = fileObjs[idx];
    if (!file) {
      setMessages((m) => ({ ...m, [idx]: "Please select a file first." }));
      return;
    }

    const formData = new FormData();
    formData.append("mediaPurpose", `supporting document${QuestionId}-${idx}`);
    formData.append("file", file);

    try {
      let res;
      if (fileTypes[idx] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      const next = [...facilitiesArr];
      next[idx].supportingDocuments = {
        ...next[idx].supportingDocuments,
        fileId: mediaId,
        previewUrl,
        document: file,
        optionId: FACILITIES[idx].id,
      };
      setFieldValue(name, next);
    } catch {
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Try again." }));
    }
  };

  const triggerInput = (idx) => fileInputRefs.current[idx]?.click();

  const handleViewFile = (idx) => async () => {
    try {
      const mediaId = facilitiesArr[idx].supportingDocuments.fileId;
      if (!mediaId) return alert("Invalid file reference.");
      const result = await PreviewFilePdf(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank");
      } else alert("Preview unavailable.");
    } catch {
      alert("Preview failed.");
    }
  };

  const handleClear = (idx) => {
    setFileObjs((f) => ({ ...f, [idx]: null }));
    setFileTypes((f) => ({ ...f, [idx]: null }));
    const next = [...facilitiesArr];
    next[idx].fileName = "";
    next[idx].supportingDocuments = {
      ...next[idx].supportingDocuments,
      fileId: "",
      previewUrl: "",
    };
    setFieldValue(name, next);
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
                {"Number (Max. 2 digits)"}{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  {/* (Max digits) */}
                </Box>
              </Typography>
            </TableCell>
            <TableCell>
              <Typography>
                {t("Details (Max. 250 characters)")}{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  {/* (Max 250 chars) */}
                </Box>
              </Typography>
            </TableCell>
            {/* <TableCell>{t("Supporting Document")}</TableCell> */}
          </TableRow>
        </TableHead>
        <TableBody>
          {FACILITIES.map((fac, idx) => {
            const doc = facilitiesArr[idx].supportingDocuments;
            const numErr =
              getIn(touched, `${name}[${idx}].number`) &&
              getIn(errors, `${name}[${idx}].number`);
            const detErr =
              getIn(touched, `${name}[${idx}].details`) &&
              getIn(errors, `${name}[${idx}].details`);
            const fileErr =
              messages[idx] === "File must be less than 2 MB." ||
              messages[idx]?.startsWith("Only PDF or Excel");

            return (
              <TableRow key={fac.id}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{fac.label}</TableCell>
                <TableCell>
                  <TextField
                    disabled={disabled}
                    size="small"
                    fullWidth
                    type="number"
                    inputProps={{ maxLength: fac.maxDigits }}
                    name={`${name}[${idx}].number`}
                    value={facilitiesArr[idx].number}
                    onChange={handleChange(idx, "number")}
                    error={Boolean(numErr)}
                    helperText={numErr}
                  />
                  <FormHelperText
                    sx={{ color: "error.main", fontSize: "0.75rem" }}
                  >
                    Max {fac.maxDigits} digit{fac.maxDigits > 1 ? "s" : ""}
                  </FormHelperText>
                </TableCell>
                <TableCell>
                  <TextField
                    disabled={disabled}
                    size="small"
                    fullWidth
                    multiline
                    rows={2}
                    inputProps={{ maxLength: 250 }}
                    placeholder={fac.detailsHint || ""}
                    name={`${name}[${idx}].details`}
                    value={facilitiesArr[idx].details}
                    onChange={handleChange(idx, "details")}
                    error={Boolean(detErr)}
                    helperText={detErr}
                  />
                  {fac.detailsHint && (
                    <FormHelperText
                      sx={{ color: "error.main", fontSize: "0.75rem" }}
                    >
                      {fac.detailsHint}
                    </FormHelperText>
                  )}
                </TableCell>
                {/* <TableCell>
                  {doc.previewUrl ? (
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
                        variant="outlined"
                        label={facilitiesArr[idx].fileName || "Choose a file"}
                        value={facilitiesArr[idx].fileName}
                        onClick={() => triggerInput(idx)}
                        InputProps={{
                          readOnly: true,
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => handleUploadClick(idx)(e)}
                              >
                                <CloudUploadIcon />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        error={Boolean(fileErr)}
                        helperText={fileErr ? messages[idx] : ""}
                      />
                    </>
                  )}
                  {messages[idx] && !doc.previewUrl && (
                    <Typography
                      variant="body2"
                      sx={{ mt: 0.5 }}
                      color="error.main"
                    >
                      {messages[idx]}
                    </Typography>
                  )}
                </TableCell> */}
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
