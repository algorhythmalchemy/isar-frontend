import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFHSAFC from "@/container/IsarPages/ISARAffiliateCollege/HealthScience/QualityAttributeFramework/QAFHSAFC";

export default function QAFHealthScienceAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Health Science Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Health Science Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Health Science Affiliate College | NAAC"
        />
      </Head>
      <QAFHSAFC />
    </Box>
  );
}
