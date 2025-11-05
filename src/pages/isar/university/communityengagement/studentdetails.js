import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsCEU from "@/container/IsarPages/University/CommunityEngagement/StudentDetails/StudentDetailsCEU";

export default function StudentDetailsCommunityEngagementUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Community Engagement and
          Service University | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Community Engagement and Service University | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service University | NAAC"
        />
      </Head>
      <StudentDetailsCEU />
    </Box>
  );
}
