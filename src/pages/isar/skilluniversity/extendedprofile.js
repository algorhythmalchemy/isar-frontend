import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileSKU from "@/container/IsarPages/SkillUniversity/ExtendedProfile/ExtendedProfileSKU";

export default function ExtendedProfileSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Skill University | NAAC</title>
        <meta
          name="description"
          content="NAAC Extended Profile | Skill University"
        />
        <meta
          property="og:title"
          content="Extended Profile | Skill University"
        />
        <meta
          property="og:description"
          content="NAAC Extended Profile | Skill University"
        />
      </Head>
      <ExtendedProfileSKU />
    </Box>
  );
}
