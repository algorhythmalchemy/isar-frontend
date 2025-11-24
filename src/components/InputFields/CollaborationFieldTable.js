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
  Typography,
  Button,
  CircularProgress,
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

export default function CollaborationTable({
  ITEMS,
  name,
  QuestionId,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) {
  const { t } = useTranslation();
  const { values, errors, touched, setFieldValue } = useFormikContext();

  // refs & local state
  const fileInputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({});
  const [fileTypes, setFileTypes] = useState({});
  const [messages, setMessages] = useState({});
  const [uploadLoading, setUploadLoading] = useState({});

  // determine "None of the above" id more robustly (by label if present)
  const NONE_ID =
    ITEMS.find((it) => /none of the above/i.test(it.label))?.id || "h";

  const existing = Array.isArray(values[name]) ? values[name] : [];

  // your form-level error stored as JSON string for this field (as in your original code)
  const errorObj =
    typeof errors?.[name] === "string" && errors[name]
      ? JSON.parse(errors[name])
      : {};

  const rows = ITEMS.map((item, idx) => {
    const entry = existing[idx] || {};
    const docs = entry.supportingDocuments || [];
    return {
      collaborationId: item.id,
      label: item.label,
      national: Boolean(entry.national),
      international: Boolean(entry.international),
      supportingDocuments: docs,
      fileName: docs[0]?.fileName || "",
      previewUrl: docs[0]?.previewUrl || "",
    };
  });

  const noneRowIndex = rows.findIndex((r) => r.collaborationId === NONE_ID);
  const noneSelected =
    noneRowIndex !== -1 &&
    (rows[noneRowIndex].national || rows[noneRowIndex].international);
  const anyOtherSelected = rows.some(
    (r) => r.collaborationId !== NONE_ID && (r.national || r.international)
  );

  const writeBack = (rowsState) => {
    const payload = rowsState.map((r) => ({
      label: r.label,
      collaborationId: r.collaborationId,
      national: r.national,
      international: r.international,
      supportingDocuments: r.supportingDocuments || [],
    }));
    setFieldValue(name, payload, true);
  };

  const handleToggle = (idx, field) => (e) => {
    const checked = e.target.checked;
    const next = rows.map((r) => ({ ...r }));
    const isNoneRow = next[idx].collaborationId === NONE_ID;

    // If selecting "None of the above" -> clear others and disable file uploads for them
    if (isNoneRow && checked) {
      next.forEach((r, i) => {
        if (i !== idx) {
          r.national = false;
          r.international = false;
          r.supportingDocuments = [];
          r.fileName = "";
          r.previewUrl = "";
        }
      });
      next[idx][field] = true;
      next[idx].supportingDocuments = [];
      setMessages((m) => ({
        ...m,
        [idx]: `Selected "${next[idx].label}". Upload disabled for other options.`,
      }));
      writeBack(next);
      return;
    }

    // If selecting any other option -> clear "None of the above"
    if (!isNoneRow && checked) {
      next[idx][field] = true;
      if (noneRowIndex !== -1) {
        next[noneRowIndex].national = false;
        next[noneRowIndex].international = false;
        next[noneRowIndex].supportingDocuments = [];
        next[noneRowIndex].fileName = "";
        next[noneRowIndex].previewUrl = "";
      }
      setMessages((m) => ({
        ...m,
        [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
      }));
      writeBack(next);
      return;
    }

    // toggling off (uncheck)
    next[idx][field] = checked;

    // if both unchecked — clear files for that row
    if (!next[idx].national && !next[idx].international) {
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
    }

    if (isNoneRow && !checked) {
      setMessages((m) => ({
        ...m,
        [idx]: `Deselected "${next[idx].label}".`,
      }));
    }

    writeBack(next);
  };

  const handleFileChange = (idx) => (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (noneSelected) {
      setMessages((m) => ({
        ...m,
        [idx]: "Upload disabled when 'None of the above' is selected.",
      }));
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessages((m) => ({
        ...m,
        [idx]: "File too large: must be under 5 MB.",
      }));
      const next = rows.map((r) => ({ ...r }));
      next[idx].supportingDocuments = [];
      next[idx].fileName = "";
      next[idx].previewUrl = "";
      writeBack(next);
      return;
    }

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
    const next = rows.map((r) => ({ ...r }));
    next[idx].supportingDocuments = [{ fileName: file.name }];
    next[idx].fileName = file.name;
    writeBack(next);
  };

  const handleUploadClick = (idx) => async (e) => {
    e?.stopPropagation?.();
    const file = fileObjs[idx];
    if (!file) {
      setMessages((m) => ({ ...m, [idx]: "Select a file first." }));
      return;
    }

    // Guard: do not upload if "None of the above" is selected
    if (noneSelected) {
      setMessages((m) => ({
        ...m,
        [idx]: "Upload disabled when 'None of the above' is selected.",
      }));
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
      const next = rows.map((r) => ({ ...r }));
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
      next[idx].fileName = file.name;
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
    const next = rows.map((r) => ({ ...r }));
    next[idx].supportingDocuments = [];
    next[idx].fileName = "";
    next[idx].previewUrl = "";
    // also clear any staged file in fileObjs
    setFileObjs((f) => {
      const copy = { ...f };
      delete copy[idx];
      return copy;
    });
    setFileTypes((f) => {
      const copy = { ...f };
      delete copy[idx];
      return copy;
    });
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
            const isNoneRow = row.collaborationId === NONE_ID;

            const needsUpload =
              !noneSelected &&
              (row.national || row.international) &&
              !isNoneRow;

            const basePath = `${name}[${idx}]`;
            const docsPath = `${basePath}.supportingDocuments`;
            const docsError = getIn(errors ?? {}, docsPath);
            const docsTouched = getIn(touched ?? {}, docsPath);

            const disableThisRowCheckboxes =
              disabled || (noneSelected && !isNoneRow);
            const disableNoneRowCheckboxes =
              disabled || (anyOtherSelected && isNoneRow);

            // determine if row-level error (from your JSON errorObj) exists
            const rowLevelError = errorObj?.[row.label];

            // determine if docs error should be shown
            const showDocsError = Boolean(docsError && docsTouched);

            return (
              <React.Fragment key={row.collaborationId}>
                <TableRow>
                  <TableCell>{String.fromCharCode(97 + idx)}</TableCell>
                  <TableCell>{row.label}</TableCell>

                  <TableCell>
                    <Checkbox
                      disabled={
                        isNoneRow
                          ? disableNoneRowCheckboxes
                          : disableThisRowCheckboxes
                      }
                      checked={row.national}
                      onChange={handleToggle(idx, "national")}
                    />
                  </TableCell>

                  <TableCell>
                    <Checkbox
                      disabled={
                        isNoneRow
                          ? disableNoneRowCheckboxes
                          : disableThisRowCheckboxes
                      }
                      checked={row.international}
                      onChange={handleToggle(idx, "international")}
                    />
                  </TableCell>

                  <TableCell>
                    {needsUpload && (
                      <FormControl fullWidth error={Boolean(showDocsError)}>
                        {row.previewUrl ? (
                          <Box display="flex" gap={1} alignItems="center">
                            <Button
                              variant="outlined"
                              startIcon={<VisibilityIcon />}
                              onClick={() => handleViewFile(idx)}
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
                              style={{ display: "none" }}
                              ref={(el) => (fileInputRefs.current[idx] = el)}
                              onChange={handleFileChange(idx)}
                              accept={acceptedFileTypes}
                            />

                            <TextField
                              disabled={disabled}
                              size="small"
                              fullWidth
                              placeholder={t("Choose a file")}
                              value={row.fileName}
                              onClick={() => triggerInput(idx)}
                              InputProps={{
                                readOnly: true,
                                endAdornment: (
                                  <InputAdornment position="end">
                                    <IconButton
                                      onClick={async (e) => {
                                        setUploadLoading((p) => ({
                                          ...p,
                                          [idx]: true,
                                        }));
                                        await handleUploadClick(idx)(e);
                                        setUploadLoading((p) => ({
                                          ...p,
                                          [idx]: false,
                                        }));
                                      }}
                                    >
                                      {uploadLoading[idx] ? (
                                        <CircularProgress
                                          size={20}
                                          sx={{
                                            color: "#162F6A",
                                          }}
                                        />
                                      ) : (
                                        <CloudUploadIcon
                                          sx={{
                                            color: "#162F6A",
                                          }}
                                        />
                                      )}
                                    </IconButton>
                                  </InputAdornment>
                                ),
                              }}
                              error={Boolean(showDocsError)}
                            />

                            <Typography color="error" variant="caption">
                              {showDocsError
                                ? Array.isArray(docsError)
                                  ? docsError[0]?.fileId || String(docsError[0])
                                  : String(docsError)
                                : messages[idx] ||
                                  `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`}
                            </Typography>
                          </>
                        )}
                      </FormControl>
                    )}

                    {noneSelected && !isNoneRow && (
                      <Typography variant="body2" color="textSecondary">
                        {t(
                          "Upload disabled because 'None of the above' is selected"
                        )}
                      </Typography>
                    )}
                  </TableCell>
                </TableRow>

                {/* ONLY render this error row if there is an actual error for this label or docs error */}
                {(rowLevelError || showDocsError) && (
                  <TableRow>
                    <TableCell
                      colSpan={5}
                      sx={{
                        color: "red",
                        textAlign: "center",
                      }}
                    >
                      {/* prefer docsError (Formik field error) when present, otherwise show row-level error */}
                      {showDocsError
                        ? Array.isArray(docsError)
                          ? docsError[0]?.fileId || String(docsError[0])
                          : String(docsError)
                        : rowLevelError}
                    </TableCell>
                  </TableRow>
                )}
              </React.Fragment>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
