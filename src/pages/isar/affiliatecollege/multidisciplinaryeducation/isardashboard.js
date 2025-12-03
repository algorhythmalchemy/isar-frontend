import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import ISARDashboardAFC from "@/container/IsarPages/AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ISARDashboard/ISARDashboardAFC";

export default function ISARDashboardMultidisciplinaryEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          ISAR Dashboard | Multi disciplinary Education and Research Intensive
          Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="ISAR Dashboard | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ISARDashboardAFC />
      {/* <p>
        ISAR Dashboard | Multi disciplinary Education and Research Intensive
        Affiliate College | NAAC
      </p> */}
    </Box>
  );
}
