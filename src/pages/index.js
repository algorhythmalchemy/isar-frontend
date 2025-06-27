"use client";
import React from "react";

import { useAuth } from "@/context/AuthContext";
import DashboardView from "@/container/DashboardView";
import Coordinator from "@/container/CoordiratorDashboard";

export default function Home() {
  const { roles, userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "institute" && <DashboardView />}
      {userRole === "coordinator" && <Coordinator />}
      {/* Optional fallback for unknown roles */}
      {!["institute", "coordinator"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
