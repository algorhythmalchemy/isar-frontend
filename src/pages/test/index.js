import React from "react";

import Box from "@mui/system/Box";
import Typography from "@mui/material/Typography";

import Head from "next/head";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      {/* Code Here */}
      <Typography>This is test Page</Typography>
    </Box>
  );
}
