import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryAFC from "@/container/IsarPages/ISARAffiliateCollege/General/ExecutiveSummary/ExecutiveSummaryAFC";

export default function ExecutiveSummaryAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Affiliate College | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryAFC />
    </Box>
  );
}
