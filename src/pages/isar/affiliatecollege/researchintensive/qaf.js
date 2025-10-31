import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import QAFRIAFC from "@/container/IsarPages/AffiliateCollege/ResearchIntensiveAFC/QualityAttributeFramework/QAFRIAFC";

export default function QAFResearchIntensiveAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Research Intensive Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Research Intensive Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Research Intensive Affiliate College | NAAC"
        />
      </Head>
      <QAFRIAFC />
    </Box>
  );
}
