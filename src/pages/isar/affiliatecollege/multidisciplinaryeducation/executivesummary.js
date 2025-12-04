import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummaryMDAFC from "@/container/IsarPages/AffiliateCollege/MultiDisciplinaryEducationResearchIntensive/ExecutiveSummary/ExecutiveSummaryMDAFC";

export default function ExecutiveSummaryMultidisciplinaryEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>
          Executive Summary | Multi disciplinary Education and Research
          Intensive Affiliate College | NAAC
        </title>
        <meta
          name="description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Multi disciplinary Education and Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <ExecutiveSummaryMDAFC />
    </Box>
  );
}
