import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfSKU from "@/container/IsarPages/University/SkillIntensive/ProfileOfUniversity/ProfileOfSKU";

export default function ProfileOfSkillIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of University | Skill Intensive University | NAAC</title>
        <meta
          name="description"
          content="Profile of University | Skill Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Skill Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Skill Intensive University | NAAC"
        />
      </Head>
      <ProfileOfSKU />
    </Box>
  );
}
