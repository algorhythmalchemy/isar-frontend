import React from "react";
import { useFormik } from "formik";
import {
  Box,
  Grid,
  TextField,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  Button,
} from "@mui/material";

export default function CurriculumFormNew() {
  const initialValues = {
    form1CurriculumRadioButton1: "",
    form1CurriculumRadioButton2: "",
    form1CurriculumRadioButton3: "",
    form1Curriculum1: "",
    form1Curriculum1Doc: null,
    form1Curriculum2: [],
    form1Curriculum3: [],
    form1Curriculum42: "",
    form1Curriculum44: "",
    form1Curriculum4_3_1: "",
    form1Curriculum45: "",
    form1Curriculum4Doc: [],
    form1Curriculum5: "0",
    form1Curriculum6: [],
    form1Curriculum71: "",
    form1Curriculum7Doc: [],
    form1Curriculum81: "",
    form1Curriculum84: [],
  };

  const formik = useFormik({
    initialValues,
    onSubmit: (values) => {
      console.log("Form Values:", values);
    },
  });

  // Handle multiple checkbox selection
  const handleCheckboxChange = (field, value) => {
    const currentArray = formik.values[field];
    if (currentArray.includes(value)) {
      formik.setFieldValue(
        field,
        currentArray.filter((v) => v !== value)
      );
    } else {
      formik.setFieldValue(field, [...currentArray, value]);
    }
  };

  // Handle file uploads
  const handleFileChange = (field, files) => {
    formik.setFieldValue(field, files);
  };

  return (
    <Box component="form" onSubmit={formik.handleSubmit} p={2}>
      <Grid container spacing={2}>
        {/* Radio Buttons */}
        {[
          "form1CurriculumRadioButton1",
          "form1CurriculumRadioButton2",
          "form1CurriculumRadioButton3",
        ].map((field, idx) => (
          <Grid item xs={12} md={4} key={field}>
            <FormControl component="fieldset" fullWidth>
              <FormLabel>{`Question ${idx + 1}`}</FormLabel>
              <RadioGroup
                row
                name={field}
                value={formik.values[field]}
                onChange={formik.handleChange}
              >
                <FormControlLabel value="Yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="No" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
          </Grid>
        ))}

        {/* Text Field */}
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            label="Outcome-based curriculum alignment"
            name="form1Curriculum1"
            value={formik.values.form1Curriculum1}
            onChange={formik.handleChange}
          />
        </Grid>

        {/* File Upload */}
        <Grid item xs={12} md={6}>
          <Button variant="outlined" component="label">
            Upload Curriculum Document
            <input
              type="file"
              hidden
              onChange={(e) =>
                handleFileChange("form1Curriculum1Doc", e.target.files[0])
              }
            />
          </Button>
          {formik.values.form1Curriculum1Doc && (
            <Typography variant="caption" display="block">
              {formik.values.form1Curriculum1Doc.name}
            </Typography>
          )}
        </Grid>

        {/* Checkbox lists */}
        <Grid item xs={12} md={6}>
          <FormControl component="fieldset">
            <FormLabel>Stakeholder Participation</FormLabel>
            {["Students", "Faculty", "Industry"].map((option) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={formik.values.form1Curriculum2.includes(option)}
                    onChange={() =>
                      handleCheckboxChange("form1Curriculum2", option)
                    }
                  />
                }
                label={option}
              />
            ))}
          </FormControl>
        </Grid>

        <Grid item xs={12} md={6}>
          <FormControl component="fieldset">
            <FormLabel>Curriculum Flexibility</FormLabel>
            {["Electives", "Interdisciplinary", "Skill-based"].map((option) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={formik.values.form1Curriculum3.includes(option)}
                    onChange={() =>
                      handleCheckboxChange("form1Curriculum3", option)
                    }
                  />
                }
                label={option}
              />
            ))}
          </FormControl>
        </Grid>

        {/* Numeric Fields */}
        {[
          {
            label: "Number of skill-based training courses",
            name: "form1Curriculum42",
          },
          {
            label: "Number of programmes with projects/internships",
            name: "form1Curriculum44",
          },
          {
            label: "Number of programmes with community research",
            name: "form1Curriculum4_3_1",
          },
          { label: "Total number of programmes", name: "form1Curriculum45" },
          { label: "Number of online courses", name: "form1Curriculum71" },
          { label: "Number of revised courses", name: "form1Curriculum81" },
        ].map((field) => (
          <Grid item xs={12} md={4} key={field.name}>
            <TextField
              fullWidth
              type="number"
              label={field.label}
              name={field.name}
              value={formik.values[field.name]}
              onChange={formik.handleChange}
            />
          </Grid>
        ))}

        {/* Skill Orientation Radio */}
        <Grid item xs={12} md={6}>
          <FormControl component="fieldset" fullWidth>
            <FormLabel>Skill Orientation</FormLabel>
            <RadioGroup
              row
              name="form1Curriculum5"
              value={formik.values.form1Curriculum5}
              onChange={formik.handleChange}
            >
              <FormControlLabel value="NSQF" control={<Radio />} label="NSQF" />
              <FormControlLabel
                value="NHEQF"
                control={<Radio />}
                label="NHEQF"
              />
            </RadioGroup>
          </FormControl>
        </Grid>

        {/* Indian Knowledge System Checkboxes */}
        <Grid item xs={12} md={6}>
          <FormControl component="fieldset">
            <FormLabel>Indian Knowledge System</FormLabel>
            {["Ayurveda", "Yoga", "Vedic Studies"].map((option) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={formik.values.form1Curriculum6.includes(option)}
                    onChange={() =>
                      handleCheckboxChange("form1Curriculum6", option)
                    }
                  />
                }
                label={option}
              />
            ))}
          </FormControl>
        </Grid>

        {/* Supporting documents upload (multiple) */}
        <Grid item xs={12}>
          <Button variant="outlined" component="label">
            Upload Supporting Documents
            <input
              type="file"
              multiple
              hidden
              onChange={(e) =>
                handleFileChange(
                  "form1Curriculum4Doc",
                  Array.from(e.target.files)
                )
              }
            />
          </Button>
          {formik.values.form1Curriculum4Doc.length > 0 &&
            formik.values.form1Curriculum4Doc.map((file, idx) => (
              <Typography variant="caption" key={idx} display="block">
                {file.name}
              </Typography>
            ))}
        </Grid>

        {/* Submit Button */}
        <Grid item xs={12}>
          <Button type="submit" variant="contained" color="primary">
            Submit
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
