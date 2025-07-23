"use client";
import React from "react";

import ViewCoordinator from "@/container/Reports/ViewCoordinator";
import { useAuth } from "@/context/AuthContext";

export default function CoordinatorReport() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ViewCoordinator />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
