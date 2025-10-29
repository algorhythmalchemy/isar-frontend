import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummarySKU from "@/container/IsarPages/University/SkillIntensive/ExecutiveSummary/ExecutiveSummarySKU";

export default function ExecutiveSummarySkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Skill Intensive University | NAAC</title>
        <meta
          name="description"
          content="Executive Summary | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Executive Summary | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Executive Summary | Skill Intensive University | NAAC"
        />
      </Head>
      <ExecutiveSummarySKU />
    </Box>
  );
}
