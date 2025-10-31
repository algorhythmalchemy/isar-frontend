import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/StudentDetails/StudentDetailsRSATC";

export default function StudentDetailsResearchIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Research Intensive Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <StudentDetailsRSATC />
    </Box>
  );
}
