import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfLEU from "@/container/IsarPages/ISARLegalEducationUniversity/ProfileOfLegalEducationUniversity/ProfileOfLEU";

export default function ProfileOfLEUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of College | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="NAAC Profile of College | Legal Education University"
        />
        <meta
          property="og:title"
          content="Profile of College | Legal Education University"
        />
        <meta
          property="og:description"
          content="NAAC Profile of College | Legal Education University"
        />
      </Head>
      <ProfileOfLEU />
    </Box>
  );
}
