import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRSU from "@/container/IsarPages/University/ResearchIntensive/QualityAttributeFramework/QAFRSU";

export default function QAFResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="QAF | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Research Intensive University | NAAC"
        />
      </Head>
      <QAFRSU />
    </Box>
  );
}
