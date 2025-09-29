import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExecutiveSummarySKU from "@/container/IsarPages/SkillUniversity/ExecutiveSummary/ExecutiveSummarySKU";

export default function ExecutiveSummarySkillUniversity() {
  return (
    <Box>
      <Head>
        <title>Executive Summary | Skill University | NAAC</title>
        <meta
          name="description"
          content="NAAC Executive Summary | Skill University"
        />
        <meta
          property="og:title"
          content="Executive Summary | Skill University"
        />
        <meta
          property="og:description"
          content="NAAC Executive Summary | Skill University"
        />
      </Head>
      <ExecutiveSummarySKU />
    </Box>
  );
}
