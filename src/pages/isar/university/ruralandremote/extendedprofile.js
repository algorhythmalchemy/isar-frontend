import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileRARU from "@/container/IsarPages/University/RuralAndRemote/ExtendedProfile/ExtendedProfileRARU";

export default function ExtendedProfileRuralAndRemoteUniversity() {
  return (
    <Box>
      <Head>
        <title>Extended Profile | Rural And Remote University | NAAC</title>
        <meta
          name="description"
          content="Extended Profile | Rural And Remote University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Rural And Remote University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Rural And Remote University | NAAC"
        />
      </Head>
      <ExtendedProfileRARU />
    </Box>
  );
}
