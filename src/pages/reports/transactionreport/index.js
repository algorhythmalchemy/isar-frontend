"use client";
import React from "react";

import TransactionReport from "@/container/Reports/Transaction";
import ISARReport from "@/container/Reports/ISAR";
import IRBAReport from "@/container/Reports/IRBA";

import { useAuth } from "@/context/AuthContext";

export default function Reports() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <TransactionReport />}
      {/* Optional fallback for unknown roles */}
      {!["hei", "coordinator", "admin"].includes(userRole) && (
        <div>No dashboard available for this role.</div>
      )}
    </>
  );
}
