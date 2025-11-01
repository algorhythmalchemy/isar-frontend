import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRSU from "@/container/IsarPages/University/ResearchIntensive/StudentDetails/StudentDetailsRSU";

export default function StudentDetailsResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Research Intensive
          University | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Research Intensive University | NAAC"
        />
      </Head>
      <StudentDetailsRSU />
    </Box>
  );
}
