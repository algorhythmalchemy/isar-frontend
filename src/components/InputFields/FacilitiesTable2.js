import React, { useRef, useState } from "react";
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
  PreviewFilePdf,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

// Your facilities metadata with per‑row rules
const table1 = [
  { id: 1, label: "Language lab", maxDigits: 2 },
  { id: 2, label: "Auditoriums", maxDigits: 1 },
  { id: 3, label: "Gymnasium", maxDigits: 1 },
  {
    id: 4,
    label: "Seminar halls",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 5,
    label: "Health and wellness center",
    maxDigits: 1,
    detailsHint: "Facilities: (Max.250 characters)",
  },
  {
    id: 6,
    label: "Guest House",
    maxDigits: 1,
    detailsHint: "Number of rooms:",
  },
  {
    id: 7,
    label: "Transportation facilities",
    maxDigits: 2,
    detailsHint: "Max.250 characters",
  },
  {
    id: 8,
    label: "Museum",
    maxDigits: 1,
    detailsHint: "Total area (in sq. m):",
  },
  {
    id: 9,
    label:
      "Artifacts (classification in terms of academic/non‑curriculum/Area)",
    maxDigits: 1,
    detailsHint: "Max.250 characters",
  },
  { id: 10, label: "Ladies Common Room", maxDigits: 1 },
];

export default function FacilitiesTable2({
  name,
  QuestionId,
  FACILITIES = table1,
}) {
  const { values, setFieldValue, touched, errors } = useFormikContext();
  const fileInputRefs = useRef([]);
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});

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
        optionId: idx + 1,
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
    if (file.size > 2 * 1024 * 1024) {
      setMessages((m) => ({ ...m, [idx]: "File must be less than 2 MB." }));
      return;
    }

    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({ ...m, [idx]: "Click the upload icon to finalize." }));

    const next = [...facilitiesArr];
    next[idx].fileName = file.name;
    next[idx].supportingDocuments.fileName = file.name;
    setFieldValue(name, next);
  };

  const handleUploadClick = async (idx, e) => {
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
      const res = await uploadFile(formData);
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      const next = [...facilitiesArr];
      next[idx].supportingDocuments = {
        ...next[idx].supportingDocuments,
        fileId: mediaId,
        previewUrl,
        document: file,
        optionId: idx + 1,
      };
      setFieldValue(name, next);
    } catch {
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Try again." }));
    }
  };

  const triggerInput = (idx) => fileInputRefs.current[idx]?.click();

  const handleViewFile = async (idx) => {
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
    const next = [...facilitiesArr];
    next[idx].fileName = "";
    next[idx].supportingDocuments = {
      ...next[idx].supportingDocuments,
      fileId: "",
      previewUrl: "",
    };
    setFieldValue(name, next);
    setMessages((m) => ({ ...m, [idx]: "" }));
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sr. No</TableCell>
            <TableCell>Facilities</TableCell>
            <TableCell>
              <Typography>
                Number{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  (Max digits)
                </Box>
              </Typography>
            </TableCell>
            <TableCell>
              <Typography>
                Details{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  (Max 250 chars)
                </Box>
              </Typography>
            </TableCell>
            <TableCell>Supporting Document</TableCell>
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
            const fileErr = messages[idx] === "File must be less than 2 MB.";

            return (
              <TableRow key={fac.id}>
                <TableCell>{fac.id}</TableCell>
                <TableCell>{fac.label}</TableCell>
                <TableCell>
                  <TextField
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
                    size="small"
                    fullWidth
                    multiline
                    rows={1}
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
                <TableCell>
                  {doc.previewUrl ? (
                    <Box display="flex" gap={1} alignItems="center">
                      <Button
                        variant="outlined"
                        startIcon={<VisibilityIcon />}
                        onClick={() => handleViewFile(idx)}
                      >
                        View
                      </Button>
                      <Button
                        variant="text"
                        startIcon={<ClearIcon />}
                        onClick={() => handleClear(idx)}
                      >
                        Clear
                      </Button>
                    </Box>
                  ) : (
                    <>
                      <input
                        type="file"
                        style={{ display: "none" }}
                        ref={(el) => (fileInputRefs.current[idx] = el)}
                        onChange={handleFileChange(idx)}
                        accept="application/pdf"
                      />
                      <TextField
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
                                onClick={(e) => handleUploadClick(idx, e)}
                              >
                                <CloudUploadIcon />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                        error={fileErr}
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
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
