import React from "react";
import { Box, Typography } from "@mui/material";
import Head from "next/head";
import TicketPage from "@/container/Admin/TicketReslove";

export default function TicketResloved() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>
      <TicketPage />

      {/* Code Here */}
    </Box>
  );
}
