// Imports and Logic
"use client";
import React, { useRef, useState } from "react";
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Typography,
  Button,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from "@mui/material";
import { UploadFile, Close, Download } from "@mui/icons-material";
import { useFormik } from "formik";
import * as Yup from "yup";
import { UpdateNewCommitteeDetails } from "@/lib/axiosApiServices";

const validationSchema = Yup.object({
  file: Yup.mixed()
    .required("Excel file is required")
    .test("fileType", "Only .xlsx files are allowed", (value) => {
      return value && value.name.endsWith(".xlsx");
    })
    .test("fileSize", "File size must be less than 5 MB", (value) => {
      return value && value.size <= 5 * 1024 * 1024; // 5 MB
    }),
});

const TEMPLATE_LINK = "/template.xlsx"; // Replace with your XLSX link

export default function AddNewCommittee() {
  const fileInputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [responseData, setResponseData] = useState([]);
  const [loading, setLoading] = useState(false);

  const formik = useFormik({
    initialValues: { file: null },
    validationSchema,
    onSubmit: async (values) => {
      handleSubmit();
    },
  });

  const handleFileSelect = (file) => {
    if (file && file.name.endsWith(".xlsx")) {
      formik.setFieldValue("file", file);
    } else {
      formik.setFieldError("file", "Only .xlsx files are allowed");
    }
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    handleFileSelect(file);
  };

  const handleClear = (event) => {
    event.stopPropagation(); // ✅ Prevent re-opening file dialog
    formik.setFieldValue("file", null);
    if (fileInputRef.current) {
      fileInputRef.current.value = ""; // reset so same file can be re-uploaded
    }
    setResponseData([]);
  };

  const handleSubmit = () => {
    if (!formik.values.file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append(
      "file",
      formik.values.file,
      formik.values.file.name // just the filename
    );

    UpdateNewCommitteeDetails(formData)
      .then((res) => {
        if (res?.data.length > 0) {
          setResponseData(res?.data);
        }
      })
      .catch((err) => {
        // console.log("Errr", err);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Box p={4}>
      <form onSubmit={formik.handleSubmit}>
        <Grid
          container
          spacing={2}
          justifyContent={"center"}
          alignItems={"center"}
        >
          {/* Upload Field */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box
              onClick={() => fileInputRef.current.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              sx={{ cursor: "pointer" }}
            >
              <TextField
                disabled={loading}
                fullWidth
                margin="normal"
                label="Upload Excel"
                value={formik.values.file ? formik.values.file.name : ""}
                slotProps={{
                  input: {
                    readOnly: true,
                    endAdornment: (
                      <InputAdornment position="end">
                        {formik.values.file ? (
                          <IconButton
                            onClick={handleClear}
                            color="error"
                            onDragOver={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                            }}
                            onDrop={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                            }}
                            loading={loading}
                          >
                            <Close />
                          </IconButton>
                        ) : (
                          <IconButton>
                            <UploadFile />
                          </IconButton>
                        )}
                      </InputAdornment>
                    ),
                  },
                }}
                error={formik.touched.file && Boolean(formik.errors.file)}
                helperText={
                  formik.touched.file && formik.errors.file
                    ? formik.errors.file
                    : "Click, drag & drop, or use the icon to upload"
                }
                sx={{
                  "& .MuiOutlinedInput-root fieldset": {
                    border: isDragging ? "2px dashed #1976d2" : undefined,
                  },
                }}
              />

              {/* Hidden input */}
              <input
                ref={fileInputRef}
                type="file"
                hidden
                accept=".xlsx"
                onChange={(e) => handleFileSelect(e.target.files[0])}
              />
            </Box>
          </Grid>

          {/* Submit & Download Buttons */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box>
              <Grid container spacing={2} alignItems="center">
                <Grid size={"auto"}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    disabled={responseData.length > 0}
                    loading={loading}
                    loadingPosition="end"
                  >
                    {loading ? "Uploading" : "Upload"}
                  </Button>
                </Grid>
                <Grid size={"auto"}>
                  <Button
                    fullWidth
                    variant="outlined"
                    color="secondary"
                    startIcon={<Download />}
                    onClick={() =>
                      window.open(
                        `${TEMPLATE_LINK}`, // 🔗 replace with your template link
                        "_blank"
                      )
                    }
                  >
                    Download Template
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </Grid>
        </Grid>
      </form>

      {/* Success Table */}
      {responseData.length > 0 && (
        <Box mt={4}>
          <Typography variant="h6" gutterBottom>
            Upload Results
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>
                    <b>Sr.no</b>
                  </TableCell>
                  <TableCell>
                    <b>Name</b>
                  </TableCell>
                  <TableCell>
                    <b>Email</b>
                  </TableCell>
                  <TableCell>
                    <b>Mobile</b>
                  </TableCell>
                  <TableCell>
                    <b>Status</b>
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {responseData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{row.name}</TableCell>
                    <TableCell>{row.emailId}</TableCell>
                    <TableCell>{row.mobileNo}</TableCell>
                    <TableCell>{row.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Box>
      )}
    </Box>
  );
}
