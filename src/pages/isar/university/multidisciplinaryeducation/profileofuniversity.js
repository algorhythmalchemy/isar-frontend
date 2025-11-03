import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";

import ProfileOfMLTU from "@/container/IsarPages/University/Multidiscplinary/ProfileOfUniversity/ProfileOfMLTU";

export default function ProfileOfMultidisciplinaryEducationUniversity() {
  return (
    <Box>
      <Head>
        <title>
          Profile of University | Multi disciplinary Education and Research
          Intensive University | NAAC
        </title>
        <meta
          name="description"
          content="Profile of University | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:title"
          content="Profile of University | Multi disciplinary Education and Research Intensive University | NAAC"
        />
        <meta
          property="og:description"
          content="Profile of University | Multi disciplinary Education and Research Intensive University | NAAC"
        />
      </Head>
      <ProfileOfMLTU />
    </Box>
  );
}
