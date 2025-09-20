import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ProfileOfSKU from "@/container/IsarPages/SkillUniversity/ProfileOfAutonomousCollege/ProfileOfSKU";

export default function ProfileOfSkillUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of Skill University | NAAC</title>
        <meta name="description" content="NAAC Profile of Skill University" />
        <meta property="og:title" content="Profile of Skill University" />
        <meta
          property="og:description"
          content="NAAC Profile of Skill University"
        />
      </Head>
      <ProfileOfSKU />
    </Box>
  );
}
