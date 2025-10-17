import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfLEU from "@/container/IsarPages/University/LegalEducation/ProfileOfUniversity/ProfileOfLEU";

export default function ProfileOfLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>Profile of University | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="Profile of University | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Legal Education University | NAAC"
        />
      </Head>
      <ProfileOfLEU />
    </Box>
  );
}
