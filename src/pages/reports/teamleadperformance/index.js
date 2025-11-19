"use client";

import ViewTeamLeadPerformance from "@/container/Reports/ViewTeamLeadPerformance";
import { useAuth } from "@/context/AuthContext";

export default function TeamleadReport() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ViewTeamLeadPerformance />}
      {/* Optional fallback for unknown roles */}
      {!["admin"].includes(userRole) && (
        <div>No report available for this role.</div>
      )}
    </>
  );
}
