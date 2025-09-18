import React from "react";

import Box from "@mui/material/Box";

import Head from "next/head";
import ButtonWithAlert from "@/components/GlobalAlert/ButtonWithAlert";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <p>Hello Jyotik</p>
      {/* Start Code From Here */}
      <ButtonWithAlert />
    </Box>
  );
}
