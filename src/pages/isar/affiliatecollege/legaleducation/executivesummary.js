import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryLEAFC from "@/container/IsarPages/AffiliateCollege/LegalEducation/ExecutiveSummary/ExecutiveSummaryLEAFC";

export default function ExecutiveSummaryLegalEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Legal Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Legal Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Legal Education Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryLEAFC />
    </Box>
  );
}
