import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfRSATC from "@/container/IsarPages/AutonomousCollege/ResearchIntensive/ProfileOfAutonomousCollege/ProfileOfRSATC";

export default function ProfileOfResearchIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Research Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Research Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Research Intensive Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfRSATC />
    </Box>
  );
}
