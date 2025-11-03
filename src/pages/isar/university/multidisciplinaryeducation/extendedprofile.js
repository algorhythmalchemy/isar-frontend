import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ExtendedProfileMLTU from "@/container/IsarPages/University/Multidiscplinary/ExtendedProfile/ExtendedProfileMLTU";

export default function ExtendedProfileMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Extended Profile | Multi disciplinary Education and Research Intensive
          University | NAAC
        </title>
        <meta
          name="description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Extended Profile | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Extended Profile | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <ExtendedProfileMLTU />
    </Box>
  );
}
