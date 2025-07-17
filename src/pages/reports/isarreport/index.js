"use client";
import React from "react";

import ISARReport from "@/container/Reports/ISAR";

import { useAuth } from "@/context/AuthContext";

export default function Reports() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ISARReport />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
