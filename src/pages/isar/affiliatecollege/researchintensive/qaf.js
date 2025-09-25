import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFAFCRI from "@/container/IsarPages/NewColleges/ISARResearchAffiliatedCollege/QualityAttributeFramework/QAFAFCRI";

export default function QAFRIAFC() {
  return (
    <Box>
      <Head>
        <title>QAF Research intensive Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF Research intensive Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF Research intensive Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF Research intensive Affiliate College"
        />
      </Head>
      <QAFAFCRI />
    </Box>
  );
}
