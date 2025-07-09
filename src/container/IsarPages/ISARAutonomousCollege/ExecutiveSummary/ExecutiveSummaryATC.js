import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import GlobalEditor from "@/components/GlobalEditor";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import GlobalSectionHeader from "@/components/GlobalSectionHeader";

const ExecutiveSummaryATC = () => {
  const [submittedData, setSubmittedData] = useState(null);
  const { t } = useTranslation();

  const formik = useFormik({
    initialValues: {
      section1: "",
      section2: "",
      section3: "",
      section4: "",
    },
    validationSchema: Yup.object({
      section1: Yup.string().required("This section is required"),
      section2: Yup.string().required("This section is required"),
      section3: Yup.string().required("This section is required"),
      section4: Yup.string().required("This section is required"),
    }),
    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Form submitted successfully!");
      setSubmittedData(values);
    },
  });

  return (
    <Box p={2}>
      <GlobalNotesCard noteHeading="Executive Summary" />
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3} mt={2}>
          {/* Section 1 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader title="1. State the Vision, Mission, and history of the institution" />
            <GlobalEditor
              value={formik.values.section1}
              onChange={(value) => formik.setFieldValue("section1", value)}
              onBlur={() => formik.setFieldTouched("section1", true)}
              error={formik.touched.section1 && Boolean(formik.errors.section1)}
              helperText={formik.touched.section1 && formik.errors.section1}
            />
          </Grid>

          {/* Section 2 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader title="2. Major achievements in academics, research and development, community engagements etc." />
            <GlobalEditor
              value={formik.values.section2}
              onChange={(value) => formik.setFieldValue("section2", value)}
              onBlur={() => formik.setFieldTouched("section2", true)}
              error={formik.touched.section2 && Boolean(formik.errors.section2)}
              helperText={formik.touched.section2 && formik.errors.section2}
            />
          </Grid>

          {/* Section 3 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader title="3. Strengths Weaknesses Opportunities and Challenges (SWOC) of the Institution" />
            <GlobalEditor
              value={formik.values.section3}
              onChange={(value) => formik.setFieldValue("section3", value)}
              onBlur={() => formik.setFieldTouched("section3", true)}
              error={formik.touched.section3 && Boolean(formik.errors.section3)}
              helperText={formik.touched.section3 && formik.errors.section3}
            />
          </Grid>

          {/* Section 4 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader title="4. Future strategic initiatives" />
            <GlobalEditor
              value={formik.values.section4}
              onChange={(value) => formik.setFieldValue("section4", value)}
              onBlur={() => formik.setFieldTouched("section4", true)}
              error={formik.touched.section4 && Boolean(formik.errors.section4)}
              helperText={formik.touched.section4 && formik.errors.section4}
            />
          </Grid>
        </Grid>

        {/* Navigation Buttons */}
        <Box display="flex" justifyContent="flex-end" mt={3} gap={1}>
          <Button variant="outlined">{t("Back")}</Button>
          <Button
            type="submit"
            variant="contained"
            endIcon={<ArrowForwardIcon />}
          >
            {t("Save & Next")}
          </Button>
        </Box>
      </form>

      {/* 🔽 JSON Preview Output */}
      {submittedData && (
        <Box mt={4}>
          <Typography variant="h6">Submitted JSON:</Typography>
          <pre
            style={{
              background: "#1e1e1e",
              color: "#f1f1f1",
              padding: "16px",
              borderRadius: "8px",
              overflow: "auto",
              maxHeight: "400px",
            }}
          >
            {JSON.stringify(submittedData, null, 2)}
          </pre>
        </Box>
      )}
    </Box>
  );
};

export default ExecutiveSummaryATC;
