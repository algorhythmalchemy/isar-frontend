import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfRSU from "@/container/IsarPages/University/ResearchIntensive/ProfileOfUniversity/ProfileOfRSU";

export default function ProfileOfResearchIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Profile of University | Research Intensive University | NAAC
        </title>
        <meta
          name="description"
          content="Profile of University | Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Research Intensive University | NAAC"
        />
      </Head>
      <ProfileOfRSU />
    </Box>
  );
}
