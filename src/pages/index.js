"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";
import AdminDashboard from "@/container/Dashboard/DashboardAdmin";
import CoordinatorDashboard from "@/container/Dashboard/DashboardCoordinator";

export default function Home() {
  const { roles, userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <AdminDashboard />}
      {userRole === "hei" && <DashboardView />}
      {/* {userRole === "coordinator" && <CoordinatorDashboard />} */}
      {userRole === "coordinator" && <Coordinator />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
