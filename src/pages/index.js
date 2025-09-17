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

export default function Home() {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();
  const [isIsarForm, setIsIsarForm] = useState(false);
  const InstId = userInfo?.instituteId;

  const getInstitutestatusType = async () => {
    try {
      const res = await getInstitutestatusByType(InstId);

      if (res?.status === "accepted" && res?.statusISAR === "new") {
        setIsIsarForm(true);
      }
      if (res?.status === "accepted" && res?.statusISAR === "paid") {
        setIsIsarForm(false);
      }
    } catch (error) {
      console.log(error);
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
        <Grid size={{ xs: 12 }} sx={{ textAlign: "center" }}>
          {isIsarForm ? (
            <Typography variant="body1" mt={2}>
              You can start ISAR by clicking Manage ISAR showcased on left side
            </Typography>
          ) : (
            <Typography variant="body1" mt={2}>
              ISAR Form Submitted Successfully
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
