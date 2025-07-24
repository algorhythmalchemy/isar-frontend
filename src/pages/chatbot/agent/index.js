import AgentScreen from "@/container/Chatbot/Agents";

import Box from "@mui/material/Box";
import Head from "next/head";
import React from "react";

export default function agents() {
  return (
    <Box>
      <Head>
        <title>Chatbot Agent | NAAC</title>
        <meta name="description" content="NAAC Chatbot Agent" />
        <meta property="og:title" content="Chatbot Agent" />
        <meta property="og:description" content="NAAC Chatbot Agent" />
      </Head>
      <AgentScreen />
    </Box>
  );
}
