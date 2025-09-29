import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFRI from "@/container/IsarPages/ISARResearchIntensiveUniversity/QualityAttributeFramework/QAFRI";

export default function QAFRIUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Research Intensive University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Research Intensive University"
        />
        <meta
          property="og:title"
          content="QAF | Research Intensive University"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Research Intensive University"
        />
      </Head>
      <QAFRI />
    </Box>
  );
}
