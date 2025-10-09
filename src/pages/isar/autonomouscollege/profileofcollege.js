import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfATC from "@/container/IsarPages/ISARAutonomousCollege/General/ProfileOfAutonomousCollege/ProfileOfATC";

export default function ProfileOfAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>Profile of College | Autonomous College | NAAC</title>
        <meta
          name="description"
          content="Profile of College | Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfATC />
    </Box>
  );
}
