import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFHSC from "@/container/IsarPages/ISARHealthScienceColleges/QualityAttributeFramework";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Health Science Affiliate College | NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Health Science Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Health Science Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Health Science Affiliate College"
        />
      </Head>
      <QAFHSC />
    </Box>
  );
}
