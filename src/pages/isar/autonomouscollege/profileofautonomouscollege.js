import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfATC from "@/container/IsarPages/ISARAutonomousCollege/ProfileOfAutonomousCollege/ProfileOfATC";

export default function ProfileOfAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>Profile of Autonomous College | NAAC</title>
        <meta name="description" content="NAAC Profile of Autonomous College" />
        <meta property="og:title" content="Profile of Autonomous College" />
        <meta
          property="og:description"
          content="NAAC Profile of Autonomous College"
        />
      </Head>
      <ProfileOfATC />
    </Box>
  );
}
