import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfU from "@/container/IsarPages/ISARUniversity/General/ProfileOfUniversity/ProfileOfU";

export default function ProfileOfUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of University | NAAC</title>
        <meta name="description" content="Profile of University | NAAC" />
        <meta property="og:title" content="Profile of University | NAAC" />
        <meta
          property="og:description"
          content="Profile of University | NAAC"
        />
      </Head>
      <ProfileOfU />
    </Box>
  );
}
