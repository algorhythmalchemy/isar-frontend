import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/ISARDashboard/ISARDashboardTEAFC";

export default function ISARDashboardTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Teacher Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardTEAFC />
    </Box>
  );
}
