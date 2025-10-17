import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileHSU from "@/container/IsarPages/University/HealthScience/ExtendedProfile/ExtendedProfileHSU";

export default function ExtendedProfileHealthScienceUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Health Science University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Health Science University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Health Science University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Health Science University | NAAC"
        />
      </Head>
      <ExtendedProfileHSU />
    </Box>
  );
}
