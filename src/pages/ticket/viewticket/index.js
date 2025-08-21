import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import ViewTicket from "@/container/TicketRaising/ViewTicket";

export default function ViewTicketPage() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>
      <ViewTicket />
    </Box>
  );
}
