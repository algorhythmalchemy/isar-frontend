import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/ExecutiveSummary/ExecutiveSummaryHSAFC";

export default function ExecutiveSummaryHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Health Science Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Health Science Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryHSAFC />
    </Box>
  );
}
