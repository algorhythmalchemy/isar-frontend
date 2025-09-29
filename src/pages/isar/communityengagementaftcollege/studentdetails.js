import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import StudentDetailsAFC from "@/container/IsarPages/ISARAffiliateCollege/StudentDetails/StudentDetailsAFC";

export default function StudentDetailsAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Student Details for Satisfaction Survey | Community Engagement
          Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Student Details for Satisfaction | Community Engagement Affiliate College"
        />
        <meta
          property="og:title"
          content="Student Details for Satisfaction Survey | Community Engagement Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Student Details for Satisfaction Survey | Community Engagement Affiliate College"
        />
      </Head>
      <StudentDetailsAFC />
    </Box>
  );
}
