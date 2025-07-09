import React, { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import * as Yup from "yup";
import { useFormik } from "formik";
import { useTranslation } from "react-i18next";
import { useRouter } from "next/router";
import GlobalEditor from "@/components/GlobalEditor";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import GlobalSectionHeader from "@/components/GlobalSectionHeader";
import useNotifier from "@/components/NotifierProvider/useNotifier";
import {
  getExecutiveSummary,
  submitExecutiveSummary,
} from "../ISARUniversityAPIServices";
import routes from "@/utils/routes";

// Helper function to count words in a string
const countWords = (str) => {
  if (!str) return 0;
  // Remove HTML tags if your editors return HTML content
  const textOnly = str.replace(/<[^>]*>/g, " ");
  return textOnly.trim().split(/\s+/).filter(Boolean).length;
};

const ExecutiveSummaryU = () => {
  // const [submittedData, setSubmittedData] = useState(null);
  const { t } = useTranslation();
  const router = useRouter();
  const { notify } = useNotifier();

  const maxWords = 250;

  const formik = useFormik({
    initialValues: {
      visionMissionHistory: "",
      achievementResearchDevelopment: "",
      strengthWeaknessOpportunitiesChallenges: "",
      futureStrategicInititives: "",
    },
    validationSchema: Yup.object({
      visionMissionHistory: Yup.string()
        .required("This section is required")
        .test(
          "maxWords",
          `Maximum ${maxWords} words allowed`,
          function (value) {
            const wordCount = countWords(value || "");
            return wordCount <= maxWords;
          }
        ),
      achievementResearchDevelopment: Yup.string()
        .required("This section is required")
        .test(
          "maxWords",
          `Maximum ${maxWords} words allowed`,
          function (value) {
            const wordCount = countWords(value || "");
            return wordCount <= maxWords;
          }
        ),
      strengthWeaknessOpportunitiesChallenges: Yup.string()
        .required("This section is required")
        .test(
          "maxWords",
          `Maximum ${maxWords} words allowed`,
          function (value) {
            const wordCount = countWords(value || "");
            return wordCount <= maxWords;
          }
        ),
      futureStrategicInititives: Yup.string()
        .required("This section is required")
        .test(
          "maxWords",
          `Maximum ${maxWords} words allowed`,
          function (value) {
            const wordCount = countWords(value || "");
            return wordCount <= maxWords;
          }
        ),
    }),
    onSubmit: (values) => {
      const payload = {
        visionMissionHistory: values.visionMissionHistory,
        achievementResearchDevelopment: values.achievementResearchDevelopment,
        strengthWeaknessOpportunitiesChallenges:
          values.strengthWeaknessOpportunitiesChallenges,
        futureStrategicInititives: values.futureStrategicInititives,
      };
      // setSubmittedData(payload);
      handleSubmit(payload);
    },
  });

  const handleSubmit = (payload) => {
    submitExecutiveSummary(payload)
      .then((res) => {
        notify({
          message: res?.message || "Submitted Successfully",
          variant: "success",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
        if (res) {
          router.push(routes.isarUniversityExtendedProfile);
        }
      })
      .catch((err) => {
        console.error(err);
        notify({
          message: err?.message || "Something went wrong",
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {});
  };

  useEffect(() => {
    fetchExecutiveSummary();
  }, []);

  const fetchExecutiveSummary = () => {
    getExecutiveSummary()
      .then((res) => {
        if (res) {
          formik.setValues({
            visionMissionHistory: res?.visionMissionHistory,
            achievementResearchDevelopment: res?.achievementResearchDevelopment,
            strengthWeaknessOpportunitiesChallenges:
              res?.strengthWeaknessOpportunitiesChallenges,
            futureStrategicInititives: res?.futureStrategicInititives,
          });
        } else {
          formik.setValues({
            visionMissionHistory: "",
            achievementResearchDevelopment: "",
            strengthWeaknessOpportunitiesChallenges: "",
            futureStrategicInititives: "",
          });
        }
      })
      .catch((err) => {
        console.error(err);
      })
      .finally(() => {});
  };

  const handleBack = () => {
    router.push(routes.isarUniversityProfileOfUniversity);
  };

  return (
    <Box p={2}>
      <GlobalNotesCard noteHeading="Executive Summary" />
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3} mt={2}>
          {/* Section 1 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader
              title={t(
                "1. State the Vision, Mission, and History of the institution"
              )}
            />
            <GlobalEditor
              value={formik.values.visionMissionHistory}
              onChange={(value) =>
                formik.setFieldValue("visionMissionHistory", value)
              }
              onBlur={() =>
                formik.setFieldTouched("visionMissionHistory", true)
              }
              error={
                formik.touched.visionMissionHistory &&
                Boolean(formik.errors.visionMissionHistory)
              }
              helperText={
                formik.touched.visionMissionHistory &&
                formik.errors.visionMissionHistory
              }
            />
          </Grid>

          {/* Section 2 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader
              title={t(
                "2. Major achievements in academics, research and development, community engagements etc."
              )}
            />
            <GlobalEditor
              value={formik.values.achievementResearchDevelopment}
              onChange={(value) =>
                formik.setFieldValue("achievementResearchDevelopment", value)
              }
              onBlur={() =>
                formik.setFieldTouched("achievementResearchDevelopment", true)
              }
              error={
                formik.touched.achievementResearchDevelopment &&
                Boolean(formik.errors.achievementResearchDevelopment)
              }
              helperText={
                formik.touched.achievementResearchDevelopment &&
                formik.errors.achievementResearchDevelopment
              }
            />
          </Grid>

          {/* Section 3 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader
              title={t(
                "3. Strengths Weaknesses Opportunities and Challenges (SWOC) of the Institution"
              )}
            />
            <GlobalEditor
              value={formik.values.strengthWeaknessOpportunitiesChallenges}
              onChange={(value) =>
                formik.setFieldValue(
                  "strengthWeaknessOpportunitiesChallenges",
                  value
                )
              }
              onBlur={() =>
                formik.setFieldTouched(
                  "strengthWeaknessOpportunitiesChallenges",
                  true
                )
              }
              error={
                formik.touched.strengthWeaknessOpportunitiesChallenges &&
                Boolean(formik.errors.strengthWeaknessOpportunitiesChallenges)
              }
              helperText={
                formik.touched.strengthWeaknessOpportunitiesChallenges &&
                formik.errors.strengthWeaknessOpportunitiesChallenges
              }
            />
          </Grid>

          {/* Section 4 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader title={t("4. Future strategic initiatives")} />
            <GlobalEditor
              value={formik.values.futureStrategicInititives}
              onChange={(value) =>
                formik.setFieldValue("futureStrategicInititives", value)
              }
              onBlur={() =>
                formik.setFieldTouched("futureStrategicInititives", true)
              }
              error={
                formik.touched.futureStrategicInititives &&
                Boolean(formik.errors.futureStrategicInititives)
              }
              helperText={
                formik.touched.futureStrategicInititives &&
                formik.errors.futureStrategicInititives
              }
            />
          </Grid>
        </Grid>

        {/* Navigation Buttons */}
        <Box display="flex" justifyContent="flex-end" mt={3} gap={1}>
          <Button variant="outlined" onClick={handleBack}>
            {t("Back")}
          </Button>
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
      {/* {submittedData && (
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
      )} */}
    </Box>
  );
};

export default ExecutiveSummaryU;
