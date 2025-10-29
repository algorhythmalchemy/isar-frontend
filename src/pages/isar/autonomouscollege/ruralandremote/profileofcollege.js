import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfRARATC from "@/container/IsarPages/AutonomousCollege/RuralAndRemote/ProfileOfAutonomousCollege/ProfileOfRARATC";

export default function ProfileOfRuralAndRemoteAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Rural And Remote Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Rural And Remote Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Rural And Remote Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfRARATC />
    </Box>
  );
}
