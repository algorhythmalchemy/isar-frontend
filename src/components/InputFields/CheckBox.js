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
} from "@/container/IsarPages/ISARUniversity/ISARUniversityAPIServices";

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
}) {
  const { values, setFieldValue, touched, errors } = useFormikContext();

  const raw = getIn(values, name) || [];

  const selected = raw
    // 1) drop null/undefined items and those missing optionId
    .filter((item) => item != null && item.optionId != null)
    // 2) only keep the *first* occurrence of each optionId
    .filter(
      (item, idx, arr) =>
        idx === arr.findIndex((other) => other.optionId == item.optionId)
    );

  // array-level validation state
  const arrayTouched = getIn(touched, name) || [];
  const arrayErrors = getIn(errors, name) || [];

  const inputRefs = useRef({});
  const [fileObjs, setFileObjs] = useState({});
  const [messages, setMessages] = useState({});
  const [disabledUpload, setDisabledUpload] = useState({});

  const handleToggle = (purpose, idx) => {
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
    setFileObjs((f) => ({ ...f, [idx]: file }));
    setMessages((m) => ({
      ...m,
      [idx]: "Please click the upload icon to finalize your upload.",
    }));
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
    formData.append("mediaPurpose", `supporting document${QuestionId}-${idx}`);

    try {
      const res = await uploadFile(formData);
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      setDisabledUpload((d) => ({ ...d, [idx]: true }));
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

  const openFileDialog = (idx) => {
    inputRefs.current[idx]?.click();
  };

  const handleClear = (idx) => {
    setFileObjs((f) => {
      const copy = { ...f };
      delete copy[idx];
      return copy;
    });
    setDisabledUpload((d) => ({ ...d, [idx]: false }));
    setMessages((m) => ({ ...m, [idx]: null }));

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
      console.error("Error previewing file:", err);
      alert("Failed to preview file.");
    }
  };

  return (
    <FormControl
      component="fieldset"
      error={Boolean(arrayTouched && typeof arrayErrors === "string")}
      sx={{ color: "#7A7A7A" }}
    >
      {/* Array-level error */}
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
                />
              }
              label={purpose}
            />

            {isSelected && (
              <Box width="100%">
                {previewUrl ? (
                  <Box display="flex" gap={2}>
                    <Button
                      variant="outlined"
                      startIcon={<VisibilityIcon />}
                      onClick={(e) => handleViewFile(e, idx)}
                    >
                      View File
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
                      accept=".pdf"
                      ref={(el) => (inputRefs.current[idx] = el)}
                      style={{ display: "none" }}
                      onChange={(e) => handleFileChange(idx, e)}
                      disabled={disabledUpload[idx]}
                    />
                    <TextField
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
                )}

                {purpose === "Any other, please specify" && (
                  <TextField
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
