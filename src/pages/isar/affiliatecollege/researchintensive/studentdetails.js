import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRSAFC from "@/container/IsarPages/AffiliateCollege/ResearchIntensive/StudentDetails/StudentDetailsRSAFC";

export default function StudentDetailsResearchIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Research Intensive Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsRSAFC />
    </Box>
  );
}
