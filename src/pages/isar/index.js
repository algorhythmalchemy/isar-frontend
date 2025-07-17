import React from "react";
import { Box } from "@mui/material";
import Head from "next/head";
import IsarPages from "@/container/IsarPages";

export default function QAF() {
  return (
    <Box>
      <Head>
        <title>ISAR MODULE | NAAC</title>
        <meta name="description" content="NAAC ISAR MODULE" />
        <meta property="og:title" content="ISAR MODULE" />
        <meta property="og:description" content="NAAC ISAR MODULE" />
      </Head>
      <IsarPages />
    </Box>
  );
}
