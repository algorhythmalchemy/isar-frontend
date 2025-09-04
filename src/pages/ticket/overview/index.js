import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import TicketOverviewFromAdmin from "@/container/Admin/TicketOverview/TicketOverview";

export default function Overview() {
  return (
    <Box>
      <Head>
        <title>NAAC</title>
        <meta name="description" content="NAAC" />
        <meta property="og:title" content="NAAC" />
        <meta property="og:description" content="NAAC" />
      </Head>

      <TicketOverviewFromAdmin />
    </Box>
  );
}
