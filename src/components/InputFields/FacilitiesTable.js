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
  PreviewFilePdf,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

// Your facilities metadata
const FACILITIES = [
  { id: 1, label: "Teaching Laboratories" },
  { id: 2, label: "Research labs" },
  { id: 3, label: "Smart classrooms" },
  { id: 4, label: "Hostel", detailsHint: "Capacity: (Number Max. 3 digits)" },
  { id: 5, label: "Canteen", detailsHint: "Facilities: (Max.250 characters)" },
  { id: 6, label: "Sports facilities" },
  { id: 7, label: "Playgrounds" },
  { id: 8, label: "Separate, clean washrooms for girls & boys" },
  { id: 9, label: "Potable drinking water facilities", type: "radio" },
  { id: 10, label: "Ladies Common Room" },
];

export default function FacilitiesTable({ name, QuestionId }) {
  const { values, setFieldValue } = useFormikContext();
  const fileInputRefs = useRef([]);
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});

  // Ensure we always have an array in formik
  const existing = Array.isArray(values[name]) ? values[name] : [];

  // Build a fixed-length array of row objects
  const facilitiesArr = FACILITIES.map((_, idx) => {
    const row = existing[idx] || {};
    return {
      number: row.number || "",
      details: row.details || "",
      fileName: row.supportingDocuments?.fileName || "",
      supportingDocuments: row.supportingDocuments || {
        purpose: FACILITIES[idx].label,
        questionId: QuestionId,
        fileId: null,
        document: null,
        previewUrl: null,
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
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // store locally
    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({
      ...m,
      [idx]: "Please click the upload icon to finalize your upload.",
    }));

    // interim Formik update so filename shows immediately
    const next = [...facilitiesArr];
    next[idx].fileName = file.name;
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
    formData.append("file", file);
    formData.append("mediaPurpose", `supporting document${QuestionId}-${idx}`);

    try {
      const res = await uploadFile(formData);
      const { mediaId, previewUrl } = res.data;

      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      // update Formik with the real mediaId & previewUrl
      const next = [...facilitiesArr];
      next[idx].supportingDocuments = {
        ...next[idx].supportingDocuments,
        fileId: mediaId,
        previewUrl,
        fileName: file.name,
        optionId: idx + 1,
      };
      setFieldValue(name, next);
    } catch (err) {
      console.error(err);
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Please try again." }));
    }
  };

  const handleViewFile = async (idx) => {
    try {
      const mediaId = facilitiesArr[idx].supportingDocuments.fileId;
      if (!mediaId) {
        alert("Invalid file reference.");
        return;
      }
      const result = await PreviewFilePdf(String(mediaId));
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

  const handleClear = (idx) => {
    // clear local and formik
    setFileObjs((f) => ({ ...f, [idx]: null }));
    const next = [...facilitiesArr];
    next[idx].fileName = "";
    next[idx].supportingDocuments = {
      ...next[idx].supportingDocuments,
      fileId: null,
      previewUrl: null,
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
                  (Max. 2 digits)
                </Box>
              </Typography>
            </TableCell>
            <TableCell>
              <Typography>
                Details{" "}
                <Box component="span" color="error.main" fontSize="0.875rem">
                  (Max. 250 characters)
                </Box>
              </Typography>
            </TableCell>
            <TableCell>Supporting Document</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {FACILITIES.map((fac, idx) => {
            const doc = facilitiesArr[idx].supportingDocuments;
            return (
              <TableRow key={fac.id}>
                <TableCell>{fac.id}</TableCell>
                <TableCell>{fac.label}</TableCell>

                <TableCell>
                  {fac.type === "radio" ? (
                    <RadioGroup
                      row
                      name={`${name}[${idx}].number`}
                      value={facilitiesArr[idx].number}
                      onChange={handleChange(idx, "number")}
                    >
                      <FormControlLabel
                        value="Yes"
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        value="No"
                        control={<Radio />}
                        label="No"
                      />
                    </RadioGroup>
                  ) : (
                    <TextField
                      size="small"
                      fullWidth
                      type="number"
                      inputProps={{ maxLength: 2 }}
                      name={`${name}[${idx}].number`}
                      value={facilitiesArr[idx].number}
                      onChange={handleChange(idx, "number")}
                    />
                  )}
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
                  />
                </TableCell>

                <TableCell sx={{ position: "relative" }}>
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
                        label="Upload File"
                        value={facilitiesArr[idx].fileName}
                        onClick={() => fileInputRefs.current[idx]?.click()}
                        InputProps={{
                          readOnly: true,
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton
                                onClick={(e) => handleUploadClick(idx, e)}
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
                          sx={{ mt: 0.5 }}
                          color={
                            messages[idx].includes("successfully")
                              ? "primary"
                              : "textSecondary"
                          }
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
