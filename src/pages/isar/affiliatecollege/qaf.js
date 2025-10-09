import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFAFC from "@/container/IsarPages/ISARAffiliateCollege/General/QualityAttributeFramework/QAFAFC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Affiliate College | NAAC</title>
        <meta name="description" content="QAF | Affiliate College | NAAC" />
        <meta property="og:title" content="QAF | Affiliate College | NAAC" />
        <meta
          property="og:description"
          content="QAF | Affiliate College | NAAC"
        />
      </Head>
      <QAFAFC />
    </Box>
  );
}
