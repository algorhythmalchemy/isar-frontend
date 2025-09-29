import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfSKU from "@/container/IsarPages/SkillUniversity/ProfileOfAutonomousCollege/ProfileOfSKU";

export default function ProfileOfSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of College | Skill University | NAAC</title>
        <meta
          name="description"
          content="NAAC Profile of College | Skill University"
        />
        <meta
          property="og:title"
          content="Profile of College | Skill University"
        />
        <meta
          property="og:description"
          content="NAAC Profile of College | Skill University"
        />
      </Head>
      <ProfileOfSKU />
    </Box>
  );
}
