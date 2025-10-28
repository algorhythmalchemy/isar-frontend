"use client";
import React from "react";

import ISARReport from "@/container/Reports/ISAR";
import { useAuth } from "@/context/AuthContext";
import ISARHEIReport from "@/container/Reports/ISARHEI";

export default function Reports() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ISARReport />}
      {userRole === "hei" && <ISARHEIReport />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "admin"].includes(userRole) && (
        <div>No report available for this role.</div>
      )}
    </>
  );
}
