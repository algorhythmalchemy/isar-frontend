"use client";
import React, { useEffect, useState } from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";
import HEIDashboard from "@/container/Dashboard/DashboardHEI";
import { useTranslation } from "react-i18next";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import { getInstitutestatusByType } from "@/lib/axiosApiServices";
import Box from "@mui/material/Box";
import NaacSurveyInstructions from "./test/NaacSurveyInstructions";
import InstituteForm from "./test/InstituteForm";
import useNotifier from "@/components/NotifierProvider/useNotifier";

export default function Home() {
  const { t } = useTranslation();
  const { notify } = useNotifier();
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();
  const [isIsarForm, setIsIsarForm] = useState(false);
  const InstId = userInfo?.instituteId;
  const [hasError, setHasError] = useState(false);

  const getInstitutestatusType = async () => {
    try {
      setHasError(false);
      const res = await getInstitutestatusByType(InstId);

      if (res?.statusISAR === "new") {
        setIsIsarForm(true);
      } else if (res?.statusISAR === "paid") {
        setIsIsarForm(false);
      } else {
        // In case of unexpected status
        setHasError(true);
      }
    } catch (error) {
      setHasError(true);
      notify({
        message: error?.message || `${t("Something went wrong")}`,
        variant: "error",
        anchorOrigin: {
          vertical: "top",
          horizontal: "right",
        },
      });
    }
  };

  useEffect(() => {
    if (userInfo?.instRole === "hei" && InstId !== undefined) {
      getInstitutestatusType();
    }
  }, [InstId, userInfo?.instRole]);

  return (
    <>
      {/* <Coordinator /> */}
      {/* <DashboardView /> */}
      {/* {userRole === "finance"} */}
      {/* {userRole === "hei" && <DashboardView />} */}
      {/* {userRole === "hei" && <HEIDashboard/>} */}
      {/* {userRole === "admin" && <AdminDashboard />} */}
      {/* {userRole === "coordinator" && <CoordinatorDashboard />} */}

      <Grid
        container
        spacing={2}
        justifyContent={"center"}
        alignItems={"center"}
      >
        <Grid size={{ xs: 12 }}>
          {hasError ? (
            <Typography
              variant="body1"
              mt={2}
              sx={{ textAlign: "center", color: "red" }}
            >
              {t("Failed to load survey form. Please try again later.")}
            </Typography>
          ) : isIsarForm ? (
            <Box p={2}>
              <NaacSurveyInstructions />
              <InstituteForm />
            </Box>
          ) : (
            <Typography variant="body1" mt={2} sx={{ textAlign: "center" }}>
              {t("Survey Form Submitted Successfully")}
            </Typography>
          )}
        </Grid>
      </Grid>

      {/* Optional fallback for unknown roles */}
      {!["admin", "coordinator", "hei", "finance"].includes(userRole) && (
        <div>{t("No dashboard available for this role.")}</div>
      )}
    </>
  );
}
