import React, { useEffect, useState } from "react";

import Box from "@mui/material/Box";
import Checkbox from "@mui/material/Checkbox";
import Grid from "@mui/material/Grid";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";

import VisibilityIcon from "@mui/icons-material/Visibility";

import { useTranslation } from "react-i18next";

import NaaCLoader from "@/components/NaaCLoader";
import useNotifier from "@/components/NotifierProvider/useNotifier";

import DynamicStepsUI from "@/container/ClarificationIRBA/DynamicStepsUI";

import { useAuth } from "@/context/AuthContext";

import { getInstituteDetails } from "@/lib/axiosApiServices";

const profileSections = [
  { title: "Basic Eligibility", answered: 0, total: 1 },
  { title: "General Details", answered: 0, total: 2 },
  { title: "Academic Details", answered: 0, total: 8 },
  { title: "Declaration & Payment", answered: 0, total: 8 },
];

const ProfileOfTEIATC = () => {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const InstId = userInfo?.instituteId;

  const [previewData, setPreviewData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const isValidInstId =
      InstId !== undefined && InstId !== null && InstId !== 0 && InstId !== "";
    if (isValidInstId) {
      fetchProfileForTEIATC();
    }
  }, [InstId]);

  const fetchProfileForTEIATC = () => {
    setLoading(true);
    getInstituteDetails(InstId)
      .then((res) => {
        if (res) {
          setPreviewData(res);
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
            horizontal: "center",
          },
        });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Box p={2}>
      {loading && <NaaCLoader />}
      {/* Section Header */}
      <Typography variant="h6" fontWeight="bold" color="text.secondary" mb={2}>
        {t("Profile of Autonomous College")}
      </Typography>

      {previewData ? (
        <DynamicStepsUI
          previewData={{
            ...previewData,
            generalInformation: previewData?.generalInformationForClg,
            academicInformation: previewData?.academicInformationForClg,
          }}
          type={previewData?.basicDetails?.institutionType}
        />
      ) : (
        <React.Fragment>
          {/* Section List */}
          {profileSections.map((section, index) => (
            <Paper
              key={index}
              elevation={1}
              sx={{
                mb: 2,
                // p: 1.5,
                backgroundColor: "#e3e9f4",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <Box display="flex" alignItems="center">
                <Checkbox disabled />
                <Typography variant="body1" fontWeight="bold" color="primary">
                  {index + 1}. {section.title}
                </Typography>
              </Box>

              <Grid container alignItems="center" justifyContent="flex-end">
                <Typography variant="body2" color="text.secondary" mr={1}>
                  No.of question Answered: {section.answered}/{section.total}
                </Typography>
                <IconButton disabled>
                  <VisibilityIcon />
                </IconButton>
              </Grid>
            </Paper>
          ))}
        </React.Fragment>
      )}
    </Box>
  );
};

export default ProfileOfTEIATC;
