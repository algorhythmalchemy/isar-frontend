import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileTEIU from "@/container/IsarPages/University/TeachingIntensive/ExtendedProfile/ExtendedProfileTEIU";

export default function ExtendedProfileTeachingIntensiveUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Teaching Intensive University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Teaching Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Teaching Intensive University | NAAC"
        />
      </Head>
      <ExtendedProfileTEIU />
    </Box>
  );
}
