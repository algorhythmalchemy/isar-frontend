"use client";
import React from "react";

import IRBAReport from "@/container/Reports/IRBA";
import IRBAReportHEI from "@/container/Reports/IRBAHEI";
import { useAuth } from "@/context/AuthContext";

export default function Reports() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <IRBAReport />}
      {userRole === "hei" && <IRBAReportHEI />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
