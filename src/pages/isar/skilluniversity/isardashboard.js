import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ISARDashboardSKU from "@/container/IsarPages/SkillUniversity/ISARDashboard/ISARDashboardSKU";

export default function ISARDashboardSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>ISAR Dashboard | Skill University | NAAC</title>
        <meta
          name="description"
          content="NAAC ISAR Dashboard | Skill University"
        />
        <meta property="og:title" content="ISAR Dashboard | Skill University" />
        <meta
          property="og:description"
          content="NAAC ISAR Dashboard | Skill University"
        />
      </Head>
      <ISARDashboardSKU />
    </Box>
  );
}
