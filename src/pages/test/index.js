import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import TicketPage from "@/container/Admin/TicketReslove";
import TicketRaisingPage from "@/container/TicketRaising";

export default function Test() {
  return (
    <Box>
      <Head>
        <title>Test | NAAC</title>
        <meta name="description" content="NAAC Test" />
        <meta property="og:title" content="Test" />
        <meta property="og:description" content="NAAC Test" />
      </Head>
      <Typography>This is test Page</Typography>
      {/* <TicketPage /> */}
      <TicketRaisingPage />

      {/* Code Here */}
    </Box>
  );
}
