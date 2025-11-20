import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsRARAFC from "@/container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/StudentDetails/StudentDetailsRARAFC";

export default function StudentDetailsRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Rural And Remote Affiliate
          College | NAAC
        </title>
        <meta
          name="description"
          content="Student Details for Satisfaction Survey | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Student Details for Satisfaction Survey | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <StudentDetailsRARAFC />
    </Box>
  );
}
