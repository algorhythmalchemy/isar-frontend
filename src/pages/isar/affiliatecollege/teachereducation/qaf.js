import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFTEAFC from "@/container/IsarPages/AffiliateCollege/TeacherEducation/QualityAttributeFramework/QAFTEAFC";

export default function QAFTeacherEducationAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF | Teacher Education Affiliate College | NAAC</title>
        <meta
          name="description"
          content="QAF | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Teacher Education Affiliate College | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Teacher Education Affiliate College | NAAC"
        />
      </Head>
      <QAFTEAFC />
    </Box>
  );
}
