"use client";

import ViewORTPerformance from "@/container/Reports/ViewORTPerformance";
import { useAuth } from "@/context/AuthContext";

export default function ORTReport() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ViewORTPerformance />}
      {/* Optional fallback for unknown roles */}
      {!["admin"].includes(userRole) && (
        <div>No report available for this role.</div>
      )}
    </>
  );
}
