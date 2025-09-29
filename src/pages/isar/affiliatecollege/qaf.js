import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFAFC from "@/container/IsarPages/ISARAffiliateCollege/QualityAttributeFramework/QAFAFC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Affiliate College | NAAC</title>
        <meta name="description" content="NAAC QAF | Affiliate College" />
        <meta property="og:title" content="QAF | Affiliate College" />
        <meta
          property="og:description"
          content="NAAC QAF | Affiliate College"
        />
      </Head>
      <QAFAFC />
    </Box>
  );
}
