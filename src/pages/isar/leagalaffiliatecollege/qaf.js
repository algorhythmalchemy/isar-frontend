import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import QAFEAC from "@/container/IsarPages/ISAREducationAffiliatedColleges/QualityAttributeFramework";
import QAFLAFC from "@/container/IsarPages/NewColleges/ISARLegalAffiliatedCollege/QualityAttributeFramework/QAFLAFC";

export default function QAFAffiliateCollege() {
  return (
    <Box>
      <Head>
        <title>QAF Affiliate College| NAAC</title>
        <meta name="description" content="NAAC QAF Affiliate College" />
        <meta property="og:title" content="QAF Affiliate College" />
        <meta property="og:description" content="NAAC QAF Affiliate College" />
      </Head>
      <QAFLAFC />
    </Box>
  );
}
