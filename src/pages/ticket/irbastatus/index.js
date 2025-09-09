import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import IrbaStatus from "@/container/Admin/IRBAStatus/IrbaStatus";

export default function IrbaStatusPage() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>
      <IrbaStatus />

      {/* Code Here */}
    </Box>
  );
}
