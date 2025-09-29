import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFSKU from "@/container/IsarPages/SkillUniversity/QualityAttributeFramework/QAFSKU";

export default function QAFSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Skill University | NAAC</title>
        <meta name="description" content="NAAC QAF | Skill University" />
        <meta property="og:title" content="QAF | Skill University" />
        <meta property="og:description" content="NAAC QAF |Skill University" />
      </Head>
      <QAFSKU />
    </Box>
  );
}
