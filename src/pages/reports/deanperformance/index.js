"use client";

import ViewDeanPerformance from "@/container/Reports/ViewDeanPerformance";
import { useAuth } from "@/context/AuthContext";

export default function DeanReport() {
  const { userInfo } = useAuth();
  const userRole = userInfo?.instRole?.toLowerCase();

  return (
    <>
      {userRole === "admin" && <ViewDeanPerformance />}
      {/* Optional fallback for unknown roles */}
      {!["admin"].includes(userRole) && (
        <div>No report available for this role.</div>
      )}
    </>
  );
}
