import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryAFC from "@/container/IsarPages/ISARAffiliateCollege/ExecutiveSummary/ExecutiveSummaryAFC";

export default function ExecutiveSummaryAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Legal Education Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="NAAC Executive Summary | Legal Education Affiliate College"
        />
        <meta
          property="og:title"
          content="Executive Summary | Legal Education Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC Executive Summary | Legal Education Affiliate College"
        />
      </Head>
      <ExecutiveSummaryAFC />
    </Box>
  );
}
