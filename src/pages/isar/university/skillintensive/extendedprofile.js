import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileSKU from "@/container/IsarPages/University/SkillIntensive/ExtendedProfile/ExtendedProfileSKU";

export default function ExtendedProfileSkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Skill Intensive University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Skill Intensive University | NAAC"
        />
      </Head>
      <ExtendedProfileSKU />
    </Box>
  );
}
