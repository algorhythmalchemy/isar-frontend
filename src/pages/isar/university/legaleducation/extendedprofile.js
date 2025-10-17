import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileLEU from "@/container/IsarPages/University/LegalEducation/ExtendedProfile/ExtendedProfileLEU";

export default function ExtendedProfileLegalEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Legal Education University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Legal Education University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Legal Education University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Legal Education University | NAAC"
        />
      </Head>
      <ExtendedProfileLEU />
    </Box>
  );
}
