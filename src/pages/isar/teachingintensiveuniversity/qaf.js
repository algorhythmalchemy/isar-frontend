import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEIU from "@/container/IsarPages/TeachingIntensiveUniversity/QualityAttributeFramework";

export default function QAFTEIUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Teaching Intensive University"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive University"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Teaching Intensive University"
        />
      </Head>
      <QAFTEIU />
    </Box>
  );
}
