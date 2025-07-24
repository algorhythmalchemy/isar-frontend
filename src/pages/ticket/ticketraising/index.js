import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import TicketRaisingPage from "@/container/TicketRaising";

export default function TicketRaising() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>

      <TicketRaisingPage />
    </Box>
  );
}
