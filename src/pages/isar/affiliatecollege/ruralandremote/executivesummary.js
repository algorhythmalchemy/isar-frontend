import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryRRLAFC from "@/container/IsarPages/AffiliateCollege/RuralRemoteLocationAffiliatedCollege/ExecutiveSummary/ExecutiveSummaryRRLAFC";

export default function ExecutiveSummaryRuralAndRemoteAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Rural And Remote Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Rural And Remote Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Rural And Remote Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryRRLAFC />
    </Box>
  );
}
