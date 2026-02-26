"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";
import HEIDashboard from "@/container/Dashboard/DashboardHEI";
import { useTranslation } from "react-i18next";
import DashboardMeeting from "@/container/Meeting/DashboardMeeting";
import ViewAcceptedInstitute from "../container/ManageMentor/ViewAcceptedInstitute/ViewAcceptedInstitute";
import ViewRequestedInstitute from "../container/ManageMentor/ViewRequestedInstitute/ViewRequestedInstitute";
import MentorDashboard from "../container/ManageMentor/AdminMentor/ManageMentorDashboard/MentorDashboard";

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
      {userRole === "mentor" && <MentorDashboard />}
      {/* Optional fallback for unknown roles */}
      {![
        "admin",
        "coordinator",
        "hei",
        "finance",
        "processowner",
        "mentor",
      ].includes(userRole) && (
        <div>{t("No dashboard available for this role.")}</div>
      )}
    </>
  );
}
