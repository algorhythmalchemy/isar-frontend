"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";
import HEIDashboard from "@/container/Dashboard/DashboardHEI";
import { useTranslation } from "react-i18next";
import ViewInstitutesDates from "../container/Meeting/ViewInstitutesDates";
import DashboardMeeting from "@/container/Meeting/DashboardMeeting";

export default function Home() {
  const { t } = useTranslation();
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {/* <Coordinator /> */}
      {/* <DashboardView /> */}
      {userRole === "finance"}
      {userRole === "hei" && <DashboardView />}
      {/* {userRole === "hei" && <HEIDashboard/>} */}
      {userRole === "admin" && <AdminDashboard />}
      {userRole === "coordinator" && <CoordinatorDashboard />}
      {userRole === "processowner" && <DashboardMeeting />}

      {/* Optional fallback for unknown roles */}
      {!["admin", "coordinator", "hei", "finance", "processowner"].includes(
        userRole
      ) && <div>{t("No dashboard available for this role.")}</div>}
    </>
  );
}
