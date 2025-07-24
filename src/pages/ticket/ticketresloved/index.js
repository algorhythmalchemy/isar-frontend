import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import TicketPage from "@/container/Admin/TicketReslove";

export default function TicketResloved() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <TicketPage />

      {/* Code Here */}
    </Box>
  );
}
