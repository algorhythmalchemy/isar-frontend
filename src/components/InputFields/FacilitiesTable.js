import React, { useRef, useState } from "react";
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
  PreviewFilePdf,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

// Your facilities metadata
const item = [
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

export default function FacilitiesTable({
  name,
  QuestionId,
  FACILITIES = item,
}) {
  const { values, setFieldValue } = useFormikContext();
  const fileInputRefs = useRef([]);
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});

  // Ensure we always have an array in formik
  const existing = Array.isArray(values[name]) ? values[name] : [];

  // Build rows for display
  const facilitiesArr = FACILITIES.map((fac, idx) => {
    const row = existing[idx] || {};
    const support = row.supportingDocuments || {
      purpose: fac.label,
      questionId: QuestionId,
      fileId: null,
      document: null,
      previewUrl: null,
      optionId: idx + 1,
    };
    return {
      number: row.number || "",
      details: row.details || "",
      fileName: support.fileName || "",
      supportingDocuments: support,
    };
  });

  // Handle change for number/details fields
  const handleChange = (idx, field) => (e) => {
    const arr = Array.isArray(values[name]) ? [...values[name]] : [];
    const item = { ...facilitiesArr[idx] };
    item[field] = e.target.value;
    arr[idx] = { ...item, supportingDocuments: item.supportingDocuments };
    setFieldValue(name, arr);
  };

  // File selection handler with size validation
  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // size validation (max 2MB)
    if (file.size > 2 * 1024 * 1024) {
      setMessages((m) => ({ ...m, [idx]: "File should be less than 2 MB." }));
      return;
    }

    // store locally
    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({
      ...m,
      [idx]: "Click upload icon to finalize upload.",
    }));

    // interim Formik update for filename
    const arr = Array.isArray(values[name]) ? [...values[name]] : [];
    const item = { ...facilitiesArr[idx] };
    item.fileName = file.name;
    arr[idx] = {
      ...item,
      supportingDocuments: { ...item.supportingDocuments, fileName: file.name },
    };
    setFieldValue(name, arr);
  };

  // Upload handler
  const handleUploadClick = async (idx, e) => {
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
      const res = await uploadFile(formData);
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "Uploaded successfully." }));

      const arr = Array.isArray(values[name]) ? [...values[name]] : [];
      const item = { ...facilitiesArr[idx] };
      item.supportingDocuments = {
        ...item.supportingDocuments,
        fileId: mediaId,
        previewUrl,
        fileName: file.name,
        optionId: idx + 1,
      };
      arr[idx] = item;
      setFieldValue(name, arr);
    } catch (err) {
      console.error(err);
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Try again." }));
    }
  };

  // Preview file
  const handleViewFile = async (idx) => {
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

  // Clear file selection
  const handleClear = (idx) => {
    setFileObjs((f) => ({ ...f, [idx]: null }));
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
                        value={true}
                        control={<Radio />}
                        label="Yes"
                      />
                      <FormControlLabel
                        value={false}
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
                          color="error"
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
