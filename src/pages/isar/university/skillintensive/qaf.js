import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import QAFSKU from "@/container/IsarPages/University/SkillIntensive/QualityAttributeFramework/QAFSKU";

export default function QAFSkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>QAF | Skill Intensive University | NAAC</title>
        <meta
          name="description"
          content="QAF | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="QAF | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="QAF | Skill Intensive University | NAAC"
        />
      </Head>
      <QAFSKU />
    </Box>
  );
}
