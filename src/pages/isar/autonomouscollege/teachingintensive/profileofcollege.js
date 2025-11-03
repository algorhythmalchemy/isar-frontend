import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfTEIATC from "@/container/IsarPages/AutonomousCollege/TeachingIntensive/ProfileOfAutonomousCollege/ProfileOfTEIATC";

export default function ProfileOfTeachingIntensiveAutonomousCollege() {
  return (
    <Box>
      <Head>
        <title>
          Profile of College | Teaching Intensive Autonomous College | NAAC
        </title>
        <meta
          name="description"
          content="Profile of College | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of College | Teaching Intensive Autonomous College | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of College | Teaching Intensive Autonomous College | NAAC"
        />
      </Head>
      <ProfileOfTEIATC />
    </Box>
  );
}
