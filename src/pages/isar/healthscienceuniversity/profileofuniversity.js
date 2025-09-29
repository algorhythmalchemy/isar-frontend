import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfHSU from "@/container/IsarPages/ISARHealthScienceUniversity/ProfileOfHealthScienceUniversity/ProfileOfHSU";

export default function ProfileOfHSUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of College | Health Science University | NAAC</title>
        <meta
          name="description"
          content="NAAC Profile of College | Health Science University"
        />
        <meta
          property="og:title"
          content="Profile of College | Health Science University"
        />
        <meta
          property="og:description"
          content="NAAC Profile of College | Health Science University"
        />
      </Head>
      <ProfileOfHSU />
    </Box>
  );
}
