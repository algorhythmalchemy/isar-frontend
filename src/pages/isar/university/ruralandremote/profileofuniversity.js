import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfRARU from "@/container/IsarPages/University/RuralAndRemote/ProfileOfUniversity/ProfileOfRARU";

export default function ProfileOfRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Profile of University | Rural And Remote University | NAAC
        </title>
        <meta
          name="description"
          content="Profile of University | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Rural And Remote University | NAAC"
        />
      </Head>
      <ProfileOfRARU />
    </Box>
  );
}
