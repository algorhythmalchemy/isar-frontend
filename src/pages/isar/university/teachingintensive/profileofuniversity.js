import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfTEIU from "@/container/IsarPages/University/TeachingIntensive/ProfileOfUniversity/ProfileOfTEIU";

export default function ProfileOfTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Profile of University | Teaching Intensive University | NAAC
        </title>
        <meta
          name="description"
          content="Profile of University | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Teaching Intensive University | NAAC"
        />
      </Head>
      <ProfileOfTEIU />
    </Box>
  );
}
