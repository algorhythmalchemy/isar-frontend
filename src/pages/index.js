"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";
import HEIDashboard from "@/container/Dashboard/DashboardHEI";
import { useTranslation } from "react-i18next";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

export default function Home() {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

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
          <Typography variant="body1" mt={2}>
            You can start ISAR by clicking Manage ISAR showcased on left side
          </Typography>
        </Grid>
      </Grid>

      {/* Optional fallback for unknown roles */}
      {!["admin", "coordinator", "hei", "finance"].includes(userRole) && (
        <div>{t("No dashboard available for this role.")}</div>
      )}
    </>
  );
}
