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
  Checkbox,
  TextField,
  InputAdornment,
  IconButton,
  Box,
  FormControl,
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

const ITEMS = [
  { id: "a", label: "Student exchange" },
  { id: "b", label: "Faculty exchange" },
  { id: "c", label: "Networking and sharing of Resources" },
  { id: "d", label: "Mentorship programmes" },
  { id: "e", label: "Research Collaboration" },
  { id: "f", label: "Industry/Community collaboration" },
];

export default function CollaborationTable({ name, QuestionId }) {
  const { values, errors, touched, setFieldValue } = useFormikContext();
  const fileInputRefs = useRef([]);
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});

  const existing = Array.isArray(values[name]) ? values[name] : [];
  const rows = ITEMS.map((item, idx) => {
    const entry = existing[idx] || {};
    return {
      collaborationId: item.id,
      national: entry.national || false,
      international: entry.international || false,
      supportingDocuments: entry.supportingDocuments || [],
      fileName: entry.supportingDocuments?.[0]?.fileName || "",
      previewUrl: entry.supportingDocuments?.[0]?.previewUrl || "",
    };
  });

  const writeBack = (rowsState) => {
    const payload = rowsState.map((r) => ({
      collaborationId: r.collaborationId,
      national: r.national,
      international: r.international,
      supportingDocuments: r.supportingDocuments,
    }));
    setFieldValue(name, payload, true);
  };

  const handleToggle = (idx, field) => (e) => {
    const next = [...rows];
    next[idx][field] = e.target.checked;
    if (!next[idx].national && !next[idx].international) {
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
    }
    setFieldValue(`${name}[${idx}].${field}`, e.target.checked, true);
    writeBack(next);
  };

  // <-- updated -->
  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 1) Enforce max‑2MB
    if (file.size > 2 * 1024 * 1024) {
      setMessages((m) => ({
        ...m,
        [idx]: "File too large: must be under 2 MB.",
      }));
      // clear any previous doc so validation triggers
      setFieldValue(`${name}[${idx}].supportingDocuments`, [], true);
      return;
    }

    // 2) Temporarily persist the filename to Formik so it renders
    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({ ...m, [idx]: "Click upload icon to finish upload" }));
    const next = [...rows];
    next[idx].supportingDocuments = [{ fileName: file.name }];
    next[idx].fileName = file.name;
    writeBack(next);
  };
  // <-- /updated -->

  const handleUploadClick = async (idx, e) => {
    e.stopPropagation();
    const file = fileObjs[idx];
    if (!file) {
      setMessages((m) => ({ ...m, [idx]: "Select a file first." }));
      return;
    }
    const formData = new FormData();
    formData.append("mediaPurpose", `supporting document ${QuestionId}-${idx}`);
    formData.append("file", file);
    try {
      const res = await uploadFile(formData);
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "Uploaded successfully." }));
      const next = [...rows];
      next[idx].supportingDocuments = [
        {
          purpose: `supporting document ${QuestionId}-${idx}`,
          fileId: mediaId,
          optionId: next[idx].collaborationId,
          previewUrl,
          fileName: file.name,
        },
      ];
      next[idx].previewUrl = previewUrl;
      writeBack(next);
    } catch {
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Try again." }));
    }
  };

  const handleViewFile = async (idx) => {
    try {
      const docs = rows[idx].supportingDocuments;
      const mediaId = docs[0]?.fileId;
      if (!mediaId) return alert("Invalid file reference.");
      const result = await PreviewFilePdf(String(mediaId));
      if (result instanceof Blob) {
        const blobUrl = URL.createObjectURL(result);
        window.open(blobUrl, "_blank", "noopener,noreferrer");
      } else alert("File not available for preview.");
    } catch {
      alert("Failed to preview file.");
    }
  };

  const handleClear = (idx) => {
    const next = [...rows];
    next[idx].supportingDocuments = [];
    next[idx].fileName = "";
    next[idx].previewUrl = "";
    setMessages((m) => ({ ...m, [idx]: "" }));
    writeBack(next);
  };

  const triggerInput = (idx) => {
    fileInputRefs.current[idx]?.click();
  };

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Sr.no</TableCell>
            <TableCell>Items</TableCell>
            <TableCell>National</TableCell>
            <TableCell>International</TableCell>
            <TableCell>Supporting Document</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, idx) => {
            const needsUpload = row.national || row.international;
            const basePath = `${name}[${idx}]`;
            const docsPath = `${basePath}.supportingDocuments`;
            const docsError = getIn(errors, docsPath);
            const docsTouched = getIn(touched, docsPath);
            const objError = getIn(errors, basePath);
            const objTouched = getIn(touched, basePath);

            return (
              <TableRow key={row.collaborationId}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{ITEMS[idx].label}</TableCell>
                <TableCell>
                  <Checkbox
                    checked={row.national}
                    onChange={handleToggle(idx, "national")}
                  />
                </TableCell>
                <TableCell>
                  <Checkbox
                    checked={row.international}
                    onChange={handleToggle(idx, "international")}
                  />
                </TableCell>
                <TableCell>
                  {needsUpload && (
                    <FormControl
                      fullWidth
                      error={Boolean(docsError && docsTouched)}
                    >
                      {row.previewUrl ? (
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
                            placeholder="Choose a file"
                            value={row.fileName}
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
                            error={Boolean(docsError && docsTouched)}
                          />
                          <FormHelperText>
                            {docsTouched && docsError
                              ? Array.isArray(docsError)
                                ? docsError[0]?.fileId || ""
                                : docsError
                              : messages[idx]}
                          </FormHelperText>
                        </>
                      )}
                      {objTouched &&
                        objError &&
                        typeof objError === "string" && (
                          <FormHelperText>{objError}</FormHelperText>
                        )}
                    </FormControl>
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
