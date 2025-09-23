import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import {
  Box,
  Grid,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  TextField,
  Button,
} from "@mui/material";

export default function CurriculumForm() {
  const formik = useFormik({
    initialValues: {
      // 1.1
      isObeAligned: "",
      hasCommunityFocus: "",
      hasFieldActionProjects: "",

      // 1.2 Stakeholder Participation
      stakeholders: [],

      // 1.3 Curriculum Flexibility
      curriculumFlexibility: [],

      // 1.4 Practical & Industry Focus
      skillBasedCoursesPercentage: "",
      skillBasedCoursesCount: "",
      programsWithProjectsPercentage: "",
      programsWithProjectsCount: "",
      totalProgramsCount: "",
      communityProjectsPercentage: "",
      communityProjectsCount: "",

      // 1.5 Skill Orientation
      skillOrientationFramework: "",

      // 1.6 Indian Knowledge System
      iksActivities: [],

      // 1.7 Online & Blended Learning
      onlineCoursesPercentage: "",
      onlineCoursesCount: "",

      // 1.8 Curriculum Revision
      revisedCoursesPercentage: "",
      revisedCoursesCount: "",
      revisedCommunityCoursesPercentage: "",
      revisedCommunityCoursesCount: "",
    },
    validationSchema: Yup.object({
      skillBasedCoursesCount: Yup.number().required("Required"),
      programsWithProjectsCount: Yup.number().required("Required"),
      totalProgramsCount: Yup.number().required("Required"),
    }),
    onSubmit: (values) => {
      console.log("Submitted Values:", values);
    },
  });

  // ✅ Generic Checkbox Handler
  const handleMultiCheckbox = (name, value) => {
    const current = formik.values[name];
    if (current.includes(value)) {
      formik.setFieldValue(
        name,
        current.filter((v) => v !== value)
      );
    } else {
      formik.setFieldValue(name, [...current, value]);
    }
  };

  return (
    <Box p={3}>
      <Grid container spacing={3}>
        {/* 1.1 Outcome-based curriculum */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.1 Outcome-based curriculum</Typography>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography>1.1.1 Is the Curriculum framework in alignment with OBE?</Typography>
          <RadioGroup
            row
            name="isObeAligned"
            value={formik.values.isObeAligned}
            onChange={formik.handleChange}
          >
            <FormControlLabel value="yes" control={<Radio />} label="Yes" />
            <FormControlLabel value="no" control={<Radio />} label="No" />
          </RadioGroup>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography>1.1.2 Does the curriculum framework have courses with community focus?</Typography>
          <RadioGroup
            row
            name="hasCommunityFocus"
            value={formik.values.hasCommunityFocus}
            onChange={formik.handleChange}
          >
            <FormControlLabel value="yes" control={<Radio />} label="Yes" />
            <FormControlLabel value="no" control={<Radio />} label="No" />
          </RadioGroup>
        </Grid>

        <Grid size={{ xs: 12 }}>
          <Typography>1.1.3 Does the curriculum have a provision for Field action projects?</Typography>
          <RadioGroup
            row
            name="hasFieldActionProjects"
            value={formik.values.hasFieldActionProjects}
            onChange={formik.handleChange}
          >
            <FormControlLabel value="yes" control={<Radio />} label="Yes" />
            <FormControlLabel value="no" control={<Radio />} label="No" />
          </RadioGroup>
        </Grid>

        {/* 1.2 Stakeholder Participation */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.2 Stakeholder Participation</Typography>
          <Typography>Inputs on curriculum design received from stakeholders:</Typography>

          {["Students", "Teachers", "Employers / Industry", "Alumni", "Affiliated Colleges"].map(
            (option) => (
              <FormControlLabel
                key={option}
                control={
                  <Checkbox
                    checked={formik.values.stakeholders.includes(option)}
                    onChange={() => handleMultiCheckbox("stakeholders", option)}
                  />
                }
                label={option}
              />
            )
          )}
        </Grid>

        {/* 1.3 Curriculum Flexibility */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.3 Curriculum Flexibility</Typography>
          {[
            "CBCS",
            "MEME",
            "Academic Bank of Credits",
            "Major / Minor Options",
            "Use of Bharatiya Bhashas",
            "Open Electives",
          ].map((option) => (
            <FormControlLabel
              key={option}
              control={
                <Checkbox
                  checked={formik.values.curriculumFlexibility.includes(option)}
                  onChange={() => handleMultiCheckbox("curriculumFlexibility", option)}
                />
              }
              label={option}
            />
          ))}
        </Grid>

        {/* 1.4 Practical and Industry Focus */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.4 Practical and Industry Focus</Typography>
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.1 Percentage of skill-based courses</Typography>
          <TextField
            fullWidth
            type="number"
            name="skillBasedCoursesPercentage"
            value={formik.values.skillBasedCoursesPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.1.1 Number of skill-based courses (last 3 years)</Typography>
          <TextField
            fullWidth
            type="number"
            name="skillBasedCoursesCount"
            value={formik.values.skillBasedCoursesCount}
            onChange={formik.handleChange}
            error={formik.touched.skillBasedCoursesCount && Boolean(formik.errors.skillBasedCoursesCount)}
            helperText={formik.touched.skillBasedCoursesCount && formik.errors.skillBasedCoursesCount}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.2 Percentage of programmes with projects</Typography>
          <TextField
            fullWidth
            type="number"
            name="programsWithProjectsPercentage"
            value={formik.values.programsWithProjectsPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.2.1 Number of programmes with projects</Typography>
          <TextField
            fullWidth
            type="number"
            name="programsWithProjectsCount"
            value={formik.values.programsWithProjectsCount}
            onChange={formik.handleChange}
            error={formik.touched.programsWithProjectsCount && Boolean(formik.errors.programsWithProjectsCount)}
            helperText={formik.touched.programsWithProjectsCount && formik.errors.programsWithProjectsCount}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.2.2 Total number of programmes</Typography>
          <TextField
            fullWidth
            type="number"
            name="totalProgramsCount"
            value={formik.values.totalProgramsCount}
            onChange={formik.handleChange}
            error={formik.touched.totalProgramsCount && Boolean(formik.errors.totalProgramsCount)}
            helperText={formik.touched.totalProgramsCount && formik.errors.totalProgramsCount}
          />
        </Grid>

        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.3 Percentage of community projects</Typography>
          <TextField
            fullWidth
            type="number"
            name="communityProjectsPercentage"
            value={formik.values.communityProjectsPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.4.3.1 Number of community projects</Typography>
          <TextField
            fullWidth
            type="number"
            name="communityProjectsCount"
            value={formik.values.communityProjectsCount}
            onChange={formik.handleChange}
          />
        </Grid>

        {/* 1.5 Skill Orientation */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.5 Skill Orientation</Typography>
          <RadioGroup
            row
            name="skillOrientationFramework"
            value={formik.values.skillOrientationFramework}
            onChange={formik.handleChange}
          >
            <FormControlLabel value="NSQF" control={<Radio />} label="NSQF" />
            <FormControlLabel value="NHEQF" control={<Radio />} label="NHEQF" />
            <FormControlLabel value="NSQF_NHEQF" control={<Radio />} label="NSQF & NHEQF" />
          </RadioGroup>
        </Grid>

        {/* 1.6 Indian Knowledge System */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.6 Indian Knowledge System</Typography>
          {[
            "Guest lectures on IKS",
            "Workshops / seminars",
            "Components in core curriculum",
            "Certificate courses",
          ].map((option) => (
            <FormControlLabel
              key={option}
              control={
                <Checkbox
                  checked={formik.values.iksActivities.includes(option)}
                  onChange={() => handleMultiCheckbox("iksActivities", option)}
                />
              }
              label={option}
            />
          ))}
        </Grid>

        {/* 1.7 Online Learning */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.7 Online and Blended Learning</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>Percentage of online courses</Typography>
          <TextField
            fullWidth
            type="number"
            name="onlineCoursesPercentage"
            value={formik.values.onlineCoursesPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.7.1 Number of online courses</Typography>
          <TextField
            fullWidth
            type="number"
            name="onlineCoursesCount"
            value={formik.values.onlineCoursesCount}
            onChange={formik.handleChange}
          />
        </Grid>

        {/* 1.8 Curriculum Revision */}
        <Grid size={{ xs: 12 }}>
          <Typography variant="h6">1.8 Curriculum Revision</Typography>
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>Percentage of revised courses</Typography>
          <TextField
            fullWidth
            type="number"
            name="revisedCoursesPercentage"
            value={formik.values.revisedCoursesPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.8.1 Number of revised courses</Typography>
          <TextField
            fullWidth
            type="number"
            name="revisedCoursesCount"
            value={formik.values.revisedCoursesCount}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.8.2 Percentage of revised courses with community focus</Typography>
          <TextField
            fullWidth
            type="number"
            name="revisedCommunityCoursesPercentage"
            value={formik.values.revisedCommunityCoursesPercentage}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid size={{ xs: 12, sm: 6 }}>
          <Typography>1.8.2.1 Number of revised courses with community focus</Typography>
          <TextField
            fullWidth
            type="number"
            name="revisedCommunityCoursesCount"
            value={formik.values.revisedCommunityCoursesCount}
            onChange={formik.handleChange}
          />
        </Grid>

        {/* Submit */}
        <Grid size={{ xs: 12 }}>
          <Button variant="contained" color="primary" onClick={formik.handleSubmit}>
            Submit
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
}
