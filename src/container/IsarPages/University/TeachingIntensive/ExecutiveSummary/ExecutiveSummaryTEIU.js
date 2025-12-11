import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import * as Yup from "yup";
import { useFormik } from "formik";
import { useRouter } from "next/router";

import GlobalEditor from "@/components/GlobalEditor";
import GlobalNotesCard from "@/components/GlobalNotesCard";
import GlobalSectionHeader from "@/components/GlobalSectionHeader";
import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import {
  getExecutiveSummary,
  submitExecutiveSummary,
} from "@/container/IsarPages/ISARAPIServices";

import { useAuth } from "@/context/AuthContext";

import { API_VARIANT_TYPE } from "@/utils/constant";
import { countWords } from "@/utils/helper";
import routes from "@/utils/routes";

const ExecutiveSummaryTEIU = () => {
  const router = useRouter();
  const { notify } = useNotifier();
  const maxWords = 600;
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [loading, setLoading] = useState(false);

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
      handleSubmit(payload);
    },
  });

  const handleSubmit = (payload) => {
    setLoading(true);
    submitExecutiveSummary(payload, InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
          router.push(routes?.ISAR_TEI_UNIVERSITY_EXTENDED_PROFILE);
        }
      })
      .catch((err) => {
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchExecutiveSummary();
    }
  }, [InstId]);

  const fetchExecutiveSummary = () => {
    setLoading(true);
    getExecutiveSummary(InstId, API_VARIANT_TYPE?.TEI_UNIVERSITY)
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
        notify({
          message: `${
            err?.response?.data?.message ||
            err?.message ||
            "An unexpected server error occurred."
          }`,
          variant: "error",
          anchorOrigin: {
            vertical: "top",
            horizontal: "right",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleBack = () => {
    router.push(routes?.ISAR_TEI_UNIVERSITY_PROFILE_OF_UNIVERSITY);
  };

  const noteItems = [
    "The ISAR has to be filled in an online format available on the NAAC portal.",
    "The QAF given below presents the Metrics for all the eleven Attributes.",
    <>
      {
        "For those Metrics wherever the formula is given, it must be noted that these are given merely to inform the HEIs about the manner in which data submitted will be calculated."
      }{" "}
      <Typography component="span" fontStyle="italic" display="inline">
        {
          "The actual online format seeks only data in a specified manner which will be processed digitally."
        }
      </Typography>
    </>,
    <>
      {"Metric wise score is also given."}{" "}
      <Typography component="div">
        {
          "The actual online format may change slightly from the QAF given in this Manual in order to be compatible with the IT design. Observe this carefully while filling up."
        }
      </Typography>
    </>,
  ];

  return (
    <Box p={2}>
      {loading && <NaaCLoader />}
      <GlobalNotesCard
        noteHeading={"Executive Summary"}
        noteTitle={"Essential Note"}
        noteItems={noteItems}
      />
      <form onSubmit={formik.handleSubmit}>
        <Grid container spacing={3} mt={2}>
          {/* Section 1 */}
          <Grid size={{ xs: 12 }}>
            <GlobalSectionHeader
              title={
                "1. State the Vision, Mission, and History of the institution"
              }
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
              title={
                "2. Major achievements in academics, research and development, community engagements etc."
              }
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
              title={
                "3. Strengths Weaknesses Opportunities and Challenges (SWOC) of the Institution"
              }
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
            <GlobalSectionHeader title={"4. Future strategic initiatives"} />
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
            {"Back"}
          </Button>
          <Button
            type="submit"
            variant="contained"
            endIcon={<ArrowForwardIcon />}
          >
            {"Save & Next"}
          </Button>
        </Box>
      </form>
    </Box>
  );
};

export default ExecutiveSummaryTEIU;
