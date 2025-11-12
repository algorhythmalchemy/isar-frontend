import React, { useRef, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Paper from "@mui/material/Paper";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";

import { useFormikContext, getIn } from "formik";
import { useTranslation } from "react-i18next";

import {
  uploadFile,
  uploadExcelFile,
  PreviewFilePdf,
} from "@/container/IsarPages/ISARAPIServices";

const ColloborationFieldTableMLTU = ({
  name,
  QuestionId,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) => {
  const ITEMS = [
    { id: "a", label: "Student exchange" },
    { id: "b", label: "Faculty exchange" },
    { id: "c", label: "Networking and sharing of Resources" },
    { id: "d", label: "Mentorship programmes" },
    { id: "e", label: "Research Collaboration" },
    { id: "f", label: "Industry/Community collaboration" },
    {
      id: "g",
      label: "National and international Multi-discipline collaboration",
    },
    { id: "h", label: "None of the above" },
  ];

  const { t } = useTranslation();

  const { values, errors, touched, setFieldValue } = useFormikContext();
  const fileInputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({});
  const [fileTypes, setFileTypes] = useState({});
  const [messages, setMessages] = useState({});

  const existing = Array.isArray(values[name]) ? values[name] : [];
  const rows = ITEMS.map((item, idx) => {
    const entry = existing[idx] || {};
    const docs = entry.supportingDocuments || [];
    return {
      collaborationId: item.id,
      national: entry.national || false,
      international: entry.international || false,
      supportingDocuments: docs,
      fileName: docs[0]?.fileName || "",
      previewUrl: docs[0]?.previewUrl || "",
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
    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));
    const next = [...rows];
    next[idx][field] = e.target.checked;
    if (!next[idx].national && !next[idx].international) {
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
    }
    writeBack(next);
  };

  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setMessages((m) => ({
        ...m,
        [idx]: "File too large: must be under 5 MB.",
      }));
      // clear docs
      const next = [...rows];
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
      writeBack(next);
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
    setMessages((m) => ({
      ...m,
      [idx]: "Click upload icon to finish upload.",
    }));
    const next = [...rows];
    next[idx].supportingDocuments = [{ fileName: file.name }];
    next[idx].fileName = file.name;
    writeBack(next);
  };

  const handleUploadClick = (idx) => async (e) => {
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
      let res;
      if (fileTypes[idx] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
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
    const docs = rows[idx].supportingDocuments;
    const mediaId = docs[0]?.fileId;
    if (!mediaId) return alert("Invalid file reference.");
    try {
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
    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));
    writeBack(next);
  };

  const triggerInput = (idx) => fileInputRefs.current[idx]?.click();

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>{t("Sr. No")}</TableCell>
            <TableCell>{t("Items")}</TableCell>
            <TableCell>{t("National")}</TableCell>
            <TableCell>{t("International")}</TableCell>
            <TableCell>{t("Supporting Document")}</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row, idx) => {
            const needsUpload = row.national || row.international;
            const basePath = `${name}[${idx}]`;
            const docsPath = `${basePath}.supportingDocuments`;
            const docsError = getIn(errors, docsPath);
            const docsTouched = getIn(touched, docsPath);

            return (
              <TableRow key={row.collaborationId}>
                <TableCell>{idx + 1}</TableCell>
                <TableCell>{ITEMS[idx].label}</TableCell>
                <TableCell>
                  <Checkbox
                    disabled={disabled}
                    checked={row.national}
                    onChange={handleToggle(idx, "national")}
                  />
                </TableCell>
                <TableCell>
                  <Checkbox
                    disabled={disabled}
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
                            disabled={disabled}
                            variant="text"
                            startIcon={<ClearIcon />}
                            onClick={() => handleClear(idx)}
                          >
                            Remove
                          </Button>
                        </Box>
                      ) : (
                        <>
                          <input
                            disabled={disabled}
                            type="file"
                            style={{ display: "none" }}
                            ref={(el) => (fileInputRefs.current[idx] = el)}
                            onChange={handleFileChange(idx)}
                            accept=".pdf,.xls,.xlsx"
                          />
                          <TextField
                            disabled={disabled}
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
                                    onClick={(e) => handleUploadClick(idx)(e)}
                                  >
                                    <CloudUploadIcon />
                                  </IconButton>
                                </InputAdornment>
                              ),
                            }}
                            error={Boolean(docsError && docsTouched)}
                          />
                          <Typography color="error">
                            {docsTouched && docsError
                              ? Array.isArray(docsError)
                                ? docsError[0]?.fileId || ""
                                : docsError
                              : messages[idx]}
                          </Typography>
                        </>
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
};

export default ColloborationFieldTableMLTU;
