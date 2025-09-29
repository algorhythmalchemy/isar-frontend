import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfU from "@/container/IsarPages/ISARUniversity/ProfileOfUniversity/ProfileOfU";

export default function ProfileOfUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of University | NAAC</title>
        <meta name="description" content="NAAC Profile of University" />
        <meta property="og:title" content="Profile of University" />
        <meta property="og:description" content="NAAC Profile of University" />
      </Head>
      <ProfileOfU />
    </Box>
  );
}
