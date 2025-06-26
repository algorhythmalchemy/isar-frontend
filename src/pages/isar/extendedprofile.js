import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import ExtendedProfileForm from "@/container/IsarPages/ExtendedProfileForm";

export default function ExtendedProfile() {
  return (
    <Box>
      <Head>
        <title>Executive Profile | NAAC</title>
        <meta name="description" content="NAAC Executive Profile" />
        <meta property="og:title" content="Executive Profile" />
        <meta property="og:description" content="NAAC Executive Profile" />
      </Head>
      <ExtendedProfileForm />
    </Box>
  );
}
