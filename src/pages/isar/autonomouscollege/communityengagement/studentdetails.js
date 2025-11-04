import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsCEATC from "@/container/IsarPages/AutonomousCollege/CommunityEngagement/StudentDetails/StudentDetailsCEATC";

export default function StudentDetailsCommunityEngagementAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Community Engagement and
          Service Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Autonomous College | NAAC"
        />
      </Head>
      <StudentDetailsCEATC />
    </Box>
  );
}
