import Analytics from "@/container/Admin/Chatbot/Analytics";

import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function analytics() {
  return (
    <Box>
      <Head>
        <title>Chatbot analytics | NAAC</title>
        <meta name="description" content="NAAC Chatbot analytics" />
        <meta property="og:title" content="Chatbot analytics" />
        <meta property="og:description" content="NAAC Chatbot analytics" />
      </Head>
      <Analytics />
    </Box>
  );
}
