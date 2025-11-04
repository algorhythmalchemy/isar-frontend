import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsCEAFC from "@/container/IsarPages/AffiliateCollege/CommunityEngagement/StudentDetails/StudentDetailsCEAFC";

export default function StudentDetailsCommunityEngagementAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Community Engagement and
          Service Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Community Engagement and Service Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsCEAFC />
    </Box>
  );
}
