// App.js
import React, { useState } from "react";
import {
  Box,
  Button,
  Checkbox,
  FormControl,
  FormControlLabel,
  FormHelperText,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import SelectDropdown from "../SelectDropdown";
import { maxWidth, minWidth } from "@mui/system/sizing";
import MultiSelectOptions from "../SelectDropdown/MultiSelectOptions";
import MuiFileUploadComponent from "../FileUpload/MuiFileUploadComponent";
import { UpdateNewFile, UploadFile } from "@/lib/axiosApiServices";
import { MEDIA_VIEW_URL } from "@/lib/apiConstant";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import NaaCLoader from "../NaaCLoader";

export default function App() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  // Yup validation schema
  const validationSchema = Yup.object({
    name: Yup.string().required("Name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    age: Yup.number()
      .required("Age is required")
      .min(18, "Must be at least 18"),
    gender: Yup.string().required("Gender is required"),
    country: Yup.string().required("Country is required"),
    acceptTerms: Yup.boolean().oneOf([true], "You must accept terms"),
    newsletter: Yup.boolean(),
    dob: Yup.date().required("Date of Birth is required"),
    file: Yup.mixed().required("File is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      age: "",
      gender: "",
      country: "",
      mulitple: [],
      acceptTerms: false,
      newsletter: false,
      dob: "",
      file: null,
    },
    validationSchema,
    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Form submitted ✅");
    },
  });

  const { values, errors, touched, handleChange, handleBlur, setFieldValue } =
    formik;
  // file releted functions

  const handleFileSelect = (file, error, fieldName) => {
    if (error) {
      formik.setFieldError(fieldName, error);
      formik.setFieldValue(fieldName, null);
    } else if (file) {
      const isPdf =
        file.type === "application/pdf" &&
        file.name.toLowerCase().endsWith(".pdf");
      if (!isPdf) {
        formik.setFieldError(fieldName, t("Only PDF files are allowed"));
        formik.setFieldValue(fieldName, null);
      } else {
        formik.setFieldValue(fieldName, file);
      }
    }
  };

  const handleFileClear = (fieldName) => {
    formik.setFieldValue(`${fieldName}`, null);
    formik.setFieldValue(`${fieldName}FileId`, null);
    formik.setFieldValue(`${fieldName}FileUrl`, null);
  };

  const handleUploadSuccess = (response, fieldName) => {
    if (response?.data?.mediaId) {
      // console.log("mediaid", response?.data?.mediaId);
      formik.setFieldValue(`${fieldName}FileId`, response?.data?.mediaId);
      formik.setFieldValue(
        `${fieldName}FileUrl`,
        MEDIA_VIEW_URL + response?.data?.previewUrl
      );
    }
    return;
  };

  const handleUpload = async (file, fieldName) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("mediaPurpose", "testing");
    // formData.append('userId', instituteDetails.id);
    // console.log('fomrData', formData);
    const existingMediaId = formik.values?.[`${fieldName}FileId`];
    const UpdatedFormData = new FormData();
    if (existingMediaId) {
      UpdatedFormData.append("file", file);
      UpdatedFormData.append("mediaVersionId", existingMediaId);
    }
    try {
      const res = existingMediaId
        ? await UpdateNewFile(UpdatedFormData) // update existing file
        : await UploadFile(formData);
      if (res?.status === 200 || res?.success) {
        return res;
      } else {
        return {
          success: false,
          error: res?.message || t("Unexpected server error"),
        };
      }
    } catch (error) {
      console.error("Upload error:", error);

      showSnackbar(
        error?.response?.data?.message ||
          (error?.response?.status === 401
            ? t("Unauthorized. Please log in again.")
            : error?.message || t("File upload failed")),
        "error"
      );

      return {
        success: false,
      };
    }
  };

  return (
    <Box sx={{ maxWidth: 500, mx: "auto", mt: 4 }}>
      {/* example for loder */}
      {formik.values.acceptTerms && <NaaCLoader />}
      {/* use Below */}
      {loading && <NaaCLoader />}
      <Typography variant="h5" gutterBottom>
        {t("Formik + Yup + MUI Form")}
      </Typography>
      {/* Text Input */}
      <TextField
        fullWidth
        margin="normal"
        label="Name"
        name="name"
        value={formik.values.name}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.name && Boolean(formik.errors.name)}
        helperText={formik.touched.name && formik.errors.name}
      />
      {/* Email */}
      <TextField
        fullWidth
        margin="normal"
        label="Email"
        name="email"
        type="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email && Boolean(formik.errors.email)}
        helperText={formik.touched.email && formik.errors.email}
      />
      {/* Number */}
      <TextField
        fullWidth
        margin="normal"
        label="Age"
        name="age"
        type="number"
        value={formik.values.age}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.age && Boolean(formik.errors.age)}
        helperText={formik.touched.age && formik.errors.age}
      />
      {/* Radio */}
      <FormControl
        margin="normal"
        error={formik.touched.gender && Boolean(formik.errors.gender)}
      >
        <Typography>Gender</Typography>
        <RadioGroup
          row
          name="gender"
          value={formik.values.gender}
          onChange={formik.handleChange}
        >
          <FormControlLabel value="male" control={<Radio />} label="Male" />
          <FormControlLabel value="female" control={<Radio />} label="Female" />
        </RadioGroup>
        <FormHelperText>
          {formik.touched.gender && formik.errors.gender}
        </FormHelperText>
      </FormControl>
      {/* Select */}
      <SelectDropdown
        required
        label="Country"
        name="country"
        value={formik.values.country}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        options={[
          { label: "ind", value: "ind" },
          { label: "ind2", value: "ind2" },
          { label: "ind3", value: "ind3" },
          { label: "ind4", value: "ind4" },
          {
            label: "ind5123323333333333333333333333333333333333",
            value: "ind5",
          },
        ]}
        style={{ minWidth: 200, maxWidth: 400 }}
      />
      <MultiSelectOptions
        required
        showCheckboxes
        showChips
        label="Mulitple Country"
        name="mulitple"
        selectedValues={formik.values.mulitple}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        options={[
          { label: "ind", value: "ind" },
          { label: "ind2", value: "ind2" },
          { label: "ind3", value: "ind3" },
          { label: "ind4", value: "ind4" },
          {
            label: "ind5123323333333333333333333333333333333333",
            value: "ind5",
          },
        ]}
        style={{ minWidth: 200, maxWidth: 400 }}
      />
      {/* Date */}
      <TextField
        fullWidth
        margin="normal"
        label="Date of Birth"
        name="dob"
        type="date"
        InputLabelProps={{ shrink: true }}
        // use below one avoid above
        slotProps={{
          inputLabel: {
            shrink: true,
          },
          input: {
            enterKeyHint: "done",
          },
        }}
        value={formik.values.dob}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.dob && Boolean(formik.errors.dob)}
        helperText={formik.touched.dob && formik.errors.dob}
      />
      <MuiFileUploadComponent
        name={"typeOfCollegeFile"}
        value={values?.typeOfCollegeFile}
        onClear={() => {
          handleFileClear("typeOfCollegeFile");
        }}
        acceptedFileTypes=".pdf"
        onFileSelect={(file, error) => {
          handleFileSelect(file, error, "typeOfCollegeFile");
          if (file != null) {
            dispatch(setUploadFileTitle(true));
          }
        }}
        onUpload={async (file) => {
          const response = await handleUpload(file, "typeOfCollegeFile");
          if (response?.success) {
            handleUploadSuccess(response, "typeOfCollege");
            await formik.setFieldValue(
              "typeOfCollegeFileId",
              response?.data?.mediaId || ""
            );

            return response;
          }
        }}
        maxFileSizeMB={values.typeOfCollegeFileSize}
        fullWidth
        fError={
          errors?.typeOfCollegeFileId ||
          (formik.values?.typeOfCollegeFile &&
            !formik.values?.typeOfCollegeFileId &&
            `Click the upload icon to upload the PDF.`)
        }
        onBlur={handleBlur}
        title={"Choose a file"}
        placeholder="Upload University Affiliation Letter / AU degree equivalence Letter"
        mediaId={values.typeOfCollegeFileId || ""}
        formik={formik}
      />
      {/* File Upload */}
      <Button variant="outlined" component="label" sx={{ mt: 2 }}>
        Upload File
        <input
          type="file"
          hidden
          name="file"
          onChange={(event) => {
            formik.setFieldValue("file", event.currentTarget.files[0]);
          }}
        />
      </Button>
      {formik.touched.file && formik.errors.file && (
        <Typography color="error" variant="body2">
          {formik.errors.file}
        </Typography>
      )}
      {formik.values.file && (
        <Typography variant="body2" sx={{ mt: 1 }}>
          Selected: {formik.values.file.name}
        </Typography>
      )}
      {/* Checkbox */}
      <FormControlLabel
        control={
          <Checkbox
            name="acceptTerms"
            checked={formik.values.acceptTerms}
            onChange={formik.handleChange}
          />
        }
        label="I accept terms & conditions"
      />
      {formik.touched.acceptTerms && formik.errors.acceptTerms && (
        <Typography color="error" variant="body2">
          {formik.errors.acceptTerms}
        </Typography>
      )}
      {/* Switch */}
      <FormControlLabel
        control={
          <Switch
            name="newsletter"
            checked={formik.values.newsletter}
            onChange={formik.handleChange}
          />
        }
        label="Subscribe to Newsletter"
      />
      {/* Submit */}
      <Button
        variant="contained"
        color="primary"
        onClick={formik.handleSubmit}
        fullWidth
        sx={{ mt: 3 }}
      >
        {t("Submit")}
      </Button>
    </Box>
  );
}
