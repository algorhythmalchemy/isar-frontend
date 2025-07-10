"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";
import HEIDashboard from "@/container/Dashboard/DashboardHEI";

export default function Home() {
  const { roles, userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {/* <Coordinator /> */}
      {/* <DashboardView /> */}

      {userRole === "hei" && <DashboardView />}
      {/* {userRole === "hei" && <HEIDashboard role="hei" />} */}
      {userRole === "admin" && <AdminDashboard role="admin" />}
      {userRole === "coordinator" && (
        <CoordinatorDashboard role="coordinator" />
      )}

      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
