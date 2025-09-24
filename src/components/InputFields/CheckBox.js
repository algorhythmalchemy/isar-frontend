import React, { useRef, useState } from "react";
import { getIn, useFormikContext } from "formik";
import {
  FormControl,
  FormHelperText,
  FormControlLabel,
  Checkbox,
  Box,
  TextField,
  InputAdornment,
  IconButton,
  Typography,
  Button,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import {
  PreviewFilePdf,
  uploadFile,
  uploadExcelFile,
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";
import { useTranslation } from "react-i18next";

/**
 * Stores values[name] as an array of objects:
 *   { optionId: number, documents: { purpose: string, fileId: string | null, previewUrl?: string, uploaded: boolean, questionId: number, optionId: number } }
 *
 * Props:
 * - QuestionId: number
 * - name: string (path to array in Formik values)
 * - options: string[]
 * - otherDetailsName: string  // Formik field to store "Other" text
 */
function MultiSelectCheckboxField({
  QuestionId,
  name,
  options = [],
  otherDetailsName,
  disabled = false,
  acceptedFileTypes = ".pdf,.xls,.xlsx",
}) {
  const { values, setFieldValue, touched, errors } = useFormikContext();
  const { t } = useTranslation();
  const raw = getIn(values, name) || [];
  const selected = raw
    .filter((item) => item != null && item.optionId != null)
    .filter(
      (item, idx, arr) =>
        idx === arr.findIndex((other) => other.optionId == item.optionId)
    );

  const arrayTouched = getIn(touched, name) || [];
  const arrayErrors = getIn(errors, name) || [];

  const inputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({});
  const [fileTypes, setFileTypes] = useState({});
  const [messages, setMessages] = useState({});
  const [disabledUpload, setDisabledUpload] = useState({});

  const handleToggle = (purpose, idx) => {
    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));
    const exists = selected.some((item) => item.optionId == idx);
    let updated;
    if (exists) {
      updated = selected.filter((item) => item.optionId != idx);
    } else {
      updated = [
        ...selected,
        {
          optionId: idx,
          documents: {
            purpose,
            fileId: null,
            previewUrl: "",
            uploaded: false,
            questionId: QuestionId,
            optionId: idx,
          },
        },
      ];
    }
    setFieldValue(name, updated);
  };

  const handleFileChange = (idx, e) => {
    const file = e.target.files?.[0] || null;
    if (!file) return;

    // Validate size
    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setMessages((m) => ({ ...m, [idx]: "Please upload a file below 5 MB." }));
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
    // Update Formik entry temporarily
    setFieldValue(
      name,
      selected.map((item) =>
        item.optionId == idx
          ? { ...item, documents: { ...item.documents, fileId: file } }
          : item
      )
    );
  };

  const handleUploadClick = async (e, idx) => {
    e.stopPropagation();
    const file = fileObjs[idx];
    if (!file) {
      setMessages((m) => ({ ...m, [idx]: "Please select a file first." }));
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", `supporting document ${QuestionId}-${idx}`);

    try {
      let res;
      if (fileTypes[idx] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      setDisabledUpload((d) => ({ ...d, [idx]: true }));
      // Update Formik with returned IDs
      setFieldValue(
        name,
        selected.map((item) =>
          item.optionId == idx
            ? {
                ...item,
                documents: {
                  ...item.documents,
                  fileId: mediaId,
                  previewUrl,
                  uploaded: true,
                },
              }
            : item
        )
      );
    } catch (err) {
      console.error(err);
      setMessages((m) => ({ ...m, [idx]: "Upload failed. Please try again." }));
    }
  };

  const handleViewFile = async (e, idx) => {
    e.preventDefault();
    const entryList = getIn(values, name) || [];
    const entry = entryList.find((item) => item.optionId == idx);
    const mediaId = entry?.documents?.fileId;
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
        alert("File not available for preview.");
      }
    } catch (err) {
      console.error(err);
      alert("Failed to preview file.");
    }
  };

  const handleClear = (idx) => {
    setFileObjs((f) => {
      const c = { ...f };
      delete c[idx];
      return c;
    });
    setFileTypes((f) => {
      const c = { ...f };
      delete c[idx];
      return c;
    });
    setDisabledUpload((d) => ({ ...d, [idx]: false }));
    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));
    // Clear in Formik
    setFieldValue(
      name,
      selected.map((item) =>
        item.optionId == idx
          ? {
              ...item,
              documents: {
                ...item.documents,
                fileId: null,
                previewUrl: "",
                uploaded: false,
              },
            }
          : item
      )
    );
  };

  const openFileDialog = (idx) => inputRefs.current[idx]?.click();

  return (
    <FormControl
      component="fieldset"
      error={Boolean(arrayTouched && typeof arrayErrors === "string")}
      sx={{ color: "#7A7A7A" }}
    >
      {arrayTouched && typeof arrayErrors === "string" && (
        <FormHelperText sx={{ mb: 1 }}>{arrayErrors}</FormHelperText>
      )}

      {options.map((purpose, idx) => {
        const entry = selected.find((item) => item.optionId == idx);
        const isSelected = Boolean(entry);
        const file = fileObjs[idx];
        const displayName = file?.name || "";
        const previewUrl = entry?.documents?.previewUrl;
        const selectedIndex = selected.findIndex(
          (item) => item.optionId == idx
        );
        const fieldName = `${name}[${selectedIndex}].documents.fileId`;
        const touchedField = getIn(touched, fieldName);
        const errorField = getIn(errors, fieldName);

        return (
          <Box key={idx} sx={{ mb: 2 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={isSelected}
                  onChange={() => handleToggle(purpose, idx)}
                  disabled={disabled}
                />
              }
              label={purpose}
            />
            {isSelected && (
              <Box width="100%">
                {/* {previewUrl ? (
                  <Box display="flex" gap={2}>
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={(e) => handleViewFile(e, idx)}
                    >
                      {t("View_File")}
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
                      type="file"
                      accept=".pdf,.xls,.xlsx"
                      ref={(el) => (inputRefs.current[idx] = el)}
                      style={{ display: "none" }}
                      onChange={(e) => handleFileChange(idx, e)}
                      disabled={disabledUpload[idx] || disabled}
                    />
                    <TextField
                      disabled={disabled}
                      name={fieldName}
                      label={`Upload document for ${purpose}`}
                      variant="outlined"
                      margin="normal"
                      fullWidth
                      value={displayName}
                      onClick={() => openFileDialog(idx)}
                      error={Boolean(touchedField && errorField)}
                      helperText={touchedField && errorField}
                      InputProps={{
                        readOnly: true,
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              onClick={(e) => handleUploadClick(e, idx)}
                              disabled={disabledUpload[idx]}
                              sx={{ color: "#162F6A" }}
                            >
                              <CloudUploadIcon />
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                      sx={{
                        cursor: "pointer",
                        "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                      }}
                    />
                    {messages[idx] && (
                      <Typography variant="body2" color="error">
                        {messages[idx]}
                      </Typography>
                    )}
                  </>
                )} */}

                {purpose === "Any other to be specified" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other, please specify" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Specify if, there is any other Cell" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other to be specified." && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose ===
                  "Any other, please specify (For eg:Self - assessment, Peer Assessment, Assessment of Vocational skills" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose ===
                  "Any other, please specify (Social awareness and impact level to be added)" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other employability-related initiatives" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other employability related initiatives" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Specify if there is any other Cell" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose ===
                  "Any other, please specify (For eg: Self-assessment, Peer Assessment, Assessment of Vocational Skills)" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose ===
                  "Any other, please specify (For eg: Self-assessment, Peer Assessment, Assessment of Vocational Skills)" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other employability-related initiatives" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}
                {purpose === "Any other" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other employability-related initiatives" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose === "Any other innovative method employed" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}

                {purpose ===
                  "Any other to be specified (Social awareness and impact level to be added)" && (
                  <TextField
                    disabled={disabled}
                    label="Please specify"
                    name={otherDetailsName}
                    variant="outlined"
                    margin="normal"
                    fullWidth
                    value={values[otherDetailsName] || ""}
                    onChange={(e) =>
                      setFieldValue(otherDetailsName, e.target.value)
                    }
                    sx={{
                      mt: 2,
                      "& .MuiOutlinedInput-root": { borderRadius: "10px" },
                    }}
                  />
                )}
              </Box>
            )}
          </Box>
        );
      })}
    </FormControl>
  );
}

export default MultiSelectCheckboxField;
