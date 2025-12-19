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
  CircularProgress,
} from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import VisibilityIcon from "@mui/icons-material/Visibility";
import ClearIcon from "@mui/icons-material/Clear";
import {
  PreviewFilePdf,
  uploadFile,
  uploadExcelFile,
} from "@/container/IsarPages/ISARAPIServices";
import { useTranslation } from "react-i18next";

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

  const exclusiveOptions = [
    "None of the above",
    "No LMS Facility",
    "No Feedback",
    "None",
  ];
  const isExclusiveOption = (p) => {
    p = p.trim();
    return exclusiveOptions.includes(p);
  };

  const raw = Array.isArray(getIn(values, name)) ? getIn(values, name) : [];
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
  const [uploading, setUploading] = useState({}); // <-- per-index loader

  // helper: clear a single index state
  const clearIndexState = (idx) => {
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
    setDisabledUpload((d) => {
      const c = { ...d };
      delete c[idx];
      return c;
    });
    setMessages((m) => {
      const c = { ...m };
      delete c[idx];
      return c;
    });
    setUploading((u) => {
      const c = { ...u };
      delete c[idx];
      return c;
    });
  };

  // helper: clear all file-related state (used when selecting exclusive option)
  const clearAllFileStates = () => {
    setFileObjs({});
    setFileTypes({});
    setDisabledUpload({});
    setMessages({});
    setUploading({});
  };

  const handleToggle = (purpose, idx) => {
    let updated;
    const exists = selected?.some((item) => item.optionId == idx);

    if (isExclusiveOption(purpose)) {
      if (exists) {
        updated = selected?.filter((item) => item.optionId != idx);
        // clear that exclusive index state too
        clearIndexState(idx);
      } else {
        // selecting an exclusive option: clear everything else
        updated = [
          {
            optionId: idx,
            documents: {
              purpose,
              fileId: "",
              previewUrl: "",
              questionId: QuestionId,
              optionId: idx,
            },
          },
        ];
        // clear any leftover file state from other selections
        clearAllFileStates();
      }
      setFieldValue(name, updated);
      return;
    }

    // non-exclusive option path
    // pre-populate message when selecting a file-able option
    if (!exists) {
      setMessages((m) => ({
        ...m,
        [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
      }));
    }

    if (exists) {
      updated = selected?.filter((item) => item.optionId != idx);
      // clear the index file state as it's now unselected
      clearIndexState(idx);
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

    const MAX_SIZE = 5 * 1024 * 1024;
    if (file.size > MAX_SIZE) {
      setMessages((m) => ({ ...m, [idx]: "Please upload a file below 5 MB." }));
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
      [idx]: "Click upload icon to finalize upload.",
    }));

    // update the formik entry's documents.fileId with the file reference (temporary)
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
      setUploading((u) => ({ ...u, [idx]: true })); // show loader
      let res;
      if (fileTypes[idx] === "excel") {
        res = await uploadExcelFile(formData);
      } else {
        res = await uploadFile(formData);
      }
      const { mediaId, previewUrl } = res.data;
      setMessages((m) => ({ ...m, [idx]: "File uploaded successfully." }));
      setDisabledUpload((d) => ({ ...d, [idx]: true }));
      // update formik with final mediaId and previewUrl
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
    } finally {
      setUploading((u) => ({ ...u, [idx]: false }));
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
    // clear UI + upload flags
    clearIndexState(idx);

    setMessages((m) => ({
      ...m,
      [idx]: `Upload your file (${acceptedFileTypes}) — maximum size 5 MB.`,
    }));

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

      {[...options].map((purpose, idx) => {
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
              labelPlacement="end"
              control={
                <Box display="flex" alignItems="center">
                  <span
                    style={{
                      marginRight: 8,
                      fontWeight: 600,
                      color: "#000",
                    }}
                  >
                    {String.fromCharCode(97 + idx)}.
                  </span>
                  <Checkbox
                    checked={isSelected}
                    onChange={() => {
                      if (isExclusiveOption(purpose)) {
                        handleToggle(purpose, idx);
                      } else {
                        // Remove exclusive options if selected
                        const withoutExclusive = selected.filter(
                          (item) => !isExclusiveOption(item.documents?.purpose)
                        );
                        // ensure exclusive file-state is cleared as well
                        clearAllFileStates();
                        setFieldValue(name, withoutExclusive);
                        handleToggle(purpose, idx);
                      }
                    }}
                    disabled={
                      disabled ||
                      (!isExclusiveOption(purpose) &&
                        selected.some((item) =>
                          isExclusiveOption(item.documents?.purpose)
                        ))
                    }
                  />
                </Box>
              }
              label={purpose}
            />

            {isSelected && !isExclusiveOption(purpose) && (
              <Box width="100%">
                {previewUrl ? (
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
                              disabled={
                                disabledUpload[idx] ||
                                disabled ||
                                Boolean(uploading[idx])
                              }
                              sx={{ color: "#162F6A" }}
                            >
                              {uploading[idx] ? (
                                <CircularProgress size={20} />
                              ) : (
                                <CloudUploadIcon />
                              )}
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
                {(purpose === "Any other, please specify" ||
                  purpose === "Any other specify") && (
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

                {/* Any other to be specified */}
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

                {/* Any other */}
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

                {/* Any other, please specify (For eg: Self-assessment, Peer Assessment, Assessment of Vocational Skills) */}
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

                {/* Any other to be specified (Social awareness and impact level to be added) */}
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

                {/* Any other employability-related initiatives */}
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

                {/* Specify if, there is any other Cell */}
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

                {/* Any other innovative method employed */}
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
              </Box>
            )}
          </Box>
        );
      })}
    </FormControl>
  );
}

export default MultiSelectCheckboxField;
