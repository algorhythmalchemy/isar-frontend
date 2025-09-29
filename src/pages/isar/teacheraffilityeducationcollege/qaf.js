import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEC from "@/container/IsarPages/ISARTeacherEducationColleges/QualityAttributeFramework";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teacher Education Affiliate College| NAAC</title>
        <meta
          name="description"
          content="NAAC QAF | Teacher Education Affiliate College"
        />
        <meta
          property="og:title"
          content="QAF | Teacher Education Affiliate College"
        />
        <meta
          property="og:description"
          content="NAAC QAF | Teacher Education Affiliate College"
        />
      </Head>
      <QAFTEC />
    </Box>
  );
}
