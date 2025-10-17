import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfHSU from "@/container/IsarPages/University/HealthScience/ProfileOfUniversity/ProfileOfHSU";

export default function ProfileOfHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of University | Health Science University | NAAC</title>
        <meta
          name="description"
          content="Profile of University | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Health Science University | NAAC"
        />
      </Head>
      <ProfileOfHSU />
    </Box>
  );
}
