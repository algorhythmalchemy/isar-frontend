import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardSKU from "@/container/IsarPages/University/SkillIntensive/ISARDashboard/ISARDashboardSKU";

export default function ISARDashboardSkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Skill Intensive University | NAAC</title>
        <meta
          name="description"
          content="ISAR Dashboard | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Skill Intensive University | NAAC"
        />
      </Head>
      <ISARDashboardSKU />
    </Box>
  );
}
