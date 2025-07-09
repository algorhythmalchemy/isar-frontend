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
  Typography,
  Box,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import { uploadFile, PreviewFilePdf } from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

// Your six collaboration types
const ITEMS = [
  { id: "a", label: "Student exchange" },
  { id: "b", label: "Faculty exchange" },
  { id: "c", label: "Networking and sharing of Resources" },
  { id: "d", label: "Mentorship programmes" },
  { id: "e", label: "Research Collaboration" },
  { id: "f", label: "Industry/Community collaboration" },
];

export default function CollaborationTable({ name, QuestionId }) {
  const { values, setFieldValue } = useFormikContext();
  const fileInputRefs = useRef([]);
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});

  // Initialize or read existing data
  const existing = Array.isArray(values[name]) ? values[name] : [];

  // Build rows for UI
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

  // Check if any row needs the upload column
  const anyNeedsUpload = rows.some((r) => r.national || r.international);

  // Utility to write back into formik shape
  const writeBack = (rowsState) => {
    const payload = rowsState.map((r) => ({
      collaborationId: r.collaborationId,
      national: r.national,
      international: r.international,
      supportingDocuments: r.supportingDocuments,
    }));
    setFieldValue(name, payload);
  };

  // Toggle national/international
  const handleToggle = (idx, field) => (e) => {
    const next = [...rows];
    next[idx][field] = e.target.checked;
    // Clear docs if none checked
    if (!next[idx].national && !next[idx].international) {
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
    }
    writeBack(next);
  };

  // File selected
  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({ ...m, [idx]: "Click upload icon to finish upload" }));
    const next = [...rows];
    next[idx].fileName = file.name;
    writeBack(next);
  };

  // Upload to server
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

  // Preview file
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

  // Clear file
  const handleClear = (idx) => {
    const next = [...rows];
    next[idx].supportingDocuments = [];
    next[idx].fileName = "";
    next[idx].previewUrl = "";
    setMessages((m) => ({ ...m, [idx]: "" }));
    writeBack(next);
  };

  // Trigger hidden input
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
            {anyNeedsUpload && <TableCell>Supporting Document</TableCell>}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, idx) => {
            const needsUpload = row.national || row.international;
            return (
              <TableRow key={row.collaborationId}>
                <TableCell>{row.collaborationId}</TableCell>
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
                    row.previewUrl ? (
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
                    )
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
