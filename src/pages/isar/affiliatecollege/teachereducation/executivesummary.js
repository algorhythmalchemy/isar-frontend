import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/ExecutiveSummary/ExecutiveSummaryTEAFC";

export default function ExecutiveSummaryTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Teacher Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryTEAFC />
    </Box>
  );
}
