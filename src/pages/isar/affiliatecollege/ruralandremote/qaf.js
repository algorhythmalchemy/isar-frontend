import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFAFCRAR from "@/container/IsarPages/NewColleges/ISARRuralRemoteLocationAffiliatedCollege/QualityAttributeFramework/QAFAFCRAR";

export default function QAFRARAFC() {
  return (
    <Box>
      <Head>
        <title>QAF | Rural & Remote Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Rural & Remote Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Rural & Remote Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Rural & Remote Affiliate College"
        />
      </Head>
      <QAFAFCRAR />
    </Box>
  );
}
