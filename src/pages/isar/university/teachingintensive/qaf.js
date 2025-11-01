import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEIU from "@/container/IsarPages/University/TeachingIntensive/QualityAttributeFramework/QAFTEIU";

export default function QAFTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="QAF | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Teaching Intensive University | NAAC"
        />
      </Head>
      <QAFTEIU />
    </Box>
  );
}
